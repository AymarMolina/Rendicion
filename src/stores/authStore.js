import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { authService } from '@/services/authService'

export const ROLE_ROUTES = {
  'ATC':                       '/dashboard/atc',
  'Tesorero':                  '/dashboard/tesorero',
  'Coordinador Administrativo':'/dashboard/coordinador',
}

export const ROLE_LABELS = {
  'ATC':                       'Agente de Terreno y Campo',
  'Tesorero':                  'Tesorero CGAE',
  'Coordinador Administrativo':'Coordinador Administrativo',
}

export const useAuthStore = defineStore('auth', () => {
  const user  = ref(JSON.parse(localStorage.getItem('qw_user') || 'null'))
  const token = ref(localStorage.getItem('qw_token') || null)
  const loading = ref(false)
  const error   = ref(null)

  const isAuthenticated = computed(() => !!token.value && !!user.value)
  const userRole        = computed(() => user.value?.rol || null)
  const userFullName    = computed(() =>
    user.value ? `${user.value.nombres} ${user.value.apellidos}` : ''
  )
  const homeRoute = computed(() =>
    userRole.value ? (ROLE_ROUTES[userRole.value] ?? '/dashboard') : '/login'
  )

  async function login(dni, password) {
    loading.value = true
    error.value   = null
    try {
      const data = await authService.login(dni, password)

      token.value = data.token
      user.value  = data.user

      localStorage.setItem('qw_token', data.token)
      localStorage.setItem('qw_user',  JSON.stringify(data.user))

      return { success: true, role: data.user.rol }
    } catch (err) {
      const msg = err.response?.data?.message || 'Credenciales incorrectas'
      error.value = msg
      return { success: false, message: msg }
    } finally {
      loading.value = false
    }
  }

  async function logout() {
    await authService.logout()
    token.value = null
    user.value  = null
    localStorage.removeItem('qw_token')
    localStorage.removeItem('qw_user')
  }

  async function refreshUser() {
    try {
      const data = await authService.me()
      user.value = data.user
      localStorage.setItem('qw_user', JSON.stringify(data.user))
    } catch {
      await logout()
    }
  }

  function clearError() { error.value = null }

  return {
    user, token, loading, error,
    isAuthenticated, userRole, userFullName, homeRoute,
    login, logout, refreshUser, clearError,
  }
})
