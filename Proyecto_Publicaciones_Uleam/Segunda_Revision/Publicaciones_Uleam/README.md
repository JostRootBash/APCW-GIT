# Publicaciones Científicas ULEAM

Aplicación Vue.js 3 para gestionar y visualizar la producción científica institucional de la ULEAM.

Migrada desde el prototipo HTML/JS de `Primera_Revision` hacia Vue + Vue Router + Vite, con persistencia local en el navegador.

## Requisitos

- Node.js 22.18+ o 24.12+

## Cómo ejecutar

```sh
npm install
npm run dev
```

Abrir la URL que muestre Vite (normalmente `http://localhost:5173`).

## Acceso rápido

- **Modo demostración**: botón en la pantalla de login (entra sin registrarte).
- **Registro**: correo institucional `@uleam.edu.ec` o `@live.uleam.edu.ec`.

## Funcionalidades

- Login / registro con validaciones
- Dashboard de producción científica
- CRUD de publicaciones (crear, editar, ver, eliminar)
- Explorar artículos e investigadores
- Directorio de investigadores
- Reportes con filtros y exportación CSV
- Perfil y preferencias de cuenta
- Datos de demostración en `localStorage`

## Scripts

| Comando        | Descripción              |
| -------------- | ------------------------ |
| `npm run dev`  | Servidor de desarrollo   |
| `npm run build`| Build de producción      |
| `npm run preview` | Vista previa del build |

## Estructura

```
src/
  components/   # Badge, gráficos, toast
  data/         # Datos semilla
  layouts/      # Layout con sidebar
  stores/       # Estado + localStorage
  utils/        # Formato y validaciones
  views/        # Pantallas de la app
  router/       # Rutas y guard de sesión
```
