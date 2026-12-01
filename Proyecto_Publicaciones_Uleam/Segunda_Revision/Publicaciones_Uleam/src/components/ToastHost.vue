<script setup>
import { useUleamStore } from '@/stores/uleam'

const { state } = useUleamStore()
</script>

<template>
  <div v-if="state.toastMessage" class="toast">{{ state.toastMessage }}</div>
</template>
