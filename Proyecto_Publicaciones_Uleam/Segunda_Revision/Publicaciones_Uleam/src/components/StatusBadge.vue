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
