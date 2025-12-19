# 📝 Task Manager - Client

Interfaz de usuario moderna para la gestión de tareas basada en metodologías ágiles (Kanban). Construida con un enfoque en rendimiento, tipado fuerte y escalabilidad.

## 🎨 Vista Previa

El dashboard presenta un tablero Kanban con columnas de estado (Pendiente, En Proceso, Completado) y una interfaz limpia impulsada por Tailwind CSS.

## 🛠️ Stack Tecnológico

- **Framework:** [Vite](https://vitejs.dev/) + [React 18](https://reactjs.org/)
- **Lenguaje:** [TypeScript](https://www.typescriptlang.org/)
- **Estilos:** [Tailwind CSS](https://tailwindcss.com/)
- **Cliente HTTP:** [Axios](https://axios-http.com/) con patrón Wrapper.
- **Enrutado:** [React Router Dom v6](https://reactrouter.com/)

## 🏗️ Arquitectura del Proyecto

Se implementó una arquitectura por capas para facilitar el mantenimiento:

- **`api/`**: Wrapper de Axios para centralizar la configuración de red y deconstrucción de respuestas.
- **`services/`**: Capa de abstracción de lógica de negocio que interactúa con el API client.
- **`guards/`**: Protección de rutas (Auth Guards) para manejar sesiones privadas.
- **`context/`**: Estado global de autenticación.
- **`components/`**: Componentes atómicos y de layout (Navbar, Sections, TaskCard).

## 🚀 Instalación y Uso

1.  **Clonar el repositorio:**

    ```bash
    git clone [https://github.com/odavid10/tm-frontend.git](https://github.com/odavid10/tm-frontend.git)
    cd task-manager-frontend
    ```

2.  **Instalar dependencias:**

    ```bash
    npm install
    ```

3.  **Configurar variables de entorno:**
    Crea un archivo `.env` en la raíz con la URL de tu API:

    ```env
    VITE_API_BASE_URL=http://localhost:3000/api
    ```

4.  **Ejecutar en desarrollo:**

    ```bash
    npm run dev
    ```

5.  **Construir para producción:**
    ```bash
    npm run build
    ```

## 🔐 Protección de Rutas

La aplicación cuenta con un sistema de seguridad que verifica la existencia de un token JWT en el `localStorage`. Si un usuario intenta acceder al `/dashboard` sin sesión, es redirigido automáticamente al `/login`.

## 📦 Scripts Disponibles

- `npm run dev`: Inicia el servidor de desarrollo de Vite.
- `npm run build`: Genera los archivos optimizados en la carpeta `dist/`.
- `npm run lint`: Ejecuta ESLint para asegurar la calidad del código.
