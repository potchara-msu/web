<script setup lang="ts">
import { ref, computed } from 'vue'
import type { City, Flight, Hotel, EventItem, Review } from '~/types/trip'

// Import JSON data directly (supported natively by Vite/Nuxt)
import citiesData from '~~/data/cities.json'
import flightsData from '~~/data/flights.json'
import hotelsData from '~~/data/hotels.json'
import eventsData from '~~/data/events.json'
import reviewsData from '~~/data/reviews.json'

// TypeScript assertions
const cities = citiesData as City[]
const flights = flightsData as Flight[]
const hotels = hotelsData as Hotel[]
const events = eventsData as EventItem[]
const reviews = reviewsData as Review[]

// State
const selectedCityName = ref('Chiang Mai')
const nights = ref(2) // Default to 2 nights for 3 days 2 nights trip

// Meta information for each city
const availableCities = [
  {
    name: 'Chiang Mai',
    label: 'เชียงใหม่',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB6_RmQSzzUI6quzgv0pcqxHjZvyYhWO2fiJaZ8GyI-CWwE62F2eR27CCNiTIWPGGjmUCHAshRfE11iHZr6GJoMDW5UKDUtf3wEzt0XeEU8cs1HuVp7tL8L71LruzdRolkN_NE4x4FEmkHTt7IueYNuY9PcuXGjy5Ca68r3d5mPd4aWv4j0MEcqQyzTvWozreeQtUfK3CEAy_OM2lNdw0msz5gA680RIPVSAKsZgHLQeyA7YVe5zDUk',
    mapImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuByiYW9eHuA-zwNRiBsr8cODwfFrQxvAQ3K3h9M5xVMwBBdNfCNovDdsmv7smi9OA7MVdFWvfs3nc1a_zKSxtG0f_ou4x_-hpSzOn06yXOJhb4c9J0iMJuXrPBKkaMPQ1yF9HAiuJs988McfzWu7jP6vR2FiTPi_-8VU7mUcKM4qRF4JplCKa49rz2N2rMLZmG2gt1GAQQfgMACdIJVMQnEXmQIqiFTT7SZtVL8QN45nwihUFoJaJwt'
  },
  {
    name: 'Bangkok',
    label: 'กรุงเทพฯ',
    image: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=800&q=80',
    mapImage: 'https://images.unsplash.com/photo-1555685812-4b943f1cb0eb?auto=format&fit=crop&w=600&q=80'
  },
  {
    name: 'Phuket',
    label: 'ภูเก็ต',
    image: 'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=800&q=80',
    mapImage: 'https://images.unsplash.com/photo-1583212292454-1fe6229603b7?auto=format&fit=crop&w=600&q=80'
  }
]

// Computed Active Info
const activeCityInfo = computed(() => {
  return availableCities.find(c => c.name === selectedCityName.value) || availableCities[0]
})

const activeCityData = computed(() => {
  return cities.find(c => c.city === selectedCityName.value)
})

// Dynamic Flights Filtering: BKK standard origin for domestic destinations
const departureFlight = computed(() => {
  const dest = selectedCityName.value
  let matching: Flight[] = []
  if (dest === 'Bangkok') {
    matching = flights.filter(f => f.origin_city === 'Chiang Mai' && f.destination_city === 'Bangkok')
  } else {
    matching = flights.filter(f => f.origin_city === 'Bangkok' && f.destination_city === dest)
  }
  // Sort by price (ascending) to find the cheapest flight matching the mockup values
  return matching.sort((a, b) => a.price - b.price)[0]
})

const returnFlight = computed(() => {
  const dest = selectedCityName.value
  let matching: Flight[] = []
  if (dest === 'Bangkok') {
    matching = flights.filter(f => f.origin_city === 'Bangkok' && f.destination_city === 'Chiang Mai')
  } else {
    matching = flights.filter(f => f.origin_city === dest && f.destination_city === 'Bangkok')
  }
  return matching.sort((a, b) => a.price - b.price)[0]
})

// Dynamic Hotel Filtering: Choose best-rated hotel in selected city
const selectedHotel = computed(() => {
  const cityHotels = hotels.filter(h => h.city === selectedCityName.value)
  return cityHotels.sort((a, b) => b.rating - a.rating || a.price_per_night - b.price_per_night)[0]
})

