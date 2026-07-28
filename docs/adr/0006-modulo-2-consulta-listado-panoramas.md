# ADR-0006 - Módulo 2: Consulta & Listado de Panoramas

**Fecha:** 2026-07-28  
**Estado:** Aprobado  
**Autores:** Equipo BeneVi  

---

## Contexto

Se requería implementar el módulo de búsqueda y consulta de panoramas, el núcleo funcional de la aplicación. Este módulo define la experiencia principal del usuario: encontrar actividades y eventos para hacer en la ciudad según fecha, categoría, disponibilidad y texto libre.

---

## Decisiones Tomadas

### 1. Paginación Cursor-Based en lugar de Offset/Limit

**Decisión:** Implementar paginación basada en cursor (cursor-based pagination) con un cursor compuesto por `[fechaInicio, id]` codificado en Base64.

**Motivación:**
- La paginación offset/limit tiene rendimiento degradado a medida que la tabla crece, ya que `OFFSET N` requiere saltar N registros en la DB.
- Con cursor-based, la consulta siempre opera con `WHERE (fechaInicio > cursorDate) OR (fechaInicio = cursorDate AND id > cursorId)`, usando índices directamente.
- Es más estable en listas en tiempo real: los inserts o deletes no desplazan páginas anteriores, evitando resultados duplicados o faltantes en el scroll infinito.

**Consecuencias:**
- No es posible "saltar" a una página específica (ej: ir directo a la página 5). Esto es aceptable para este contexto de Infinite Scroll.
- El cursor es opaco para el cliente (Base64) lo que simplifica la API.

---

### 2. Búsqueda de Texto con ILIKE (Preparado para Full-Text Search PostgreSQL)

**Decisión:** Implementar búsqueda libre sobre `titulo` y `descripcion` usando `contains: searchText, mode: 'insensitive'` en Prisma, que se traduce a `ILIKE '%texto%'` en PostgreSQL.

**Motivación:**
- En esta etapa del producto, el catálogo de panoramas es pequeño. ILIKE sobre columnas indexadas ofrece rendimiento aceptable.
- No se introduce dependencia a herramientas externas (Elasticsearch, Algolia, etc.) que aumentarían la complejidad operacional y el costo antes de validar la tracción del producto.
- La abstracción de Prisma permite migrar a `@@fulltext` (Full-Text Search nativo de PostgreSQL con `tsvector/tsquery`) sin cambiar la capa de servicio, solo ajustando el `schema.prisma` y la query.

**Plan de migración a FTS:**
Cuando el catálogo supere ~10.000 panoramas o la latencia de búsqueda sea perceptible:
1. Agregar índice `@@fulltext([titulo, descripcion])` en Prisma (requiere preview feature `fullTextSearch`).
2. Actualizar la query a `mode: 'search'` y cambiar `contains` por `search`.

---

### 3. Cache en Memoria con Invalidación por Patrón

**Decisión:** Se implementó un `CacheService` con almacenamiento en memoria (Map de Node.js) con TTL configurable. La clave para la consulta por defecto de hoy es `panoramas:today:YYYY-MM-DD`.

**Motivación:**
- Redis no está configurado en la infraestructura de esta etapa. El `CacheService` con memoria actúa como un sustituto funcional con la misma interfaz (`get`, `set`, `del`, `invalidatePattern`), lo que facilita la migración a Redis inyectando `ioredis` sin cambiar los servicios que lo consumen.
- Se almacena en caché solo la consulta de "panoramas de hoy" sin filtros adicionales (la más frecuente). El TTL es de 5 minutos.
- La invalidación usa `invalidatePattern('panoramas:today:')` para invalidar todas las claves del día actual cuando un panorama sea creado o aprobado.

**Migración a Redis:** Reemplazar la implementación de `CacheService` con `ioredis` preservando la misma interfaz pública.

---

### 4. Consistencia Multi-Plataforma: Shared Logic en `packages/shared-types`

**Decisión:** La lógica de formateo y cálculo de fechas (presets "Hoy", "Mañana", "Este fin de semana", generación de strip de días) se ubica en `packages/shared-types/src/dateUtils.ts`.

**Motivación:**
- Los componentes de fecha son idénticos en criterio visual y lógica entre web (React) y mobile (React Native), solo difieren en los primitivos de UI (HTML elements vs. React Native components).
- Centralizar esta lógica elimina duplicación y asegura que ambas plataformas calculen siempre el mismo rango de días para "fin de semana", independientemente del día de la semana actual.

**Funciones compartidas:**
- `formatDateToYYYYMMDD(date)` — serialización de fecha a ISO local.
- `generateDateStripOptions(n)` — genera la lista de N días para el selector horizontal.
- `getPresetDateString(preset)` — resuelve presets a fecha ISO.
- `formatHorario(fechaInicioStr, fallback?)` — formateo de horario legible.

---

### 5. Orden por `fechaInicio ASC` como Criterio Principal

**Decisión:** Los panoramas se ordenan por `fechaInicio ASC, id ASC`. El `id` actúa como desempate estable para la paginación cursor-based.

**Motivación:**
- La consulta más natural para el usuario es "¿qué puedo hacer primero hoy?", por lo que el evento que comienza antes debe aparecer primero.
- No se ordena por `createdAt` (fecha de ingreso al sistema), que sería arbitraria y no relacionada con la relevancia temporal del evento.

---

### 6. Índices de Base de Datos

Los índices ya definidos en el `schema.prisma` del módulo 1 cubren las necesidades del módulo 2:
- `@@index([fechaInicio, fechaFin])` — clave para el filtro de fecha principal.
- `@@index([categoriaId])` — soporte para filtro de categoría.
- `@@index([estado])` — filtro de panoramas ACTIVOS.

---

## Fuera de Alcance (En Este Módulo)

- Geolocalización y mapa.
- Notificaciones push.
- Favoritos (Módulo 3).
- Integración real con Redis.
- Migración a PostgreSQL Full-Text Search.
- Autenticación requerida para la consulta de panoramas (es pública, anónima).

---

## Entregables

- **Backend:** `GET /panoramas` con filtros combinables, paginación cursor-based, cache en memoria e invalidación por patrón. `GET /panoramas/categorias` y `GET /panoramas/:id`.
- **Web (React + Tailwind):** Componentes `DateStrip`, `CategoryChips`, `PanoramaCard`, `PanoramaSkeleton`, `PanoramasPage` con infinite scroll y estado vacío.
- **Mobile (React Native + Expo):** `DateStripNative`, `CategoryChipsNative`, `PanoramaCardNative`, `PanoramasScreen` con FlatList y paginación cursor-based.
- **Shared Types:** `dateUtils.ts` con lógica de fechas compartida. Tipos `CursorPaginatedResponse<T>`, `FilterPanoramasQuery` actualizados.
- **Datos de prueba:** `prisma/seed.ts` con 5 categorías y 5 panoramas de muestra.
