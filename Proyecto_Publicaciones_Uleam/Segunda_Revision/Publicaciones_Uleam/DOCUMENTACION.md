# Documento del Trabajo Autónomo — Segundo Parcial

---

## 1. Portada

<div align="center">

### UNIVERSIDAD LAICA ELOY ALFARO DE MANABÍ (ULEAM)
**Manta – Manabí – Ecuador**

---

**Asignatura:** Aplicaciones para el Cliente Web  
**Proyecto Autónomo:** Segundo Parcial  
**Tema:** Software Web de Gestión de Publicaciones Científicas para la ULEAM  

**Estudiante / Autor:** Jostin Paul Romero Ponce  
**Ciudad y País:** Manta, Manabí, Ecuador  
**Año Lectivo:** 2026  

</div>

---

## 2. Descripción del negocio o tema elegido

La **Universidad Laica Eloy Alfaro de Manabí (ULEAM)**, ubicada en la ciudad de Manta, provincia de Manabí, Ecuador, impulsa continuamente la producción científica y tecnológica de sus docentes, investigadores y estudiantes a través de sus distintas facultades (entre ellas FCVT, FCS y FTH) y áreas del conocimiento (Tecnología, Salud, Educación y Ambiente).

Dentro de la dinámica académica universitaria, la gestión de artículos y contribuciones científicas abarca múltiples etapas: el registro de propuestas por parte de autores (estudiantes o docentes), la validación de metadatos bibliográficos (título, autores, resumen, palabras clave, revista, fecha de publicación, código DOI y referencia del documento PDF), la revisión editorial por parte de un administrador o coordinador científico, la emisión de observaciones para corrección, la aprobación final y la consolidación de indicadores institucionales.

Cuando este proceso se gestiona de forma manual o mediante documentos dispersos, se dificulta el seguimiento del estado de cada artículo, la trazabilidad de correcciones y la consulta centralizada de investigadores y producción científica por año o área. Por ello, se eligió desarrollar un **Software Web de Gestión de Publicaciones Científicas para la ULEAM**, concebido como una aplicación web moderna del lado del cliente que digitaliza, valida y centraliza todo el flujo editorial y de divulgación académica universitaria.

---

## 3. Propósito del sistema web

### 3.1 Objetivo General
Desarrollar una aplicación web del lado del cliente que permita registrar, validar, revisar, consultar y reportar las publicaciones científicas de la comunidad universitaria de la ULEAM (Manta, Ecuador), garantizando integridad de datos mediante validaciones en JavaScript, persistencia local en el navegador y soporte de intercambio en formato semiestructurado JSON.

### 3.2 Objetivos Específicos
1. **Estandarizar el registro y control de publicaciones científicas** mediante formularios validados en JavaScript (título, autores, resumen, palabras clave, fecha, DOI, archivo PDF local y ORCID).
2. **Implementar un flujo de revisión editorial basado en roles** (**Estudiante**, **Docente** y **Administrador**), diferenciando permisos de creación, corrección, eliminación y aprobación/observación.
3. **Garantizar la persistencia local de la información** en todas las interfaces de registro, edición, revisión, perfil y directorio utilizando `localStorage`, cookies y archivos JSON.
4. **Proveer herramientas de análisis, búsqueda y exportación** de la producción científica mediante filtros combinados, gráficos comparativos, citas APA y descarga de reportes en formatos **CSV** y **JSON**.

---

## 4. Requerimientos funcionales y no funcionales

### 4.1 Requerimientos Funcionales (RF)

| Código | Requerimiento | Descripción detallada |
| --- | --- | --- |
| **RF-01** | Autenticación y acceso demo | El sistema permite iniciar sesión con correo institucional ULEAM (`@uleam.edu.ec` o `@live.uleam.edu.ec`) y contraseña, incluye la opción de recordar sesión (cookie) y botones de acceso rápido en modo demostración (**Administrador** y **Docente**). |
| **RF-02** | Registro de usuarios | El sistema permite el registro de nuevos **Estudiantes** y **Docentes** validando nombres, apellidos, cédula ecuatoriana de 10 dígitos, facultad, área, correo institucional, contraseña segura y aceptación de términos, incorporándolos automáticamente al directorio de investigadores. |
| **RF-03** | Panel de inicio (Dashboard) | El sistema muestra métricas resumidas según el rol (total institucional o mis publicaciones, investigadores, pendientes y aprobadas), envíos recientes y un gráfico de barras dinámico por año calculado desde los datos almacenados. |
| **RF-04** | Gestión de publicaciones (CRUD) | Los usuarios autenticados pueden crear nuevas publicaciones (estado inicial `En revisión`), editar sus publicaciones pendientes u observadas, visualizar el detalle y eliminar publicaciones no aprobadas (el Administrador puede gestionar cualquier registro). |
| **RF-05** | Flujo de revisión editorial | El **Administrador** puede cambiar el estado de cualquier publicación a `Aprobada`, `En revisión` u `Observada`, exigiendo una justificación escrita de al menos 10 caracteres al observar un artículo. Al corregir una publicación observada, el autor la reenvía automáticamente a `En revisión`. |
| **RF-06** | Catálogo y búsqueda avanzada | El sistema permite consultar publicaciones mediante búsqueda por título, autor o DOI, además de filtros combinados por año, área de investigación y pestañas de estado con contadores en tiempo real. |
| **RF-07** | Exploración de la comunidad | El sistema ofrece una vista de descubrimiento para consultar artículos aprobados y perfiles de investigadores filtrables por área y texto, con pestañas de vista (`Todos`, `Artículos`, `Investigadores`). |
| **RF-08** | Directorio y gestión de investigadores | El sistema lista los investigadores con filtros por facultad, estado y búsqueda; el Administrador puede registrar nuevos investigadores, editar sus datos y alternar su estado (`Activo` / `Inactivo`). |
| **RF-09** | Reportes estadísticos y exportación | El Administrador puede filtrar publicaciones por rango de años y área (guardando los últimos filtros), visualizar métricas, distribución porcentual, gráfico por año, tabla resumen y exportar los resultados en **CSV** y **JSON**. |
| **RF-10** | Detalle bibliográfico y cita APA | La vista de detalle muestra la ficha completa de la publicación, permite copiar la referencia bibliográfica en formato **APA** y descargar la ficha individual en formato **JSON**. |
| **RF-11** | Configuración de cuenta y respaldo JSON | Todo usuario autenticado puede editar su perfil personal y académico (ORCID, título académico, biografía) y sus preferencias locales de visibilidad, además de exportar e importar respaldos completos en **JSON** y restaurar los datos base. |

### 4.2 Requerimientos No Funcionales (RNF)

| Código | Categoría | Descripción |
| --- | --- | --- |
| **RNF-01** | Arquitectura cliente | Aplicación SPA (*Single Page Application*) desarrollada con **Vue.js 3**, **Vite** y **Vue Router**, con carga diferida (*lazy loading*) de rutas. |
| **RNF-02** | Usabilidad y diseño responsivo | Interfaz limpia con paleta institucional ULEAM, barra lateral colapsable en dispositivos móviles, retroalimentación inmediata mediante notificaciones *toast* y mensajes de error en línea junto a cada campo. |
| **RNF-03** | Seguridad y control de acceso | Protección de rutas mediante *navigation guards* (`requiresAuth`, `requiresAdmin`, `guest`) y validación de permisos de edición, eliminación y revisión por rol y propietario. |
| **RNF-04** | Integridad de datos | Validación exhaustiva en JavaScript en el 100 % de los formularios (cédula ecuatoriana con algoritmo módulo 10, correo ULEAM, contraseña fuerte, DOI, ORCID, rango de fechas y tamaño/tipo de PDF ≤ 20 MB). |
| **RNF-05** | Portabilidad y persistencia | Persistencia local autónoma sin dependencia de servidor backend mediante `localStorage`, `cookies` e intercambio de datos en formato estándar **JSON**. |

---

## 5. Herramientas y tecnologías de programación (framework, librerías, etc.) y almacenamiento de datos utilizado

### 5.1 Stack tecnológico
- **Framework JavaScript:** **Vue.js 3** (`^3.5.42`) con *Composition API* (`<script setup>`) y reactividad nativa (`reactive`, `ref`, `computed`, `watch`).
- **Librería de Enrutamiento:** **Vue Router** (`^5.3.1`) con historial HTML5 (`createWebHistory`), protección de rutas por autenticación/rol y actualización dinámica del título de pestaña.
- **Empaquetador y Entorno de Desarrollo:** **Vite** (`^8.2.2`), **`@vitejs/plugin-vue`** (`^6.0.8`) y **`vite-plugin-vue-devtools`** (`^8.2.1`).
- **Formateo de Código:** **Prettier** (`3.9.6`).
- **Lenguajes base:** **JavaScript (ES Modules)**, **HTML5** y **CSS3** (variables CSS, Grid, Flexbox y *media queries* responsivas).
- **Formato Semiestructurado (JSON):**
  - `src/data/catalogos.json`: catálogos institucionales (áreas, facultades, estados, roles y usuarios demo).
  - `src/data/publicaciones.json`: conjunto inicial de publicaciones científicas de la ULEAM.
  - `src/data/investigadores.json`: directorio inicial de investigadores.
  - Serialización y deserialización mediante `JSON.stringify()` y `JSON.parse()`, además de exportación/importación directa de archivos `.json`.

### 5.2 Almacenamiento de datos utilizado (lado del cliente)
El sistema implementa un store reactivo centralizado en `src/stores/uleam.js` que persiste automáticamente cada operación del usuario en `localStorage` (prefijo `uleam_`) y gestiona una cookie de sesión de demostración:

| Medio / Clave | Estructura | Propósito |
| --- | --- | --- |
| `localStorage["uleam_publicaciones"]` | Arreglo de objetos JSON | Almacena publicaciones científicas, metadatos bibliográficos, estado editorial, propietario y observaciones. |
| `localStorage["uleam_investigadores"]` | Arreglo de objetos JSON | Almacena el directorio de investigadores (nombre, correo, facultad, área, publicaciones, estado, ORCID, título). |
| `localStorage["uleam_usuarios"]` | Arreglo de objetos JSON | Almacena cuentas registradas localmente desde `RegisterView` y sus actualizaciones desde `CuentaView`. |
| `localStorage["uleam_sesion"]` | Objeto JSON o `null` | Mantiene la sesión activa del usuario autenticado (normal, demo Docente o demo Administrador). |
| `localStorage["uleam_preferencias"]` | Objeto JSON | Guarda las preferencias locales de cuenta (notificaciones, resumen y visibilidad en el directorio institucional). |
| `localStorage["uleam_report_filters"]` | Objeto JSON | Persiste el último rango de años y área seleccionados en la pantalla de Reportes. |
| `localStorage["uleam_data_version"]` | Número entero | Controla la inicialización y migración incremental desde los archivos JSON semilla. |
| `document.cookie ("uleam_recordar")` | Cookie (`max-age=604800`) | Registra la preferencia de recordar sesión por 7 días en el inicio de sesión. |

---

## 6. Código fuente completo

- **Repositorio GitHub (privado):** https://github.com/JostRootBash/APCW-GIT.git
- **Carpeta del proyecto dentro del repositorio:** `Proyecto_Publicaciones_Uleam/Segunda_Revision/Publicaciones_Uleam`

A continuación se presenta el código fuente completo de todos los archivos que conforman la aplicación **Publicaciones_Uleam**:

### Archivo: `package.json`

```json
{
  "name": "publicaciones-uleam",
  "version": "0.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "format": "prettier --write --experimental-cli src/"
  },
  "dependencies": {
    "vue": "^3.5.42",
    "vue-router": "^5.3.1"
  },
  "devDependencies": {
    "@vitejs/plugin-vue": "^6.0.8",
    "prettier": "3.9.6",
    "vite": "^8.2.2",
    "vite-plugin-vue-devtools": "^8.2.1"
  },
  "engines": {
    "node": "^22.18.0 || >=24.11.0"
  }
}
```

### Archivo: `index.html`

```html
<!DOCTYPE html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" href="/favicon.ico" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta
      name="description"
      content="Sistema de Gestión de Publicaciones Científicas – ULEAM"
    />
    <title>Publicaciones Científicas | ULEAM</title>
  </head>
  <body>
    <div id="app"></div>
    <script type="module" src="/src/main.js"></script>
  </body>
</html>
```

### Archivo: `vite.config.js`

```js
import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

// https://vite.dev/config/
export default defineConfig({
  base: process.env.VITE_BASE_PATH || '/',
  plugins: [vue(), vueDevTools()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
```

### Archivo: `src/main.js`

```js
import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

createApp(App).use(router).mount('#app')
```

### Archivo: `src/App.vue`

```vue
<script setup>
import { RouterView } from 'vue-router'
import ToastHost from '@/components/ToastHost.vue'
</script>

<template>
  <RouterView />
  <ToastHost />
</template>
```

### Archivo: `src/router/index.js`

```js
import { createRouter, createWebHistory } from 'vue-router'
import { useUleamStore } from '@/stores/uleam'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'login',
      component: () => import('../views/LoginView.vue'),
      meta: { guest: true, title: 'Iniciar sesión' },
    },
    {
      path: '/registro',
      name: 'registro',
      component: () => import('../views/RegisterView.vue'),
      meta: { guest: true, title: 'Registro' },
    },
    {
      path: '/inicio',
      name: 'inicio',
      component: () => import('../views/InicioView.vue'),
      meta: { requiresAuth: true, title: 'Inicio' },
    },
    {
      path: '/mis-publicaciones',
      name: 'mis-publicaciones',
      component: () => import('../views/MisPublicacionesView.vue'),
      meta: { requiresAuth: true, title: 'Mis publicaciones' },
    },
    {
      path: '/publicaciones',
      name: 'publicaciones',
      component: () => import('../views/PublicacionesView.vue'),
      meta: { requiresAuth: true, title: 'Publicaciones' },
    },
    {
      path: '/nueva-publicacion',
      name: 'nueva-publicacion',
      component: () => import('../views/NuevaPublicacionView.vue'),
      meta: { requiresAuth: true, title: 'Nueva publicación' },
    },
    {
      path: '/editar/:id',
      name: 'editar-publicacion',
      component: () => import('../views/NuevaPublicacionView.vue'),
      meta: { requiresAuth: true, title: 'Editar publicación' },
    },
    {
      path: '/detalle/:id',
      name: 'detalle',
      component: () => import('../views/DetalleView.vue'),
      meta: { requiresAuth: true, title: 'Detalle' },
    },
    {
      path: '/explorar',
      name: 'explorar',
      component: () => import('../views/ExplorarView.vue'),
      meta: { requiresAuth: true, title: 'Explorar' },
    },
    {
      path: '/investigadores',
      name: 'investigadores',
      component: () => import('../views/InvestigadoresView.vue'),
      meta: { requiresAuth: true, title: 'Investigadores' },
    },
    {
      path: '/reportes',
      name: 'reportes',
      component: () => import('../views/ReportesView.vue'),
      meta: { requiresAuth: true, requiresAdmin: true, title: 'Reportes' },
    },
    {
      path: '/cuenta',
      name: 'cuenta',
      component: () => import('../views/CuentaView.vue'),
      meta: { requiresAuth: true, title: 'Cuenta' },
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/',
    },
  ],
})

router.beforeEach((to) => {
  const { isAuthenticated, isAdmin } = useUleamStore()

  if (to.meta.requiresAuth && !isAuthenticated.value) {
    return { name: 'login' }
  }

  if (to.meta.requiresAdmin && !isAdmin.value) {
    return { name: 'inicio' }
  }

  if (to.meta.guest && isAuthenticated.value && to.name !== 'registro') {
    return { name: 'inicio' }
  }

  document.title = `${to.meta.title || 'ULEAM'} | Publicaciones ULEAM`
  return true
})

export default router
```

### Archivo: `src/data/catalogos.json`

```json
{
  "areas": ["Tecnología", "Salud", "Educación", "Ambiente"],
  "facultades": ["FCVT", "FCS", "FTH", "Otra"],
  "estadosPublicacion": ["Aprobada", "En revisión", "Observada"],
  "roles": ["Estudiante", "Docente", "Administrador"],
  "demoAdmin": {
    "nombres": "María",
    "apellidos": "Cedeño",
    "correo": "maria.cedeno@uleam.edu.ec",
    "facultad": "FCVT",
    "area": "Tecnología",
    "vinculacion": "Administrador",
    "rol": "Administrador",
    "tituloAcademico": "PhD. en Ciencias de la Computación",
    "orcid": "0000-0002-1825-0097",
    "bio": "Coordinadora de evaluación editorial y repositorio científico de la FCVT - ULEAM."
  },
  "demoDocente": {
    "nombres": "Luis",
    "apellidos": "Zambrano",
    "correo": "luis.zambrano@uleam.edu.ec",
    "facultad": "FCS",
    "area": "Salud",
    "vinculacion": "Docente",
    "rol": "Docente",
    "tituloAcademico": "Mgtr. en Salud Pública",
    "orcid": "0000-0001-5109-3700",
    "bio": "Docente investigador en salud comunitaria de comunidades costeras de Manabí."
  }
}
```

### Archivo: `src/data/publicaciones.json`

