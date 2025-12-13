# 📊 Propuesta de Diseño: Dashboard y Base de Datos

Para continuar con el **Curso Antigravity**, necesitamos definir qué vamos a gestionar en nuestra aplicación. Aquí presento 3 propuestas para el **CRUD Principal** y la estructura del Dashboard.

## 🎯 Opción A: Gestor de Proyectos (Project Manager)
*Ideal para portafolios de desarrolladores.*
*   **Entidad Principal:** `Project` (Proyecto).
*   **Funcionalidad:** Crear proyectos, asignar estados (En progreso, Completado), subir imagen de portada (URL), tecnologías usadas.
*   **Relación:** Un Usuario tiene muchos Proyectos.

## 🎯 Opción B: Gestor de Tareas (Task Tracker Avanzado)
*Clásico pero efectivo para aprender lógica.*
*   **Entidad Principal:** `Task` (Tarea).
*   **Funcionalidad:** Tareas con prioridad (Alta, Media, Baja), fecha límite, etiquetas (tags).
*   **Relación:** Un Usuario tiene muchas Tareas.

## 🎯 Opción C: Plataforma de Cursos (Mini LMS)
*Meta-referencia al curso mismo.*
*   **Entidad Principal:** `Course` (Curso).
*   **Funcionalidad:** Crear cursos, descripción, duración, nivel (Básico, Intermedio).
*   **Relación:** Un Usuario (Instructor) crea Cursos.

---

## 🏗️ Estructura de Base de Datos (Propuesta para Opción A - Proyectos)

Si elegimos la **Opción A (Proyectos)**, que es la más visual y completa para un portafolio, esta sería la estructura:

### Tabla: `User` (Ya existe)
*   `id`, `email`, `password`, `name`

### Tabla: `Project` (Nueva)
| Campo         | Tipo     | Descripción                            |
| :------------ | :------- | :------------------------------------- |
| `id`          | UUID     | Identificador único                    |
| `title`       | String   | Título del proyecto                    |
| `description` | String   | Descripción breve                      |
| `imageUrl`    | String?  | URL de la imagen de portada            |
| `status`      | Enum     | `PLANNING`, `IN_PROGRESS`, `COMPLETED` |
| `userId`      | UUID     | Dueño del proyecto (Relación)          |
| `createdAt`   | DateTime | Fecha de creación                      |

---

## 🖥️ Diseño del Dashboard (Frontend)

Independientemente de la opción, el Dashboard tendrá estas secciones:

1.  **Header (Navbar):**
    *   Saludo al usuario (`Hola, {name}`).
    *   Botón de Cerrar Sesión.
    *   Avatar o iniciales.

2.  **Stats Cards (Tarjetas de Estadísticas):**
    *   Total de Proyectos.
    *   Proyectos Completados.
    *   Proyectos en Progreso.

3.  **Action Bar:**
    *   Buscador (Search input).
    *   Filtros (por estado).
    *   **Botón Principal:** "+ Nuevo Proyecto" (Abre un Modal).

4.  **Grid de Contenido:**
    *   Tarjetas visuales (Cards) con la imagen del proyecto, título y badge de estado.
    *   Botones de acción en cada tarjeta: **Editar** y **Eliminar**.

---

### ¿Qué opinas?
¿Nos vamos por la **Opción A (Gestor de Proyectos)** o prefieres otra temática?
