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