```json
[
  {
    "id": "PUB-2025-040",
    "titulo": "Inteligencia artificial para el aprendizaje universitario",
    "autores": "María Cedeño",
    "area": "Tecnología",
    "fecha": "2025-11-18",
    "estado": "Aprobada",
    "doi": "10.5281/zenodo.2025040",
    "resumen": "Investigación académica desarrollada en la comunidad universitaria ULEAM sobre modelos adaptativos aplicados a entornos virtuales de aprendizaje.",
    "palabras": "inteligencia artificial; universidad; aprendizaje",
    "revista": "Revista Científica de Innovación",
    "archivo": "ia_aprendizaje_uleam.pdf",
    "propietario": "maria.cedeno@uleam.edu.ec",
    "observacion": "",
    "revisadoPor": "maria.cedeno@uleam.edu.ec",
    "fechaRevision": "2025-11-20"
  },
  {
    "id": "PUB-2025-039",
    "titulo": "Salud preventiva en comunidades costeras de Manabí",
    "autores": "Luis Zambrano",
    "area": "Salud",
    "fecha": "2025-11-12",
    "estado": "En revisión",
    "doi": "",
    "resumen": "Estudio epidemiológico descriptivo sobre estrategias de atención primaria y prevención sanitaria en parroquias costeras del cantón Manta.",
    "palabras": "salud preventiva; Manabí; comunidades costeras",
    "revista": "Revista Científica de Innovación",
    "archivo": "",
    "propietario": "luis.zambrano@uleam.edu.ec",
    "observacion": "",
    "revisadoPor": "",
    "fechaRevision": ""
  },
  {
    "id": "PUB-2025-038",
    "titulo": "Estrategias de inclusión en la educación superior",
    "autores": "Ana Moreira",
    "area": "Educación",
    "fecha": "2025-11-05",
    "estado": "Aprobada",
    "doi": "10.5281/zenodo.2025038",
    "resumen": "Análisis de metodologías activas y accesibilidad curricular implementadas en carreras de grado de la Universidad Laica Eloy Alfaro de Manabí.",
    "palabras": "inclusión; educación superior; pedagogía",
    "revista": "Revista Científica de Innovación",
    "archivo": "estrategias_inclusion_uleam.pdf",
    "propietario": "ana.moreira@uleam.edu.ec",
    "observacion": "",
    "revisadoPor": "maria.cedeno@uleam.edu.ec",
    "fechaRevision": "2025-11-08"
  },
  {
    "id": "PUB-2025-037",
    "titulo": "Calidad del agua en ecosistemas marino-costeros",
    "autores": "Carlos Vera",
    "area": "Ambiente",
    "fecha": "2025-10-28",
    "estado": "Observada",
    "doi": "",
    "resumen": "Evaluación fisicoquímica y microbiológica de muestras de agua superficial en zonas estuarinas y playas de Manta durante el periodo 2025.",
    "palabras": "calidad del agua; ecosistemas costeros; ambiente",
    "revista": "Revista Científica de Innovación",
    "archivo": "",
    "propietario": "carlos.vera@uleam.edu.ec",
    "observacion": "El resumen es demasiado general. Amplíe la metodología, agregue resultados preliminares y cite al menos tres referencias actualizadas.",
    "revisadoPor": "maria.cedeno@uleam.edu.ec",
    "fechaRevision": "2025-11-02"
  },
  {
    "id": "PUB-2025-036",
    "titulo": "Transformación digital de las pequeñas empresas",
    "autores": "Pedro Mera",
    "area": "Tecnología",
    "fecha": "2025-10-20",
    "estado": "Aprobada",
    "doi": "10.5281/zenodo.2025036",
    "resumen": "Diagnóstico del nivel de adopción tecnológica, comercio electrónico y automatización operativa en pymes comerciales de la provincia de Manabí.",
    "palabras": "transformación digital; pymes; tecnología",
    "revista": "Revista Científica de Innovación",
    "archivo": "transformacion_digital_pymes.pdf",
    "propietario": "pedro.mera@uleam.edu.ec",
    "observacion": "",
    "revisadoPor": "maria.cedeno@uleam.edu.ec",
    "fechaRevision": "2025-10-25"
  },
  {
    "id": "PUB-2025-035",
    "titulo": "Nutrición y bienestar en estudiantes universitarios",
    "autores": "Elena Delgado",
    "area": "Salud",
    "fecha": "2025-10-14",
    "estado": "Aprobada",
    "doi": "",
    "resumen": "Estudio transversal sobre hábitos alimentarios, actividad física y rendimiento académico en estudiantes de ciencias de la salud de la ULEAM.",
    "palabras": "nutrición; bienestar; universitarios",
    "revista": "Revista Científica de Innovación",
    "archivo": "",
    "propietario": "elena.delgado@uleam.edu.ec",
    "observacion": "",
    "revisadoPor": "maria.cedeno@uleam.edu.ec",
    "fechaRevision": "2025-10-18"
  },
  {
    "id": "PUB-2025-034",
    "titulo": "Uso de laboratorios virtuales en formación técnica",
    "autores": "Luis Zambrano",
    "area": "Tecnología",
    "fecha": "2025-10-08",
    "estado": "Observada",
    "doi": "",
    "resumen": "Propuesta de implementación de laboratorios virtuales para fortalecer la práctica académica en carreras técnicas de la ULEAM.",
    "palabras": "laboratorios; educación; tecnología",
    "revista": "Revista Científica de Innovación",
    "archivo": "",
    "propietario": "luis.zambrano@uleam.edu.ec",
    "observacion": "Falta adjuntar el PDF completo y aclarar la muestra de estudiantes utilizada en la experiencia piloto.",
    "revisadoPor": "maria.cedeno@uleam.edu.ec",
    "fechaRevision": "2025-10-12"
  },
  {
    "id": "PUB-2024-021",
    "titulo": "Analítica de datos para la retención estudiantil en carreras TIC",
    "autores": "María Cedeño; Pedro Mera",
    "area": "Tecnología",
    "fecha": "2024-09-15",
    "estado": "Aprobada",
    "doi": "10.5281/zenodo.2024021",
    "resumen": "Aplicación de algoritmos de clasificación supervisada para identificar factores tempranos de deserción universitaria en la Facultad de Ciencias de la Vida y Tecnologías.",
    "palabras": "analítica de datos; retención estudiantil; TIC",
    "revista": "Revista Tecnológica ESPOL",
    "archivo": "analitica_retencion_uleam.pdf",
    "propietario": "maria.cedeno@uleam.edu.ec",
    "observacion": "",
    "revisadoPor": "maria.cedeno@uleam.edu.ec",
    "fechaRevision": "2024-09-22"
  },
  {
    "id": "PUB-2023-014",
    "titulo": "Gestión sostenible de residuos sólidos en puertos pesqueros de Manabí",
    "autores": "Carlos Vera",
    "area": "Ambiente",
    "fecha": "2023-07-10",
    "estado": "Aprobada",
    "doi": "10.5281/zenodo.2023014",
    "resumen": "Modelo de economía circular orientado a la clasificación, valorización y reducción de desechos orgánicos e industriales en terminales pesqueras artesanales.",
    "palabras": "sostenibilidad; residuos sólidos; economía circular",
    "revista": "Revista Ambiente y Desarrollo",
    "archivo": "gestion_residuos_manabi.pdf",
    "propietario": "carlos.vera@uleam.edu.ec",
    "observacion": "",
    "revisadoPor": "maria.cedeno@uleam.edu.ec",
    "fechaRevision": "2023-07-18"
  },
  {
    "id": "PUB-2022-009",
    "titulo": "Competencias digitales docentes en la postpandemia en Manta",
    "autores": "Ana Moreira",
    "area": "Educación",
    "fecha": "2022-11-03",
    "estado": "Aprobada",
    "doi": "10.5281/zenodo.2022009",
    "resumen": "Evaluación diagnóstica de competencias tecnopedagógicas en docentes universitarios tras la transición hacia modalidades híbridas de enseñanza.",
    "palabras": "competencias digitales; docencia; educación híbrida",
    "revista": "Revista Educación Superior Manabí",
    "archivo": "competencias_digitales_manta.pdf",
    "propietario": "ana.moreira@uleam.edu.ec",
    "observacion": "",
    "revisadoPor": "maria.cedeno@uleam.edu.ec",
    "fechaRevision": "2022-11-11"
  }
]
```

### Archivo: `src/data/investigadores.json`

```json
[
  {
    "nombre": "María Cedeño",
    "facultad": "FCVT",
    "area": "Tecnología",
    "publicaciones": 12,
    "estado": "Activo",
    "correo": "maria.cedeno@uleam.edu.ec",
    "orcid": "0000-0002-1825-0097",
    "tituloAcademico": "PhD. en Ciencias de la Computación"
  },
  {
    "nombre": "Luis Zambrano",
    "facultad": "FCS",
    "area": "Salud",
    "publicaciones": 10,
    "estado": "Activo",
    "correo": "luis.zambrano@uleam.edu.ec",
    "orcid": "0000-0001-5109-3700",
    "tituloAcademico": "Mgtr. en Salud Pública"
  },
  {
    "nombre": "Ana Moreira",
    "facultad": "FTH",
    "area": "Educación",
    "publicaciones": 9,
    "estado": "Activo",
    "correo": "ana.moreira@uleam.edu.ec",
    "orcid": "0000-0003-2410-8812",
    "tituloAcademico": "PhD. en Ciencias de la Educación"
  },
  {
    "nombre": "Carlos Vera",
    "facultad": "FCVT",
    "area": "Ambiente",
    "publicaciones": 8,
    "estado": "Activo",
    "correo": "carlos.vera@uleam.edu.ec",
    "orcid": "0000-0002-7741-529X",
    "tituloAcademico": "Mgtr. en Gestión Ambiental"
  },
  {
    "nombre": "Pedro Mera",
    "facultad": "FCVT",
    "area": "Tecnología",
    "publicaciones": 7,
    "estado": "Activo",
    "correo": "pedro.mera@uleam.edu.ec",
    "orcid": "",
    "tituloAcademico": "Ing. en Tecnologías de la Información"
  },
  {
    "nombre": "Elena Delgado",
    "facultad": "FCS",
    "area": "Salud",
    "publicaciones": 6,
    "estado": "Inactivo",
    "correo": "elena.delgado@uleam.edu.ec",
    "orcid": "",
    "tituloAcademico": "Mgtr. en Nutrición Clínica"
  }
]
```

### Archivo: `src/data/seed.js`

```js
import catalogos from './catalogos.json'
import publicaciones from './publicaciones.json'
import investigadores from './investigadores.json'

export const SEED_PUBLICATIONS = publicaciones
export const SEED_RESEARCHERS = investigadores

export const AREAS = catalogos.areas
export const FACULTADES = catalogos.facultades
export const ESTADOS_PUB = catalogos.estadosPublicacion
export const ROLES = catalogos.roles

export const DEMO_ADMIN = catalogos.demoAdmin
export const DEMO_DOCENTE = catalogos.demoDocente
```

### Archivo: `src/stores/uleam.js`

