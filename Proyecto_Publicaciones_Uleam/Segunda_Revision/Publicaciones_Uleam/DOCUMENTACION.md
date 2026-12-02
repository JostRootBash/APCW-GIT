# Documentación del Proyecto Autónomo — Segundo Parcial

## Sistema Web de Gestión de Publicaciones Científicas – ULEAM

- **Institución:** Universidad Laica Eloy Alfaro de Manabí (ULEAM) – Manta, Manabí, Ecuador
- **Asignatura:** Aplicaciones para el Cliente Web
- **Tipo de trabajo:** Trabajo Autónomo (Segundo Parcial)
- **URL de publicación (Hosting):** _(Completar aquí con el enlace generado en Vercel / Netlify / GitHub Pages tras el despliegue)_

---

## 1. Planteamiento del Proyecto

### 1.1 Descripción del problema
En el entorno universitario de la ULEAM, docentes y estudiantes generan artículos e investigaciones científicas que requieren registro, clasificación por área de conocimiento, validación editorial y consulta pública por parte de la comunidad académica. Sin una interfaz web centralizada en el cliente, el seguimiento de observaciones editoriales, el control de versiones corregidas y la obtención de métricas consolidadas por facultad, año y área resultan dispersos y poco trazables.

### 1.2 Objetivos

- **Objetivo General:** Desarrollar una aplicación web del lado del cliente orientada a la gestión, revisión editorial, exploración y reporte de la producción científica de la comunidad universitaria de la ULEAM (Manta, Ecuador).
- **Objetivos Específicos:**
  1. Analizar el flujo completo de registro, revisión y publicación científica con roles diferenciados (**Estudiante**, **Docente** y **Administrador**).
  2. Implementar el sistema mediante un framework moderno (**Vue.js 3 + Vite**), librerías de enrutamiento (**Vue Router**) y formatos semiestructurados (**JSON**).
  3. Garantizar persistencia de datos en el lado del cliente mediante `localStorage` y cookies en todas las interfaces de registro, edición, revisión, perfil y directorio.
  4. Validar todos los campos de entrada mediante JavaScript, con mensajes claros por campo y reglas específicas (cédula ecuatoriana, correo institucional ULEAM, contraseña segura, DOI, ORCID, fechas y archivos PDF).
  5. Preparar y publicar la aplicación web en un servicio de hosting gratuito.

### 1.3 Análisis del proceso y flujo de trabajo

1. **Autenticación y registro (`LoginView` / `RegisterView`):**
   - Estudiantes y docentes se registran con cédula ecuatoriana válida y correo institucional `@uleam.edu.ec` o `@live.uleam.edu.ec`.
   - El sistema incluye acceso de demostración para probar rápidamente los roles **Administrador** y **Docente**.
2. **Registro de contribución científica (`NuevaPublicacionView`):**
   - El autor ingresa título, autores, área de investigación, resumen, palabras clave, revista, fecha, DOI opcional y respaldo PDF local.
   - Al guardar, toda nueva contribución ingresa automáticamente con estado **`En revisión`**.
3. **Revisión editorial (`DetalleView` + `ReviewPanel`):**
   - El **Administrador** evalúa la publicación y puede cambiar su estado a **`Aprobada`**, **`En revisión`** u **`Observada`** (exigiendo una justificación escrita cuando se observa).
4. **Corrección del autor (`MisPublicacionesView` → `NuevaPublicacionView` en modo edición):**
   - Si una publicación fue marcada como **`Observada`**, el autor visualiza la justificación del administrador, edita su envío y al guardar vuelve automáticamente al estado **`En revisión`**.
5. **Difusión, directorio y reportes (`ExplorarView`, `InvestigadoresView`, `ReportesView`):**
   - Las publicaciones **`Aprobada`** se muestran en la vista de exploración comunitaria.
   - Los investigadores registrados y visibles aparecen en el directorio institucional, el cual puede ser administrado por el rol Administrador.
   - El Administrador accede a reportes estadísticos por periodo y área con exportación en **CSV** y **JSON**.

---

## 2. Identificación de Interfaces y Funcionalidades

