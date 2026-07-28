-- Script de inicialización de base de datos BeneVi
-- Ejecutar como superusuario PostgreSQL (ej: postgres)
-- Uso: psql -U postgres -h localhost -f scripts/create-db.sql

-- Crear base de datos si no existe
SELECT 'CREATE DATABASE benevi_db'
WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'benevi_db')\gexec

-- Conectar a la base de datos y habilitar extensiones útiles
\c benevi_db

-- Extensión para UUIDs nativos (opcional, Prisma los genera en app)
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Extensión para búsqueda de texto avanzada (preparada para migración futura de ILIKE a FTS)
CREATE EXTENSION IF NOT EXISTS pg_trgm;

\echo '✅ Base de datos benevi_db creada y configurada correctamente'
