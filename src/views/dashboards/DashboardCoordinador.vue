<template>
  <DashboardLayout>
    <template #title>Panel de Tesorería</template>

    <template #content>

      <!-- Page header -->
      <div class="page-hdr">
        <div>
          <h1 class="page-title">Panel de Tesorería – CGAE 2026</h1>
          <p class="page-sub">I.E. MARIA AUXILIADORA · UT Ayacucho · Modalidad Comida Caliente</p>
        </div>
        <div class="hdr-actions">
          <button class="btn-primary">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            Nueva Rendición
          </button>
          <button class="btn-outline">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
            Ayuda
          </button>
        </div>
      </div>

      <!-- KPIs -->
      <div class="kpi-grid">
        <div class="kpi-card">
          <div class="kpi-tag">Periodo 2026</div>
          <div class="kpi-val">02</div>
          <div class="kpi-lbl">Transferencias Recibidas</div>
          <div class="kpi-desc">Feb y Mar 2026</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-tag">Estado</div>
          <div class="kpi-val orange">01</div>
          <div class="kpi-lbl">En Proceso</div>
          <div class="kpi-desc">Con comprobantes parciales</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-tag">Aprobadas</div>
          <div class="kpi-val green">01</div>
          <div class="kpi-lbl">Rendiciones Aprobadas</div>
          <div class="kpi-desc">Feb 2026 - Conforme PAE</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-tag">Offline</div>
          <div class="kpi-val blue">03</div>
          <div class="kpi-lbl">Reg. Pendientes Sync</div>
          <div class="kpi-desc">Capturados sin conexión</div>
        </div>
      </div>

      <!-- Summary band -->
      <div class="summary-band">
        <div>
          <div class="cgae-block">
            <div class="cgae-title">Datos del CGAE</div>
            <div class="cgae-row"><span class="cgae-label">I.E.:</span><span>MARIA AUXILIADORA (0422451)</span></div>
            <div class="cgae-row"><span class="cgae-label">Presidente:</span><span>Luis Alberto Condori Mamani</span></div>
            <div class="cgae-row"><span class="cgae-label">Tesorero:</span><span>{{ authStore.userFullName }}</span></div>
            <div class="cgae-row"><span class="cgae-label">N.° Cuenta BN:</span><span>04-004-123456</span></div>
            <div class="cgae-row"><span class="cgae-label">N.° Usuarios:</span><span>700 estudiantes</span></div>
            <div class="cgae-row"><span class="cgae-label">Tipo Ración:</span><span>Desayuno + Almuerzo</span></div>
            <div class="cgae-row"><span class="cgae-label">ATC Asignado:</span><span>María Elena Rodríguez Vargas</span></div>
          </div>
          <div class="saldo-label">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/>
            </svg>
            Saldo Disponible (Mar 2026)
          </div>
          <div class="saldo-amount">S/ 28,300.00</div>
          <div class="saldo-desc">S/ 1,250 saldo anterior + S/ 33,000 transferencia Mar · S/ 5,950 gastado</div>
        </div>

        <div>
          <div class="prog-header">
            <span class="prog-label">Avance Rendición Marzo</span>
            <span class="prog-pct">18%</span>
          </div>
          <div class="prog-bar"><div class="prog-fill" style="width:18%"></div></div>
          <div class="prog-totals">
            <div class="pt-item"><div class="ptl">Total Disponible</div><div class="ptv">S/ 34,250.00</div></div>
            <div class="pt-item"><div class="ptl">Total Rendido</div><div class="ptv blue">S/ 5,950.00</div></div>
            <div class="pt-item"><div class="ptl">Saldo en Banco</div><div class="ptv green">S/ 27,800.00</div></div>
            <div class="pt-item"><div class="ptl">Saldo en Caja</div><div class="ptv">S/ 500.00</div></div>
          </div>
          <div class="summary-actions">
            <button class="btn-primary" style="flex:1;font-size:12.5px">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
              Registrar Gasto
            </button>
            <button class="btn-outline" style="flex:1;font-size:12.5px">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="7 10 12 15 17 10"/>
                <line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
              Descargar
            </button>
          </div>
        </div>
      </div>

      <!-- Rubros -->
      <div class="section-hdr">
        <div class="section-title">Rubros de Gasto – Transferencia Marzo 2026 (OP-2026-00198)</div>
        <span class="section-sub">Monto asignado por rubro según correo PAE</span>
      </div>
      <div class="rubros-grid">
        <div class="rubro-card ali">
          <div class="ric"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 2h18l-2 7H5L3 2z"/><path d="M7 13c0 3.31 2.24 6 5 6s5-2.69 5-6"/></svg></div>
          <div class="rn">Alimentos</div><div class="rv">S/ 23,760</div><div class="ra">Gastado: S/ 5,150</div>
        </div>
        <div class="rubro-card coc">
          <div class="ric"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg></div>
          <div class="rn">Cocineras</div><div class="rv">S/ 5,600</div><div class="ra">Gastado: S/ 0</div>
        </div>
        <div class="rubro-card gas">
          <div class="ric"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a10 10 0 1 0 0 20A10 10 0 0 0 12 2z"/><path d="M8 12h8"/></svg></div>
          <div class="rn">Gas</div><div class="rv">S/ 800</div><div class="ra">Gastado: S/ 800</div>
        </div>
        <div class="rubro-card lim">
          <div class="ric"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/></svg></div>
          <div class="rn">Limpieza</div><div class="rv">S/ 880</div><div class="ra">Gastado: S/ 0</div>
        </div>
        <div class="rubro-card tra">
          <div class="ric"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg></div>
          <div class="rn">Transporte</div><div class="rv">S/ 1,100</div><div class="ra">Gastado: S/ 0</div>
        </div>
        <div class="rubro-card otr">
          <div class="ric"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg></div>
          <div class="rn">Otros</div><div class="rv">S/ 860</div><div class="ra">Gastado: S/ 0</div>
        </div>
      </div>

      <!-- Expediente -->
      <div class="section-hdr" style="margin-top:20px">
        <div class="section-title">Expediente de Rendición – Febrero 2026 (Aprobado)</div>
      </div>
      <div class="exp-grid">
        <div class="exp-card">
          <div class="exp-ico anexo1"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg></div>
          <div><div class="exp-name">Formato N°1 – Acta de Rendición</div><div class="exp-desc">Resumen financiero del mes firmado</div><span class="exp-status ok">✓ Presentado</span></div>
        </div>
        <div class="exp-card">
          <div class="exp-ico anexo2"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg></div>
          <div><div class="exp-name">Anexo 2 – Conciliación Bancaria</div><div class="exp-desc">Estado de cuenta vs. gastos rendidos</div><span class="exp-status ok">✓ Completado con ATC</span></div>
        </div>
        <div class="exp-card">
          <div class="exp-ico anexo3"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg></div>
          <div><div class="exp-name">Anexo 3 – Balance de Gastos</div><div class="exp-desc">15 comprobantes sustentados</div><span class="exp-status ok">✓ Aprobado PAE</span></div>
        </div>
      </div>

      <!-- Tabla transferencias -->
      <div class="section-hdr" style="margin-top:20px">
        <div class="section-title">Mis Transferencias 2026</div>
        <span class="section-sub">Actualizado: 05/03/2026</span>
      </div>
      <div class="table-card">
        <div class="tabs">
          <div class="tab active">Activas</div>
          <div class="tab">Históricas</div>
        </div>
        <table>
          <thead>
            <tr>
              <th>N° Operación</th><th>Período</th><th>Fecha Transf.</th>
              <th>Monto Total</th><th>Rendido</th><th>Saldo</th>
              <th>Estado</th><th>Acción</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="td-id">OP-2026-00198</td>
              <td>Marzo 2026</td><td>03/03/2026</td>
              <td>S/ 33,000.00</td>
              <td class="td-green">S/ 5,950.00</td>
              <td class="td-red">S/ 28,300.00</td>
              <td><span class="badge process"><span class="bdot"></span>En Proceso</span></td>
              <td><button class="btn-rendir"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>Rendir</button></td>
            </tr>
            <tr>
              <td class="td-id">OP-2026-00124</td>
              <td>Febrero 2026</td><td>03/02/2026</td>
              <td>S/ 30,000.00</td>
              <td class="td-green">S/ 28,750.00</td>
              <td>S/ 1,250.00</td>
              <td><span class="badge approved"><span class="bdot"></span>Aprobado</span></td>
              <td><button class="btn-ver"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>Ver</button></td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Info boxes -->
      <div class="info-grid">
        <div class="info-box">
          <div class="ib-title">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>
            Modo Offline Disponible
          </div>
          <div class="ib-text">Puede registrar comprobantes y gastos sin internet. Actualmente tiene <strong>3 registros pendientes</strong> de sincronizar.</div>
          <button class="ib-link">Sincronizar ahora →</button>
        </div>
        <div class="info-box">
          <div class="ib-title">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            Próxima Rendición – Marzo 2026
          </div>
          <div class="ib-text">Fecha límite de presentación:</div>
          <div class="countdown">
            <div class="cd-item"><div class="cd-num">{{ countdown.dias }}</div><div class="cd-lbl">Días</div></div>
            <div class="cd-item"><div class="cd-num">{{ countdown.horas }}</div><div class="cd-lbl">Horas</div></div>
            <div class="cd-item"><div class="cd-num">{{ countdown.minutos }}</div><div class="cd-lbl">Min</div></div>
          </div>
        </div>
      </div>

    </template>
  </DashboardLayout>
