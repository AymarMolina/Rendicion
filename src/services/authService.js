import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' }
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('qw_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

api.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('qw_token')
      localStorage.removeItem('qw_user')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export const authService = {
  async login(dni, password) {
    const { data } = await api.post('/auth/login', { dni, password })
    return data
  },

  async logout() {
    try {
      await api.post('/auth/logout')
    } catch {
    }
  },

  async me() {
    const { data } = await api.get('/auth/me')
    return data
  }
}

export default api
