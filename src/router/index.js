import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore, ROLE_ROUTES } from '@/stores/authStore'

const routes = [
  {
    path: '/',
    redirect: '/login'
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/LoginView.vue'),
    meta: { public: true }
  },
  {
    path: '/dashboard/atc',
    name: 'DashboardATC',
    component: () => import('@/views/dashboards/DashboardATC.vue'),
    meta: { requiresAuth: true, roles: ['ATC'] }
  },
  {
    path: '/dashboard/tesorero',
    name: 'DashboardTesorero',
    component: () => import('@/views/dashboards/DashboardTesorero.vue'),
    meta: { requiresAuth: true, roles: ['Tesorero'] }
  },
  {
    path: '/dashboard/coordinador',
    name: 'DashboardCoordinador',
    component: () => import('@/views/dashboards/DashboardCoordinador.vue'),
    meta: { requiresAuth: true, roles: ['Coordinador Administrativo'] }
  },
  {
    path: '/no-autorizado',
    name: 'NoAutorizado',
    component: () => import('@/views/NoAutorizadoView.vue'),
    meta: { public: true }
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/login'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// ─── Navigation Guard ─────────────────────────────────────────────────────────
router.beforeEach(async (to) => {
  const auth = useAuthStore()

  // Ruta pública → siempre permite
  if (to.meta.public) {
    // Si ya está autenticado y va al login, redirige a su dashboard
    if (to.name === 'Login' && auth.isAuthenticated) {
      return { path: auth.homeRoute }
    }
    return true
  }

  // Requiere autenticación
  if (to.meta.requiresAuth) {
    if (!auth.isAuthenticated) {
      return { name: 'Login', query: { redirect: to.fullPath } }
    }

    // Verifica permisos de rol
    const allowedRoles = to.meta.roles || []
    if (allowedRoles.length && !allowedRoles.includes(auth.userRole)) {
      return { name: 'NoAutorizado' }
    }
  }

  return true
})

export default router