| N.º | Vista / Archivo | Ruta | Roles con acceso | Funcionalidades principales |
| --- | --- | --- | --- | --- |
| 1 | `LoginView.vue` | `/` | Invitado | Inicio de sesión institucional, mostrar/ocultar contraseña, cookie «Recordar sesión», acceso demo Administrador y Docente. |
| 2 | `RegisterView.vue` | `/registro` | Invitado | Registro de cuentas de Estudiante/Docente con validación JS por campo, guardado en `uleam_usuarios` y alta automática en el directorio. |
| 3 | `InicioView.vue` | `/inicio` | Autenticado | Panel resumen (KPIs de publicaciones, investigadores, pendientes y aprobadas), envíos recientes y gráfico de barras dinámico por año. |
| 4 | `MisPublicacionesView.vue` | `/mis-publicaciones` | Autenticado | Listado personal filtrado por estado (`En revisión`, `Observada`, `Aprobada`), visualización de observaciones, edición y eliminación. |
| 5 | `PublicacionesView.vue` | `/publicaciones` | Autenticado | Catálogo institucional completo con búsqueda por texto, filtros por año/área/estado, pestañas con conteo y acciones CRUD según rol. |
| 6 | `NuevaPublicacionView.vue` | `/nueva-publicacion`, `/editar/:id` | Autenticado | Creación y corrección de publicaciones científicas, validación local de PDF (≤ 20 MB), DOI, fecha, palabras clave y atención a observaciones. |
| 7 | `DetalleView.vue` + `ReviewPanel.vue` | `/detalle/:id` | Autenticado | Ficha completa del artículo, copia de cita en formato **APA**, exportación individual en **JSON** y panel de revisión para Administrador. |
| 8 | `ExplorarView.vue` | `/explorar` | Autenticado | Descubrimiento de artículos aprobados e investigadores filtrados por búsqueda y área científica. |
| 9 | `InvestigadoresView.vue` | `/investigadores` | Autenticado | Directorio institucional con filtros por facultad/estado; el Administrador puede registrar, editar y activar/inactivar investigadores. |
| 10 | `ReportesView.vue` | `/reportes` | Administrador | Métricas de producción científica, barra de progreso por área, gráfico por año, tabla resumen, filtros persistentes y exportación **CSV / JSON**. |
| 11 | `CuentaView.vue` | `/cuenta` | Autenticado | Edición de perfil personal y académico (ORCID, título, biografía), preferencias sincronizadas con el directorio y respaldo/restauración **JSON**. |

### Componentes compartidos y layout
- `AppLayout.vue`: Barra lateral responsiva con menú dinámico según rol, cabecera con breadcrumb y avatar del usuario.
- `BarChart.vue`: Gráfico de barras comparativo reutilizado en Inicio y Reportes.
- `StatusBadge.vue`: Etiqueta semántica de estado (`Aprobada`, `En revisión`, `Observada`, `Activo`, `Inactivo`).
- `ToastHost.vue`: Notificaciones emergentes de retroalimentación al usuario.

---

## 3. Framework, Librerías y Formatos Semiestructurados (JSON)

- **Framework Principal:** **Vue.js 3** (`^3.5.42`) con Composition API (`<script setup>`) y estado reactivo centralizado.
- **Empaquetador y Servidor de Desarrollo:** **Vite** (`^8.2.2`) con `@vitejs/plugin-vue`.
- **Librerías:** **Vue Router** (`^5.3.1`) con *navigation guards* (`requiresAuth`, `requiresAdmin`, `guest`) y carga diferida (*lazy loading*) de vistas.
- **Uso de Formatos Semiestructurados (JSON):**
  1. **Datasets iniciales en JSON (`src/data/`):**
     - `src/data/catalogos.json`: Áreas, facultades, estados, roles y perfiles demo.
     - `src/data/publicaciones.json`: Catálogo base de publicaciones científicas ULEAM.
     - `src/data/investigadores.json`: Directorio base de investigadores ULEAM.
  2. **Serialización/Deserialización JSON (`src/stores/uleam.js`):** Lectura y escritura en `localStorage` con `JSON.parse()` y `JSON.stringify()`.
  3. **Intercambio de datos en JSON:**
     - Exportación de reporte filtrado en `ReportesView.vue` (`reporte_uleam.json`).
     - Exportación de ficha bibliográfica individual en `DetalleView.vue` (`PUB-XXXX.json`).
     - Exportación e importación completa con validación de esquema en `CuentaView.vue` (`respaldo_publicaciones_uleam.json`).

---

## 4. Almacenamiento del Lado del Cliente

Todas las interfaces de registro, edición, revisión, configuración y consulta operan sobre persistencia local en el navegador:

