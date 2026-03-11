<template>
  <div class="min-h-screen bg-qw-cream flex items-center justify-center p-6 font-body">
    <div class="text-center max-w-md">
      <div class="w-20 h-20 bg-red-100 rounded-3xl flex items-center justify-center mx-auto mb-6">
        <svg class="w-10 h-10 text-qw-red" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
          <path stroke-linecap="round" stroke-linejoin="round"
            d="M12 9v2m0 4h.01M5.07 19H19a2 2 0 001.73-3L13.73 4a2 2 0 00-3.46 0L3.34 16a2 2 0 001.73 3z"/>
        </svg>
      </div>
      <h1 class="font-display font-bold text-qw-dark text-3xl mb-3">Acceso restringido</h1>
      <p class="text-qw-muted text-sm mb-8">
        No tienes permisos para acceder a esta sección.<br />
        Contacta a tu coordinador si crees que es un error.
      </p>
      <button
        @click="goBack"
        class="bg-qw-red text-white font-semibold px-8 py-3 rounded-2xl hover:bg-qw-redark transition-colors"
      >
        Volver al inicio
      </button>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'

const router = useRouter()
const auth   = useAuthStore()

function goBack() {
  router.push(auth.isAuthenticated ? auth.homeRoute : '/login')
}
</script>
