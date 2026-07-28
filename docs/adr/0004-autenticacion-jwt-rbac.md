# ADR 0004: Autenticación Stateless JWT y Control de Acceso RBAC

- **Estatus:** Aprobado
- **Fecha:** 2026-07-28
- **Autores:** Equipo de Arquitectura BeneVi

## Contexto

El sistema atiende tanto a clientes Web (navegadores) como Mobile (apps nativas iOS/Android en Expo). Se requiere un mecanismo de autenticación común, seguro y sin estado (stateless) para restringir el acceso a funciones privadas (Guardar Favoritos y Panel Admin).

## Decisión

Implementar **JSON Web Tokens (JWT)** con Passport en NestJS y **Hashing de contraseñas con bcrypt**:

1. **Tokens:** Emisión de `accessToken` (expiración 24h) y `refreshToken` (7 días).
2. **Guards:**
   - `JwtAuthGuard`: Valida el Bearer Token en el encabezado HTTP `Authorization`.
   - `RolesGuard` + Decorador `@Roles(Rol.ADMINISTRADOR)`: Verifica la jerarquía de permisos del payload del token.
3. **Frontend Storage:** El cliente Web guarda el token y lo inyecta transparentemente en cada petición mediante interceptores de Axios.

## Consecuencias

### Positivas
- Total independencia de dominio y compatibilidad nativa con React Native.
- Escalabilidad horizontal del backend (sin almacenamiento de sesiones en memoria).
- Protección declarativa en controllers de NestJS.

### Negativas / Desafíos
- La revocación instantánea de tokens antes de su tiempo de expiración requiere listas de exclusión en memoria/Redis si fuera crítico.
