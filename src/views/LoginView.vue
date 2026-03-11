<template>
  <div class="login-wrapper">
    <div class="login-card">

      <!-- Shield Icon -->
      <div class="shield-icon">
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.8"
          stroke-linecap="round" stroke-linejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      </div>

      <h1 class="title">PAE – Rendición de Cuentas</h1>
      <p class="subtitle">
        Plataforma Institucional · Modalidad Comida Caliente · Subvención Económica
      </p>

      <div class="divider" />

      <!-- Error del store -->
      <Transition name="shake">
        <div v-if="authStore.error" class="error-box">
          <div class="error-icon">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3">
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </div>
          <p class="error-text">{{ authStore.error }}</p>
          <button class="error-close" @click="authStore.clearError()">✕</button>
        </div>
      </Transition>

      <!-- Form -->
      <form @submit.prevent="handleLogin" novalidate class="form">

        <!-- DNI -->
        <div class="field">
          <label for="dni" class="label">DNI</label>
          <div class="input-wrap">
            <span class="input-icon">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#b0b5cc" stroke-width="1.8">
                <rect x="3" y="4" width="18" height="16" rx="2"/>
                <path d="M7 8h4M7 12h10M7 16h6"/>
              </svg>
            </span>
            <input
              id="dni"
              v-model="form.dni"
              type="text"
              inputmode="numeric"
              maxlength="8"
              placeholder="Ingresa tu DNI"
              :class="['input', { 'input--error': errors.dni }]"
              @input="onDniInput"
            />
          </div>
          <p v-if="errors.dni" class="field-error">{{ errors.dni }}</p>
        </div>

        <!-- Contraseña -->
        <div class="field">
          <label for="password" class="label">Contraseña</label>
          <div class="input-wrap">
            <span class="input-icon">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#b0b5cc" stroke-width="1.8">
                <rect x="3" y="11" width="18" height="11" rx="2" />
                <path stroke-linecap="round" d="M7 11V7a5 5 0 0110 0v4" />
              </svg>
            </span>
            <input
              id="password"
              v-model="form.password"
              :type="showPassword ? 'text' : 'password'"
              placeholder="••••••••"
              :class="['input', 'input--pr', { 'input--error': errors.password }]"
              @input="errors.password = ''"
            />
            <button type="button" class="eye-btn" @click="showPassword = !showPassword">
              <svg v-if="!showPassword" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
              <svg v-else width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19M1 1l22 22" />
              </svg>
            </button>
          </div>
          <p v-if="errors.password" class="field-error">{{ errors.password }}</p>
        </div>

        <!-- Submit -->
        <button type="submit" class="btn-submit" :disabled="authStore.loading">
          <svg v-if="authStore.loading" class="spin" width="18" height="18" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" stroke="rgba(255,255,255,0.3)" stroke-width="4" />
            <path fill="white" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          {{ authStore.loading ? 'Verificando...' : 'Ingresar' }}
        </button>

      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore, ROLE_ROUTES } from '@/stores/authStore'

const router    = useRouter()
const route     = useRoute()
const authStore = useAuthStore()

const form         = reactive({ dni: '', password: '' })
const errors       = reactive({ dni: '', password: '' })
const showPassword = ref(false)

function onDniInput() {
  form.dni   = form.dni.replace(/\D/g, '')
  errors.dni = ''
}

function validateForm() {
  let valid   = true
  errors.dni      = ''
  errors.password = ''

  if (!form.dni) {
    errors.dni = 'El DNI es requerido'
    valid = false
  } else if (form.dni.length !== 8) {
    errors.dni = 'El DNI debe tener 8 dígitos'
    valid = false
  }

  if (!form.password) {
    errors.password = 'La contraseña es requerida'
    valid = false
  } else if (form.password.length < 6) {
    errors.password = 'Mínimo 6 caracteres'
    valid = false
  }

  return valid
}