```js
import { computed, reactive } from 'vue'
import {
  AREAS,
  DEMO_ADMIN,
  DEMO_DOCENTE,
  ESTADOS_PUB,
  FACULTADES,
  SEED_PUBLICATIONS,
  SEED_RESEARCHERS,
} from '@/data/seed'
import { normalizeRol } from '@/utils/roles'
import { todayISO } from '@/utils/format'

const PREFIX = 'uleam_'
const DATA_VERSION = 3

function load(key, fallback) {
  try {
    const raw = localStorage.getItem(PREFIX + key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function save(key, value) {
  localStorage.setItem(PREFIX + key, JSON.stringify(value))
}

function normalizePublicacion(p) {
  return {
    observacion: '',
    propietario: '',
    revisadoPor: '',
    fechaRevision: '',
    revista: '',
    doi: '',
    archivo: '',
    ...p,
  }
}

function normalizeInvestigador(r) {
  return {
    orcid: '',
    tituloAcademico: '',
    publicaciones: 0,
    estado: 'Activo',
    ...r,
  }
}

function ensureData() {
  const version = load('data_version', 1)
  const storedPubs = load('publicaciones', null)

  if (!Array.isArray(storedPubs)) {
    save('publicaciones', SEED_PUBLICATIONS.map(normalizePublicacion))
  } else if (version < DATA_VERSION) {
    const existingIds = new Set(storedPubs.map((p) => p.id))
    const merged = [
      ...storedPubs.map(normalizePublicacion),
      ...SEED_PUBLICATIONS.filter((p) => !existingIds.has(p.id)).map(normalizePublicacion),
    ]
    save('publicaciones', merged)
  }

  const storedRes = load('investigadores', null)
  if (!Array.isArray(storedRes)) {
    save('investigadores', SEED_RESEARCHERS.map(normalizeInvestigador))
  } else if (version < DATA_VERSION) {
    const byEmail = new Map(SEED_RESEARCHERS.map((r) => [r.correo, r]))
    const mergedRes = storedRes.map((r) =>
      normalizeInvestigador({ ...(byEmail.get(r.correo) || {}), ...r }),
    )
    save('investigadores', mergedRes)
  }

  if (version < DATA_VERSION) {
    save('data_version', DATA_VERSION)
  }
}

ensureData()

const state = reactive({
  publicaciones: load('publicaciones', SEED_PUBLICATIONS).map(normalizePublicacion),
  investigadores: load('investigadores', SEED_RESEARCHERS).map(normalizeInvestigador),
  usuarios: load('usuarios', []),
  sesion: load('sesion', null),
  preferencias: load('preferencias', {
    notificaciones: true,
    visible: true,
    resumen: false,
  }),
  reportFilters: load('report_filters', { from: '2021', to: String(new Date().getFullYear()), area: '' }),
  toastMessage: '',
  toastTimer: null,
})

if (state.sesion) {
  state.sesion = {
    ...state.sesion,
    rol: normalizeRol(state.sesion),
  }
}

function persistPublicaciones() {
  save('publicaciones', state.publicaciones)
}

function persistInvestigadores() {
  save('investigadores', state.investigadores)
}

function persistUsuarios() {
  save('usuarios', state.usuarios)
}

function persistSesion() {
  save('sesion', state.sesion)
}

function persistPreferencias() {
  save('preferencias', state.preferencias)
}

function persistReportFilters() {
  save('report_filters', state.reportFilters)
}

export function useUleamStore() {
  const isAuthenticated = computed(() => Boolean(state.sesion))
  const isAdmin = computed(() => normalizeRol(state.sesion) === 'Administrador')
  const rolActual = computed(() => normalizeRol(state.sesion))

  const misPublicaciones = computed(() => {
    const correo = state.sesion?.correo
    if (!correo) return []
    return state.publicaciones.filter((p) => p.propietario === correo)
  })

  function showToast(mensaje) {
    state.toastMessage = mensaje
    if (state.toastTimer) clearTimeout(state.toastTimer)
    state.toastTimer = setTimeout(() => {
      state.toastMessage = ''
      state.toastTimer = null
    }, 3200)
  }

  function setSesion(usuario) {
    state.sesion = {
      ...usuario,
      rol: normalizeRol(usuario),
      vinculacion: usuario.vinculacion || normalizeRol(usuario),
    }
    persistSesion()
  }

  function login(correo, password, recordar = false) {
    const email = correo.trim().toLowerCase()
    const usuario = state.usuarios.find((u) => u.correo === email && u.password === password)
    if (!usuario) {
      showToast('Correo o contraseña incorrectos. Regístrate o utiliza el modo demostración.')
      return false
    }
    const { password: _, ...datos } = usuario
    setSesion(datos)
    if (recordar) {
      document.cookie = 'uleam_recordar=1;max-age=604800;path=/;SameSite=Lax'
    } else {
      document.cookie = 'uleam_recordar=;max-age=0;path=/'
    }
    return true
  }

  function loginDemo(tipo = 'admin') {
    setSesion(tipo === 'docente' ? DEMO_DOCENTE : DEMO_ADMIN)
  }

  function upsertResearcherFromUser(usuario, visible = true) {
    if (!usuario?.correo) return
    const correo = usuario.correo.trim().toLowerCase()
    const nombre = `${usuario.nombres || ''} ${usuario.apellidos || ''}`.trim() || correo
    const index = state.investigadores.findIndex((r) => r.correo === correo)

    if (index >= 0) {
      state.investigadores[index] = normalizeInvestigador({
        ...state.investigadores[index],
        nombre,
        facultad: usuario.facultad || state.investigadores[index].facultad,
        area: usuario.area || state.investigadores[index].area,
        orcid: usuario.orcid ?? state.investigadores[index].orcid,
        tituloAcademico: usuario.tituloAcademico ?? state.investigadores[index].tituloAcademico,
        estado: visible ? 'Activo' : 'Inactivo',
      })
    } else if (visible) {
      state.investigadores.unshift(
        normalizeInvestigador({
          nombre,
          facultad: usuario.facultad || 'FCVT',
          area: usuario.area || 'Tecnología',
          publicaciones: state.publicaciones.filter((p) => p.propietario === correo).length,
          estado: 'Activo',
          correo,
          orcid: usuario.orcid || '',
          tituloAcademico: usuario.tituloAcademico || '',
        }),
      )
    }
    persistInvestigadores()
  }

  function register(datos) {
    const correo = datos.correo.trim().toLowerCase()
    if (state.usuarios.some((u) => u.correo === correo)) {
      showToast('Ese correo ya está registrado.')
      return false
    }

    const rol = normalizeRol({ vinculacion: datos.vinculacion, rol: datos.rol })
    if (rol === 'Administrador') {
      showToast('El rol Administrador no se registra aquí. Usa el modo demostración.')
      return false
    }

    const nuevo = {
      ...datos,
      nombres: datos.nombres.trim(),
      apellidos: datos.apellidos.trim(),
      cedula: datos.cedula.trim(),
      correo,
      rol,
      vinculacion: datos.vinculacion || rol,
    }
    delete nuevo.confirmar
    delete nuevo.terminos

    state.usuarios.push(nuevo)
    persistUsuarios()
    upsertResearcherFromUser(nuevo, true)
    showToast('Cuenta creada. Ahora inicia sesión.')
    return true
  }

  function logout() {
    state.sesion = null
    persistSesion()
    document.cookie = 'uleam_recordar=;max-age=0;path=/'
  }

  function updateSesion(datos) {
    const actualizada = {
      ...state.sesion,
      ...datos,
      rol: normalizeRol({ ...state.sesion, ...datos }),
    }
    state.sesion = actualizada
    persistSesion()

    // Sincronizar también en el registro local de usuarios para mantener cambios tras cerrar sesión
    const userIndex = state.usuarios.findIndex((u) => u.correo === actualizada.correo)
    if (userIndex >= 0) {
      state.usuarios[userIndex] = {
        ...state.usuarios[userIndex],
        ...datos,
      }
      persistUsuarios()
    }
  }

  function updatePreferencias(prefs) {
    state.preferencias = { ...prefs }
    persistPreferencias()
    if (state.sesion) {
      upsertResearcherFromUser(state.sesion, Boolean(prefs.visible))
    }
  }

  function updateReportFilters(filters) {
    state.reportFilters = { ...filters }
    persistReportFilters()
  }

  function getPublicacion(id) {
    return state.publicaciones.find((p) => p.id === id) || null
  }

  function savePublicacion(datos, idExistente = null) {
    if (idExistente) {
      const index = state.publicaciones.findIndex((p) => p.id === idExistente)
      if (index < 0) return

      const actual = state.publicaciones[index]
      const actualizado = {
        ...actual,
        ...datos,
        id: actual.id,
        propietario: actual.propietario || state.sesion?.correo || '',
      }

      // Docente/estudiante no cambian el flujo administrativo; al corregir vuelve a revisión.
      if (!isAdmin.value) {
        actualizado.estado =
          actual.estado === 'Observada' || actual.estado === 'En revisión'
            ? 'En revisión'
            : actual.estado
        actualizado.observacion = actual.observacion || ''
        actualizado.revisadoPor = actual.revisadoPor || ''
        actualizado.fechaRevision = actual.fechaRevision || ''
      }

      state.publicaciones[index] = normalizePublicacion(actualizado)
    } else {
      const propietario = state.sesion?.correo || ''
      const nueva = normalizePublicacion({
        ...datos,
        estado: 'En revisión',
        propietario,
        observacion: '',
        revisadoPor: '',
        fechaRevision: '',
      })
      state.publicaciones.unshift(nueva)

      const resIndex = state.investigadores.findIndex((r) => r.correo === propietario)
      if (resIndex >= 0) {
        state.investigadores[resIndex] = {
          ...state.investigadores[resIndex],
          publicaciones: Number(state.investigadores[resIndex].publicaciones || 0) + 1,
        }
        persistInvestigadores()
      }
    }

    persistPublicaciones()
    showToast('Publicación guardada correctamente')
  }

  function revisarPublicacion(id, { estado, observacion = '' }) {
    if (!isAdmin.value) {
      showToast('Solo el administrador puede revisar publicaciones.')
      return false
    }

    if (!ESTADOS_PUB.includes(estado)) {
      showToast('Estado de revisión no válido.')
      return false
    }

    if (estado === 'Observada' && String(observacion).trim().length < 10) {
      showToast('Debes indicar una justificación de al menos 10 caracteres.')
      return false
    }

    const index = state.publicaciones.findIndex((p) => p.id === id)
    if (index < 0) {
      showToast('Publicación no encontrada.')
      return false
    }

    state.publicaciones[index] = {
      ...state.publicaciones[index],
      estado,
      observacion: estado === 'Observada' ? String(observacion).trim() : '',
      revisadoPor: state.sesion?.correo || '',
      fechaRevision: todayISO(),
    }
    persistPublicaciones()
    showToast(`Estado actualizado a «${estado}»`)
    return true
  }

  function deletePublicacion(id) {
    state.publicaciones = state.publicaciones.filter((p) => p.id !== id)
    persistPublicaciones()
    showToast('Publicación eliminada')
  }

  function saveInvestigador(datos, correoOriginal = null) {
    if (!isAdmin.value) {
      showToast('Solo el administrador puede gestionar el directorio de investigadores.')
      return false
    }
    const correo = datos.correo.trim().toLowerCase()
    const targetCorreo = correoOriginal ? correoOriginal.trim().toLowerCase() : correo
    const existingIdx = state.investigadores.findIndex((r) => r.correo === targetCorreo)

    if (!correoOriginal && existingIdx >= 0) {
      showToast('Ya existe un investigador registrado con ese correo institucional.')
      return false
    }

    const payload = normalizeInvestigador({
      nombre: datos.nombre.trim(),
      correo,
      facultad: FACULTADES.includes(datos.facultad) ? datos.facultad : 'FCVT',
      area: AREAS.includes(datos.area) ? datos.area : 'Tecnología',
      publicaciones: Number(datos.publicaciones || 0),
      estado: datos.estado === 'Inactivo' ? 'Inactivo' : 'Activo',
      orcid: (datos.orcid || '').trim(),
      tituloAcademico: (datos.tituloAcademico || '').trim(),
    })

    if (existingIdx >= 0) {
      state.investigadores[existingIdx] = payload
    } else {
      state.investigadores.unshift(payload)
    }

    persistInvestigadores()
    showToast(correoOriginal ? 'Investigador actualizado' : 'Investigador registrado correctamente')
    return true
  }

  function toggleInvestigadorEstado(correo) {
    if (!isAdmin.value) {
      showToast('Solo el administrador puede cambiar el estado del investigador.')
      return false
    }
    const index = state.investigadores.findIndex((r) => r.correo === correo)
    if (index < 0) return false
    const nuevoEstado = state.investigadores[index].estado === 'Activo' ? 'Inactivo' : 'Activo'
    state.investigadores[index] = {
      ...state.investigadores[index],
      estado: nuevoEstado,
    }
    persistInvestigadores()
    showToast(`Investigador marcado como ${nuevoEstado}`)
    return true
  }

  function exportRepositoryJson() {
    return JSON.stringify(
      {
        sistema: 'Publicaciones Científicas ULEAM',
        version: DATA_VERSION,
        exportadoEn: new Date().toISOString(),
        publicaciones: state.publicaciones,
        investigadores: state.investigadores,
      },
      null,
      2,
    )
  }

  function importRepositoryJson(rawText) {
    try {
      const parsed = JSON.parse(rawText)
      const pubs = Array.isArray(parsed) ? parsed : parsed?.publicaciones
      if (!Array.isArray(pubs) || !pubs.length) {
        showToast('El archivo JSON no contiene un arreglo válido de publicaciones.')
        return false
      }

      const validPubs = pubs.filter(
        (p) =>
          p &&
          typeof p.id === 'string' &&
          typeof p.titulo === 'string' &&
          typeof p.autores === 'string' &&
          typeof p.fecha === 'string',
      )

      if (!validPubs.length) {
        showToast('Las publicaciones del archivo JSON no cumplen con la estructura esperada.')
        return false
      }

      state.publicaciones = validPubs.map((p) =>
        normalizePublicacion({
          ...p,
          area: AREAS.includes(p.area) ? p.area : 'Tecnología',
          estado: ESTADOS_PUB.includes(p.estado) ? p.estado : 'En revisión',
        }),
      )
      persistPublicaciones()

      if (Array.isArray(parsed?.investigadores) && parsed.investigadores.length) {
        const validRes = parsed.investigadores.filter(
          (r) => r && typeof r.nombre === 'string' && typeof r.correo === 'string',
        )
        if (validRes.length) {
          state.investigadores = validRes.map(normalizeInvestigador)
          persistInvestigadores()
        }
      }

      showToast(`Datos JSON importados (${state.publicaciones.length} publicaciones).`)
      return true
    } catch {
      showToast('Archivo JSON inválido. Verifica su formato.')
      return false
    }
  }

  function resetDemoData() {
    state.publicaciones = SEED_PUBLICATIONS.map(normalizePublicacion)
    state.investigadores = SEED_RESEARCHERS.map(normalizeInvestigador)
    persistPublicaciones()
    persistInvestigadores()
    save('data_version', DATA_VERSION)
    showToast('Datos semilla JSON restaurados correctamente.')
  }

  return {
    state,
    isAuthenticated,
    isAdmin,
    rolActual,
    misPublicaciones,
    showToast,
    login,
    loginDemo,
    register,
    logout,
    updateSesion,
    updatePreferencias,
    updateReportFilters,
    getPublicacion,
    savePublicacion,
    revisarPublicacion,
    deletePublicacion,
    saveInvestigador,
    toggleInvestigadorEstado,
    exportRepositoryJson,
    importRepositoryJson,
    resetDemoData,
  }
}
```

### Archivo: `src/utils/validators.js`

```js
function currentTodayISO() {
  return new Date().toLocaleDateString('en-CA')
}

export function cleanText(value) {
  return String(value ?? '').trim()
}

export function isRequired(value, minLength = 1) {
  return cleanText(value).length >= minLength
}

export function isValidPersonName(value) {
  const text = cleanText(value)
  if (text.length < 2 || text.length > 80) return false
  return /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ' -]+$/.test(text)
}

export function isValidEcuadorianCedula(cedula) {
  const digits = cleanText(cedula)
  if (!/^\d{10}$/.test(digits)) return false

  const provincia = Number(digits.slice(0, 2))
  if (!((provincia >= 1 && provincia <= 24) || provincia === 30)) return false

  const tercerDigito = Number(digits[2])
  if (tercerDigito >= 6) return false

  const coeficientes = [2, 1, 2, 1, 2, 1, 2, 1, 2]
  let suma = 0
  for (let i = 0; i < 9; i += 1) {
    let valor = Number(digits[i]) * coeficientes[i]
    if (valor >= 10) valor -= 9
    suma += valor
  }
  const verificador = (10 - (suma % 10)) % 10
  return verificador === Number(digits[9])
}

export function isValidUleamEmail(correo) {
  return /^[^\s@]+@(live\.)?uleam\.edu\.ec$/i.test(cleanText(correo))
}

export function isValidPassword(password) {
  return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(String(password ?? ''))
}

export function isValidDoi(doi) {
  const value = cleanText(doi)
  if (!value) return true
  return /^10\.\d{4,9}\/\S+$/.test(value)
}

export function isValidOrcid(orcid) {
  const value = cleanText(orcid)
  if (!value) return true
  return /^\d{4}-\d{4}-\d{4}-\d{3}[\dX]$/.test(value)
}

export function isValidPublicationDate(fecha) {
  const value = cleanText(fecha)
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const parsed = new Date(`${value}T00:00:00`)
  if (Number.isNaN(parsed.getTime())) return false
  const [y, m, d] = value.split('-').map(Number)
  if (parsed.getFullYear() !== y || parsed.getMonth() + 1 !== m || parsed.getDate() !== d) {
    return false
  }
  return y >= 1990 && value <= currentTodayISO()
}

export function isValidKeywords(palabras) {
  const items = cleanText(palabras)
    .split(/[;,]/)
    .map((s) => s.trim())
    .filter(Boolean)
  return items.length >= 2 && items.every((item) => item.length >= 2)
}

export function isValidPdfFile(file) {
  if (!file) return true
  const isPdf = file.name.toLowerCase().endsWith('.pdf') || file.type === 'application/pdf'
  return isPdf && file.size > 0 && file.size <= 20 * 1048576
}
```

### Archivo: `src/utils/format.js`

```js
export { isValidDoi, isValidPassword, isValidUleamEmail } from './validators.js'

export function formatDate(fecha) {
  if (!fecha) return 'Sin fecha'
  const partes = String(fecha).split('-')
  return partes.length === 3 ? `${partes[2]}/${partes[1]}/${partes[0]}` : fecha
}

export function statusClass(estado) {
  if (estado === 'En revisión') return 'revision'
  if (estado === 'Observada' || estado === 'Inactivo') return 'observada'
  return ''
}

export function initials(nombres = '', apellidos = '') {
  return `${nombres?.[0] || ''}${apellidos?.[0] || ''}`.toUpperCase() || 'U'
}

export function todayISO() {
  return new Date().toLocaleDateString('en-CA')
}
```

### Archivo: `src/utils/roles.js`

```js
export function normalizeRol(usuario) {
  if (!usuario) return 'Estudiante'
  if (usuario.rol) return usuario.rol

  const vinculo = String(usuario.vinculacion || '').toLowerCase()
  if (vinculo.includes('admin')) return 'Administrador'
  if (vinculo.includes('docente') || vinculo.includes('investigador')) return 'Docente'
  return 'Estudiante'
}

export function isAdminUser(usuario) {
  return normalizeRol(usuario) === 'Administrador'
}

export function isOwner(publicacion, usuario) {
  if (!publicacion || !usuario?.correo) return false
  return publicacion.propietario === usuario.correo
}

export function canEditPublicacion(publicacion, usuario) {
  if (!usuario || !publicacion) return false
  if (isAdminUser(usuario)) return true
  if (!isOwner(publicacion, usuario)) return false
  return publicacion.estado === 'En revisión' || publicacion.estado === 'Observada'
}

export function canDeletePublicacion(publicacion, usuario) {
  if (!usuario || !publicacion) return false
  if (isAdminUser(usuario)) return true
  return isOwner(publicacion, usuario) && publicacion.estado !== 'Aprobada'
}

export function canReviewPublicacion(usuario) {
  return isAdminUser(usuario)
}
```

### Archivo: `src/layouts/AppLayout.vue`

```vue
<script setup>
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useUleamStore } from '@/stores/uleam'
import { initials } from '@/utils/format'

defineProps({
  title: { type: String, default: '' },
})

const route = useRoute()
const router = useRouter()
const { state, isAdmin, logout } = useUleamStore()
const sidebarOpen = ref(false)

const navItems = computed(() => {
  const items = [
    { to: '/inicio', label: 'Inicio', icon: '⌂' },
    { to: '/mis-publicaciones', label: 'Mis publicaciones', icon: '▣' },
    { to: '/publicaciones', label: isAdmin.value ? 'Catálogo / Revisión' : 'Publicaciones', icon: '▤' },
    { to: '/nueva-publicacion', label: 'Nueva publicación', icon: '⊕' },
    { to: '/explorar', label: 'Explorar', icon: '⌕' },
    { to: '/investigadores', label: 'Investigadores', icon: '♙' },
  ]

  if (isAdmin.value) {
    items.push({ to: '/reportes', label: 'Reportes', icon: '▥' })
  }

  items.push({ to: '/cuenta', label: 'Cuenta', icon: '⚙' })
  return items
})

const sessionName = computed(
  () => `${state.sesion?.nombres || 'Usuario'} ${state.sesion?.apellidos || ''}`.trim(),
)
const sessionRole = computed(() => state.sesion?.rol || state.sesion?.vinculacion || 'Estudiante')
const sessionAvatar = computed(() => initials(state.sesion?.nombres, state.sesion?.apellidos))

function isActive(path) {
  if (path === '/nueva-publicacion') {
    return route.path.startsWith('/nueva-publicacion') || route.path.startsWith('/editar')
  }
  if (path === '/mis-publicaciones') {
    return route.path.startsWith('/mis-publicaciones')
  }
  if (path === '/publicaciones') {
    return route.path.startsWith('/publicaciones')
  }
  if (path === '/detalle') {
    return route.path.startsWith('/detalle')
  }
  return route.path === path || route.path.startsWith(path + '/')
}

function closeSidebar() {
  sidebarOpen.value = false
}

function handleLogout() {
  logout()
  router.push({ name: 'login' })
}
</script>

<template>
  <div class="layout">
    <aside id="sidebar" class="sidebar" :class="{ open: sidebarOpen }">
      <div>
        <div class="brand">
          ULEAM
          <small>
            Universidad Laica Eloy Alfaro
            <br />
            de Manabí
          </small>
        </div>
        <p class="hint" style="margin-top: 25px">
          Gestión de Publicaciones
          <br />
          Científicas
        </p>
      </div>

      <div>
        <p class="side-label">ESPACIO ACADÉMICO</p>
        <nav class="nav" aria-label="Navegación principal">
          <RouterLink
            v-for="item in navItems"
            :key="item.to"
            :to="item.to"
            :class="{ active: isActive(item.to) }"
            @click="closeSidebar"
          >
            <span aria-hidden="true">{{ item.icon }}</span>
            {{ item.label }}
          </RouterLink>
        </nav>
      </div>

      <div class="side-bottom">
        <div class="card">
          ¿Necesitas ayuda?
          <p>investigacion@uleam.edu.ec</p>
        </div>
        <p>
          <a href="#" @click.prevent="handleLogout">⇥ Cerrar sesión</a>
        </p>
      </div>
    </aside>

    <div>
      <header class="topbar">
        <button
          class="btn mobile-toggle"
          aria-label="Abrir menú"
          type="button"
          @click="sidebarOpen = !sidebarOpen"
        >
          ☰
        </button>
        <span>
          Sistema de Gestión de Publicaciones Científicas – ULEAM　 ›　 {{ title }}
        </span>
        <div class="profile">
          <span class="avatar">{{ sessionAvatar }}</span>
          <div>
            <b>{{ sessionName }}</b>
            <small style="display: block; color: #89949a">{{ sessionRole }}</small>
          </div>
        </div>
      </header>
      <main>
        <slot />
      </main>
    </div>
  </div>
</template>
```

### Archivo: `src/components/BarChart.vue`

```vue
<script setup>
import { computed } from 'vue'

const props = defineProps({
  values: { type: Array, required: true },
  labels: { type: Array, required: true },
})

const max = computed(() => Math.max(1, ...props.values))

function barHeight(value) {
  return Math.max(5, (value / max.value) * 175)
}
</script>

<template>
  <div class="bar-chart" role="img" aria-label="Gráfico de barras">
    <div v-for="(value, i) in values" :key="labels[i]" class="bar-unit">
      <b>{{ value }}</b>
      <div class="bar" :style="{ height: barHeight(value) + 'px' }"></div>
      <small>{{ labels[i] }}</small>
    </div>
  </div>
</template>
```

