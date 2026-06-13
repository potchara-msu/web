<script setup lang="ts">
defineEmits<{
  (e: 'save'): void
  (e: 'favorite'): void
}>()
</script>

<template>
  <!-- Sticky Bottom -->
  <div class="fixed bottom-0 left-0 w-full px-container-padding py-6 nebula-glass border-t border-white/50 z-50 flex gap-4 max-w-md mx-auto right-0">
    <button
      @click="$emit('favorite')"
      class="h-14 px-6 rounded-2xl nebula-glass flex items-center justify-center text-on-surface-variant transition-transform active:scale-90 border-slate-200"
    >
      <span class="material-symbols-outlined">favorite</span>
    </button>
    <button
      @click="$emit('save')"
      class="flex-1 h-14 bg-gradient-to-r from-primary to-secondary text-white rounded-2xl font-bold text-lg flex items-center justify-center gap-2 button-glow transition-all active:scale-[0.98]"
    >
      บันทึกทริปนี้
      <span class="material-symbols-outlined">arrow_forward</span>
    </button>
  </div>
</template>
