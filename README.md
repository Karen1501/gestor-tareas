Task Manager App – Angular + Firebase

Gestor de tareas con autenticación, CRUD completo, filtros dinámicos y Firestore.

Características principales

1.  Autenticación con Firebase

Registro con email y contraseña

Inicio de sesión

Logout con modal de confirmación

Protección de rutas

Redirección automática si el usuario ya está autenticado

2.  Dashboard / Listado de Tareas

Incluye:

Header con:

Nombre de la app

Correo del usuario autenticado

Botón de logout (con confirmación)

Filtros:

Filtrar por estado: Todas, Creada, En Proceso, Terminada, Cancelada

Filtrar por prioridad: Todas, Baja, Media, Alta

Placeholder personalizado: “Filtrar por estado / prioridad”

Cards de Tarea:

Cada tarjeta muestra:

Título

Descripción truncada

Estado (badge con color)

Prioridad (badge)

Fecha de vencimiento

Indicador de tarea vencida

Botones:

Cambiar estado (solo si la tarea lo permite)

Eliminar tarea

Diseño:

Distribución en grid responsivo

Cards cuadradas, fondo gris claro

Truncado de texto con line-clamp

3.  Crear Tarea

Formulario reactivo con validaciones:

Campo Validación
Título 3–100 caracteres
Descripción 10–100 caracteres
Fecha de vencimiento No puede ser fecha pasada
Prioridad Obligatoria

El campo fecha deshabilita días pasados
Los inputs no permiten escribir más caracteres del máximo
Botones: Crear tarea y Cancelar

4.  Modal de Modificación de Estado

Reglas implementadas:

Estado actual Puede cambiar a
Creada En Proceso / Cancelada
En Proceso Terminada / Cancelada
Terminada No se puede modificar
Cancelada No se puede modificar
Vencida No se puede modificar

El modal incluye:

Título

Estado actual (badge)

Fecha de vencimiento

Advertencia si la tarea está vencida

Selector de nuevo estado

Botones Confirmar / Cancelar

Mensaje “No se puede modificar esta tarea” cuando aplica

5.  Modal de Eliminación

Mensaje de confirmación

Botones: Cancelar / Eliminar

Estilos consistentes con el modal de estado

Estructura del Proyecto
src/
├─ app/
│ ├─ auth/ → Login / Register
│ ├─ guards/ → AuthGuard
│ ├─ services/ → AuthService, TaskService
│ ├─ pages/
│ │ ├─ dashboard/
│ │ ├─ create-task/
│ │ ├─ login/
│ │ ├─ register/
│ │ └─ ...
│ ├─ components/
│ │ ├─ task-card/
│ │ ├─ status-modal/
│ │ ├─ delete-modal/
│ │ └─ logout-modal/
│ ├─ models/
│ │ └─ task.model.ts
│ └─ app.routes.ts
├─ environments/
│ ├─ environment.ts (no se sube)
│ ├─ environment.prod.ts (no se sube)
│ └─ environment.example.ts ✔ versión pública

🔧 Instalación

Requisitos:

Node >= 18

Angular CLI >= 17

Tener una cuenta de Firebase

1️ Instalar dependencias
npm install

2 Configurar Firebase

Crear archivo:
src/environments/environment.ts

export const environment = {
firebase: {
apiKey: "YOUR_API_KEY",
authDomain: "YOUR_AUTH_DOMAIN",
projectId: "YOUR_PROJECT_ID",
storageBucket: "YOUR_STORAGE_BUCKET",
messagingSenderId: "YOUR_SENDER_ID",
appId: "YOUR_APP_ID"
},
production: false
};

Y también:

src/environments/environment.prod.ts con los mismos valores.

Ejecutar el proyecto
ng serve -o

Firebase configurado

El proyecto usa:

Firebase Authentication

Firestore Database

Reglas basadas en usuario actual

Colección:

users/{uid}/tasks

Protección de Rutas

Usa AuthGuard:

Si no estás autenticado → redirige a login

Si ya estás logueado → evita acceder a login/register

UI / UX

Estilos puros con CSS (sin frameworks)

Responsivo
