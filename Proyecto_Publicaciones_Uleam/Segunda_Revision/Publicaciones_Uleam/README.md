# Publicaciones Científicas ULEAM

Aplicación web desarrollada con **Vue.js 3 + Vite + Vue Router** para gestionar, revisar y visualizar la producción científica institucional de la **Universidad Laica Eloy Alfaro de Manabí (ULEAM – Manta, Ecuador)**.

Migrada desde el prototipo HTML/JS de `Primera_Revision` hacia Vue 3 con persistencia local en el navegador (`localStorage`), datasets en formato **JSON** y validaciones completas en **JavaScript**.

## Requisitos

- Node.js 22.18+ o 24.11+

## Cómo ejecutar

```sh
npm install
npm run dev
```

Abrir la URL que muestre Vite (normalmente `http://localhost:5173`).

## Acceso rápido

- **Modo demostración**: botones en la pantalla de login para **Administrador** y **Docente**.
- **Registro**: cédula ecuatoriana válida y correo institucional `@uleam.edu.ec` o `@live.uleam.edu.ec`.

## Funcionalidades principales

- **Autenticación y registro** con validaciones JS por campo (cédula ecuatoriana, correo institucional, contraseña fuerte).
- **Dashboard dinámico** con KPIs y gráfico de barras por año basado en los registros reales.
- **CRUD de publicaciones** con validación de fechas, DOI, palabras clave y archivo PDF local.
- **Flujo de revisión editorial** (Aprobada, En revisión, Observada con justificación obligatoria).
- **Explorar y Directorio de investigadores** (con gestión para Administrador y sincronización de perfil).
- **Reportes** con filtros persistentes por periodo/área y exportación a **CSV** y **JSON**.
- **Detalle bibliográfico** con copia de cita **APA** y exportación individual en **JSON**.
- **Respaldo JSON** (exportar, importar y restaurar datos semilla) en `Cuenta`.
- **Configuración lista para hosting gratuito** (`vercel.json`, `netlify.toml`, `public/_redirects`).

## Documentación completa

Consulta el documento técnico y funcional completo del proyecto en [`DOCUMENTACION.md`](./DOCUMENTACION.md).

## Scripts

| Comando           | Descripción              |
| ----------------- | ------------------------ |
| `npm run dev`     | Servidor de desarrollo   |
| `npm run build`   | Build de producción      |
| `npm run preview` | Vista previa del build   |
| `npm run format`  | Formateo con Prettier    |

## Estructura

```text
public/
  _redirects        # Regla SPA para Netlify
src/
  components/       # Badge, gráficos, panel de revisión, toast
  data/             # Datasets en JSON (catalogos, publicaciones, investigadores) + seed.js
  layouts/          # Layout responsivo con sidebar
  router/           # Rutas y guards de sesión/rol
  stores/           # Estado reactivo + localStorage + respaldo JSON
  utils/            # Validadores JS, formato y permisos por rol
  views/            # Vistas de la aplicación
```
