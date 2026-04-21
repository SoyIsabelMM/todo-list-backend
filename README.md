# Todo List Backend — API REST

API REST para gestión de tareas desarrollada con Node.js y Express. Permite crear, listar, actualizar y eliminar tareas almacenadas en memoria.

## Instalación

```bash
npm install
```

## Ejecución

```bash
npm start
```

El servidor quedará disponible en `http://localhost:3000`.

---

## Endpoints

### GET /tasks — Listar todas las tareas

```bash
curl http://localhost:3000/tasks
```

**Respuesta (200):**

```json
{
  "message": "Tareas obtenidas correctamente.",
  "tasks": [
    {
      "id": 1,
      "title": "Comprar leche",
      "description": "Ir al supermercado",
      "completed": false
    },
    {
      "id": 2,
      "title": "Estudiar Node.js",
      "description": "Repasar módulos de Express",
      "completed": true
    }
  ]
}
```

---

### GET /tasks/:id — Obtener una tarea por ID

```bash
curl http://localhost:3000/tasks/1
```

**Respuesta (200):**

```json
{
  "message": "Tarea obtenida correctamente.",
  "task": {
    "id": 1,
    "title": "Comprar leche",
    "description": "Ir al supermercado",
    "completed": false
  }
}
```

**Error — tarea no encontrada (404):**

```json
{ "message": "Tarea con id 99 no encontrada." }
```

---

### POST /tasks — Crear una nueva tarea

```bash
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Leer un libro", "description": "Leer 20 páginas antes de dormir", "completed": false}'
```

**Respuesta (201):**

```json
{
  "message": "Tarea creada correctamente.",
  "task": {
    "id": 4,
    "title": "Leer un libro",
    "description": "Leer 20 páginas antes de dormir",
    "completed": false
  }
}
```

**Error — campos inválidos (400):**

```json
{
  "message": "El campo \"completed\" es requerido y debe ser un booleano (true/false)."
}
```

---

### PUT /tasks/:id — Actualizar una tarea

```bash
curl -X PUT http://localhost:3000/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{"title": "Comprar leche y pan", "description": "Ir al supermercado", "completed": true}'
```

**Respuesta (200):**

```json
{
  "message": "Tarea actualizada correctamente.",
  "task": {
    "id": 1,
    "title": "Comprar leche y pan",
    "description": "Ir al supermercado",
    "completed": true
  }
}
```

---

### DELETE /tasks/:id — Eliminar una tarea

```bash
curl -X DELETE http://localhost:3000/tasks/1
```

**Respuesta (200):**

```json
{
  "message": "Tarea eliminada correctamente.",
  "task": {
    "id": 1,
    "title": "Comprar leche",
    "description": "Ir al supermercado",
    "completed": false
  }
}
```

---

## Estructura del proyecto

```
├── index.js     → Configuración del servidor Express
├── routes.js    → Definición de rutas y lógica de cada endpoint
├── data.js      → Arreglo de tareas en memoria (fuente de datos)
└── package.json → Dependencias y scripts del proyecto
```

## Schema de una tarea

| Campo       | Tipo    | Requerido | Descripción                |
| ----------- | ------- | --------- | -------------------------- |
| id          | number  | Auto      | Asignado automáticamente   |
| title       | string  | Sí        | Título de la tarea         |
| description | string  | Sí        | Descripción detallada      |
| completed   | boolean | Sí        | Estado (true = completada) |

## Códigos HTTP utilizados

| Código | Significado                        |
| ------ | ---------------------------------- |
| 200    | Operación exitosa                  |
| 201    | Tarea creada exitosamente          |
| 400    | Datos inválidos o campos faltantes |
| 404    | Tarea no encontrada                |