| Clave en `localStorage` | Tipo | Descripción | Interfaces que la actualizan |
| --- | --- | --- | --- |
| `uleam_publicaciones` | Array JSON | Registros de publicaciones científicas, estados y observaciones. | `NuevaPublicacionView`, `DetalleView`, `MisPublicacionesView`, `PublicacionesView`, `CuentaView` (import/reset). |
| `uleam_investigadores` | Array JSON | Directorio institucional de docentes y estudiantes investigadores. | `RegisterView`, `InvestigadoresView`, `CuentaView` (visibilidad/perfil), `NuevaPublicacionView`. |
| `uleam_usuarios` | Array JSON | Cuentas registradas localmente con rol, facultad y credenciales. | `RegisterView`, `CuentaView` (sincronización de perfil). |
| `uleam_sesion` | Object JSON | Sesión activa del usuario autenticado. | `LoginView`, `CuentaView`, `AppLayout` (cierre de sesión). |
| `uleam_preferencias` | Object JSON | Preferencias de notificaciones, resumen y visibilidad en directorio. | `CuentaView`. |
| `uleam_report_filters` | Object JSON | Últimos filtros de periodo y área aplicados en reportes. | `ReportesView`. |
| `uleam_data_version` | Number | Control de versión de migración de datos semilla JSON. | `uleam.js` (`ensureData`). |

Además, `LoginView.vue` gestiona la cookie `uleam_recordar` cuando el usuario marca la opción de recordar sesión.

---

## 5. Validaciones con JavaScript

Todas las validaciones se ejecutan en JavaScript desde el módulo centralizado `src/utils/validators.js` y muestran mensajes de error específicos junto a cada campo:

| Formulario / Vista | Campos validados en JavaScript | Reglas aplicadas |
| --- | --- | --- |
| `LoginView.vue` | `email`, `password` | Correo obligatorio con dominio `@uleam.edu.ec` o `@live.uleam.edu.ec`; contraseña mínima de 8 caracteres. |
| `RegisterView.vue` | `nombres`, `apellidos`, `cedula`, `vinculacion`, `facultad`, `area`, `correo`, `password`, `confirmar`, `terminos` | Nombres/apellidos solo letras (mín. 2 caracteres); **cédula ecuatoriana válida (10 dígitos y dígito verificador módulo 10)**; listas permitidas; correo ULEAM; contraseña fuerte (8+ chars, mayúscula, minúscula, número); coincidencia de confirmación; aceptación de términos. |
| `NuevaPublicacionView.vue` | `titulo`, `autores`, `area`, `resumen`, `palabras`, `revista`, `fecha`, `doi`, `archivo` | Título (10–180 caracteres reales); autores (mín. 3); resumen (mín. 30 caracteres reales sin espacios); al menos 2 palabras clave separadas por `;` o `,`; fecha válida entre `1990` y hoy (sin fechas futuras); formato DOI `10.xxxx/...`; archivo `.pdf` ≤ 20 MB. |
| `CuentaView.vue` | `nombres`, `apellidos`, `facultad`, `area`, `tituloAcademico`, `orcid`, `bio` | Nombres/apellidos alfabéticos; título académico opcional (mín. 3 chars si se ingresa); formato **ORCID** (`0000-0000-0000-000X`); biografía máx. 500 caracteres; validación de extensión `.json` y estructura al importar respaldos. |
| `ReviewPanel.vue` | `estado`, `observacion` | Estado dentro de catálogo permitido; justificación obligatoria de al menos 10 caracteres al marcar como `Observada`. |
| `InvestigadoresView.vue` | `nombre`, `correo`, `facultad`, `area`, `publicaciones`, `estado`, `orcid` | Nombre válido; correo institucional ULEAM único; entero `>= 0` para publicaciones; formato ORCID válido. |
| `ReportesView.vue` | `from`, `to` | Validación de rango cronológico (`año inicial <= año final`). |

---

## 6. Publicación y Hosting Gratuito

El proyecto incluye configuración lista para despliegue SPA (*Single Page Application*, evitando errores 404 al recargar rutas de Vue Router) en tres plataformas gratuitas:

- **Vercel:** archivo `vercel.json` con `rewrites` hacia `/index.html`.
- **Netlify:** archivos `netlify.toml` y `public/_redirects` con redirección `200` hacia `/index.html`.
- **GitHub Pages / Vite:** `vite.config.js` soporta `VITE_BASE_PATH` para subrutas.

### Pasos rápidos para compilar y publicar
1. Instalar dependencias y compilar:
   ```bash
   npm install
   npm run build
   ```
2. Publicar la carpeta `dist/` (o conectar el repositorio GitHub `APCW-GIT` indicando como directorio raíz `Proyecto_Publicaciones_Uleam/Segunda_Revision/Publicaciones_Uleam`) en Vercel o Netlify.
3. Registrar la URL pública final en la portada de este documento antes de la entrega.
