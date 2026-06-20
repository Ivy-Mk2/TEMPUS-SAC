# TEMPUS SAC — Sistema de Gestión de Empleados

Aplicación web fullstack para la gestión de empleados de la empresa TEMPUS SAC. Permite listar y registrar empleados a través de una interfaz web conectada a una API REST.

---

## Estructura del proyecto

```
TEMPUS SAC/
├── Frontend/   # Aplicación React
└── Backend/    # API REST con Spring Boot
```

---

## Backend

- **Framework:** Spring Boot 2.7.18
- **Lenguaje:** Java 11
- **Base de datos:** H2 en memoria (`jdbc:h2:mem:tempusdb`)
- **Puerto:** `8081`
- **Persistencia:** Spring Data JPA (`create-drop` — los datos se pierden al reiniciar)

### Modelo: `Empleado`

| Campo      | Tipo   | Restricciones          |
|------------|--------|------------------------|
| `id`       | Long   | PK, autoincremental    |
| `nombres`  | String | NOT NULL               |
| `apellidos`| String | NOT NULL               |
| `correo`   | String | NOT NULL, UNIQUE       |
| `area`     | String | NOT NULL               |

### Endpoints disponibles

| Método | Ruta                     | Descripción                  |
|--------|--------------------------|------------------------------|
| GET    | `/api/empleados`         | Lista todos los empleados    |
| POST   | `/api/empleados`         | Crea un nuevo empleado       |
| GET    | `/api/empleados/{id}`    | Obtiene un empleado por ID   |

La consola H2 está disponible en `http://localhost:8081/h2-console`.

### Levantar el backend

```bash
cd Backend
./mvnw spring-boot:run
```

---

## Frontend

- **Framework:** React 18
- **Bundler:** Create React App (react-scripts 5)
- **Puerto:** `3000` (por defecto)
- **Proxy:** `http://localhost:8081`

### Funcionalidades actuales

- Listado de empleados en tabla (ID, Nombres, Apellidos, Correo, Área)
- Botón para recargar la lista desde la API
- Estados de carga y error manejados en la UI

### Levantar el frontend

```bash
cd Frontend
npm install
npm start
```

---

## Requisitos

- Java 11+
- Node.js 16+ / npm
- Maven (o usar el wrapper `mvnw` incluido)

---

## Estado actual

- El backend expone los endpoints `GET` y `POST` de empleados.
- El frontend consume `GET /api/empleados` y muestra la lista.
- La base de datos es en memoria: los datos no persisten entre reinicios del servidor.
- No hay autenticación implementada.
