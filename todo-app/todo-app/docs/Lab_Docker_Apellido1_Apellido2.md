
TODO App - Documento Técnico
============================

1. Arquitectura
----------------
La arquitectura consiste en 3 servicios: db (Postgres), backend (Node.js + Express) y frontend (Nginx + HTML/JS). El backend se comunica con la DB usando el hostname `db` definido por docker-compose.

2. Dockerfiles
--------------
**Backend Dockerfile** (node:18-alpine) - optimizaciones: copiar package.json e instalar dependencias antes de copiar el código para aprovechar la cache de capas.
```
FROM node:18-alpine
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm install --production
COPY . .
EXPOSE 3000
CMD [ "node", "src/index.js" ]
```
**Frontend Dockerfile** (nginx:alpine) - copia los archivos estáticos a la ruta de nginx.

3. Docker Compose
-----------------
Archivo `docker-compose.yml` con servicios db, backend y frontend. Se declara un volumen nombrado `pgdata` para persistencia de datos de Postgres y un healthcheck para asegurar que la base de datos esté lista antes de iniciar el backend.

4. Estrategia Git
-----------------
Usar ramas `main`, `feature/backend`, `feature/frontend`. Commits con Conventional Commits (`feat:`, `fix:`...)

5. Volúmenes y Persistencia
---------------------------
Se usa `pgdata` (volumen nombrado). Si se eliminan contenedores sin eliminar el volumen, los datos persisten. Para borrar datos: `docker-compose down -v`

6. Pruebas y Validación
-----------------------
Levantar los servicios, crear tareas desde frontend y reiniciar contenedores para comprobar persistencia. Ejecutar `docker-compose ps` y `docker-compose logs -f` para revisar.
