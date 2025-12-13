# 📘 Guía Maestra: Curso Antigravity Full Stack

Este documento detalla el plan de acción paso a paso para construir nuestro sistema Full Stack. Utilizaremos esta guía para mantener el rumbo y asegurar que cubrimos todos los conceptos clave de ingeniería de software de nivel medio.

---

## Phase 1: Arquitectura y Fundamentos 🏗️

Antes de escribir código, definimos los cimientos sólidos de nuestra aplicación.

### 1.1. Estructura del Proyecto
*   **Organización:** Estilo Monorepo con separación clara de responsabilidades.
    *   `/backend`: Lógica del servidor, API y base de datos.
    *   `/frontend`: Interfaz de usuario (Cliente React).
*   **Patrón de Diseño:** **MVC (Modelo-Vista-Controlador)** en el backend para mantener el código organizado y escalable.
*   **Control de Versiones:** Git con commits semánticos en español.

### 1.2. Base de Datos & ORM
*   **Motor:** PostgreSQL.
*   **ORM (Object-Relational Mapping):** **Prisma**. Usaremos Prisma para definir nuestros modelos de datos, realizar migraciones y consultas de manera segura y tipada.
*   **Modelado:** Definición de esquemas para Usuarios y nuestra entidad principal del CRUD.

---

## Phase 2: Backend Engineering (Node.js & Express) ⚙️

Construiremos una API RESTful robusta bajo la arquitectura MVC.

### 2.1. Configuración del Servidor
*   Inicialización de proyecto Node.js con **TypeScript**.
*   Setup de Express y configuración de Prisma Client.

### 2.2. Autenticación y Seguridad
*   **Modelos (Prisma):** Definición de la tabla `User`.
*   **Controladores (Auth):** Lógica de Registro (Hashing con bcrypt) y Login (JWT).
*   **Rutas:** Endpoints de autenticación.

### 2.3. Desarrollo del CRUD (Entidad Principal)
*   **Modelo:** Definición del esquema en `schema.prisma`.
*   **Controladores:** Implementación de las operaciones CRUD (Create, Read, Update, Delete).
*   **Validación:** Asegurar la integridad de los datos entrantes.

---

## Phase 3: Frontend Development (React + Tailwind) 🎨

Crearemos una experiencia de usuario fluida y moderna.

### 3.1. Setup Moderno
*   Inicialización con **Vite** (React + TypeScript).
*   Instalación y configuración de **Tailwind CSS**.
*   Estructura alineada al backend (servicios que consumen la API).

### 3.2. Sistema de Diseño (UI)
*   Diseño responsivo y estético.
*   Componentes reutilizables.
*   Feedback visual para el usuario (Toast notifications, loaders).

### 3.3. Integración
*   Consumo de la API mediante `fetch` o `axios`.
*   Manejo de estado global (Context o Zustand) para la sesión del usuario.

---

## Phase 4: Integración Final y Despliegue 🚀

*   Pruebas manuales de flujo completo.
*   Refactorización y limpieza de código.
*   Conclusiones del curso.

---

> **Nota:** Esta guía es nuestra brújula. Nos enfocaremos en la calidad del código y en entender el *porqué* de cada decisión técnica.
