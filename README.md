# ERPMarwee

Proyecto separado para el ERP interno de Marwee.

## Estructura

```txt
ERPMarwee/
  frontend/  Angular ERP
  backend/   Node + Express + Prisma
```

## Desarrollo

Instalar dependencias:

```bash
npm run install:all
```

Levantar frontend y backend:

```bash
npm start
```

URLs locales:

```txt
Frontend: http://localhost:4201
Backend:  http://localhost:3000/api/health
```

## Base de datos

El backend usa PostgreSQL mediante Prisma. La conexion local esta en:

```txt
backend/.env
```

Base actual:

```txt
DB_MARWEE_ERP
```