// Dynamic Review Filtering: Get first review for the selected hotel
const hotelReview = computed(() => {
  if (!selectedHotel.value) return undefined
  const hotelId = selectedHotel.value.hotel_id
  return reviews.find(r => r.target_id === hotelId && r.target_type === 'HOTEL')
})

// Dynamic Activities Filtering: Get first event in the selected city
const cityEvents = computed(() => {
  return events.filter(e => e.city === selectedCityName.value).slice(0, 1)
})

// Date Range Formatting based on flight times
const formattedDateRange = computed(() => {
  const depDateStr = departureFlight.value?.departure_time
  const retDateStr = returnFlight.value?.departure_time
  if (!depDateStr || !retDateStr) return '3–5 ก.ค. 2026'
  
  const [depDatePart] = depDateStr.split('T')
  const [retDatePart] = retDateStr.split('T')
  const [depYear, depMonth, depDay] = depDatePart.split('-')
  const [retYear, retMonth, retDay] = retDatePart.split('-')
  
  const months = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.']
  const monthIdx = parseInt(depMonth, 10) - 1
  const month = months[monthIdx] || ''
  
  const dayStart = parseInt(depDay, 10)
  const dayEnd = parseInt(retDay, 10)
  
  return `${dayStart}–${dayEnd} ${month} ${depYear}`
})

// Cost calculations for summary component
const flightCost = computed(() => {
  const dep = departureFlight.value?.price || 0
  const ret = returnFlight.value?.price || 0
  return dep + ret
})

const hotelCost = computed(() => {
  const price = selectedHotel.value?.price_per_night || 0
  return price * nights.value
})

const activityCost = computed(() => {
  return cityEvents.value.reduce((sum, e) => sum + e.ticket_price, 0)
})

function handleSave() {
  alert(`บันทึกทริป ${activeCityData.value?.city || selectedCityName.value} เรียบร้อยแล้ว!`)
}

function handleFavorite() {
  alert(`เพิ่มทริป ${activeCityData.value?.city || selectedCityName.value} ลงในรายการโปรดแล้ว!`)
}
</script>

<template>
  <div class="relative min-h-screen">
    <!-- Hero Header Component -->
    <TripHero
      :city="activeCityData?.city === 'Chiang Mai' ? 'เชียงใหม่' : activeCityData?.city === 'Bangkok' ? 'กรุงเทพฯ' : 'ภูเก็ต'"
      :duration-days="nights + 1"
      :duration-nights="nights"
      :start-date="departureFlight ? departureFlight.departure_time.split('T')[0].split('-')[2] : '3'"
      :end-date="returnFlight ? returnFlight.departure_time.split('T')[0].split('-')[2] : '5'"
      :hero-image="activeCityInfo.image"
    />

    <main class="px-container-padding -mt-6 relative z-20 pb-32">
      <!-- City Switcher (Custom Interactive Tabs) -->
      <div class="mb-stack-gap-lg flex gap-2 p-1.5 nebula-glass rounded-2xl">
        <button
          v-for="city in availableCities"
          :key="city.name"
          @click="selectedCityName = city.name"
          class="flex-1 py-2 text-center rounded-xl text-sm font-bold transition-all duration-300"
          :class="selectedCityName === city.name ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-md' : 'text-on-surface-variant hover:bg-white/40'"
        >
          {{ city.label }}
        </button>
      </div>

      <!-- Map Component -->
      <TripMap
        :city-name="selectedCityName"
        :map-image="activeCityInfo.mapImage"
      />

      <!-- Flights Component -->
      <TripFlights
        :departure-flight="departureFlight"
        :return-flight="returnFlight"
      />

      <!-- Hotel Component -->
      <TripHotel
        :hotel="selectedHotel"
        :nights="nights"
        :review="hotelReview"
      />

      <!-- Activities Component -->
      <TripActivities
        :activities="cityEvents"
      />

      <!-- Price summary Component -->
      <TripPriceSummary
        :flight-cost="flightCost"
        :hotel-cost="hotelCost"
        :activity-cost="activityCost"
      />
    </main>

    <!-- Sticky Bottom Bar Component -->
    <StickyBottomBar
      @save="handleSave"
      @favorite="handleFavorite"
    />
  </div>
</template>
