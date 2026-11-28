# Proyecto Orquestado con Docker

Este repositorio contiene la arquitectura completa empaquetada en contenedores con Docker y Docker Compose:

- **Base de Datos (`db`)**: MySQL 8.0 con volumen persistente (`mysql_data`).
- **Backend (`backend`)**: Django + Django REST Framework + MySQLClient.
- **Frontend (`frontend`)**: React + Vite conectado a la API de Django.

---

## 🚀 Requisitos

- Docker
- Docker Compose v2+

---

## ⚙️ Configuración y Ejecución

1. Configurar las variables de entorno:
   ```bash
   cp .env.example .env
   ```

2. Construir y levantar todos los contenedores:
   ```bash
   docker compose up --build
   ```
   *(O en segundo plano: `docker compose up -d --build`)*

3. Acceder a los servicios:
   - **Frontend:** [http://localhost:5173](http://localhost:5173)
   - **Backend API:** [http://localhost:8000/api/](http://localhost:8000/api/)
   - **Panel Admin:** [http://localhost:8000/admin/](http://localhost:8000/admin/)

---

## 🛑 Detener Contenedores

Para apagar los contenedores conservando los datos de la base de datos:
```bash
docker compose down
```

*(Nota: No uses `-v` a menos que quieras borrar el volumen de datos persistentes de MySQL).*
# Resultado
