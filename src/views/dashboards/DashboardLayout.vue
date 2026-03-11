<template>
  <div class="layout">

    <!-- ── SIDEBAR ── -->
    <aside class="sidebar">
      <div class="sb-brand">
        <div class="sb-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
          </svg>
        </div>
        <span class="sb-name">PAE SISTEMA</span>
      </div>

      <nav class="sb-nav">
        <!-- Tesorero -->
        <template v-if="authStore.userRole === 'Tesorero'">
          <div class="nav-sec">INICIO</div>
          <router-link class="nav-item" to="/dashboard/tesorero">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
              <rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
            </svg>
            Panel de Tesorería
          </router-link>

          <div class="nav-sec">RENDICIÓN DE CUENTAS</div>
          <router-link class="nav-item" to="/dashboard/tesorero/transferencias">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/>
              <path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>
            </svg>
            Mis Transferencias
          </router-link>
          <router-link class="nav-item" to="/dashboard/tesorero/expediente">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14 2 14 8 20 8"/>
              <line x1="16" y1="13" x2="8" y2="13"/>
            </svg>
            Expediente de Rendición
          </router-link>

          <div class="nav-sec">ADMINISTRACIÓN</div>
          <router-link class="nav-item" to="/dashboard/tesorero/reportes">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
            </svg>
            Reportes
          </router-link>
          <router-link class="nav-item" to="/dashboard/tesorero/auditoria">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14 2 14 8 20 8"/>
            </svg>
            Auditoría
          </router-link>
        </template>

        <!-- ATC -->
        <template v-else-if="authStore.userRole === 'ATC'">
          <div class="nav-sec">INICIO</div>
          <router-link class="nav-item" to="/dashboard/atc">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
              <rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
            </svg>
            Panel ATC
          </router-link>
          <div class="nav-sec">SUPERVISIÓN</div>
          <router-link class="nav-item" to="/dashboard/atc/instituciones">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
              <polyline points="9 22 9 12 15 12 15 22"/>
            </svg>
            Instituciones
          </router-link>
          <router-link class="nav-item" to="/dashboard/atc/rendiciones">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14 2 14 8 20 8"/>
            </svg>
            Rendiciones
          </router-link>
        </template>

        <!-- Coordinador Administrativo -->
        <template v-else-if="authStore.userRole === 'Coordinador Administrativo'">
          <div class="nav-sec">INICIO</div>
          <router-link class="nav-item" to="/dashboard/coordinador">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
              <rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
            </svg>
            Panel Coordinador
          </router-link>
          <div class="nav-sec">GESTIÓN</div>
          <router-link class="nav-item" to="/dashboard/coordinador/transferencias">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/>
              <path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>
            </svg>
            Transferencias
          </router-link>
          <router-link class="nav-item" to="/dashboard/coordinador/reportes">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
            </svg>
            Reportes
          </router-link>
        </template>
      </nav>

      <div class="sb-footer">
        
      </div>
    </aside>

    <!-- ── MAIN ── -->
    <div class="main">

      <!-- Topbar -->
      <header class="topbar">
        <div class="breadcrumb">
          <span>Inicio</span>
          <span class="sep">›</span>
          <span class="cur"><slot name="title">Dashboard</slot></span>
        </div>
        <div class="tb-right">
          <div class="online-badge">
            <span class="dot"></span>
            En línea
          </div>
          <div class="uchip">
            <div class="uinfo">
              <div class="uname">{{ authStore.userFullName }}</div>
              <div class="urole">{{ roleLabel }}</div>
            </div>
            <div class="uavatar">{{ initials }}</div>
          </div>
          <button class="logout-btn" :disabled="loggingOut" @click="handleLogout">
            <svg v-if="loggingOut" class="spin" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" stroke-opacity="0.3"/>
              <path fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
            </svg>
            <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
              <polyline points="16 17 21 12 16 7"/>
              <line x1="21" y1="12" x2="9" y2="12"/>
            </svg>
            {{ loggingOut ? 'Saliendo...' : 'Cerrar Sesión' }}
          </button>
        </div>
      </header>

      <!-- Page content -->
      <main class="content">
        <slot name="content" />
      </main>

      <footer class="page-footer">
        © 2026 PAE – Rendición de Cuentas · Modalidad Comida Caliente · MIDIS
      </footer>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore, ROLE_LABELS } from '@/stores/authStore'

const router     = useRouter()
const authStore  = useAuthStore()
const loggingOut = ref(false)

const initials = computed(() => {
  const name = authStore.userFullName || ''
  return name.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase()
})