### Archivo: `src/components/ReviewPanel.vue`

```vue
<script setup>
import { ref, watch } from 'vue'
import { ESTADOS_PUB } from '@/data/seed'
import { useUleamStore } from '@/stores/uleam'
import { cleanText } from '@/utils/validators'

const props = defineProps({
  publicacion: { type: Object, required: true },
})

const { revisarPublicacion } = useUleamStore()

const estado = ref(props.publicacion.estado)
const observacion = ref(props.publicacion.observacion || '')
const error = ref('')

watch(
  () => props.publicacion,
  (valor) => {
    estado.value = valor.estado
    observacion.value = valor.observacion || ''
    error.value = ''
  },
  { deep: true },
)

function onSubmit() {
  error.value = ''
  if (!ESTADOS_PUB.includes(estado.value)) {
    error.value = 'Selecciona un estado válido.'
    return
  }
  if (estado.value === 'Observada' && cleanText(observacion.value).length < 10) {
    error.value = 'Ingresa una justificación de al menos 10 caracteres.'
    return
  }
  revisarPublicacion(props.publicacion.id, {
    estado: estado.value,
    observacion: observacion.value,
  })
}
</script>

<template>
  <section class="card" style="margin-top: 16px">
    <h2>Revisión administrativa</h2>
    <p class="hint">
      Solo el administrador puede definir el estado real de la publicación.
    </p>

    <div class="field">
      <label for="review-estado">Estado</label>
      <select id="review-estado" v-model="estado" @change="error = ''">
        <option v-for="e in ESTADOS_PUB" :key="e" :value="e">{{ e }}</option>
      </select>
    </div>

    <div v-if="estado === 'Observada'" class="field">
      <label for="review-obs">Justificación de la observación *</label>
      <textarea
        id="review-obs"
        v-model="observacion"
        rows="4"
        placeholder="Indica qué debe corregir o completar el autor…"
        :class="{ 'input-invalid': error }"
        @input="error = ''"
      />
      <p v-if="error" class="field-error">{{ error }}</p>
    </div>

    <button class="btn primary" type="button" style="width: 100%" @click="onSubmit">
      Guardar revisión
    </button>
  </section>
</template>
```

### Archivo: `src/components/StatusBadge.vue`

```vue
<script setup>
import { computed } from 'vue'
import { statusClass } from '@/utils/format'

const props = defineProps({
  estado: { type: String, required: true },
})

const clase = computed(() => statusClass(props.estado))
</script>

<template>
  <span class="pill" :class="clase">● {{ estado }}</span>
</template>
```

### Archivo: `src/components/ToastHost.vue`

```vue
<script setup>
import { useUleamStore } from '@/stores/uleam'

const { state } = useUleamStore()
</script>

<template>
  <div v-if="state.toastMessage" class="toast">{{ state.toastMessage }}</div>
</template>
```

### Archivo: `src/views/LoginView.vue`

```vue
<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUleamStore } from '@/stores/uleam'
import { cleanText, isRequired, isValidUleamEmail } from '@/utils/validators'

const router = useRouter()
const { login, loginDemo, showToast } = useUleamStore()

const email = ref('')
const password = ref('')
const remember = ref(false)
const showPassword = ref(false)
const errors = reactive({
  email: '',
  password: '',
})

function validate() {
  errors.email = ''
  errors.password = ''

  if (!isRequired(email.value)) {
    errors.email = 'Ingresa tu correo institucional.'
  } else if (!isValidUleamEmail(email.value)) {
    errors.email = 'Debe ser un correo institucional @uleam.edu.ec o @live.uleam.edu.ec.'
  }

  if (!String(password.value)) {
    errors.password = 'Ingresa tu contraseña.'
  } else if (String(password.value).length < 8) {
    errors.password = 'La contraseña debe tener al menos 8 caracteres.'
  }

  return !errors.email && !errors.password
}

function onSubmit() {
  if (!validate()) {
    showToast('Revisa los campos marcados antes de continuar.')
    return
  }
  if (login(cleanText(email.value), password.value, remember.value)) {
    router.push({ name: 'inicio' })
  }
}

function onDemo(tipo) {
  loginDemo(tipo)
  router.push({ name: 'inicio' })
}
</script>

<template>
  <div class="auth">
    <section class="auth-left">
      <div class="brand">
        ULEAM
        <small>Universidad Laica Eloy Alfaro de Manabí</small>
      </div>
      <h1>
        El conocimiento crece
        <br />
        cuando se comparte.
      </h1>
      <p>Un espacio para visibilizar la producción científica de nuestra comunidad universitaria.</p>
      <p class="hint" style="margin-top: 40px">Manta, Manabí · Ecuador</p>
    </section>

    <section class="auth-right">
      <div class="auth-box">
        <p style="color: var(--green)">♧ PORTAL ACADÉMICO ULEAM</p>
        <h1>Gestión de Publicaciones Científicas</h1>
        <p class="hint">Bienvenido. Ingresa con tu cuenta institucional.</p>

        <form novalidate @submit.prevent="onSubmit">
          <div class="field">
            <label for="email">Correo institucional *</label>
            <input
              id="email"
              v-model="email"
              type="email"
              placeholder="usuario@uleam.edu.ec"
              :class="{ 'input-invalid': errors.email }"
              @input="errors.email = ''"
            />
            <p v-if="errors.email" class="field-error">{{ errors.email }}</p>
          </div>
          <div class="field">
            <label for="password">Contraseña *</label>
            <input
              id="password"
              v-model="password"
              :type="showPassword ? 'text' : 'password'"
              placeholder="Mínimo 8 caracteres"
              :class="{ 'input-invalid': errors.password }"
              @input="errors.password = ''"
            />
            <p v-if="errors.password" class="field-error">{{ errors.password }}</p>
          </div>
          <p>
            <button class="btn" type="button" @click="showPassword = !showPassword">
              {{ showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña' }}
            </button>
          </p>
          <label class="check">
            <input v-model="remember" type="checkbox" />
            Recordar sesión (cookie de demostración)
          </label>
          <p>
            <button class="btn primary" type="submit">Iniciar sesión</button>
          </p>
        </form>

        <div class="auth-links">
          <RouterLink to="/registro">Crear cuenta (Estudiante / Docente)</RouterLink>
          <button class="btn" type="button" @click="onDemo('admin')">
            Entrar como Administrador (demo)
          </button>
          <button class="btn" type="button" @click="onDemo('docente')">
            Entrar como Docente (demo)
          </button>
          <p class="hint">
            El administrador revisa estados. Docentes y estudiantes publican y corrigen
            observaciones.
          </p>
        </div>
      </div>
    </section>
  </div>
</template>
```

### Archivo: `src/views/RegisterView.vue`

```vue
<script setup>
import { reactive } from 'vue'
import { useRouter } from 'vue-router'
import { AREAS, FACULTADES } from '@/data/seed'
import { useUleamStore } from '@/stores/uleam'
import {
  cleanText,
  isValidEcuadorianCedula,
  isValidPassword,
  isValidPersonName,
  isValidUleamEmail,
} from '@/utils/validators'

const router = useRouter()
const { register, showToast } = useUleamStore()

const form = reactive({
  nombres: '',
  apellidos: '',
  cedula: '',
  vinculacion: 'Estudiante',
  facultad: 'FCVT',
  area: 'Tecnología',
  correo: '',
  password: '',
  confirmar: '',
  terminos: false,
})

const errors = reactive({
  nombres: '',
  apellidos: '',
  cedula: '',
  vinculacion: '',
  facultad: '',
  area: '',
  correo: '',
  password: '',
  confirmar: '',
  terminos: '',
})

function validate() {
  Object.keys(errors).forEach((k) => {
    errors[k] = ''
  })

  if (!isValidPersonName(form.nombres)) {
    errors.nombres = 'Ingresa nombres válidos (solo letras, mínimo 2 caracteres).'
  }
  if (!isValidPersonName(form.apellidos)) {
    errors.apellidos = 'Ingresa apellidos válidos (solo letras, mínimo 2 caracteres).'
  }
  if (!isValidEcuadorianCedula(form.cedula)) {
    errors.cedula = 'Ingresa una cédula ecuatoriana válida de 10 dígitos.'
  }
  if (!['Estudiante', 'Docente'].includes(form.vinculacion)) {
    errors.vinculacion = 'Selecciona una vinculación válida.'
  }
  if (!FACULTADES.includes(form.facultad)) {
    errors.facultad = 'Selecciona una facultad válida.'
  }
  if (!AREAS.includes(form.area)) {
    errors.area = 'Selecciona un área de investigación válida.'
  }
  if (!isValidUleamEmail(form.correo)) {
    errors.correo = 'Usa un correo institucional @uleam.edu.ec o @live.uleam.edu.ec.'
  }
  if (!isValidPassword(form.password)) {
    errors.password = 'Mínimo 8 caracteres, incluyendo mayúscula, minúscula y número.'
  }
  if (form.confirmar !== form.password || !form.confirmar) {
    errors.confirmar = 'Las contraseñas no coinciden.'
  }
  if (!form.terminos) {
    errors.terminos = 'Debes aceptar los términos de uso del prototipo.'
  }

  return Object.values(errors).every((e) => !e)
}

function onSubmit() {
  if (!validate()) {
    showToast('Corrige los campos señalados en el formulario.')
    return
  }

  const correo = cleanText(form.correo).toLowerCase()
  if (register({ ...form, correo, rol: form.vinculacion })) {
    setTimeout(() => router.push({ name: 'login' }), 900)
  }
}
</script>

<template>
  <div class="auth">
    <section class="auth-left">
      <div class="brand">
        ULEAM
        <small>Universidad Laica Eloy Alfaro de Manabí</small>
      </div>
      <h1>
        El conocimiento crece
        <br />
        cuando se comparte.
      </h1>
      <p>Investigación · Innovación · Conocimiento</p>
    </section>

    <section class="auth-right">
      <div class="auth-box" style="max-width: 580px">
        <p style="color: var(--green)">♧ PORTAL ACADÉMICO ULEAM</p>
        <h1>Crea tu cuenta institucional</h1>
        <p class="hint">Completa tus datos personales y académicos.</p>

        <form novalidate @submit.prevent="onSubmit">
          <div class="formgrid">
            <div class="field">
              <label for="reg-nombres">Nombres *</label>
              <input
                id="reg-nombres"
                v-model="form.nombres"
                :class="{ 'input-invalid': errors.nombres }"
                @input="errors.nombres = ''"
              />
              <p v-if="errors.nombres" class="field-error">{{ errors.nombres }}</p>
            </div>
            <div class="field">
              <label for="reg-apellidos">Apellidos *</label>
              <input
                id="reg-apellidos"
                v-model="form.apellidos"
                :class="{ 'input-invalid': errors.apellidos }"
                @input="errors.apellidos = ''"
              />
              <p v-if="errors.apellidos" class="field-error">{{ errors.apellidos }}</p>
            </div>
            <div class="field">
              <label for="reg-cedula">Cédula o identificación *</label>
              <input
                id="reg-cedula"
                v-model="form.cedula"
                maxlength="10"
                inputmode="numeric"
                placeholder="13xxxxxxxx"
                :class="{ 'input-invalid': errors.cedula }"
                @input="errors.cedula = ''"
              />
              <p v-if="errors.cedula" class="field-error">{{ errors.cedula }}</p>
            </div>
            <div class="field">
              <label for="reg-vinculacion">Vinculación *</label>
              <select
                id="reg-vinculacion"
                v-model="form.vinculacion"
                :class="{ 'input-invalid': errors.vinculacion }"
                @change="errors.vinculacion = ''"
              >
                <option value="Estudiante">Estudiante</option>
                <option value="Docente">Docente</option>
              </select>
              <p v-if="errors.vinculacion" class="field-error">{{ errors.vinculacion }}</p>
              <p class="hint">El Administrador no se registra aquí; usa el acceso demo.</p>
            </div>
            <div class="field">
              <label for="reg-facultad">Facultad *</label>
              <select
                id="reg-facultad"
                v-model="form.facultad"
                :class="{ 'input-invalid': errors.facultad }"
              >
                <option v-for="f in FACULTADES" :key="f" :value="f">{{ f }}</option>
              </select>
              <p v-if="errors.facultad" class="field-error">{{ errors.facultad }}</p>
            </div>
            <div class="field">
              <label for="reg-area">Área de investigación *</label>
              <select
                id="reg-area"
                v-model="form.area"
                :class="{ 'input-invalid': errors.area }"
              >
                <option v-for="a in AREAS" :key="a" :value="a">{{ a }}</option>
              </select>
              <p v-if="errors.area" class="field-error">{{ errors.area }}</p>
            </div>
            <div class="field full">
              <label for="reg-correo">Correo institucional *</label>
              <input
                id="reg-correo"
                v-model="form.correo"
                type="email"
                placeholder="usuario@live.uleam.edu.ec"
                :class="{ 'input-invalid': errors.correo }"
                @input="errors.correo = ''"
              />
              <p v-if="errors.correo" class="field-error">{{ errors.correo }}</p>
              <p class="hint">Solo se acepta correo institucional de ULEAM.</p>
            </div>
            <div class="field">
              <label for="reg-password">Contraseña *</label>
              <input
                id="reg-password"
                v-model="form.password"
                type="password"
                :class="{ 'input-invalid': errors.password }"
                @input="errors.password = ''"
              />
              <p v-if="errors.password" class="field-error">{{ errors.password }}</p>
            </div>
            <div class="field">
              <label for="reg-confirmar">Confirmar contraseña *</label>
              <input
                id="reg-confirmar"
                v-model="form.confirmar"
                type="password"
                :class="{ 'input-invalid': errors.confirmar }"
                @input="errors.confirmar = ''"
              />
              <p v-if="errors.confirmar" class="field-error">{{ errors.confirmar }}</p>
            </div>
          </div>

          <p class="hint">Mínimo 8 caracteres, una mayúscula, una minúscula y un número.</p>
          <label class="check">
            <input v-model="form.terminos" type="checkbox" @change="errors.terminos = ''" />
            Acepto los términos de uso de este prototipo académico.
          </label>
          <p v-if="errors.terminos" class="field-error">{{ errors.terminos }}</p>
          <p>
            <button class="btn primary" type="submit">Crear cuenta</button>
          </p>
        </form>

        <div class="auth-links">
          <RouterLink to="/">¿Ya tienes una cuenta? Iniciar sesión</RouterLink>
        </div>
      </div>
    </section>
  </div>
</template>
```

### Archivo: `src/views/InicioView.vue`

```vue
<script setup>
import { computed } from 'vue'
import AppLayout from '@/layouts/AppLayout.vue'
import BarChart from '@/components/BarChart.vue'
import StatusBadge from '@/components/StatusBadge.vue'
import { useUleamStore } from '@/stores/uleam'
import { formatDate } from '@/utils/format'

const { state, isAdmin, misPublicaciones } = useUleamStore()

const totalPubs = computed(() => state.publicaciones.length)
const totalResearchers = computed(() => state.investigadores.length)
const pending = computed(
  () => state.publicaciones.filter((p) => p.estado === 'En revisión').length,
)
const approved = computed(
  () => state.publicaciones.filter((p) => p.estado === 'Aprobada').length,
)
const misPendientes = computed(() =>
  misPublicaciones.value.filter(
    (p) => p.estado === 'En revisión' || p.estado === 'Observada',
  ),
)
const recent = computed(() =>
  isAdmin.value ? state.publicaciones.slice(0, 5) : misPublicaciones.value.slice(0, 5),
)

const chartLabels = computed(() => {
  const current = new Date().getFullYear()
  const base = [2022, 2023, 2024, 2025, Math.max(2026, current)]
  return [...new Set(base)]
})

const chartValues = computed(() =>
  chartLabels.value.map(
    (year) => state.publicaciones.filter((p) => p.fecha?.startsWith(String(year))).length,
  ),
)
</script>

<template>
  <AppLayout title="La investigación, en perspectiva">
    <div class="heading">
      <div>
        <h1>La investigación, en perspectiva</h1>
        <p>
          {{
            isAdmin
              ? 'Panel administrativo: revisa, aprueba u observa la producción científica.'
              : 'Bienvenido/a. Publica tus aportes y da seguimiento a tus revisiones.'
          }}
        </p>
      </div>
      <RouterLink class="btn primary" to="/nueva-publicacion">＋ Nueva publicación</RouterLink>
    </div>

    <div class="grid">
      <div class="card stat">
        <span>{{ isAdmin ? 'Total institucional' : 'Mis publicaciones' }}</span>
        <strong>{{ isAdmin ? totalPubs : misPublicaciones.length }}</strong>
      </div>
      <div class="card stat">
        <span>Investigadores</span>
        <strong>{{ totalResearchers }}</strong>
      </div>
      <div class="card stat">
        <span>{{ isAdmin ? 'En revisión' : 'Mis pendientes' }}</span>
        <strong>{{ isAdmin ? pending : misPendientes.length }}</strong>
      </div>
      <div class="card stat">
        <span>Aprobadas</span>
        <strong>
          {{
            isAdmin
              ? approved
              : misPublicaciones.filter((p) => p.estado === 'Aprobada').length
          }}
        </strong>
      </div>
    </div>

    <div class="two">
      <section class="card">
        <h2>
          {{ isAdmin ? 'Publicaciones recientes' : 'Mis envíos recientes' }}
          <RouterLink
            :to="isAdmin ? '/publicaciones' : '/mis-publicaciones'"
            style="float: right; font-size: 12px"
          >
            Ver todas →
          </RouterLink>
        </h2>
        <div v-if="!recent.length" class="empty">Aún no hay publicaciones para mostrar.</div>
        <div v-for="p in recent" :key="p.id" class="rowitem">
          <div>
            <RouterLink :to="`/detalle/${encodeURIComponent(p.id)}`">
              <b>{{ p.titulo }}</b>
            </RouterLink>
            <p class="hint">{{ p.autores }} · {{ formatDate(p.fecha) }}</p>
          </div>
          <StatusBadge :estado="p.estado" />
        </div>
      </section>

      <section class="card">
        <h2>Publicaciones por año (repositorio local)</h2>
        <BarChart :values="chartValues" :labels="chartLabels" />
      </section>
    </div>

    <div class="two">
      <section class="card">
        <h2>{{ isAdmin ? 'Cola de revisión' : 'Mis observaciones' }}</h2>
        <p class="hint">
          {{
            isAdmin
              ? 'Revisa las publicaciones pendientes de validación y define su estado.'
              : 'Consulta lo que el administrador marcó para corregir o completar.'
          }}
        </p>
        <RouterLink
          v-if="isAdmin"
          :to="{ path: '/publicaciones', query: { estado: 'En revisión' } }"
        >
          Revisar →
        </RouterLink>
        <RouterLink v-else to="/mis-publicaciones">Ir a mis publicaciones →</RouterLink>
      </section>
      <section class="card">
        <h2>Registro institucional</h2>
        <p class="hint">
          Los registros, revisiones y perfiles se persisten en formato JSON dentro de
          <code>localStorage</code>.
        </p>
      </section>
    </div>
  </AppLayout>
</template>
```

