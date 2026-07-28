# BeneVi — Sistema de Consulta de Ocio en la Ciudad (Chile)

Plataforma unificada para el descubrimiento y consulta de panoramas urbanos, eventos culturales, ferias y actividades deportivas en Chile.

---

## 🚀 Arquitectura del Monorepo

Este proyecto está construido como un **Monorepo** con **Turborepo**:

```text
BeneVi/
├── apps/
│   ├── backend/         # REST API en NestJS + Prisma ORM + PostgreSQL
│   ├── web/             # Frontend Web SPA (Vite + React + Tailwind CSS)
│   ├── mobile/          # App Mobile (React Native + Expo)
│   └── scraping-worker/ # Worker asíncrono para ingesta de panoramas (Fase 2)
├── packages/
│   └── shared-types/    # Contratos TypeScript DTO e Interfaces compartidos
├── docs/                # Documentación técnica general y ADRs
│   ├── arquitectura.md
│   └── adr/             # Registros de Decisiones de Arquitectura numerados
├── turbo.json
└── package.json
```

---

## 📚 Documentación Técnica y ADRs

- 📐 [Documentación de Arquitectura](docs/arquitectura.md)
- 📝 [ADR 0001: Monorepo con Turborepo](docs/adr/0001-seleccion-stack-monorepo-turborepo.md)
- 📝 [ADR 0002: Frontend Web con Vite + React](docs/adr/0002-frontend-web-vite-react.md)
- 📝 [ADR 0003: Backend Modular NestJS en Capas](docs/adr/0003-backend-nestjs-arquitectura-capas.md)
- 📝 [ADR 0004: Autenticación Stateless JWT y RBAC](docs/adr/0004-autenticacion-jwt-rbac.md)
- 📝 [ADR 0005: Regionalización de Chile en Prisma Schema](docs/adr/0005-modelo-datos-regionalizacion-chile.md)

---

## 🛠️ Instalación y Desarrollo Local

### Requisitos Previos
- Node.js >= 18.0.0
- npm o pnpm

### Pasos

1. **Instalar dependencias:**
   ```bash
   npm install
   ```

2. **Iniciar base de datos e invocar migraciones de Prisma:**
   ```bash
   cd apps/backend
   npm run prisma:generate
   ```

3. **Iniciar todo el entorno en modo desarrollo:**
   ```bash
   npm run dev
   ```

- API Backend: `http://localhost:4000/api/v1`
- Aplicación Web: `http://localhost:3000`
