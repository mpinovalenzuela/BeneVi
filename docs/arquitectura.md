# Arquitectura del Sistema BeneVi — Consulta de Ocio en la Ciudad

Este documento describe la arquitectura técnica global, decisiones de diseño, patrones de construcción y estructura del proyecto **BeneVi**.

---

## 1. Visión General del Sistema

BeneVi es una plataforma centralizada para el descubrimiento y consulta de panoramas urbanos (ferias, eventos culturales, deportivos, gastronómicos, etc.) en Chile.

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                            CLIENTES FRONTEND                                │
├──────────────────────────────────────┬──────────────────────────────────────┤
│    Web SPA (React + Vite + Tailwind) │   Mobile (React Native + Expo)       │
└──────────────────┬───────────────────┴──────────────────┬───────────────────┘
                   │                                      │
                   └──────────────────┬───────────────────┘
                                      │ HTTP REST (JSON + JWT)
                                      ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                            API BACKEND (NestJS)                             │
├─────────────────────────────────────────────────────────────────────────────┤
│  Controllers (HTTP/DTOs) ──► Services (Business Logic) ──► Prisma ORM        │
└─────────────────────────────────────┬───────────────────────────────────────┘
                                      │ PostgreSQL Protocol
                                      ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                         BASE DE DATOS (PostgreSQL)                          │
├─────────────────────────────────────────────────────────────────────────────┤
│  Usuarios | Categorías | Panoramas (con Región/Comuna) | Favoritos           │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## 2. Decisiones Clave de Stack Tecnológico

| Capa | Tecnología | Razón Principal |
|---|---|---|
| **Monorepo Manager** | Turborepo + Workspaces | Orquestación rápida de builds, scripts compartidos y caché |
| **Backend** | NestJS + TypeScript | Arquitectura modular en capas estándar de industria |
| **ORM / Base de Datos** | Prisma ORM + PostgreSQL | Migraciones declarativas, tipos fuertemente tipados en TS |
| **Web Frontend** | React + Vite + Tailwind CSS | HMR instantáneo, bajo footprint, alta reusabilidad |
| **Mobile App** | React Native + Expo | Código unificado para iOS y Android con TypeScript |
| **Tipos Compartidos** | `@benevi/shared-types` | Contrato único DTO/Interfaces entre API y Clientes |

---

## 3. Modelo de Capas del Backend (NestJS)

El backend sigue el principio de responsabilidad única mediante 3 capas bien delimitadas:

1. **Controllers (`Capa de Presentación`):** Mapeo de rutas REST, pipes de validación (`class-validator`), guards de seguridad JWT/RBAC. No contienen lógica de negocio.
2. **Services (`Capa de Negocio`):** Orquestación de reglas de dominio, cálculo de datos, hashes de contraseñas y transacciones. 100% independientes del transporte HTTP.
3. **Prisma Service / Repositories (`Capa de Datos`):** Interacción directa con PostgreSQL a través del cliente autogenerado por Prisma.

---

## 4. Estrategia de Ubicación Geográfica (Regionalización de Chile)

Cada panorama incluye una estructura normalizada de localización adaptada a la división administrativa chilena:
- `region`: Nombre oficial de la región (ej: *"Región Metropolitana de Santiago"*).
- `ciudad`: Ciudad principal (ej: *"Santiago"*).
- `comuna`: Comuna territorial (ej: *"Providencia"*, *"Santiago"*, *"Las Condes"*).
- `barrio`: Sector/barrio informal u oficial opcional (ej: *"Barrio Italia"*).
- `direccion`: Dirección textual con numeración (ej: *"Av. Italia 1234"*).
- `latitud` / `longitud`: Coordenadas geográficas preparadas para mapa interactivo (Fase 2).

---

## 5. Índice de Registros de Decisiones de Arquitectura (ADRs)

Las decisiones específicas se documentan en archivos independientes dentro de [/docs/adr](file:///c:/1_DOCS/APP/BeneVi/docs/adr):

- [ADR-0001: Selección de Monorepo con Turborepo](file:///c:/1_DOCS/APP/BeneVi/docs/adr/0001-seleccion-stack-monorepo-turborepo.md)
- [ADR-0002: Frontend Web con Vite + React](file:///c:/1_DOCS/APP/BeneVi/docs/adr/0002-frontend-web-vite-react.md)
- [ADR-0003: Backend Modular NestJS en Capas](file:///c:/1_DOCS/APP/BeneVi/docs/adr/0003-backend-nestjs-arquitectura-capas.md)
- [ADR-0004: Autenticación JWT Stateless y RBAC](file:///c:/1_DOCS/APP/BeneVi/docs/adr/0004-autenticacion-jwt-rbac.md)
- [ADR-0005: Modelo de Datos con Regionalización de Chile](file:///c:/1_DOCS/APP/BeneVi/docs/adr/0005-modelo-datos-regionalizacion-chile.md)
