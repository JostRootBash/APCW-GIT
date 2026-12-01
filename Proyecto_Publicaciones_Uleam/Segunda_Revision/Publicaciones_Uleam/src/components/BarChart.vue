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
