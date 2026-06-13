<script setup lang="ts">
import type { Flight } from '~/types/trip'

const props = defineProps<{
  departureFlight?: Flight
  returnFlight?: Flight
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

function formatPrice(price?: number): string {
  if (price === undefined) return '0'
  return new Intl.NumberFormat('th-TH').format(price)
}
</script>

<template>
  <!-- Flights Section -->
  <section class="mb-stack-gap-lg">
    <div class="flex items-center gap-2 mb-stack-gap-sm">
      <span class="material-symbols-outlined text-primary">flight</span>
      <h2 class="font-headline-md text-headline-md">เที่ยวบิน</h2>
    </div>
    <div class="flex flex-col gap-3">
      <!-- Flight Card 1 (Departure) -->
      <div v-if="departureFlight" class="nebula-glass p-4 flex justify-between items-center rounded-2xl">
        <div class="flex gap-4 items-center">
          <div class="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
            <span class="material-symbols-outlined">flight_takeoff</span>
          </div>
          <div>
            <p class="text-[12px] font-bold text-on-surface-variant uppercase tracking-wide">
              ขาไป · {{ departureFlight.airline }}
            </p>
            <p class="font-bold text-on-surface">
              {{ departureFlight.origin }} → {{ departureFlight.destination }}
            </p>
            <p class="text-sm text-on-surface-variant">
              {{ formatThaiDateTime(departureFlight.departure_time) }}
            </p>
          </div>
        </div>
        <p class="text-lg font-bold text-primary price-glow">฿{{ formatPrice(departureFlight.price) }}</p>
      </div>

      <!-- Flight Card 2 (Return) -->
      <div v-if="returnFlight" class="nebula-glass p-4 flex justify-between items-center rounded-2xl">
        <div class="flex gap-4 items-center">
          <div class="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
            <span class="material-symbols-outlined">flight_land</span>
          </div>
          <div>
            <p class="text-[12px] font-bold text-on-surface-variant uppercase tracking-wide">
              ขากลับ · {{ returnFlight.airline }}
            </p>
            <p class="font-bold text-on-surface">
              {{ returnFlight.origin }} → {{ returnFlight.destination }}
            </p>
            <p class="text-sm text-on-surface-variant">
              {{ formatThaiDateTime(returnFlight.departure_time) }}
            </p>
          </div>
        </div>
        <p class="text-lg font-bold text-primary price-glow">฿{{ formatPrice(returnFlight.price) }}</p>
      </div>
    </div>
  </section>
</template>
