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