### Archivo: `src/views/MisPublicacionesView.vue`

```vue
<script setup>
import { computed, ref } from 'vue'
import AppLayout from '@/layouts/AppLayout.vue'
import StatusBadge from '@/components/StatusBadge.vue'
import { useUleamStore } from '@/stores/uleam'
import { canDeletePublicacion, canEditPublicacion } from '@/utils/roles'
import { formatDate } from '@/utils/format'

const { state, misPublicaciones, deletePublicacion } = useUleamStore()

const filtro = ref('pendientes')

const tabs = [
  { value: 'pendientes', label: 'En revisión / Observadas' },
  { value: 'todas', label: 'Todas las mías' },
  { value: 'En revisión', label: 'En revisión' },
  { value: 'Observada', label: 'Observadas' },
  { value: 'Aprobada', label: 'Aprobadas' },
]

const lista = computed(() => {
  if (filtro.value === 'todas') return misPublicaciones.value
  if (filtro.value === 'pendientes') {
    return misPublicaciones.value.filter(
      (p) => p.estado === 'En revisión' || p.estado === 'Observada',
    )
  }
  return misPublicaciones.value.filter((p) => p.estado === filtro.value)
})

function countTab(value) {
  if (value === 'todas') return misPublicaciones.value.length
  if (value === 'pendientes') {
    return misPublicaciones.value.filter(
      (p) => p.estado === 'En revisión' || p.estado === 'Observada',
    ).length
  }
  return misPublicaciones.value.filter((p) => p.estado === value).length
}

function onDelete(id) {
  if (confirm('¿Eliminar esta publicación?')) {
    deletePublicacion(id)
  }
}
</script>

<template>
  <AppLayout title="Mis publicaciones">
    <div class="heading">
      <div>
        <h1>Mis publicaciones</h1>
        <p>
          Aquí ves solo lo que has enviado: en revisión, observadas para corregir y aprobadas.
        </p>
      </div>
      <RouterLink class="btn primary" to="/nueva-publicacion">＋ Nueva publicación</RouterLink>
    </div>

    <section class="card">
      <div class="tabs">
        <button
          v-for="tab in tabs"
          :key="tab.value"
          type="button"
          :class="{ active: filtro === tab.value }"
          @click="filtro = tab.value"
        >
          {{ tab.label }} · {{ countTab(tab.value) }}
        </button>
      </div>

      <div class="tablewrap">
        <table>
          <thead>
            <tr>
              <th>Título</th>
              <th>Área</th>
              <th>Fecha</th>
              <th>Estado</th>
              <th>Observación del admin</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="!lista.length">
              <td colspan="6" class="empty">
                No tienes publicaciones en este filtro. Crea una nueva para enviarla a revisión.
              </td>
            </tr>
            <tr v-for="p in lista" :key="p.id">
              <td>
                <b>{{ p.titulo }}</b>
                <small>{{ p.id }}</small>
              </td>
              <td>{{ p.area }}</td>
              <td>{{ formatDate(p.fecha) }}</td>
              <td><StatusBadge :estado="p.estado" /></td>
              <td>
                <span v-if="p.estado === 'Observada' && p.observacion" class="hint">
                  {{ p.observacion }}
                </span>
                <span v-else class="hint">—</span>
              </td>
              <td>
                <div class="actions">
                  <RouterLink :to="`/detalle/${encodeURIComponent(p.id)}`" title="Ver">◉</RouterLink>
                  <RouterLink
                    v-if="canEditPublicacion(p, state.sesion)"
                    :to="`/editar/${encodeURIComponent(p.id)}`"
                    title="Corregir / editar"
                  >
                    ✎
                  </RouterLink>
                  <button
                    v-if="canDeletePublicacion(p, state.sesion)"
                    type="button"
                    title="Eliminar"
                    @click="onDelete(p.id)"
                  >
                    ✕
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p class="hint">
        Si una publicación está «Observada», corrígela según la justificación del administrador.
        Al guardar volverá automáticamente a «En revisión».
      </p>
    </section>
  </AppLayout>
</template>
```

### Archivo: `src/views/PublicacionesView.vue`

```vue
<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import AppLayout from '@/layouts/AppLayout.vue'
import StatusBadge from '@/components/StatusBadge.vue'
import { AREAS, ESTADOS_PUB } from '@/data/seed'
import { useUleamStore } from '@/stores/uleam'
import { canDeletePublicacion, canEditPublicacion, canReviewPublicacion } from '@/utils/roles'
import { formatDate } from '@/utils/format'

const route = useRoute()
const { state, isAdmin, deletePublicacion } = useUleamStore()

const search = ref('')
const year = ref('')
const area = ref('')
const status = ref('')

watch(
  () => route.query.estado,
  (valor) => {
    if (typeof valor === 'string') status.value = valor
  },
  { immediate: true },
)

const tabs = [
  { value: '', label: 'Todas' },
  { value: 'Aprobada', label: 'Aprobadas' },
  { value: 'En revisión', label: 'En revisión' },
  { value: 'Observada', label: 'Observadas' },
]

const filtradas = computed(() => {
  const q = search.value.toLowerCase()
  return state.publicaciones.filter((p) => {
    const texto = `${p.titulo} ${p.autores} ${p.doi || ''}`.toLowerCase()
    return (
      texto.includes(q) &&
      (!status.value || p.estado === status.value) &&
      (!area.value || p.area === area.value) &&
      (!year.value || p.fecha.startsWith(year.value))
    )
  })
})

function countByStatus(valor) {
  if (!valor) return state.publicaciones.length
  return state.publicaciones.filter((p) => p.estado === valor).length
}

function onDelete(id) {
  if (confirm('¿Eliminar esta publicación?')) {
    deletePublicacion(id)
  }
}
</script>

<template>
  <AppLayout title="Publicaciones">
    <div class="heading">
      <div>
        <h1>Publicaciones</h1>
        <p>
          {{
            isAdmin
              ? 'Catálogo institucional. Desde el detalle puedes aprobar u observar cada artículo.'
              : 'Catálogo institucional de la producción científica ULEAM.'
          }}
        </p>
      </div>
      <RouterLink class="btn primary" to="/nueva-publicacion">＋ Nueva publicación</RouterLink>
    </div>

    <section class="card">
      <div class="toolbar">
        <input
          v-model="search"
          aria-label="Buscar publicaciones"
          placeholder="Buscar por título, autor o DOI…"
        />
        <select v-model="year" aria-label="Año">
          <option value="">Todos los años</option>
          <option v-for="y in [2026, 2025, 2024, 2023, 2022, 2021]" :key="y" :value="String(y)">
            {{ y }}
          </option>
        </select>
        <select v-model="area" aria-label="Área">
          <option value="">Todas las áreas</option>
          <option v-for="a in AREAS" :key="a" :value="a">{{ a }}</option>
        </select>
        <select v-model="status" aria-label="Estado">
          <option value="">Todos los estados</option>
          <option v-for="e in ESTADOS_PUB" :key="e" :value="e">{{ e }}</option>
        </select>
      </div>

      <div class="tabs">
        <button
          v-for="tab in tabs"
          :key="tab.value"
          type="button"
          :class="{ active: status === tab.value }"
          @click="status = tab.value"
        >
          {{ tab.label }} · {{ countByStatus(tab.value) }}
        </button>
      </div>

      <div class="tablewrap">
        <table>
          <thead>
            <tr>
              <th>Título</th>
              <th>Autor</th>
              <th>Área</th>
              <th>Fecha</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="!filtradas.length">
              <td colspan="6" class="empty">No hay publicaciones que coincidan.</td>
            </tr>
            <tr v-for="p in filtradas" :key="p.id">
              <td>
                <b>{{ p.titulo }}</b>
                <small>{{ p.id }}</small>
              </td>
              <td>{{ p.autores }}</td>
              <td>{{ p.area }}</td>
              <td>{{ formatDate(p.fecha) }}</td>
              <td><StatusBadge :estado="p.estado" /></td>
              <td>
                <div class="actions">
                  <RouterLink
                    :to="`/detalle/${encodeURIComponent(p.id)}`"
                    :title="canReviewPublicacion(state.sesion) ? 'Ver / revisar' : 'Ver'"
                  >
                    {{ canReviewPublicacion(state.sesion) ? '✓' : '◉' }}
                  </RouterLink>
                  <RouterLink
                    v-if="canEditPublicacion(p, state.sesion)"
                    :to="`/editar/${encodeURIComponent(p.id)}`"
                    title="Editar"
                  >
                    ✎
                  </RouterLink>
                  <button
                    v-if="canDeletePublicacion(p, state.sesion)"
                    type="button"
                    title="Eliminar"
                    @click="onDelete(p.id)"
                  >
                    ✕
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p class="hint">
        Mostrando {{ filtradas.length }} de {{ state.publicaciones.length }} registros
      </p>
    </section>
  </AppLayout>
</template>
```

### Archivo: `src/views/NuevaPublicacionView.vue`

```vue
<script setup>
import { computed, onMounted, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AppLayout from '@/layouts/AppLayout.vue'
import { AREAS } from '@/data/seed'
import { useUleamStore } from '@/stores/uleam'
import { canEditPublicacion } from '@/utils/roles'
import { todayISO } from '@/utils/format'
import {
  cleanText,
  isRequired,
  isValidDoi,
  isValidKeywords,
  isValidPdfFile,
  isValidPublicationDate,
} from '@/utils/validators'

const route = useRoute()
const router = useRouter()
const { state, getPublicacion, savePublicacion, showToast } = useUleamStore()

const editId = computed(() => route.params.id || null)
const isEdit = computed(() => Boolean(editId.value))
const fileInfo = ref('No hay archivo seleccionado.')
const pdfFile = ref(null)
const observacionAdmin = ref('')

const form = reactive({
  titulo: '',
  autores: '',
  area: 'Tecnología',
  resumen: '',
  palabras: '',
  revista: '',
  fecha: todayISO(),
  doi: '',
  archivo: '',
  estado: 'En revisión',
})

const errors = reactive({
  titulo: '',
  autores: '',
  area: '',
  resumen: '',
  palabras: '',
  revista: '',
  fecha: '',
  doi: '',
  archivo: '',
})

onMounted(() => {
  if (!editId.value) {
    form.autores = `${state.sesion?.nombres || ''} ${state.sesion?.apellidos || ''}`.trim()
    return
  }

  const existente = getPublicacion(editId.value)
  if (!existente) {
    showToast('Publicación no encontrada')
    router.push({ name: 'mis-publicaciones' })
    return
  }

  if (!canEditPublicacion(existente, state.sesion)) {
    showToast('No tienes permiso para editar esta publicación.')
    router.push({ name: 'detalle', params: { id: editId.value } })
    return
  }

  Object.assign(form, {
    titulo: existente.titulo,
    autores: existente.autores,
    area: existente.area,
    resumen: existente.resumen,
    palabras: existente.palabras,
    revista: existente.revista || '',
    fecha: existente.fecha,
    doi: existente.doi || '',
    archivo: existente.archivo || '',
    estado: existente.estado,
  })
  observacionAdmin.value = existente.observacion || ''
  fileInfo.value = existente.archivo
    ? `Archivo actual: ${existente.archivo}`
    : 'No hay archivo seleccionado.'
})

function onFileChange(event) {
  const archivo = event.target.files?.[0] || null
  pdfFile.value = archivo
  errors.archivo = ''

  if (!archivo) {
    fileInfo.value = form.archivo ? `Archivo actual: ${form.archivo}` : 'No hay archivo seleccionado.'
    return
  }

  if (!isValidPdfFile(archivo)) {
    errors.archivo = 'El respaldo debe ser un archivo PDF válido de máximo 20 MB.'
  }
  fileInfo.value = `${archivo.name} · ${(archivo.size / 1048576).toFixed(2)} MB`
}

function validate() {
  Object.keys(errors).forEach((k) => {
    errors[k] = ''
  })

  const titulo = cleanText(form.titulo)
  if (!isRequired(titulo, 10) || titulo.length > 180) {
    errors.titulo = 'El título debe tener entre 10 y 180 caracteres.'
  }

  if (!isRequired(form.autores, 3)) {
    errors.autores = 'Indica al menos un autor válido (mínimo 3 caracteres).'
  }

  if (!AREAS.includes(form.area)) {
    errors.area = 'Selecciona un área de investigación válida.'
  }

  const resumen = cleanText(form.resumen)
  if (!isRequired(resumen, 30)) {
    errors.resumen = 'El resumen debe tener al menos 30 caracteres reales (sin contar espacios).'
  }

  if (!isValidKeywords(form.palabras)) {
    errors.palabras = 'Ingresa al menos 2 palabras clave separadas por ";" o ",".'
  }

  const revista = cleanText(form.revista)
  if (revista && revista.length < 3) {
    errors.revista = 'Si indicas revista/editorial, escribe al menos 3 caracteres.'
  }

  if (!isValidPublicationDate(form.fecha)) {
    errors.fecha = 'Ingresa una fecha válida entre 1990 y la fecha actual.'
  }

  if (!isValidDoi(form.doi)) {
    errors.doi = 'El DOI debe tener formato válido (ej. 10.5281/zenodo.2025040).'
  }

  if (!isValidPdfFile(pdfFile.value)) {
    errors.archivo = 'Adjunta un archivo PDF válido de máximo 20 MB.'
  }

  return Object.values(errors).every((e) => !e)
}

function onSubmit() {
  if (!validate()) {
    showToast('Revisa los errores del formulario antes de guardar.')
    return
  }

  const datos = {
    titulo: cleanText(form.titulo),
    autores: cleanText(form.autores),
    area: form.area,
    resumen: cleanText(form.resumen),
    palabras: cleanText(form.palabras),
    revista: cleanText(form.revista),
    fecha: form.fecha,
    doi: cleanText(form.doi),
    id: editId.value || `PUB-${new Date().getFullYear()}-${String(Date.now()).slice(-6)}`,
    archivo: pdfFile.value?.name || form.archivo || '',
  }

  savePublicacion(datos, editId.value)
  setTimeout(() => router.push({ name: 'mis-publicaciones' }), 600)
}
</script>

<template>
  <AppLayout :title="isEdit ? 'Editar publicación' : 'Nueva publicación'">
    <div class="heading">
      <div>
        <h1>{{ isEdit ? 'Editar publicación' : 'Nueva publicación' }}</h1>
        <p>
          {{
            isEdit
              ? 'Corrige o completa tu contribución científica.'
              : 'Registra una contribución científica para su revisión.'
          }}
        </p>
      </div>
      <span class="hint">* Campos obligatorios</span>
    </div>

    <div v-if="observacionAdmin" class="notice" style="margin-bottom: 18px">
      <b>Debes atender esta observación del administrador</b>
      <p style="margin: 8px 0 0">{{ observacionAdmin }}</p>
    </div>

    <form novalidate @submit.prevent="onSubmit">
      <div class="split">
        <section class="card">
          <h2>Información de la publicación</h2>
          <div class="formgrid">
            <div class="field full">
              <label for="titulo">Título *</label>
              <input
                id="titulo"
                v-model="form.titulo"
                maxlength="180"
                :class="{ 'input-invalid': errors.titulo }"
                @input="errors.titulo = ''"
              />
              <p v-if="errors.titulo" class="field-error">{{ errors.titulo }}</p>
            </div>
            <div class="field">
              <label for="autores">Autores *</label>
              <input
                id="autores"
                v-model="form.autores"
                placeholder="Nombre; Nombre"
                :class="{ 'input-invalid': errors.autores }"
                @input="errors.autores = ''"
              />
              <p v-if="errors.autores" class="field-error">{{ errors.autores }}</p>
            </div>
            <div class="field">
              <label for="area">Área de investigación *</label>
              <select
                id="area"
                v-model="form.area"
                :class="{ 'input-invalid': errors.area }"
                @change="errors.area = ''"
              >
                <option v-for="a in AREAS" :key="a" :value="a">{{ a }}</option>
              </select>
              <p v-if="errors.area" class="field-error">{{ errors.area }}</p>
            </div>
            <div class="field full">
              <label for="resumen">Resumen * ({{ cleanText(form.resumen).length }} caracteres)</label>
              <textarea
                id="resumen"
                v-model="form.resumen"
                rows="5"
                :class="{ 'input-invalid': errors.resumen }"
                @input="errors.resumen = ''"
              />
              <p v-if="errors.resumen" class="field-error">{{ errors.resumen }}</p>
            </div>
            <div class="field full">
              <label for="palabras">Palabras clave *</label>
              <input
                id="palabras"
                v-model="form.palabras"
                placeholder="Palabra 1; palabra 2"
                :class="{ 'input-invalid': errors.palabras }"
                @input="errors.palabras = ''"
              />
              <p v-if="errors.palabras" class="field-error">{{ errors.palabras }}</p>
            </div>
            <div class="field">
              <label for="revista">Revista / editorial</label>
              <input
                id="revista"
                v-model="form.revista"
                :class="{ 'input-invalid': errors.revista }"
                @input="errors.revista = ''"
              />
              <p v-if="errors.revista" class="field-error">{{ errors.revista }}</p>
            </div>
            <div class="field">
              <label for="fecha">Fecha de publicación *</label>
              <input
                id="fecha"
                v-model="form.fecha"
                type="date"
                :max="todayISO()"
                :class="{ 'input-invalid': errors.fecha }"
                @input="errors.fecha = ''"
              />
              <p v-if="errors.fecha" class="field-error">{{ errors.fecha }}</p>
            </div>
            <div class="field full">
              <label for="doi">DOI (opcional)</label>
              <input
                id="doi"
                v-model="form.doi"
                placeholder="10.xxxx/xxxxx"
                :class="{ 'input-invalid': errors.doi }"
                @input="errors.doi = ''"
              />
              <p v-if="errors.doi" class="field-error">{{ errors.doi }}</p>
            </div>
          </div>
        </section>

        <aside>
          <section class="card">
            <h2>Documento de respaldo</h2>
            <label for="pdf">Seleccionar archivo PDF (máximo 20 MB)</label>
            <input id="pdf" accept="application/pdf,.pdf" type="file" @change="onFileChange" />
            <p class="hint">{{ fileInfo }}</p>
            <p v-if="errors.archivo" class="field-error">{{ errors.archivo }}</p>
            <p class="hint">El archivo se valida localmente. No se sube a ningún servidor.</p>
          </section>
          <section class="card" style="margin-top: 16px">
            <h2>¿Qué sucede al guardar?</h2>
            <p class="hint">
              Docentes y estudiantes envían la publicación a «En revisión». Solo el administrador
              puede aprobarla u observarla con una justificación.
            </p>
          </section>
        </aside>
      </div>

      <div style="display: flex; justify-content: flex-end; gap: 10px; margin-top: 20px">
        <RouterLink class="btn" to="/mis-publicaciones">Cancelar</RouterLink>
        <button class="btn primary" type="submit">✓ Guardar publicación</button>
      </div>
    </form>
  </AppLayout>
</template>
```

