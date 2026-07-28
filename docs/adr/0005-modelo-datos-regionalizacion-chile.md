# ADR 0005: Modelo de Datos y Regionalización Geográfica de Chile

- **Estatus:** Aprobado
- **Fecha:** 2026-07-28
- **Autores:** Equipo de Arquitectura BeneVi

## Contexto

El MVP de BeneVi se enfoca en la consulta de panoramas a nivel de ciudad en Chile. Inicialmente se consideró un campo único `ubicacion: String`, pero esto impedía filtrar eficientemente eventos por Región, Comuna o Barrio específico.

## Decisión

Incorporar en el esquema de **Prisma ORM** campos dedicados a la **división político-administrativa de Chile** en el modelo `Panorama` y `PanoramaBorrador`:

- `region: String` (ej: *"Región Metropolitana de Santiago"*, *"Valparaíso"*).
- `ciudad: String` (ej: *"Santiago"*, *"Viña del Mar"*).
- `comuna: String` (ej: *"Providencia"*, *"Santiago"*, *"Las Condes"*).
- `barrio: String?` (ej: *"Barrio Italia"*, *"Lastarria"* - opcional).
- `direccion: String` (ej: *"Av. Italia 1234"*).
- `latitud: Float?` / `longitud: Float?` (Coordenadas opcionales para integración con mapas en Fase 2).
- **Índice Compuesto:** `@@index([region, comuna])` en PostgreSQL para asegurar tiempos de respuesta `<500ms`.

## Consecuencias

### Positivas
- Permite filtros jerárquicos por Región → Comuna → Barrio en la UI (Web/Mobile).
- Búsquedas ultrarrápidas asistidas por índices compuestos en PostgreSQL.
- Facilita la extracción automatizada de eventos por comuna durante el scraping de municipalidades (Fase 2).

### Negativas / Desafíos
- El formulario de registro/edición de panoramas en el Panel Admin requiere selectores anidados de regiones y comunas de Chile.
