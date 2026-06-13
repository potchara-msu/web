<script setup lang="ts">
import type { EventItem } from '~/types/trip'

defineProps<{
  activities: EventItem[]
}>()

function formatThaiDateTime(isoString?: string): string {
  if (!isoString) return ''
  const [datePart, timePart] = isoString.split('T')
  if (!datePart || !timePart) return ''
  const [_, monthStr, dayStr] = datePart.split('-')
  const [hour, minute] = timePart.split(':')
  
  const months = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.']
  const monthIdx = parseInt(monthStr, 10) - 1
  const month = months[monthIdx] || ''
  const day = parseInt(dayStr, 10)
  
  return `${day} ${month} ${hour}:${minute}`
}

function formatPrice(value: number): string {
  return new Intl.NumberFormat('th-TH').format(value)
}
</script>

<template>
  <!-- Activities Section -->
  <section v-if="activities && activities.length > 0" class="mb-stack-gap-lg">
    <div class="flex items-center gap-2 mb-stack-gap-sm">
      <span class="material-symbols-outlined text-primary">local_activity</span>
      <h2 class="font-headline-md text-headline-md">กิจกรรม</h2>
    </div>
    <div class="flex flex-col gap-3">
      <div
        v-for="activity in activities"
        :key="activity.event_id"
        class="nebula-glass p-4 flex justify-between items-center rounded-2xl"
      >
        <div class="flex gap-4 items-center">
          <div class="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary">
            <span class="material-symbols-outlined">confirmation_number</span>
          </div>
          <div>
            <p class="font-bold text-on-surface">{{ activity.title }}</p>
            <p class="text-sm text-on-surface-variant">{{ formatThaiDateTime(activity.date) }}</p>
          </div>
        </div>
        <p class="text-lg font-bold text-primary price-glow">฿{{ formatPrice(activity.ticket_price) }}</p>
      </div>
    </div>
  </section>
</template>