### Archivo: `src/views/DetalleView.vue`

```vue
<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import AppLayout from '@/layouts/AppLayout.vue'
import ReviewPanel from '@/components/ReviewPanel.vue'
import StatusBadge from '@/components/StatusBadge.vue'
import { useUleamStore } from '@/stores/uleam'
import { canEditPublicacion, canReviewPublicacion, isOwner } from '@/utils/roles'
import { formatDate } from '@/utils/format'

const route = useRoute()
const { state, getPublicacion, showToast } = useUleamStore()

const publicacion = computed(() => getPublicacion(route.params.id))
const puedeEditar = computed(() => canEditPublicacion(publicacion.value, state.sesion))
const puedeRevisar = computed(() => canReviewPublicacion(state.sesion))
const esPropia = computed(() => isOwner(publicacion.value, state.sesion))

function exportFichaJson() {
  if (!publicacion.value) return
  const json = JSON.stringify(publicacion.value, null, 2)
  const url = URL.createObjectURL(new Blob([json], { type: 'application/json;charset=utf-8' }))
  const enlace = document.createElement('a')
  enlace.href = url
  enlace.download = `${publicacion.value.id}.json`
  enlace.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
  showToast('Ficha JSON descargada')
}

async function copyApaCitation() {
  if (!publicacion.value) return
  const p = publicacion.value
  const year = p.fecha ? p.fecha.slice(0, 4) : 's. f.'
  const revista = p.revista || 'Repositorio Científico ULEAM'
  const doiPart = p.doi ? ` https://doi.org/${p.doi}` : ''
  const cita = `${p.autores} (${year}). ${p.titulo}. ${revista}.${doiPart}`
  try {
    await navigator.clipboard.writeText(cita)
    showToast('Cita APA copiada al portapapeles')
  } catch {
    showToast(cita)
  }
}
</script>

<template>
  <AppLayout title="Detalle de publicación">
    <template v-if="!publicacion">
      <h1>Publicación no encontrada</h1>
      <RouterLink to="/mis-publicaciones">Volver</RouterLink>
    </template>

    <template v-else>
      <div class="heading">
        <div>
          <h1>Detalle de publicación</h1>
          <p>Consulta la información de la publicación.</p>
        </div>
        <div class="btn-group">
          <button class="btn" type="button" @click="copyApaCitation">Copiar cita APA</button>
          <button class="btn" type="button" @click="exportFichaJson">{ } Exportar JSON</button>
          <RouterLink
            v-if="puedeEditar"
            class="btn"
            :to="`/editar/${encodeURIComponent(publicacion.id)}`"
          >
            ✎ {{ publicacion.estado === 'Observada' ? 'Corregir' : 'Editar' }}
          </RouterLink>
        </div>
      </div>

      <div
        v-if="publicacion.estado === 'Observada' && publicacion.observacion"
        class="notice"
        style="margin-bottom: 18px"
      >
        <b>Observación del administrador</b>
        <p style="margin: 8px 0 0">{{ publicacion.observacion }}</p>
        <p class="hint" style="margin: 8px 0 0; color: inherit">
          Corrige el artículo y vuelve a enviarlo. El estado pasará a «En revisión».
        </p>
      </div>

      <div class="split">
        <section class="card">
          <p style="color: var(--green)">ARTÍCULO CIENTÍFICO · {{ publicacion.id }}</p>
          <h1>{{ publicacion.titulo }}</h1>
          <p class="hint">Universidad Laica Eloy Alfaro de Manabí</p>
          <hr />
          <h2>Autores</h2>
          <p>{{ publicacion.autores }}</p>
          <h2>Resumen</h2>
          <p style="line-height: 1.8">{{ publicacion.resumen }}</p>
          <h2>Palabras clave</h2>
          <p>{{ publicacion.palabras }}</p>
        </section>

        <aside>
          <section class="card">
            <h2>
              Estado
              <StatusBadge :estado="publicacion.estado" />
            </h2>
            <p class="hint">Área de investigación</p>
            <p>{{ publicacion.area }}</p>
            <p class="hint">Revista / editorial</p>
            <p>{{ publicacion.revista || 'No especificada' }}</p>
            <p class="hint">Fecha</p>
            <p>{{ formatDate(publicacion.fecha) }}</p>
            <p class="hint">DOI</p>
            <p>{{ publicacion.doi || 'No registrado' }}</p>
            <p class="hint">Registrada por</p>
            <p>{{ publicacion.propietario || 'No registrado' }}</p>
            <template v-if="publicacion.fechaRevision">
              <p class="hint">Última revisión</p>
              <p>{{ formatDate(publicacion.fechaRevision) }}</p>
            </template>
          </section>

          <section class="card" style="margin-top: 16px">
            <h2>Documento</h2>
            <p>{{ publicacion.archivo || 'Sin PDF adjunto' }}</p>
            <p class="hint">
              Esta demostración almacena únicamente el nombre del archivo, no su contenido.
            </p>
          </section>

          <ReviewPanel v-if="puedeRevisar" :publicacion="publicacion" />
        </aside>
      </div>

      <p>
        <RouterLink :to="esPropia ? '/mis-publicaciones' : '/publicaciones'">
          ← Volver
        </RouterLink>
      </p>
    </template>
  </AppLayout>
</template>
```

### Archivo: `src/views/ExplorarView.vue`

```vue
<script setup>
import { computed, ref } from 'vue'
import AppLayout from '@/layouts/AppLayout.vue'
import { AREAS } from '@/data/seed'
import { useUleamStore } from '@/stores/uleam'
import { formatDate } from '@/utils/format'

const { state } = useUleamStore()
const q = ref('')
const area = ref('')
const tab = ref('todos')

const articulos = computed(() => {
  const consulta = q.value.toLowerCase()
  return state.publicaciones.filter(
    (p) =>
      p.estado === 'Aprobada' &&
      (!area.value || p.area === area.value) &&
      `${p.titulo} ${p.autores} ${p.resumen}`.toLowerCase().includes(consulta),
  )
})

const personas = computed(() => {
  const consulta = q.value.toLowerCase()
  return state.investigadores.filter(
    (p) =>
      (!area.value || p.area === area.value) &&
      `${p.nombre} ${p.area}`.toLowerCase().includes(consulta),
  )
})

const showArticles = computed(() => tab.value !== 'investigadores')
const showPeople = computed(() => tab.value !== 'articulos')
</script>

<template>
  <AppLayout title="Explorar">
    <div class="heading">
      <div>
        <h1>Explorar la comunidad científica</h1>
        <p>Descubre publicaciones de otros docentes e investigadores.</p>
      </div>
    </div>

    <section class="card">
      <div class="toolbar">
        <input
          v-model="q"
          aria-label="Buscar en la comunidad"
          placeholder="Buscar artículos e investigadores…"
        />
        <select v-model="area" aria-label="Área">
          <option value="">Todas las áreas</option>
          <option v-for="a in AREAS" :key="a" :value="a">{{ a }}</option>
        </select>
      </div>
      <div class="tabs">
        <button type="button" :class="{ active: tab === 'todos' }" @click="tab = 'todos'">
          Todos
        </button>
        <button
          type="button"
          :class="{ active: tab === 'articulos' }"
          @click="tab = 'articulos'"
        >
          Artículos
        </button>
        <button
          type="button"
          :class="{ active: tab === 'investigadores' }"
          @click="tab = 'investigadores'"
        >
          Investigadores
        </button>
      </div>
    </section>

    <div class="two">
      <section v-show="showArticles">
        <h2>Artículos · {{ articulos.length }}</h2>
        <div v-if="!articulos.length" class="card">No hay artículos aprobados que coincidan.</div>
        <div v-for="p in articulos" :key="p.id" class="card" style="margin-bottom: 12px">
          <p class="hint">Artículo · {{ p.area }} · {{ formatDate(p.fecha) }}</p>
          <h2>{{ p.titulo }}</h2>
          <p class="hint">{{ p.resumen }}</p>
          <p>
            {{ p.autores }}
            <RouterLink
              style="float: right"
              :to="`/detalle/${encodeURIComponent(p.id)}`"
            >
              Ver publicación →
            </RouterLink>
          </p>
        </div>
      </section>

      <aside v-show="showPeople">
        <h2>Investigadores · {{ personas.length }}</h2>
        <div v-for="p in personas" :key="p.correo" class="card" style="margin-bottom: 12px">
          <b>{{ p.nombre }}</b>
          <p class="hint">{{ p.facultad }} · {{ p.area }}</p>
          <p class="hint">{{ p.correo }}</p>
          <b style="color: var(--green)">{{ p.publicaciones }} publicaciones</b>
        </div>
      </aside>
    </div>
  </AppLayout>
</template>
```

### Archivo: `src/views/InvestigadoresView.vue`

```vue
<script setup>
import { computed, reactive, ref } from 'vue'
import AppLayout from '@/layouts/AppLayout.vue'
import StatusBadge from '@/components/StatusBadge.vue'
import { AREAS, FACULTADES } from '@/data/seed'
import { useUleamStore } from '@/stores/uleam'
import {
  cleanText,
  isValidOrcid,
  isValidPersonName,
  isValidUleamEmail,
} from '@/utils/validators'

const { state, isAdmin, saveInvestigador, toggleInvestigadorEstado, showToast } = useUleamStore()
const q = ref('')
const fac = ref('')
const estado = ref('')
const showForm = ref(false)
const editingCorreo = ref(null)

const form = reactive({
  nombre: '',
  correo: '',
  facultad: 'FCVT',
  area: 'Tecnología',
  publicaciones: 0,
  estado: 'Activo',
  orcid: '',
  tituloAcademico: '',
})

const errors = reactive({
  nombre: '',
  correo: '',
  publicaciones: '',
  orcid: '',
})

const facultades = computed(() => [...new Set(state.investigadores.map((p) => p.facultad))])

const filtrados = computed(() => {
  const consulta = q.value.toLowerCase()
  return state.investigadores.filter(
    (p) =>
      `${p.nombre} ${p.correo} ${p.tituloAcademico || ''}`.toLowerCase().includes(consulta) &&
      (!fac.value || p.facultad === fac.value) &&
      (!estado.value || p.estado === estado.value),
  )
})

function openCreate() {
  editingCorreo.value = null
  Object.assign(form, {
    nombre: '',
    correo: '',
    facultad: 'FCVT',
    area: 'Tecnología',
    publicaciones: 0,
    estado: 'Activo',
    orcid: '',
    tituloAcademico: '',
  })
  Object.keys(errors).forEach((k) => {
    errors[k] = ''
  })
  showForm.value = true
}

function openEdit(item) {
  editingCorreo.value = item.correo
  Object.assign(form, {
    nombre: item.nombre,
    correo: item.correo,
    facultad: item.facultad,
    area: item.area,
    publicaciones: Number(item.publicaciones || 0),
    estado: item.estado || 'Activo',
    orcid: item.orcid || '',
    tituloAcademico: item.tituloAcademico || '',
  })
  Object.keys(errors).forEach((k) => {
    errors[k] = ''
  })
  showForm.value = true
}

function validate() {
  Object.keys(errors).forEach((k) => {
    errors[k] = ''
  })

  if (!isValidPersonName(form.nombre)) {
    errors.nombre = 'Ingresa un nombre válido (solo letras, mínimo 2 caracteres).'
  }
  if (!isValidUleamEmail(form.correo)) {
    errors.correo = 'Usa un correo institucional @uleam.edu.ec o @live.uleam.edu.ec.'
  }
  const pubs = Number(form.publicaciones)
  if (Number.isNaN(pubs) || pubs < 0 || !Number.isInteger(pubs)) {
    errors.publicaciones = 'Ingresa un número entero mayor o igual a 0.'
  }
  if (!isValidOrcid(form.orcid)) {
    errors.orcid = 'ORCID inválido. Ejemplo: 0000-0002-1825-0097.'
  }

  return Object.values(errors).every((e) => !e)
}

function onSubmit() {
  if (!validate()) {
    showToast('Corrige los errores del formulario de investigador.')
    return
  }

  const ok = saveInvestigador(
    {
      ...form,
      nombre: cleanText(form.nombre),
      correo: cleanText(form.correo).toLowerCase(),
      orcid: cleanText(form.orcid).toUpperCase(),
      tituloAcademico: cleanText(form.tituloAcademico),
    },
    editingCorreo.value,
  )
  if (ok) showForm.value = false
}
</script>

<template>
  <AppLayout title="Investigadores">
    <div class="heading">
      <div>
        <h1>Investigadores</h1>
        <p>Conoce a quienes impulsan la producción científica de nuestra universidad.</p>
      </div>
      <button v-if="isAdmin" class="btn primary" type="button" @click="openCreate">
        ＋ Registrar investigador
      </button>
    </div>

    <section v-if="isAdmin && showForm" class="card" style="margin-bottom: 18px">
      <h2>{{ editingCorreo ? 'Editar investigador' : 'Registrar nuevo investigador' }}</h2>
      <form novalidate @submit.prevent="onSubmit">
        <div class="formgrid">
          <div class="field">
            <label for="inv-nombre">Nombre completo *</label>
            <input
              id="inv-nombre"
              v-model="form.nombre"
              :class="{ 'input-invalid': errors.nombre }"
              @input="errors.nombre = ''"
            />
            <p v-if="errors.nombre" class="field-error">{{ errors.nombre }}</p>
          </div>
          <div class="field">
            <label for="inv-correo">Correo institucional *</label>
            <input
              id="inv-correo"
              v-model="form.correo"
              type="email"
              :disabled="Boolean(editingCorreo)"
              placeholder="docente@uleam.edu.ec"
              :class="{ 'input-invalid': errors.correo }"
              @input="errors.correo = ''"
            />
            <p v-if="errors.correo" class="field-error">{{ errors.correo }}</p>
          </div>
          <div class="field">
            <label for="inv-facultad">Facultad *</label>
            <select id="inv-facultad" v-model="form.facultad">
              <option v-for="f in FACULTADES" :key="f" :value="f">{{ f }}</option>
            </select>
          </div>
          <div class="field">
            <label for="inv-area">Área *</label>
            <select id="inv-area" v-model="form.area">
              <option v-for="a in AREAS" :key="a" :value="a">{{ a }}</option>
            </select>
          </div>
          <div class="field">
            <label for="inv-pubs">Publicaciones registradas *</label>
            <input
              id="inv-pubs"
              v-model.number="form.publicaciones"
              type="number"
              min="0"
              :class="{ 'input-invalid': errors.publicaciones }"
              @input="errors.publicaciones = ''"
            />
            <p v-if="errors.publicaciones" class="field-error">{{ errors.publicaciones }}</p>
          </div>
          <div class="field">
            <label for="inv-estado">Estado *</label>
            <select id="inv-estado" v-model="form.estado">
              <option value="Activo">Activo</option>
              <option value="Inactivo">Inactivo</option>
            </select>
          </div>
          <div class="field">
            <label for="inv-titulo">Título académico</label>
            <input id="inv-titulo" v-model="form.tituloAcademico" placeholder="Ej. PhD. / Mgtr." />
          </div>
          <div class="field">
            <label for="inv-orcid">ORCID</label>
            <input
              id="inv-orcid"
              v-model="form.orcid"
              placeholder="0000-0000-0000-0000"
              :class="{ 'input-invalid': errors.orcid }"
              @input="errors.orcid = ''"
            />
            <p v-if="errors.orcid" class="field-error">{{ errors.orcid }}</p>
          </div>
        </div>
        <div class="btn-group" style="justify-content: flex-end">
          <button class="btn" type="button" @click="showForm = false">Cancelar</button>
          <button class="btn primary" type="submit">Guardar investigador</button>
        </div>
      </form>
    </section>

    <section class="card">
      <div class="toolbar">
        <input
          v-model="q"
          aria-label="Buscar investigador"
          placeholder="Buscar por nombre o correo institucional…"
        />
        <select v-model="fac" aria-label="Facultad">
          <option value="">Todas las facultades</option>
          <option v-for="f in facultades" :key="f" :value="f">{{ f }}</option>
        </select>
        <select v-model="estado" aria-label="Estado">
          <option value="">Todos los estados</option>
          <option value="Activo">Activo</option>
          <option value="Inactivo">Inactivo</option>
        </select>
      </div>

      <h2>Directorio institucional</h2>
      <div class="tablewrap">
        <table>
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Facultad</th>
              <th>Área</th>
              <th>Publicaciones</th>
              <th>Estado</th>
              <th v-if="isAdmin">Acciones</th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="!filtrados.length">
              <td :colspan="isAdmin ? 6 : 5">Sin resultados</td>
            </tr>
            <tr v-for="p in filtrados" :key="p.correo">
              <td>
                <b>{{ p.nombre }}</b>
                <small>{{ p.correo }}</small>
                <small v-if="p.tituloAcademico">{{ p.tituloAcademico }}</small>
              </td>
              <td>{{ p.facultad }}</td>
              <td>{{ p.area }}</td>
              <td>{{ p.publicaciones }}</td>
              <td><StatusBadge :estado="p.estado" /></td>
              <td v-if="isAdmin">
                <div class="actions">
                  <button type="button" title="Editar" @click="openEdit(p)">✎</button>
                  <button
                    type="button"
                    :title="p.estado === 'Activo' ? 'Desactivar' : 'Activar'"
                    @click="toggleInvestigadorEstado(p.correo)"
                  >
                    {{ p.estado === 'Activo' ? '⏸' : '▶' }}
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </AppLayout>
</template>
```

### Archivo: `src/views/ReportesView.vue`

```vue
<script setup>
import { computed, ref } from 'vue'
import AppLayout from '@/layouts/AppLayout.vue'
import BarChart from '@/components/BarChart.vue'
import { AREAS } from '@/data/seed'
import { useUleamStore } from '@/stores/uleam'

