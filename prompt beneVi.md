# Prompt — Sistema de Consulta de Ocio en la Ciudad

## 1. Contexto del proyecto

- **Nombre del proyecto:** Sistema de Consulta de Ocio en la Ciudad (BeneVi)
- **Problema que resuelve:** Los habitantes de la ciudad no tienen un lugar centralizado para
  descubrir qué actividades (ferias, eventos culturales, deportivos, etc.) ocurren en un día
  determinado. El sistema permite registrar y consultar estos "panoramas".
- **Tipo de producto:** MVP
- **Plataformas objetivo:** Web responsive + Mobile (React Native)
- **Audiencia esperada:** Público general de la ciudad (usuarios finales) + equipo interno que
  administra el contenido (administradores)

## 2. Usuarios y roles

| Rol | Descripción | Qué puede hacer |
|---|---|---|
| Usuario | Habitante que busca actividades | Consultar panoramas por día/categoría/ubicación, ver detalle, marcar favoritos, registrarse/iniciar sesión |
| Administrador | Gestiona el contenido del catálogo | CRUD de panoramas, CRUD de categorías, gestión de usuarios, moderación de contenido |

## 3. Alcance funcional

### 3.1 MVP

- Como usuario, quiero ver los panoramas disponibles para un día específico, para planificar mi salida.
- Como usuario, quiero filtrar panoramas por categoría (feria, cultural, deportivo, etc.), para encontrar lo que me interesa.
- Como usuario, quiero ver el detalle de un panorama (horario, ubicación, descripción, costo), para decidir si asistir.
- Como usuario, quiero registrarme e iniciar sesión, para guardar mis favoritos.
- Como usuario, quiero marcar panoramas como favoritos, para encontrarlos rápido después.
- Como administrador, quiero crear/editar/eliminar panoramas, para mantener el catálogo actualizado.
- Como administrador, quiero gestionar las categorías disponibles, para organizar el catálogo.
- Como administrador, quiero ver un listado de usuarios registrados, para tener visibilidad básica del sistema.

### 3.2 Fuera de alcance (fase 2+)

- Notificaciones push de nuevos panoramas
- Compra de entradas / integración de pagos
- Geolocalización en mapa interactivo
- Comentarios/calificaciones de usuarios sobre panoramas
- Panel de estadísticas/analytics para administrador

### 3.3 Flujos críticos

**Flujo 1 — Consulta de panoramas (usuario)**
1. Usuario abre la app (web o mobile)
2. Ve panoramas del día actual por defecto
3. Puede cambiar de fecha (selector de día/calendario)
4. Puede filtrar por categoría
5. Selecciona un panorama → ve el detalle completo

**Flujo 2 — Registro de panorama (administrador)**
1. Administrador inicia sesión
2. Accede a panel de administración
3. Crea un nuevo panorama: título, descripción, categoría, fecha(s), horario, ubicación, costo (o gratis), imagen
4. Publica el panorama → queda visible para usuarios

## 4. Modelo de dominio (entidades principales)

- **Panorama**: título, descripción, categoría_id, fecha(s) (puede ser un rango o fechas puntuales), horario, ubicación (texto + opcional lat/lng), costo (numérico o "gratis"), imagen_url, estado (activo/inactivo), organizador
- **Categoría**: nombre (Feria, Cultural, Deportivo, Gastronómico, etc.), ícono/color
- **Usuario**: nombre, email, password_hash, rol (usuario/administrador), fecha_registro
- **Favorito**: usuario_id, panorama_id (relación N:N entre Usuario y Panorama)

## 5. Requisitos no funcionales

- **Rendimiento:** Consultas por fecha/categoría deben responder en <500ms con catálogo de hasta unos miles de panoramas
- **Disponibilidad:** Estándar de aplicación pública, sin SLA crítico en esta etapa
- **Seguridad:** Autenticación obligatoria solo para funciones de usuario registrado (favoritos) y administrador; consulta pública sin login
- **Escalabilidad:** Diseñar pensando en crecimiento a nivel de una ciudad (no millones de usuarios en el corto plazo)
- **Localización:** Español, moneda local
- **Accesibilidad:** Buenas prácticas básicas (contraste, tamaños de fuente legibles)

## 6. Arquitectura técnica

- **Backend:** Node.js con **NestJS**, arquitectura en capas (Controllers → Services → Repositories), REST API
- **Base de datos:** PostgreSQL + **Prisma ORM**
- **Autenticación:** JWT con refresh token, Guards de NestJS para diferenciar rutas de usuario/administrador
- **Web:** React + Vite (o Next.js si se decide priorizar SEO), **Tailwind CSS** + shadcn/ui para estilo minimalista y responsive
- **Mobile:** React Native con **Expo**
- **Estructura de repo:** Monorepo (Turborepo) con paquetes: `apps/web`, `apps/mobile`, `apps/backend`, `apps/scraping-worker`, `packages/shared-types`
- **Integraciones externas:** Ninguna obligatoria en el MVP (dejar preparado para agregar mapa/geolocalización en fase 2)

## 7. Diseño y experiencia de usuario

