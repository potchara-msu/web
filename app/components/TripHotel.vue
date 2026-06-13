<script setup lang="ts">
import { computed } from 'vue'
import type { Hotel, Review } from '~/types/trip'

const props = defineProps<{
  hotel?: Hotel
  nights: number
  review?: Review
  hotelImage?: string
}>()

const fallbackImages: Record<string, string> = {
  'Chiang Mai': 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=600&q=80',
  'Bangkok': 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80',
  'Phuket': 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=600&q=80'
}

const displayImage = computed(() => {
  if (props.hotelImage) return props.hotelImage
  if (props.hotel?.name === 'Nimman Boutique Hotel') {
    return 'https://lh3.googleusercontent.com/aida-public/AB6AXuDnNNgJXma2w-WpOFbREDHYIkczrR05q3Nd-stjdof9H5yWa0qqGV6aDYMX60wclSZnra7bfKK9mBlzuwZfOjCFBUAW3Du7iX7x2xU5EwBzRPuraw4NrNvkFQFRwCaUvlTGKz4awNLblkb_MimRcZl7Fb_1tbYon148IZszlNonKhgp_NtScBFMbNuiOV8jhT4I7qHfV090OdTmXonQ16kO59Qh2xtmmdlNGP46ieC2YTcjESP-8OtH'
  }
  return fallbackImages[props.hotel?.city || ''] || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80'
})

const totalPrice = computed(() => {
  if (!props.hotel) return 0
  return props.hotel.price_per_night * props.nights
})

function formatPrice(value: number): string {
  return new Intl.NumberFormat('th-TH').format(value)
}
</script>

<template>
  <!-- Accomodation Section -->
  <section v-if="hotel" class="mb-stack-gap-lg">
    <div class="flex items-center gap-2 mb-stack-gap-sm">
      <span class="material-symbols-outlined text-primary">hotel</span>
      <h2 class="font-headline-md text-headline-md">ที่พัก</h2>
    </div>
    <div class="nebula-glass rounded-2xl overflow-hidden">
      <div class="relative h-48 w-full">
        <img
          :alt="hotel.name"
          class="w-full h-full object-cover"
          :src="displayImage"
        />
        <div class="absolute top-3 right-3 nebula-glass px-2.5 py-1 rounded-lg flex items-center gap-1">
          <span class="material-symbols-outlined text-secondary scale-75" style="font-variation-settings: 'FILL' 1;">star</span>
          <span class="font-bold text-on-surface text-sm">{{ hotel.rating }}</span>
        </div>
      </div>
      <div class="p-4">
        <h3 class="font-bold text-xl mb-2">{{ hotel.name }}</h3>
        <div class="flex flex-wrap gap-2 mb-4">
          <span
            v-for="amenity in hotel.amenities"
            :key="amenity"
            class="px-3 py-1 rounded-full bg-slate-100 text-on-surface-variant text-[11px] font-bold uppercase tracking-wider"
          >
            {{ amenity }}
          </span>
        </div>
        <!-- Review -->
        <div v-if="review" class="bg-blue-50/50 p-3 rounded-xl mb-4 border-l-4 border-primary">
          <p class="text-sm italic text-slate-600">"{{ review.comment }}"</p>
        </div>
        <!-- Pricing Summary -->
        <div class="flex justify-between items-end border-t border-white/60 pt-4">
          <p class="text-on-surface-variant text-[13px]">
            ฿{{ formatPrice(hotel.price_per_night) }}/คืน × {{ nights }} คืน
          </p>
          <p class="text-xl font-bold text-primary price-glow">฿{{ formatPrice(totalPrice) }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