async function handleLogin() {
  if (!validateForm()) return

  const result = await authStore.login(form.dni, form.password)

  if (result?.success) {
    console.log(' Login exitoso')
    console.log(' Usuario:', authStore.user)
    console.log(' Token:', authStore.token)
    const redirectTo = route.query.redirect || ROLE_ROUTES[result.role] || '/dashboard'
    router.push(redirectTo)
  }
}
</script>

<style scoped>
.login-wrapper {
  min-height: 100vh;
  background: #f5f6fa;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  font-family: 'Segoe UI', system-ui, sans-serif;
}

.login-card {
  background: #ffffff;
  border-radius: 20px;
  padding: 48px 40px 40px;
  width: 100%;
  max-width: 400px;
  box-shadow: 0 2px 24px rgba(0, 0, 0, 0.07);
  display: flex;
  flex-direction: column;
  align-items: center;
}

.shield-icon {
  width: 72px;
  height: 72px;
  background: #2d3561;
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 24px;
}

.title {
  font-size: 22px;
  font-weight: 700;
  color: #1a1d2e;
  margin: 0 0 8px;
  text-align: center;
  letter-spacing: -0.3px;
}

.subtitle {
  font-size: 13px;
  color: #8a8fa8;
  text-align: center;
  margin: 0 0 28px;
  line-height: 1.6;
  max-width: 280px;
}

.divider {
  width: 100%;
  height: 1px;
  background: #eaecf2;
  margin-bottom: 28px;
}

.error-box {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 10px;
  background: #fff0f0;
  border: 1px solid #fecaca;
  border-radius: 12px;
  padding: 12px 14px;
  margin-bottom: 20px;
  box-sizing: border-box;
}

.error-icon {
  width: 20px;
  height: 20px;
  background: #ef4444;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.error-text {
  font-size: 13px;
  color: #dc2626;
  margin: 0;
  flex: 1;
}

.error-close {
  background: none;
  border: none;
  color: #f87171;
  cursor: pointer;
  font-size: 12px;
  padding: 0;
}

.form {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.label {
  font-size: 13px;
  font-weight: 600;
  color: #3d4161;
}

.input-wrap {
  position: relative;
  display: flex;
  align-items: center;
}

.input-icon {
  position: absolute;
  left: 14px;
  display: flex;
  align-items: center;
  pointer-events: none;
}

.input {
  width: 100%;
  box-sizing: border-box;
  padding: 13px 14px 13px 40px;
  border-radius: 12px;
  border: 1.5px solid #e5e7f0;
  font-size: 14px;
  color: #1a1d2e;
  background: #fafbfd;
  outline: none;
  transition: border-color 0.15s, box-shadow 0.15s;
  font-family: inherit;
}

.input--pr { padding-right: 44px; }

.input:focus {
  border-color: #2d3561;
  box-shadow: 0 0 0 3px rgba(45, 53, 97, 0.1);
}

.input--error {
  border-color: #f87171;
  box-shadow: 0 0 0 3px rgba(248, 113, 113, 0.15);
}

.eye-btn {
  position: absolute;
  right: 14px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 2px;
  display: flex;
  align-items: center;
  color: #b0b5cc;
  transition: color 0.15s;
}
.eye-btn:hover { color: #5a5f80; }

.field-error {
  font-size: 12px;
  color: #ef4444;
  margin: 0;
}

.btn-submit {
  width: 100%;
  padding: 14px;
  border-radius: 12px;
  border: none;
  background: #2d3561;
  color: #fff;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s, transform 0.1s, opacity 0.2s;
  font-family: inherit;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: 4px;
}
.btn-submit:hover:not(:disabled) { background: #222848; }
.btn-submit:active:not(:disabled) { transform: scale(0.98); }
.btn-submit:disabled { opacity: 0.65; cursor: not-allowed; }

.spin { animation: spin 0.8s linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }

.shake-enter-active { animation: shake 0.4s ease; }
@keyframes shake {
  0%, 100% { transform: translateX(0); }
  20%       { transform: translateX(-6px); }
  40%       { transform: translateX(6px); }
  60%       { transform: translateX(-4px); }
  80%       { transform: translateX(4px); }
}
</style>