- **Estilo:** Minimalista, tipografía clara, mucho espacio en blanco, colores neutros con un color de acento para categorías
- **Referencias:** Apps de eventos tipo listado/calendario simple (sin sobrecargar de elementos visuales)
- **Nivel de fidelidad esperado:** Diseño funcional directo en código (no se requiere mockup previo en Figma), pero manteniendo consistencia de design system entre web y mobile

## 8. Restricciones del proyecto

- **Tiempo:** A definir
- **Tecnologías obligatorias:** React Native para mobile, Node.js para backend (ya definido)
- **Tecnologías prohibidas:** Ninguna

## 9. Entregables esperados en esta primera etapa

- [ ] Documento de arquitectura propuesta (estructura de monorepo, capas de backend, decisión web Vite vs Next.js)
- [ ] Modelo de datos inicial (schema Prisma)
- [ ] Estructura de carpetas para `backend`, `web` y `mobile`
- [ ] Flujo funcional completo de prueba: login + listado de panoramas del día (web y mobile)
- [ ] Panel de administración básico: login admin + crear panorama

## 10. Criterios de aceptación

- El usuario puede ver panoramas del día actual sin necesidad de login, tanto en web como en mobile
- El administrador puede crear un panorama desde un panel y este aparece inmediatamente en el listado de usuario
- La estructura de capas del backend permite agregar un nuevo endpoint sin modificar código de otras capas
- El estilo visual es consistente (misma paleta y tipografía) entre web y mobile

## 11. Módulo de Scraping de Sitios (administrador)

### 11.1 Objetivo
Permitir al administrador configurar fuentes externas (ej: páginas de municipalidades, sitios
culturales/deportivos) para extraer automáticamente panoramas, sin requerir desarrollo de código
por cada sitio nuevo.

### 11.2 Arquitectura del módulo
- **Servicio worker independiente** (proceso Node.js separado del backend principal), ej:
  `apps/scraping-worker` dentro del monorepo — no comparte proceso ni recursos con la API que
  atiende a los usuarios finales
- Comunicación entre backend principal y worker vía **BullMQ + Redis**: el backend encola los
  jobs (manual o programado), el worker los consume de forma asíncrona
- Ambos comparten la misma base de datos (PostgreSQL) y, si aplica, los tipos compartidos
  (`packages/shared-types`)
- **Motor dual dentro del worker**: Cheerio (sitios estáticos) o Playwright (sitios con
  contenido dinámico/JS), seleccionable por fuente
- **Scraper config-driven**: los selectores (CSS/XPath) para cada campo se guardan en base de
  datos por fuente, no en código — el administrador configura, no se reprograma el sistema
- **Etapa de revisión obligatoria**: los resultados del scraping caen en una tabla de
  borradores (`PanoramaBorrador`), nunca se publican directo
- **Razón del desacople**: Playwright levanta un navegador headless por ejecución, lo que puede
  ser intensivo en memoria/CPU. Aislarlo en su propio proceso evita que afecte el rendimiento de
  la API principal, y permite escalar o reiniciar el worker de forma independiente

### 11.3 Modelo de datos adicional

- **FuenteScraping**: nombre, url_base, tipo_sitio (municipalidad/cultural/deportivo/genérico),
  motor (cheerio/playwright), selectores (JSON: título, fecha, descripción, ubicación, imagen,
  link_detalle), frecuencia (manual/diaria/semanal), categoría_default_id, estado
- **EjecucionScraping**: fuente_id, fecha_ejecución, estado (éxito/error/parcial),
  items_encontrados, items_nuevos, items_error, log
- **PanoramaBorrador**: mismos campos que Panorama + fuente_id + estado_revisión
  (pendiente/aprobado/rechazado)

### 11.4 Flujo administrador

1. Agrega una fuente nueva: URL + tipo de sitio (opción de precargar plantilla de selectores
   conocida para "municipalidad genérica")
2. Configura y prueba selectores con vista previa antes de guardar
3. Ejecuta manualmente o define frecuencia automática
4. Sistema guarda resultados en `PanoramaBorrador`
5. Administrador revisa, edita si falta información, aprueba o rechaza → aprobados pasan a
   `Panorama` real

### 11.5 Reglas obligatorias

- Respetar `robots.txt` de cada sitio fuente
- Rate limiting / delay configurable entre requests
- User-agent identificable
- Deduplicación por hash de título + fecha + url, para evitar duplicados en corridas repetidas
- Este módulo se construye **después** del MVP funcional (sección 3.1), como segunda fase

---

## Instrucción final para la IA

```
Antes de generar código, resume tu entendimiento del proyecto y propone:
1) la arquitectura técnica final (confirmando o ajustando Vite vs Next.js para web,
   y justificando la estructura de capas del backend en NestJS),
2) la estructura de carpetas del monorepo (backend, web, mobile, shared-types),
3) el schema inicial de Prisma para Panorama, Categoría, Usuario y Favorito.

Espera mi confirmación antes de generar el scaffolding completo.
Luego construiremos módulo por módulo, empezando por: autenticación,
seguido de listado/consulta de panoramas, y luego el panel de administrador.

Al cerrar cada módulo, entrega un resumen breve tipo ADR de las decisiones
técnicas tomadas en ese módulo.
```
