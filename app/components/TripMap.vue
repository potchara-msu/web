<script setup lang="ts">
defineProps<{
  cityName: string
  mapImage?: string
}>()

const defaultMapImage = 'https://lh3.googleusercontent.com/aida-public/AB6AXuByiYW9eHuA-zwNRiBsr8cODwfFrQxvAQ3K3h9M5xVMwBBdNfCNovDdsmv7smi9OA7MVdFWvfs3nc1a_zKSxtG0f_ou4x_-hpSzOn06yXOJhb4c9J0iMJuXrPBKkaMPQ1yF9HAiuJs988McfzWu7jP6vR2FiTPi_-8VU7mUcKM4qRF4JplCKa49rz2N2rMLZmG2gt1GAQQfgMACdIJVMQnEXmQIqiFTT7SZtVL8QN45nwihUFoJaJwt'
</script>

<template>
  <!-- Map Preview Card -->
  <section class="mb-stack-gap-lg">
    <div class="nebula-glass rounded-2xl overflow-hidden">
      <div class="p-4 border-b border-white/40 flex justify-between items-center">
        <h2 class="font-headline-md text-headline-md">สถานที่ในทริป</h2>
        <span class="text-primary font-bold text-sm cursor-pointer hover:underline">ดูแผนที่</span>
      </div>
      <div class="relative h-32 bg-slate-100">
        <img
          :alt="'Map of ' + cityName"
          class="w-full h-full object-cover opacity-60 grayscale-[0.5]"
          :src="mapImage || defaultMapImage"
        />
        <div class="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div class="absolute top-1/4 left-1/3 text-primary drop-shadow-lg">
            <span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">location_on</span>
          </div>
          <div class="absolute bottom-1/3 right-1/4 text-primary drop-shadow-lg">
            <span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">location_on</span>
          </div>
          <div class="absolute top-1/2 left-1/2 text-secondary drop-shadow-lg">
            <span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">hotel</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
