# 🚀 Curso Antigravity: Desarrollo Full Stack & Experiencia Premium

¡Bienvenido al **Curso Antigravity**! 🌌

Una experiencia educativa diseñada para desafiar los estándares. En este curso, no solo escribimos código; construimos una **arquitectura completa** y una **experiencia de usuario inmersiva**.

Este proyecto es un **Gestor de Proyectos Full Stack** que simula un entorno de producción real. Hemos creado una aplicación completa (CRUD) con autenticación robusta, diseñada bajo principios de estética moderna (Glassmorphism) y buenas prácticas de ingeniería de software.

## ✨ Características Implementadas

### 🎨 Frontend (Experiencia de Usuario)
Una interfaz construida para deleitar, no solo para funcionar.
*   **Estética Premium:** Diseño **Glassmorphism** moderno con fondos animados y gradientes vibrantes.
*   **React + TypeScript:** Componentes tipados, reutilizables y seguros.
*   **Gestión de Estado:** Context API para manejar la sesión del usuario globalmente.
*   **Animaciones:** Transiciones suaves y micro-interacciones con **Framer Motion**.
*   **Dashboard Interactivo:** Listado de proyectos, buscador en tiempo real y modales animados.

### ⚙️ Backend (Lógica y Seguridad)
Un servidor sólido y escalable.
*   **Arquitectura MVC:** Separación clara de Modelos, Vistas (Rutas/Controladores) y Servicios.
*   **Seguridad Robusta:** Autenticación con **JWT (JSON Web Tokens)** y contraseñas hasheadas con **Bcrypt**.
*   **Validación de Datos:** Esquemas estrictos con **Zod** para asegurar la integridad de la información.
*   **Middleware:** Protección de rutas para asegurar que solo usuarios autenticados accedan a sus datos.

### 🗄️ Base de Datos
*   **PostgreSQL:** Base de datos relacional potente y fiable.
*   **Prisma ORM:** Modelado de datos declarativo y migraciones seguras.
*   **Relaciones:** Sistema de usuarios y proyectos vinculados (1:N).

## 🛠️ Stack Tecnológico

Utilizamos las herramientas más demandadas por el mercado actual:

| Área              | Tecnología                                                                                                    | Descripción                 |
| :---------------- | :------------------------------------------------------------------------------------------------------------ | :-------------------------- |
| **Frontend**      | ![React](https://img.shields.io/badge/React-20232A?style=flat&logo=react&logoColor=61DAFB)                    | Biblioteca de UI            |
| **Lenguaje**      | ![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat&logo=typescript&logoColor=white)      | Superset tipado de JS       |
| **Estilos**       | ![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat&logo=tailwind-css&logoColor=white) | Framework de utilidad-first |
| **Backend**       | ![NodeJS](https://img.shields.io/badge/Node.js-43853D?style=flat&logo=node.js&logoColor=white)                | Entorno de ejecución        |
| **ORM**           | ![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=flat&logo=prisma&logoColor=white)                  | Mapeo Objeto-Relacional     |
| **Base de Datos** | ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=flat&logo=postgresql&logoColor=white)      | RDBMS Avanzado              |

## 🚀 Instalación y Uso

1.  **Clonar el repositorio:**
    ```bash
    git clone https://github.com/AdrianC1530/Curso_Antigravity.git
    cd Curso_Antigravity
    ```

2.  **Configurar Backend:**
    ```bash
    cd backend
    npm install
    # Configurar .env con DATABASE_URL y JWT_SECRET
    npx prisma migrate dev
    npx ts-node prisma/seed.ts # (Opcional) Cargar datos de prueba
    npm run dev
    ```

3.  **Configurar Frontend:**
    ```bash
    cd frontend
    npm install
    npm run dev
    ```

4.  **¡Listo!** Visita `http://localhost:5173` y disfruta de la experiencia.

---

## 👤 Autor

Hecho con ❤️, ☕ y mucha gravedad por **Adrian Carrillo** en colaboración con **Antigravity AI**.

© 2025 Curso Antigravity. Todos los derechos reservados.
