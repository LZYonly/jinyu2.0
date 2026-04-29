<template>
  <div class="py-20 bg-[#FDFDFB]">
    <div class="section-container">
      <header class="mb-32">
        <h1 class="text-5xl font-light mb-6 tracking-tight">Application <span class="italic font-serif">Scenes</span></h1>
        <p class="text-[#7A7A6A] uppercase tracking-[0.2em] text-[11px] font-bold">Versatile solutions tailored for diverse industrial and commercial environments.</p>
      </header>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 px-4 md:px-0">
        <div v-for="app in applications" :key="app.title" class="relative group h-[600px] overflow-hidden border border-[#ECEBE4]">
          <img :src="app.image" class="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-90 group-hover:opacity-100 grayscale hover:grayscale-0" />
          <div class="absolute inset-x-12 bottom-12 text-white bg-black/60 p-10 backdrop-blur-sm translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
            <h3 class="text-3xl font-light mb-6 tracking-tight uppercase tracking-widest">{{ app.title }}</h3>
            <p class="text-gray-200 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-100 leading-relaxed font-serif italic">{{ app.desc }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const applications = [
  { title: 'Sign Making', image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=800&q=80', desc: 'High-quality printable vinyl and rigid boards for professional signage and branding.' },
  { title: 'Exhibition Displays', image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80', desc: 'Portable display stands and panels for trade shows and promotional events.' },
  { title: 'Car Wrapping', image: 'https://images.unsplash.com/photo-1599420186946-7b6fb4e297f0?auto=format&fit=crop&w=800&q=80', desc: 'Premium self-adhesive vinyl for professional vehicle graphics and aesthetic transformation.' },
  { title: 'Light Box Applications', image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80', desc: 'Specialized backlit media and LED accessories for high-impact illuminated displays.' },
];
</script>
