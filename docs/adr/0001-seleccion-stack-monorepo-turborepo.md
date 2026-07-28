# ADR 0001: Selección de Monorepo con Turborepo y Shared-Types

- **Estatus:** Aprobado
- **Fecha:** 2026-07-28
- **Autores:** Equipo de Arquitectura BeneVi

## Contexto

El sistema BeneVi abarca múltiples aplicaciones (Backend API en NestJS, Frontend Web en React, App Mobile en Expo/React Native y un Worker de Scraping en Node.js) que comparten tipos de dominio, DTOs de autenticación y modelos de datos. 

Mantener repositorios independientes (polyrepo) generaría duplicación de contratos TypeScript, inconsistencias en el mantenimiento de DTOs y dificultaría el refactoring simultáneo.

## Decisión

Adoptar una estructura de **Monorepo orquestado con Turborepo** y gestor de workspaces (pnpm/npm).

Estructura seleccionada:
- `apps/backend`: NestJS REST API.
- `apps/web`: React + Vite SPA.
- `apps/mobile`: React Native con Expo.
- `apps/scraping-worker`: Worker asíncrono para ingesta de panoramas (Fase 2).
- `packages/shared-types`: Librería interna de tipos TypeScript compartidos.

## Consecuencias

### Positivas
- **Contratos Únicos:** Modificar un DTO en `packages/shared-types` actualiza la validación del Backend y la autocompletación en Web/Mobile inmediatamente.
- **Velocidad de Compilación:** Turborepo implementa caché incremental de tareas (`build`, `lint`, `test`).
- **Desarrollo Unificado:** Un solo comando (`npm run dev`) levanta todo el ecosistema.

### Negativas / Desafíos
- Requiere disciplina en la gestión de dependencias del workspace root.
