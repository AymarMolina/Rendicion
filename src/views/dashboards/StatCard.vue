<template>
  <div class="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-card transition-shadow">
    <div class="flex items-start justify-between">
      <div>
        <p class="text-qw-muted text-xs uppercase tracking-widest mb-2">{{ label }}</p>
        <p class="font-display font-bold text-qw-dark text-2xl">{{ value }}</p>
      </div>
      <span class="text-3xl">{{ icon }}</span>
    </div>
  </div>
</template>

<script setup>
defineProps({
  icon:  { type: String, default: '📦' },
  label: { type: String, default: '' },
  value: { type: String, default: '—' },
  color: { type: String, default: 'gray' },
})
</script>