const { state, updateReportFilters, showToast } = useUleamStore()

const availableYears = computed(() => {
  const current = new Date().getFullYear()
  const years = []
  for (let y = 2021; y <= Math.max(2026, current); y += 1) years.push(y)
  return years
})

const from = ref(state.reportFilters?.from || '2021')
const to = ref(state.reportFilters?.to || String(Math.max(2026, new Date().getFullYear())))
const area = ref(state.reportFilters?.area || '')
const filterError = ref('')
const applied = ref({
  from: Number(from.value),
  to: Number(to.value),
  area: area.value,
})

function applyFilters() {
  filterError.value = ''
  const desde = Number(from.value)
  const hasta = Number(to.value)
  if (Number.isNaN(desde) || Number.isNaN(hasta) || desde > hasta) {
    filterError.value = 'El año inicial no puede ser mayor que el año final.'
    showToast(filterError.value)
    return
  }
  applied.value = { from: desde, to: hasta, area: area.value }
  updateReportFilters({ from: String(desde), to: String(hasta), area: area.value })
}

const filtradas = computed(() =>
  state.publicaciones.filter((p) => {
    const anio = Number(p.fecha.slice(0, 4))
    return (
      anio >= applied.value.from &&
      anio <= applied.value.to &&
      (!applied.value.area || p.area === applied.value.area)
    )
  }),
)

const reportTotal = computed(() => filtradas.value.length)
const reportResearchers = computed(() => state.investigadores.length)
const reportRate = computed(() => {
  if (!filtradas.value.length) return '0 %'
  const aprobadas = filtradas.value.filter((p) => p.estado === 'Aprobada').length
  return `${Math.round((aprobadas / filtradas.value.length) * 100)} %`
})
const reportPending = computed(
  () => filtradas.value.filter((p) => p.estado === 'En revisión').length,
)

const areaStats = computed(() =>
  AREAS.map((nombre) => {
    const cantidad = filtradas.value.filter((p) => p.area === nombre).length
    const porcentaje = filtradas.value.length ? (cantidad / filtradas.value.length) * 100 : 0
    return { nombre, cantidad, porcentaje }
  }),
)

const years = computed(() => {
  const list = []
  for (let y = applied.value.from; y <= applied.value.to; y += 1) list.push(y)
  return list
})

const barValues = computed(() =>
  years.value.map((y) => filtradas.value.filter((p) => p.fecha.startsWith(String(y))).length),
)

const tableRows = computed(() =>
  AREAS.map((nombre) => {
    const lista = filtradas.value.filter((p) => p.area === nombre)
    return {
      area: nombre,
      total: lista.length,
      aprobadas: lista.filter((p) => p.estado === 'Aprobada').length,
      revision: lista.filter((p) => p.estado === 'En revisión').length,
      observadas: lista.filter((p) => p.estado === 'Observada').length,
    }
  }),
)

function downloadFile(content, filename, mimeType) {
  const url = URL.createObjectURL(new Blob([content], { type: mimeType }))
  const enlace = document.createElement('a')
  enlace.href = url
  enlace.download = filename
  enlace.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

function exportCsv() {
  const columnas = ['id', 'titulo', 'autores', 'area', 'fecha', 'estado', 'doi']
  const csv = [
    columnas.join(','),
    ...filtradas.value.map((p) =>
      columnas.map((c) => `"${String(p[c] || '').replace(/"/g, '""')}"`).join(','),
    ),
  ].join('\r\n')

  downloadFile('\ufeff' + csv, 'reporte_uleam.csv', 'text/csv;charset=utf-8')
  showToast('Reporte CSV exportado')
}

function exportJson() {
  const payload = {
    institucion: 'Universidad Laica Eloy Alfaro de Manabí (ULEAM)',
    filtros: applied.value,
    generadoEn: new Date().toISOString(),
    resumen: {
      totalPublicaciones: reportTotal.value,
      investigadores: reportResearchers.value,
      tasaAprobacion: reportRate.value,
      enRevision: reportPending.value,
      porArea: tableRows.value,
    },
    publicaciones: filtradas.value,
  }

  downloadFile(JSON.stringify(payload, null, 2), 'reporte_uleam.json', 'application/json;charset=utf-8')
  showToast('Reporte JSON exportado')
}
</script>

<template>
  <AppLayout title="Reportes">
    <div class="heading">
      <div>
        <h1>Reportes de producción científica</h1>
        <p>Una visión consolidada de los registros disponibles.</p>
      </div>
      <div class="btn-group">
        <button class="btn" type="button" @click="exportJson">{ } Exportar JSON</button>
        <button class="btn primary" type="button" @click="exportCsv">↓ Exportar CSV</button>
      </div>
    </div>

    <section class="card">
      <div class="toolbar">
        <select v-model="from" aria-label="Desde" @change="filterError = ''">
          <option v-for="y in availableYears" :key="'f' + y" :value="String(y)">
            {{ y }}
          </option>
        </select>
        <select v-model="to" aria-label="Hasta" @change="filterError = ''">
          <option v-for="y in availableYears" :key="'t' + y" :value="String(y)">
            {{ y }}
          </option>
        </select>
        <select v-model="area" aria-label="Área">
          <option value="">Todas las áreas</option>
          <option v-for="a in AREAS" :key="a" :value="a">{{ a }}</option>
        </select>
        <button class="btn" type="button" @click="applyFilters">Aplicar filtros</button>
      </div>
      <p v-if="filterError" class="field-error">{{ filterError }}</p>
    </section>

    <div class="grid" style="margin-top: 18px">
      <div class="card stat">
        <span>Publicaciones del periodo</span>
        <strong>{{ reportTotal }}</strong>
      </div>
      <div class="card stat">
        <span>Investigadores registrados</span>
        <strong>{{ reportResearchers }}</strong>
      </div>
      <div class="card stat">
        <span>Tasa de aprobación</span>
        <strong>{{ reportRate }}</strong>
      </div>
      <div class="card stat">
        <span>En revisión</span>
        <strong>{{ reportPending }}</strong>
      </div>
    </div>

    <div class="two">
      <section class="card">
        <h2>Distribución por área</h2>
        <div>
          <div v-for="item in areaStats" :key="item.nombre" style="margin-bottom: 12px">
            <p>
              {{ item.nombre }}
              <b style="float: right">{{ item.cantidad }}</b>
            </p>
            <div class="progress">
              <div :style="{ width: item.porcentaje + '%' }"></div>
            </div>
          </div>
        </div>
      </section>
      <section class="card">
        <h2>Publicaciones por año</h2>
        <BarChart :values="barValues" :labels="years" />
      </section>
    </div>

    <section class="card" style="margin-top: 18px">
      <h2>Resumen por área</h2>
      <div class="tablewrap">
        <table>
          <thead>
            <tr>
              <th>Área</th>
              <th>Total</th>
              <th>Aprobadas</th>
              <th>En revisión</th>
              <th>Observadas</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in tableRows" :key="row.area">
              <td>{{ row.area }}</td>
              <td>{{ row.total }}</td>
              <td>{{ row.aprobadas }}</td>
              <td>{{ row.revision }}</td>
              <td>{{ row.observadas }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </AppLayout>
</template>
```

### Archivo: `src/views/CuentaView.vue`

```vue
<script setup>
import { onMounted, reactive, ref } from 'vue'
import AppLayout from '@/layouts/AppLayout.vue'
import { AREAS, FACULTADES } from '@/data/seed'
import { useUleamStore } from '@/stores/uleam'
import {
  cleanText,
  isValidOrcid,
  isValidPersonName,
} from '@/utils/validators'

const {
  state,
  updateSesion,
  updatePreferencias,
  exportRepositoryJson,
  importRepositoryJson,
  resetDemoData,
  showToast,
} = useUleamStore()

const jsonInput = ref(null)

const form = reactive({
  nombres: '',
  apellidos: '',
  facultad: 'FCVT',
  area: 'Tecnología',
  tituloAcademico: '',
  orcid: '',
  bio: '',
})

const errors = reactive({
  nombres: '',
  apellidos: '',
  facultad: '',
  area: '',
  tituloAcademico: '',
  orcid: '',
  bio: '',
})

const prefs = reactive({
  notificaciones: false,
  visible: false,
  resumen: false,
})

onMounted(() => {
  Object.assign(form, {
    nombres: state.sesion?.nombres || '',
    apellidos: state.sesion?.apellidos || '',
    facultad: state.sesion?.facultad || 'FCVT',
    area: state.sesion?.area || 'Tecnología',
    tituloAcademico: state.sesion?.tituloAcademico || '',
    orcid: state.sesion?.orcid || '',
    bio: state.sesion?.bio || '',
  })
  Object.assign(prefs, {
    notificaciones: !!state.preferencias?.notificaciones,
    visible: !!state.preferencias?.visible,
    resumen: !!state.preferencias?.resumen,
  })
})

function validate() {
  Object.keys(errors).forEach((k) => {
    errors[k] = ''
  })

  if (!isValidPersonName(form.nombres)) {
    errors.nombres = 'Ingresa nombres válidos (solo letras, mínimo 2 caracteres).'
  }
  if (!isValidPersonName(form.apellidos)) {
    errors.apellidos = 'Ingresa apellidos válidos (solo letras, mínimo 2 caracteres).'
  }
  if (!FACULTADES.includes(form.facultad)) {
    errors.facultad = 'Selecciona una facultad válida.'
  }
  if (!AREAS.includes(form.area)) {
    errors.area = 'Selecciona un área de investigación válida.'
  }
  const titulo = cleanText(form.tituloAcademico)
  if (titulo && titulo.length < 3) {
    errors.tituloAcademico = 'Si ingresas título académico, debe tener al menos 3 caracteres.'
  }
  if (!isValidOrcid(form.orcid)) {
    errors.orcid = 'Formato ORCID inválido. Ejemplo: 0000-0002-1825-0097.'
  }
  if (cleanText(form.bio).length > 500) {
    errors.bio = 'La biografía no puede superar los 500 caracteres.'
  }

  return Object.values(errors).every((e) => !e)
}

function onSubmit() {
  if (!validate()) {
    showToast('Revisa los campos señalados en tu perfil.')
    return
  }

  updateSesion({
    nombres: cleanText(form.nombres),
    apellidos: cleanText(form.apellidos),
    facultad: form.facultad,
    area: form.area,
    tituloAcademico: cleanText(form.tituloAcademico),
    orcid: cleanText(form.orcid).toUpperCase(),
    bio: cleanText(form.bio),
  })
  updatePreferencias({ ...prefs })
  showToast('Cambios guardados y sincronizados')
}

function downloadBackupJson() {
  const json = exportRepositoryJson()
  const url = URL.createObjectURL(new Blob([json], { type: 'application/json;charset=utf-8' }))
  const enlace = document.createElement('a')
  enlace.href = url
  enlace.download = 'respaldo_publicaciones_uleam.json'
  enlace.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
  showToast('Respaldo JSON descargado')
}

function onImportJsonChange(event) {
  const file = event.target.files?.[0]
  if (!file) return
  if (!file.name.toLowerCase().endsWith('.json') && file.type !== 'application/json') {
    showToast('Selecciona un archivo con extensión .json.')
    return
  }
  const reader = new FileReader()
  reader.onload = () => {
    importRepositoryJson(String(reader.result || ''))
    if (jsonInput.value) jsonInput.value.value = ''
  }
  reader.readAsText(file, 'utf-8')
}

function onResetDemo() {
  if (confirm('¿Restaurar publicaciones e investigadores iniciales desde los archivos JSON?')) {
    resetDemoData()
  }
}
</script>

<template>
  <AppLayout title="Cuenta">
    <div class="heading">
      <div>
        <h1>Configuración de cuenta</h1>
        <p>Mantén tu información actualizada y gestiona tus preferencias y respaldos JSON.</p>
      </div>
    </div>

    <form novalidate @submit.prevent="onSubmit">
      <div class="split">
        <div>
          <section class="card">
            <h2>Perfil personal</h2>
            <div class="formgrid">
              <div class="field">
                <label for="nombres">Nombres *</label>
                <input
                  id="nombres"
                  v-model="form.nombres"
                  :class="{ 'input-invalid': errors.nombres }"
                  @input="errors.nombres = ''"
                />
                <p v-if="errors.nombres" class="field-error">{{ errors.nombres }}</p>
              </div>
              <div class="field">
                <label for="apellidos">Apellidos *</label>
                <input
                  id="apellidos"
                  v-model="form.apellidos"
                  :class="{ 'input-invalid': errors.apellidos }"
                  @input="errors.apellidos = ''"
                />
                <p v-if="errors.apellidos" class="field-error">{{ errors.apellidos }}</p>
              </div>
            </div>
          </section>

          <section class="card" style="margin-top: 18px">
            <h2>Información académica</h2>
            <div class="formgrid">
              <div class="field">
                <label for="facultad">Facultad *</label>
                <select id="facultad" v-model="form.facultad">
                  <option v-for="f in FACULTADES" :key="f" :value="f">{{ f }}</option>
                </select>
                <p v-if="errors.facultad" class="field-error">{{ errors.facultad }}</p>
              </div>
              <div class="field">
                <label for="area">Área de investigación *</label>
                <select id="area" v-model="form.area">
                  <option v-for="a in AREAS" :key="a" :value="a">{{ a }}</option>
                </select>
                <p v-if="errors.area" class="field-error">{{ errors.area }}</p>
              </div>
              <div class="field">
                <label for="tituloAcademico">Título académico</label>
                <input
                  id="tituloAcademico"
                  v-model="form.tituloAcademico"
                  placeholder="Ej. Mgtr. en Ingeniería de Software"
                  :class="{ 'input-invalid': errors.tituloAcademico }"
                  @input="errors.tituloAcademico = ''"
                />
                <p v-if="errors.tituloAcademico" class="field-error">
                  {{ errors.tituloAcademico }}
                </p>
              </div>
              <div class="field">
                <label for="orcid">ORCID</label>
                <input
                  id="orcid"
                  v-model="form.orcid"
                  placeholder="0000-0000-0000-0000"
                  :class="{ 'input-invalid': errors.orcid }"
                  @input="errors.orcid = ''"
                />
                <p v-if="errors.orcid" class="field-error">{{ errors.orcid }}</p>
              </div>
              <div class="field full">
                <label for="bio">Sobre mí ({{ cleanText(form.bio).length }}/500)</label>
                <textarea
                  id="bio"
                  v-model="form.bio"
                  rows="5"
                  :class="{ 'input-invalid': errors.bio }"
                  @input="errors.bio = ''"
                />
                <p v-if="errors.bio" class="field-error">{{ errors.bio }}</p>
              </div>
            </div>
          </section>
        </div>

        <aside>
          <section class="card">
            <h2>Correo y seguridad</h2>
            <label for="accountEmail">Correo institucional</label>
            <input id="accountEmail" :value="state.sesion?.correo || ''" disabled />
            <p class="hint">
              Los cambios de perfil y preferencias se guardan en <code>localStorage</code>.
            </p>
          </section>

          <section class="card" style="margin-top: 18px">
            <h2>Preferencias</h2>
            <label class="check">
              <input v-model="prefs.notificaciones" type="checkbox" />
              Recibir notificaciones de revisión
            </label>
            <label class="check">
              <input v-model="prefs.visible" type="checkbox" />
              Perfil visible en el directorio
            </label>
            <label class="check">
              <input v-model="prefs.resumen" type="checkbox" />
              Resumen semanal por correo
            </label>
          </section>

          <section class="card" style="margin-top: 18px">
            <h2>Respaldo en formato JSON</h2>
            <p class="hint">
              Exporta o restaura tus publicaciones e investigadores almacenados localmente en JSON.
            </p>
            <div class="btn-group" style="margin-top: 12px">
              <button class="btn" type="button" @click="downloadBackupJson">
                ↓ Exportar respaldo JSON
              </button>
              <label class="btn" style="margin: 0; cursor: pointer">
                ↑ Importar JSON
                <input
                  ref="jsonInput"
                  accept="application/json,.json"
                  type="file"
                  style="display: none"
                  @change="onImportJsonChange"
                />
              </label>
              <button class="btn danger" type="button" @click="onResetDemo">
                Restaurar datos base
              </button>
            </div>
          </section>
        </aside>
      </div>

      <div style="display: flex; justify-content: flex-end; margin-top: 20px">
        <button class="btn primary" type="submit">Guardar cambios</button>
      </div>
    </form>
  </AppLayout>
</template>
```

### Archivo: `src/assets/main.css`

```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

:root {
    --green: #167453;
    --pale: #e9f4ef;
    --bg: #f6f8fa;
    --ink: #25333b;
    --muted: #79858c;
    --border: #e4e9eb
}

* {
    box-sizing: border-box
}

body {
    margin: 0;
    font-family: Inter, Arial, sans-serif;
    background: var(--bg);
    color: var(--ink);
    font-size: 14px
}

a {
    color: var(--green);
    text-decoration: none
}

button,
input,
select,
textarea {
    font: inherit
}

button {
    cursor: pointer
}

.layout {
    display: grid;
    grid-template-columns: 240px 1fr;
    min-height: 100vh
}

.sidebar {
    background: white;
    border-right: 1px solid var(--border);
    padding: 27px 17px;
    display: flex;
    flex-direction: column;
    gap: 30px
}

.brand {
    font-size: 30px;
    font-weight: 800;
    color: var(--green)
}

.brand small {
    display: block;
    font-size: 11px;
    font-weight: 400;
    color: var(--muted);
    line-height: 1.6;
    margin-top: 5px
}

.side-label {
    font-size: 10px;
    color: var(--muted);
    letter-spacing: 1px;
    margin: 0 10px 12px
}

.nav {
    display: grid;
    gap: 7px
}

.nav a {
    padding: 13px;
    border-radius: 9px;
    color: #56656c;
    display: flex;
    gap: 11px;
    align-items: center
}

.nav a:hover,
.nav a.active {
    background: var(--pale);
    color: var(--green);
    font-weight: 700
}

.side-bottom {
    margin-top: auto;
    font-size: 12px;
    color: var(--muted)
}

.side-bottom .card {
    padding: 15px
}

.topbar {
    background: white;
    border-bottom: 1px solid var(--border);
    padding: 19px 30px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    color: var(--muted);
    font-size: 12px
}

.avatar {
    display: inline-grid;
    place-items: center;
    background: var(--pale);
    color: var(--green);
    width: 36px;
    height: 36px;
    border-radius: 50%;
    font-weight: 700
}

.profile {
    display: flex;
    align-items: center;
    gap: 10px;
    color: var(--ink)
}

main {
    padding: 32px;
    max-width: 1450px;
    margin: auto
}

.heading {
    display: flex;
    justify-content: space-between;
    gap: 16px;
    align-items: center;
    margin-bottom: 24px
}

.heading h1 {
    font-size: 27px;
    font-weight: 600;
    margin: 0 0 9px
}

.heading p,
.muted {
    color: var(--muted)
}

.heading p {
    margin: 0
}

.card {
    background: #fff;
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 22px;
    box-shadow: 0 3px 14px #1b3c2b06
}

.card h2 {
    font-size: 16px;
    margin: 0 0 20px
}

.grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 16px
}

.two {
    display: grid;
    grid-template-columns: 1.45fr 1fr;
    gap: 18px;
    margin-top: 20px
}

.three {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 16px
}

.stat strong {
    display: block;
    font-size: 30px;
    font-weight: 600;
    margin: 12px 0
}

.stat small {
    color: var(--muted)
}

.btn {
    border: 1px solid var(--border);
    border-radius: 7px;
    padding: 11px 17px;
    background: white;
    color: var(--ink);
    display: inline-block
}

.btn.primary {
    background: var(--green);
    color: white;
    border-color: var(--green)
}

.btn.danger {
    color: #b34a4a
}

.btn:hover {
    filter: brightness(.96)
}

.toolbar {
    display: flex;
    gap: 12px;
    flex-wrap: wrap;
    margin-bottom: 18px
}

.toolbar input {
    flex: 2;
    min-width: 200px
}

.toolbar select {
    flex: 1;
    min-width: 130px
}

input,
select,
textarea {
    width: 100%;
    padding: 12px;
    border: 1px solid var(--border);
    border-radius: 7px;
    background: #fff;
    color: var(--ink)
}

input:focus,
select:focus,
textarea:focus {
    outline: 2px solid #91c9b0
}

label {
    display: block;
    font-size: 12px;
    font-weight: 600;
    margin-bottom: 8px
}

.field {
    margin-bottom: 18px
}

.field-error {
    color: #b34a4a;
    font-size: 12px;
    margin: 6px 0 0;
    line-height: 1.4
}

.input-invalid {
    border-color: #c95858 !important;
    background: #fff9f9
}

.input-invalid:focus {
    outline: 2px solid #eab3b3
}

.btn-group {
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
    align-items: center
}

.formgrid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0 16px
}

