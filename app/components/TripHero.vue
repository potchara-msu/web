<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  city: string
  durationDays: number
  durationNights: number
  startDate: string
  endDate: string
  heroImage: string
}>()

const formattedDates = computed(() => {
  return `${props.startDate}–${props.endDate}`
})
</script>

<template>
  <!-- Hero Header -->
  <header class="relative w-full h-[320px] overflow-hidden">
    <img
      :alt="city"
      class="absolute inset-0 w-full h-full object-cover"
      :src="heroImage"
    />
    <div class="absolute inset-0 hero-gradient"></div>
    <!-- Top Controls -->
    <div class="absolute top-0 left-0 w-full px-container-padding py-stack-gap-md flex justify-between items-center z-10">
      <button class="w-10 h-10 flex items-center justify-center nebula-glass rounded-full text-on-surface transition-transform active:scale-90">
        <span class="material-symbols-outlined">arrow_back</span>
      </button>
      <button class="w-10 h-10 flex items-center justify-center nebula-glass rounded-full text-on-surface transition-transform active:scale-90">
        <span class="material-symbols-outlined">share</span>
      </button>
    </div>
    <!-- Banner Text -->
    <div class="absolute bottom-0 left-0 w-full px-container-padding pb-stack-gap-lg">
      <h1 class="text-[28px] font-bold text-white mb-1 drop-shadow-md">ทริป{{ city }} · {{ durationDays }} วัน {{ durationNights }} คืน</h1>
      <p class="font-medium text-white/90 drop-shadow-md">{{ formattedDates }}</p>
    </div>
  </header>
</template>
