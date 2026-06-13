<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  flightCost: number
  hotelCost: number
  activityCost: number
}>()

const totalCost = computed(() => {
  return props.flightCost + props.hotelCost + props.activityCost
})

function formatPrice(value: number): string {
  return new Intl.NumberFormat('th-TH').format(value)
}
</script>

<template>
  <!-- Price Breakdown Card -->
  <section class="mb-stack-gap-lg">
    <div class="nebula-glass p-6 space-y-4 rounded-2xl">
      <h2 class="text-[11px] font-bold text-on-surface-variant uppercase tracking-[0.1em]">สรุปค่าใช้จ่าย</h2>
      <div class="space-y-2">
        <div class="flex justify-between text-sm">
          <span class="text-on-surface-variant">เที่ยวบิน</span>
          <span class="font-semibold">฿{{ formatPrice(flightCost) }}</span>
        </div>
        <div class="flex justify-between text-sm">
          <span class="text-on-surface-variant">ที่พัก</span>
          <span class="font-semibold">฿{{ formatPrice(hotelCost) }}</span>
        </div>
        <div class="flex justify-between text-sm">
          <span class="text-on-surface-variant">กิจกรรม</span>
          <span class="font-semibold">฿{{ formatPrice(activityCost) }}</span>
        </div>
      </div>
      <div class="pt-4 border-t-2 border-dashed border-slate-200 flex justify-between items-center">
        <span class="font-bold text-lg">รวมทั้งหมด</span>
        <span class="text-2xl font-extrabold text-secondary price-glow">฿{{ formatPrice(totalCost) }}</span>
      </div>
    </div>
  </section>
</template>
