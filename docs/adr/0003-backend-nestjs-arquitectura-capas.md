# ADR 0003: Backend Modular NestJS en Capas Desacopladas

- **Estatus:** Aprobado
- **Fecha:** 2026-07-28
- **Autores:** Equipo de Arquitectura BeneVi

## Contexto

El backend de BeneVi requiere dar soporte a operaciones públicas de consulta de eventos (filtrado por fecha, comuna y categoría), operaciones autenticadas de usuario (favoritos) y operaciones administrativas protegidas (CRUD de panoramas y moderación de contenido).

## Decisión

Construir la API con **NestJS** en TypeScript, aplicando una estricta **arquitectura modular en capas de 3 niveles**:

1. **Controllers (Capa HTTP):** Exponen endpoints REST `/api/v1/...`, aplican decoradores de ruta, filtrado de DTOs (`ValidationPipe`) y Guards de autenticación.
2. **Services (Capa de Lógica de Negocio):** Contienen reglas de dominio puras (verificación de duplicados, hashing, filtros complejos de fechas).
3. **Repositories / Prisma Service (Capa de Datos):** Gestiona las consultas SQL vía **Prisma ORM** sobre PostgreSQL.

## Consecuencias

### Positivas
- **Inyección de Dependencias (IoC):** Facilita la creación de Mocks para pruebas unitarias de servicios sin depender de una base de datos real.
- **Extensibilidad:** Agregar nuevos módulos (ej: Scraping, Notificaciones) no altera el código existente.
- **Mantenibilidad:** Separación clara entre manejo de protocolos HTTP y lógica de negocio.

### Negativas / Desafíos
- Mayor cantidad de archivos por módulo (`.module.ts`, `.controller.ts`, `.service.ts`, `.dto.ts`), compensado con orden arquitectónico.