.full {
    grid-column: 1/-1
}

.hint {
    color: var(--muted);
    font-size: 12px;
    line-height: 1.6
}

.tablewrap {
    overflow-x: auto
}

table {
    border-collapse: collapse;
    width: 100%;
    text-align: left
}

th {
    background: #f7f9fa;
    color: #65727a;
    font-size: 11px;
    text-transform: uppercase
}

th,
td {
    padding: 16px;
    border-bottom: 1px solid var(--border);
    vertical-align: middle
}

td small {
    display: block;
    color: var(--muted);
    margin-top: 5px
}

.pill {
    display: inline-block;
    border-radius: 30px;
    padding: 7px 10px;
    font-size: 11px;
    background: #e8f5ef;
    color: #167453;
    white-space: nowrap
}

.pill.revision {
    background: #fff4e4;
    color: #94631d
}

.pill.observada {
    background: #fceced;
    color: #a34444
}

.actions {
    display: flex;
    gap: 7px
}

.actions button {
    border: 0;
    background: transparent;
    color: var(--green);
    padding: 6px
}

.tabs {
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
    margin-bottom: 15px
}

.tabs button {
    border: 0;
    background: transparent;
    padding: 12px;
    color: var(--muted)
}

.tabs button.active {
    color: var(--green);
    border-bottom: 2px solid var(--green);
    font-weight: 700
}

.rowitem {
    padding: 14px 0;
    border-bottom: 1px solid var(--border);
    display: flex;
    justify-content: space-between;
    gap: 15px
}

.rowitem:last-child {
    border: 0
}

.bar-chart {
    height: 240px;
    display: flex;
    align-items: end;
    gap: 18px;
    padding: 15px 4px 0;
    border-bottom: 1px solid var(--border)
}

.bar-unit {
    flex: 1;
    text-align: center;
    min-width: 0
}

.bar {
    background: #a5c8b8;
    border-radius: 5px 5px 0 0;
    margin: auto;
    width: 75%;
    max-width: 65px
}

.bar-unit:last-child .bar {
    background: var(--green)
}

.bar-unit small {
    display: block;
    margin: 8px 0;
    color: var(--muted)
}

.bar-unit b {
    font-size: 11px;
    color: var(--green)
}

.empty {
    padding: 25px;
    text-align: center;
    color: var(--muted)
}

.notice {
    background: var(--pale);
    padding: 14px;
    border-radius: 8px;
    color: var(--green);
    margin: 15px 0
}

.auth {
    min-height: 100vh;
    display: grid;
    grid-template-columns: 46% 54%;
    background: white
}

.auth-left {
    background: #f5f7f8;
    padding: 8vw 6vw
}

.auth-left h1 {
    font-size: 35px;
    line-height: 1.25;
    margin-top: 65px
}

.auth-right {
    display: grid;
    place-items: center;
    padding: 45px 25px
}

.auth-box {
    width: min(100%, 480px)
}

.auth-box h1 {
    font-size: 27px;
    font-weight: 600
}

.auth-box .btn {
    width: 100%;
    text-align: center
}

.auth-links {
    text-align: center;
    display: grid;
    gap: 17px;
    margin-top: 20px
}

.check {
    display: flex;
    align-items: center;
    gap: 9px;
    font-weight: 400
}

.check input {
    width: auto
}

.toast {
    position: fixed;
    right: 20px;
    bottom: 20px;
    background: #203d31;
    color: white;
    padding: 14px 20px;
    border-radius: 9px;
    box-shadow: 0 8px 30px #0002;
    z-index: 10
}

.split {
    display: grid;
    grid-template-columns: 2fr 1fr;
    gap: 18px
}

.progress {
    background: #e9eeeb;
    height: 9px;
    border-radius: 9px;
    overflow: hidden
}

.progress>div {
    height: 100%;
    background: var(--green)
}

.mobile-toggle {
    display: none
}

@media(max-width:1050px) {
    .grid {
        grid-template-columns: repeat(2, 1fr)
    }

    .two,
    .split {
        grid-template-columns: 1fr
    }

    .layout {
        grid-template-columns: 195px 1fr
    }

    main {
        padding: 22px
    }
}

@media(max-width:700px) {
    .layout {
        display: block
    }

    .sidebar {
        display: none
    }

    .sidebar.open {
        display: flex;
        position: absolute;
        z-index: 5;
        box-shadow: 0 8px 25px #0002;
        width: 240px
    }

    .mobile-toggle {
        display: inline-block
    }

    .topbar {
        padding: 14px
    }

    .topbar>span {
        display: none
    }

    .grid,
    .three,
    .formgrid {
        grid-template-columns: 1fr
    }

    .auth {
        grid-template-columns: 1fr
    }

    .auth-left {
        padding: 25px
    }

    .auth-left h1 {
        font-size: 22px;
        margin: 15px 0
    }

    .auth-right {
        padding: 25px
    }

    .heading {
        align-items: start;
        flex-direction: column
    }

    .card {
        padding: 16px
    }

    main {
        padding: 17px
    }

    th,
    td {
        padding: 11px
    }
}
```

---

## 7. Manual de usuario del sistema web

### 7.1 Ejecución local del proyecto
1. Abrir una terminal en la carpeta `Proyecto_Publicaciones_Uleam/Segunda_Revision/Publicaciones_Uleam`.
2. Instalar dependencias (si aún no existe `node_modules`): `npm install`.
3. Iniciar el servidor de desarrollo con `npm run dev` y abrir la dirección local mostrada en consola (normalmente `http://localhost:5173`).

### 7.2 Acceso al sistema (Inicio de sesión y Registro)
1. Al ingresar en la ruta raíz (`/`), se muestra la pantalla de **Inicio de sesión**.
2. Para pruebas rápidas sin registro previo, utiliza los botones:
   - **Entrar como Administrador (demo):** accede con el perfil de **María Cedeño** para revisar, aprobar u observar publicaciones, gestionar investigadores y generar reportes.
   - **Entrar como Docente (demo):** accede con el perfil de **Luis Zambrano** para registrar publicaciones y corregir observaciones.
3. Para crear una cuenta nueva, haz clic en **Crear cuenta (Estudiante / Docente)** (`/registro`), completa nombres, apellidos, cédula ecuatoriana válida (10 dígitos), vinculación, facultad, área, correo `@uleam.edu.ec` o `@live.uleam.edu.ec`, contraseña segura (mínimo 8 caracteres, mayúscula, minúscula y número) y acepta los términos.

### 7.3 Panel Principal (Inicio)
- En `/inicio`, visualiza cuatro tarjetas de resumen (total de publicaciones o propias, total de investigadores, pendientes y aprobadas), el listado de envíos recientes y el gráfico de barras de producción científica por año.
- Utiliza el botón **＋ Nueva publicación** para registrar un artículo inmediatamente.

### 7.4 Registrar y corregir publicaciones
1. Ingresa a **Nueva publicación** (`/nueva-publicacion`) desde el menú lateral o el botón principal.
2. Completa los campos obligatorios marcados con `*`: **Título**, **Autores**, **Área de investigación**, **Resumen** (mínimo 30 caracteres), **Palabras clave** (mínimo 2 separadas por `;` o `,`) y **Fecha de publicación** (no futura). Opcionalmente ingresa **Revista/editorial**, **DOI** y selecciona un archivo **PDF** (máximo 20 MB, validado localmente guardando el nombre del archivo como referencia).
3. Al presionar **✓ Guardar publicación**, el artículo se guarda en `localStorage` con estado **En revisión** y aparece en **Mis publicaciones** (`/mis-publicaciones`).
4. Si el administrador marca la publicación como **Observada**, el autor verá el aviso de justificación tanto en **Mis publicaciones** como al pulsar el icono de edición (**✎**). Tras corregir y guardar, el artículo regresa automáticamente a **En revisión**.

### 7.5 Catálogo institucional, Detalle y Revisión administrativa
1. En **Publicaciones** (`/publicaciones`), busca artículos por título, autor o DOI, filtra por año/área o utiliza las pestañas de estado.
2. Haz clic en **◉** (o **✓** como Administrador) para abrir **Detalle de publicación** (`/detalle/:id`).
3. En la pantalla de detalle puedes:
   - Copiar la referencia en formato **APA** con el botón **Copiar cita APA**.
   - Descargar la ficha técnica en formato **JSON** con **{ } Exportar JSON**.
   - *(Solo Administrador)* Utilizar el panel **Revisión administrativa** para asignar el estado **Aprobada**, **En revisión** u **Observada** (ingresando la justificación) y pulsar **Guardar revisión**.

### 7.6 Explorar e Investigadores
- En **Explorar** (`/explorar`), consulta los artículos **Aprobados** junto con los investigadores registrados, filtrando por texto, área o tipo (`Todos`, `Artículos`, `Investigadores`).
- En **Investigadores** (`/investigadores`), filtra el directorio por facultad y estado. El **Administrador** dispone además del botón **＋ Registrar investigador** y acciones por fila para editar datos o activar/inactivar investigadores.

### 7.7 Reportes estadísticos (Administrador)
1. Ingresa a **Reportes** (`/reportes`) desde el menú lateral.
2. Selecciona el rango de años (**Desde** / **Hasta**) y el **Área**; haz clic en **Aplicar filtros**.
3. Visualiza los KPIs del periodo, la distribución porcentual por área, el gráfico por año y la tabla resumen.
4. Descarga los resultados filtrados en **↓ Exportar CSV** o **{ } Exportar JSON**.

### 7.8 Configuración de cuenta y Respaldo JSON
1. Accede a **Cuenta** (`/cuenta`) para actualizar tus nombres, apellidos, facultad, área, título académico, código **ORCID** y biografía.
2. Marca o desmarca **Perfil visible en el directorio** para controlar tu presencia activa en el directorio institucional y guarda los cambios.
3. En la tarjeta **Respaldo en formato JSON**, puedes:
   - Descargar una copia de seguridad completa (`respaldo_publicaciones_uleam.json`) con **↓ Exportar respaldo JSON**.
   - Restaurar datos desde un archivo `.json` previo mediante **↑ Importar JSON**.
   - Volver a los datos semilla originales con **Restaurar datos base**.

---

## 8. Conclusión del proyecto

El desarrollo del **Software Web de Gestión de Publicaciones Científicas para la ULEAM** permitió aplicar de forma integral los principios del desarrollo de aplicaciones web del lado del cliente. A partir del análisis completo del proceso editorial académico en la Universidad Laica Eloy Alfaro de Manabí, se diseñó e implementó una solución estructurada con **Vue.js 3**, **Vite** y **Vue Router** que separa claramente las responsabilidades según el rol del usuario (**Estudiante**, **Docente** y **Administrador**).

La incorporación de datos semiestructurados en **JSON** (tanto para la carga inicial como para la exportación, importación y respaldo), la persistencia sincronizada en `localStorage` en todas las interfaces de registro y procesamiento, y la validación rigurosa en **JavaScript** (incluyendo cédula ecuatoriana, correo institucional, DOI, ORCID, fechas y archivos PDF) garantizan la consistencia y trazabilidad de la información directamente en el navegador del cliente.

---

## 9. Bibliografía

- Crockford, D., & ECMA International. (2017). *Standard ECMA-404: The JSON Data Interchange Syntax* (2.ª ed.). ECMA International. https://ecma-international.org/publications-and-standards/standards/ecma-404/
- Mozilla Developer Network (MDN). (2025). *Window: localStorage property*. MDN Web Docs. https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage
- Mozilla Developer Network (MDN). (2025). *Client-side form validation*. MDN Web Docs. https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Form_validation
- Universidad Laica Eloy Alfaro de Manabí (ULEAM). (2025). *Portal institucional y producción científica universitaria*. Manta, Ecuador. https://www.uleam.edu.ec/
- Vite Contributors. (2025). *Vite: Next Generation Frontend Tooling — Getting Started*. https://vite.dev/guide/
- Vue.js Core Team. (2025). *Vue.js 3 Official Documentation — Composition API & Reactivity*. https://vuejs.org/guide/introduction.html
- Vue Router Core Team. (2025). *Vue Router Official Documentation — Navigation Guards & History Modes*. https://router.vuejs.org/guide/