const roleLabel = computed(() =>
  ROLE_LABELS[authStore.userRole] || authStore.userRole || ''
)

async function handleLogout() {
  loggingOut.value = true
  authStore.token  = null
  authStore.user   = null
  localStorage.removeItem('qw_token')
  localStorage.removeItem('qw_user')
  router.push('/login')
  authStore.logout().catch(() => {})
}
</script>

<style scoped>

.layout {
  display: flex;
  min-height: 100vh;
  font-family: 'DM Sans', 'Segoe UI', system-ui, sans-serif;
  color: var(--text);
}

/* ── Sidebar ── */
.sidebar {
  width: var(--sidebar);
  background: #fff;
  border-right: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  top: 0; bottom: 0; left: 0;
  z-index: 100;
}

.sb-brand {
  display: flex; align-items: center; gap: 10px;
  padding: 0 18px; height: 56px;
  border-bottom: 1px solid var(--border);
  flex-shrink: 0;
}

.sb-icon {
  width: 32px; height: 32px;
  background: var(--navy); border-radius: 8px;
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0;
}
.sb-icon svg { width: 17px; height: 17px; }

.sb-name {
  font-size: 13.5px; font-weight: 700;
  color: var(--navy); letter-spacing: .5px;
}

.sb-nav { flex: 1; overflow-y: auto; padding: 14px 0; }

.nav-sec {
  padding: 10px 18px 4px;
  font-size: 10px; font-weight: 600;
  letter-spacing: .8px; text-transform: uppercase;
  color: #b0b9d0;
}

.nav-item {
  display: flex; align-items: center; gap: 10px;
  padding: 9px 18px;
  font-size: 13.5px; color: var(--muted);
  text-decoration: none; cursor: pointer;
  transition: background .15s, color .15s;
}
.nav-item svg { width: 16px; height: 16px; flex-shrink: 0; }
.nav-item:hover { background: var(--sky); color: var(--navy); }
.nav-item.router-link-active { background: rgb(3, 3, 129); color: #fff; font-weight: 500; }

.sb-footer {
  padding: 14px 18px;
  border-top: 1px solid var(--border);
  flex-shrink: 0;
}

.logout-btn {
  display: flex; align-items: center; gap: 9px;
  font-size: 13px; color: #e05353;
  cursor: pointer; background: none; border: none;
  font-family: inherit; padding: 0;
  transition: opacity .15s;
}
.logout-btn:disabled { opacity: .6; cursor: not-allowed; }
.logout-btn svg { width: 16px; height: 16px; }

/* ── Main ── */
.main {
  margin-left: var(--sidebar);
  flex: 1;
  display: flex; flex-direction: column;
  min-height: 100vh;
}

.topbar {
  height: 56px;
  background: #fff;
  border-bottom: 1px solid var(--border);
  display: flex; align-items: center; justify-content: space-between;
  padding: 0 28px;
  position: sticky; top: 0; z-index: 50;
}

.breadcrumb { display: flex; align-items: center; gap: 6px; font-size: 13px; color: var(--muted); }
.breadcrumb .sep { color: #c5cde9; }
.breadcrumb .cur { color: var(--text); font-weight: 500; }

.tb-right { display: flex; align-items: center; gap: 14px; }

.online-badge {
  display: flex; align-items: center; gap: 6px;
  padding: 5px 12px;
  background: #e6f7ef; color: #1a7f4b;
  border-radius: 20px; font-size: 12px; font-weight: 600;
}
.online-badge .dot {
  width: 7px; height: 7px;
  border-radius: 50%; background: #22a861;
}

.uchip { display: flex; align-items: center; gap: 10px; }
.uinfo { text-align: right; }
.uname { font-size: 13px; font-weight: 600; color: var(--text); }
.urole { font-size: 11.5px; color: var(--muted); }
.uavatar {
  width: 36px; height: 36px;
  border-radius: 50%; background: var(--navy);
  display: flex; align-items: center; justify-content: center;
  font-size: 13px; font-weight: 700; color: #fff;
  flex-shrink: 0;
}

.content { flex: 1; padding: 3rem 3rem 40px; background-color: #F0F2F8;}

.page-footer {
  text-align: center; padding: 16px;
  font-size: 12px; color: #b0b9d0;
  border-top: 1px solid var(--border);
  background: #fff;
}

/* Spinner */
.spin { animation: spin .8s linear infinite; width: 16px; height: 16px; }
@keyframes spin { to { transform: rotate(360deg); } }
</style>