</template>

<script setup>
import { computed } from 'vue'
import { useAuthStore } from '@/stores/authStore'
import DashboardLayout from '@/views/dashboards/DashboardLayout.vue'

const authStore = useAuthStore()

// Countdown hacia el 31/03/2026
const countdown = computed(() => {
  const deadline = new Date('2026-03-31T23:59:59')
  const diff = deadline - new Date()
  if (diff <= 0) return { dias: 0, horas: 0, minutos: 0 }
  const dias    = Math.floor(diff / 86400000)
  const horas   = Math.floor((diff % 86400000) / 3600000)
  const minutos = Math.floor((diff % 3600000) / 60000)
  return { dias, horas, minutos }
})
</script>

<style scoped>
/* Page header */
.page-hdr { display:flex; align-items:flex-start; justify-content:space-between; margin-bottom:20px; }
.page-title { font-size:22px; font-weight:600; color:var(--text); }
.page-sub { font-size:13.5px; color:var(--muted); margin-top:3px; }
.hdr-actions { display:flex; gap:8px; }

/* Buttons */
.btn-primary { display:flex; align-items:center; gap:7px; background:var(--blue); color:#000152; border:none; border-radius:9px; padding:0 18px; height:38px; font-family:inherit; font-size:13px; font-weight:600; cursor:pointer; box-shadow:0 3px 10px rgba(44,79,212,.3); transition:background .2s; }
.btn-primary:hover { background:var(--blue-h); }
.btn-primary svg { width:15px; height:15px; }
.btn-outline { display:flex; align-items:center; gap:7px; background:#fff; color:var(--navy); border:1.5px solid var(--border); border-radius:9px; padding:0 16px; height:38px; font-family:inherit; font-size:13px; font-weight:500; cursor:pointer; transition:border-color .2s; }
.btn-outline:hover { border-color:var(--blue); color:var(--blue); }
.btn-outline svg { width:15px; height:15px; }

/* KPIs */
.kpi-grid { display:grid; grid-template-columns:repeat(4,1fr); gap:14px; margin-bottom:20px; }
.kpi-card { background:#fff; border:1px solid var(--border); border-radius:12px; padding:18px 20px; }
.kpi-tag { font-size:10px; color:var(--muted); font-weight:600; margin-bottom:8px; text-transform:uppercase; letter-spacing:.5px; }
.kpi-val { font-size:28px; font-weight:700; color:var(--text); line-height:1; margin-bottom:4px; }
.kpi-val.orange { color:var(--orange); }
.kpi-val.green  { color:var(--green); }
.kpi-val.blue   { color:var(--blue); }
.kpi-lbl { font-size:13px; font-weight:500; color:var(--text); margin-bottom:3px; }
.kpi-desc { font-size:11.5px; color:#b0b9d0; }

/* Summary */
.summary-band { background:#fff; border:1px solid var(--border); border-radius:12px; padding:22px 26px; margin-bottom:20px; display:grid; grid-template-columns:1.2fr 1fr; gap:28px; align-items:start; }
.cgae-block { margin-bottom:16px; padding-bottom:16px; border-bottom:1px solid var(--border); }
.cgae-title { font-size:12px; font-weight:700; letter-spacing:.5px; text-transform:uppercase; color:var(--blue); margin-bottom:10px; }
.cgae-row { display:flex; align-items:center; justify-content:space-between; font-size:13px; margin-bottom:6px; }
.cgae-label { color:var(--muted); font-size:12.5px; }
.saldo-label { display:flex; align-items:center; gap:6px; font-size:12px; font-weight:600; color:var(--blue); text-transform:uppercase; letter-spacing:.4px; margin-bottom:6px; }
.saldo-label svg { width:15px; height:15px; }
.saldo-amount { font-size:30px; font-weight:700; color:var(--navy); }
.saldo-desc { font-size:12.5px; color:var(--muted); margin-top:5px; }
.prog-header { display:flex; justify-content:space-between; align-items:center; margin-bottom:7px; }
.prog-label { font-size:13px; color:var(--text); font-weight:500; }
.prog-pct { font-size:13px; color:var(--navy); font-weight:600; }
.prog-bar { height:8px; background:#e8edf9; border-radius:20px; overflow:hidden; margin-bottom:14px; }
.prog-fill { height:100%; background:linear-gradient(90deg,var(--navy),var(--blue)); border-radius:20px; }
.prog-totals { display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-bottom:14px; }
.ptl { font-size:11px; color:var(--muted); text-transform:uppercase; letter-spacing:.4px; font-weight:600; }
.ptv { font-size:15px; font-weight:700; color:var(--text); margin-top:2px; }
.ptv.blue { color:var(--blue); } .ptv.green { color:var(--green); }
.summary-actions { display:flex; gap:8px; margin-top:4px; }

/* Sections */
.section-hdr { display:flex; align-items:center; justify-content:space-between; margin-bottom:12px; }
.section-title { font-size:15px; font-weight:600; color:var(--text); }
.section-sub { font-size:12px; color:var(--muted); }

/* Rubros */
.rubros-grid { display:grid; grid-template-columns:repeat(6,1fr); gap:10px; margin-bottom:20px; }
.rubro-card { background:#fff; border:1px solid var(--border); border-radius:10px; padding:14px 12px; text-align:center; }
.ric { width:32px; height:32px; border-radius:8px; display:flex; align-items:center; justify-content:center; margin:0 auto 8px; }
.ric svg { width:16px; height:16px; }
.rn { font-size:11px; font-weight:600; color:var(--text); margin-bottom:4px; }
.rv { font-size:14px; font-weight:700; color:var(--navy); }
.ra { font-size:10.5px; color:var(--muted); margin-top:2px; }
.rubro-card.ali .ric { background:#e6f7ef; color:#22a861; }
.rubro-card.coc .ric { background:#e8edf9; color:var(--blue); }
.rubro-card.gas .ric { background:#fef3e2; color:#f59e0b; }
.rubro-card.lim .ric { background:#f3e8ff; color:#7c3aed; }
.rubro-card.tra .ric { background:#e0f2fe; color:#0284c7; }
.rubro-card.otr .ric { background:#f0f2f8; color:var(--muted); }

/* Expediente */
.exp-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:10px; margin-bottom:20px; }
.exp-card { background:#fff; border:1.5px solid var(--border); border-radius:10px; padding:14px 16px; cursor:pointer; transition:all .2s; display:flex; align-items:center; gap:12px; }
.exp-card:hover { border-color:var(--blue); background:#e8edf9; transform:translateY(-1px); }
.exp-ico { width:36px; height:36px; border-radius:8px; display:flex; align-items:center; justify-content:center; flex-shrink:0; }
.exp-ico svg { width:17px; height:17px; }
.exp-ico.anexo1 { background:#e8edf9; color:var(--blue); }
.exp-ico.anexo2 { background:#e6f7ef; color:#22a861; }
.exp-ico.anexo3 { background:#fef3e2; color:#f59e0b; }
.exp-name { font-size:13px; font-weight:600; color:var(--text); }
.exp-desc { font-size:11.5px; color:var(--muted); margin-top:2px; }
.exp-status { font-size:10.5px; font-weight:600; padding:2px 8px; border-radius:20px; margin-top:4px; display:inline-block; }
.exp-status.ok { background:#e6f7ef; color:#1a7f4b; }

/* Table */
.table-card { background:#fff; border:1px solid var(--border); border-radius:12px; overflow:hidden; margin-bottom:20px; }
.tabs { display:flex; border-bottom:1px solid var(--border); }
.tab { padding:10px 18px; font-size:13px; font-weight:500; color:var(--muted); cursor:pointer; border-bottom:2px solid transparent; transition:color .15s,border-color .15s; }
.tab.active { color:var(--navy); border-bottom-color:var(--navy); }
table { width:100%; border-collapse:collapse; }
thead th { text-align:left; font-size:11.5px; font-weight:600; color:var(--muted); letter-spacing:.4px; text-transform:uppercase; padding:12px 14px; border-bottom:1px solid var(--border); background:#fafbfd; white-space:nowrap; }
tbody tr:hover { background:#fafbfd; }
tbody td { padding:12px 14px; font-size:13px; color:var(--text); border-bottom:1px solid #f0f2f8; }
tbody tr:last-child td { border-bottom:none; }
.td-id { color:var(--blue); font-weight:600; cursor:pointer; }
.td-green { color:var(--green); font-weight:600; }
.td-red   { color:var(--red); font-weight:600; }
.badge { display:inline-flex; align-items:center; gap:4px; padding:3px 10px; border-radius:20px; font-size:11.5px; font-weight:600; }
.badge.process  { background:#e8edf9; color:var(--blue); }
.badge.approved { background:#e6f7ef; color:#1a7f4b; }
.bdot { width:6px; height:6px; border-radius:50%; background:currentColor; }
.btn-rendir { display:inline-flex; align-items:center; gap:5px; background:var(--blue); color:#fff; border:none; border-radius:7px; padding:5px 12px; font-size:12.5px; font-weight:600; cursor:pointer; font-family:inherit; transition:background .15s; }
.btn-rendir:hover { background:var(--blue-h); }
.btn-rendir svg { width:13px; height:13px; }
.btn-ver { display:inline-flex; align-items:center; gap:5px; background:none; color:var(--muted); border:1px solid var(--border); border-radius:7px; padding:5px 10px; font-size:12.5px; cursor:pointer; font-family:inherit; transition:all .15s; }
.btn-ver:hover { border-color:var(--blue); color:var(--blue); }
.btn-ver svg { width:13px; height:13px; }

/* Info boxes */
.info-grid { display:grid; grid-template-columns:1fr 1fr; gap:14px; margin-bottom:20px; }
.info-box { background:#fff; border:1px solid var(--border); border-radius:12px; padding:18px 20px; }
.ib-title { font-size:13px; font-weight:600; color:var(--navy); display:flex; align-items:center; gap:7px; margin-bottom:8px; }
.ib-title svg { width:15px; height:15px; }
.ib-text { font-size:12.5px; color:var(--muted); line-height:1.6; }
.ib-link { font-size:12.5px; color:var(--blue); font-weight:500; margin-top:8px; display:block; cursor:pointer; background:none; border:none; font-family:inherit; padding:0; }
.ib-link:hover { text-decoration:underline; }
.countdown { display:flex; gap:16px; margin-top:10px; }
.cd-item { text-align:center; }
.cd-num { font-size:22px; font-weight:700; color:var(--navy); }
.cd-lbl { font-size:10.5px; color:var(--muted); text-transform:uppercase; letter-spacing:.4px; }
</style>