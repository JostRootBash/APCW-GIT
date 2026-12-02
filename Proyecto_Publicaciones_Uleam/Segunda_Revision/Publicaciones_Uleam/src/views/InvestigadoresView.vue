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
