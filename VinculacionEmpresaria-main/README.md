# FacilTrack - Sistema de Gestión de Incidencias

Proyecto individual para la materia de Ingeniería de Software. El sistema permite iniciar sesión, registrar incidencias, visualizar un dashboard, consultar detalles y actualizar estados de seguimiento.

## Tecnologías utilizadas

- Next.js
- React
- TypeScript
- Tailwind CSS
- Prisma
- PostgreSQL
- Docker
- Docker Compose

## Módulos del sistema

1. Registro y Login
2. Dashboard Administrativo
3. Detalle y Seguimiento
4. Base de Datos

## Ejecutar en modo local

```bash
npm install
npm run dev
```

Abrir:

```txt
http://localhost:3000
```

## Usuario de prueba

```txt
admin@faciltrack.mx
123456
```

## Ejecutar con Docker

```bash
docker compose up --build
```

Servicios propuestos:

```txt
faciltrack-registro   -> http://localhost:3001
faciltrack-dashboard  -> http://localhost:3002
faciltrack-detalle    -> http://localhost:3003
postgres              -> puerto 5432
```

## Estructura

```txt
src/app/                         Aplicación principal
Documentacion/                   Documento integral del proyecto
contratos-api/                   Contratos de integración
prisma/schema.prisma             Modelo de base de datos
docker-compose.yml               Contenedores del proyecto
Dockerfile                       Imagen base del servicio web
```
