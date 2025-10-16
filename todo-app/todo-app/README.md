# TODO App - Sistema de Gestión de Tareas

## Descripción
Aplicación simple para gestionar tareas (CRUD) construida con Node.js (Express), PostgreSQL, y frontend estático servido por Nginx.

## Arquitectura
- db: PostgreSQL
- backend: API REST (Express) escuchando en el puerto 3000
- frontend: HTML/CSS/JS servido por Nginx en el puerto 80 (expuesto en 8080)

## Cómo ejecutar
1. Clonar el repositorio
2. Ejecutar: `docker-compose build`
3. Levantar servicios: `docker-compose up -d`
4. Abrir: `http://localhost:8080`

## Comandos útiles
- `docker-compose build`
- `docker-compose up -d`
- `docker-compose logs -f`
- `docker-compose down -v`

## Estructura del proyecto
```
/backend
  /src
  Dockerfile
/frontend
  /dist
  Dockerfile
docker-compose.yml
README.md
```

## API Endpoints
GET /tasks -> 200
POST /tasks {title} -> 201
PUT /tasks/:id {completed} -> 200
DELETE /tasks/:id -> 204

## Autores
- Estudiante 1: Nombre Apellido
- Estudiante 2: Nombre Apellido