# ADR 0002: Frontend Web con Vite + React y Tailwind CSS

- **Estatus:** Aprobado
- **Fecha:** 2026-07-28
- **Autores:** Equipo de Arquitectura BeneVi

## Contexto

Se requería definir la plataforma para la aplicación web de consulta de panoramas urbanos. Se evaluó **Next.js (App Router con SSR)** frente a **Vite + React (Single Page Application - SPA)**.

## Decisión

Elegir **Vite + React SPA** acompañado de **Tailwind CSS** y componentes inspirados en `shadcn/ui` con diseño en tema oscuro (Dark Mode + Glassmorphism).

Justificación de la elección:
1. **Reusabilidad de Lógica React:** Vite produce código React puro cliente sin restricciones de Node.js runtime en componentes UI, haciendo transparente el compartir hooks, tipos y utilidades con `apps/mobile` (Expo React Native).
2. **Cero Sobrecarga de Servidor:** No requiere infraestructura Node.js dedicada para renderizar SSR en producción; la web puede servirse desde CDN (S3/Cloudflare Pages/Vercel static) a costo cero y latencia mínima.
3. **Desarrollo Ultrarrápido:** Hot Module Replacement (HMR) instantáneo impulsado por ESbuild.

## Consecuencias

### Positivas
- Despliegue estático ultra-económico y altamente escalable.
- Integración nativa con `packages/shared-types`.
- UX moderna y fluida con animaciones y micro-interacciones.

### Negativas / Desafíos
- Para indexación SEO intensiva de eventos individuales se depende de meta-tags dinámicos (React Helmet / OpenGraph) o pre-rendering si fuera requerido en fases futuras.
