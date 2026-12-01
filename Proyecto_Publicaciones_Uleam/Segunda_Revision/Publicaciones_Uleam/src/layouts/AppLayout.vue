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
