<template>
  <div class="py-24 bg-[#FDFDFB] overflow-hidden">
    <!-- Story -->
    <section class="section-container mb-40">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
        <div>
          <span class="text-[#7A7A6A] uppercase tracking-widest text-xs font-bold mb-6 block">{{ t('about') }}</span>
          <h1 class="text-5xl md:text-7xl font-light leading-[1.1] tracking-tight mb-10">Pioneering <span class="italic font-serif">Solutions</span> Since 2009</h1>
          <div class="bg-[#F5F4F0] p-8 mb-8 border-l-4 border-primary">
            <p class="text-[#1A1A1A] font-bold text-sm uppercase tracking-widest mb-2">Foshan Jin Yu Advertising Material Co., Ltd.</p>
            <p class="text-[#7A7A6A] text-xs leading-relaxed uppercase tracking-widest font-medium">Established 2009 • ISO 9001 Certified • Professional Manufacturer • Worldwide Export</p>
          </div>
          <p class="text-[#5A5A4A] leading-relaxed mb-8 text-lg">Founded in 2009, Foshan Jin Yu Advertising Material Co., Ltd. is a professional manufacturer integrating R&D, production, and sales of high-quality advertising materials. We hold ISO 9001 certification and have advanced production equipment to ensure stable quality and large-scale supply capacity.</p>
          <p class="text-[#5A5A4A] leading-relaxed mb-8 text-lg">Our products are widely used in advertising printing, sign making, exhibition displays, decoration, car wrapping, and light box projects. With competitive pricing and reliable performance, our goods are exported to Southeast Asia, Europe, the Americas, the Middle East, and other global markets.</p>
          <p class="text-[#5A5A4A] leading-relaxed font-light italic font-serif">"We uphold professionalism, quality, and sincerity, aiming to be a trusted long‑term partner for global customers."</p>
        </div>
        <div class="relative">
          <div class="aspect-square bg-[#F5F4F0] rounded-tl-[120px] overflow-hidden border border-[#ECEBE4] p-1">
            <img src="https://images.unsplash.com/photo-1541746972996-4e0b0f43e02a?auto=format&fit=crop&w=800&q=80" class="w-full h-full object-cover mix-blend-multiply opacity-80" />
          </div>
          <div class="absolute -bottom-10 -left-10 w-48 h-48 bg-[#ECEBE4] hidden md:block -z-10"></div>
        </div>
      </div>
    </section>

    <!-- Values -->
    <section class="bg-[#F5F4F0] py-32 border-y border-[#ECEBE4]">
      <div class="section-container">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-20">
          <div v-for="val in values" :key="val.title" class="border-t border-primary/20 pt-10">
            <h3 class="text-2xl font-light mb-6 tracking-tight text-primary">{{ val.title }}</h3>
            <p class="text-[#7A7A6A] text-sm leading-relaxed uppercase tracking-wider font-bold">{{ val.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Team / Culture placeholder -->
    <section class="section-container py-32 text-center">
      <h2 class="text-4xl font-light mb-6 tracking-tight">Global Export Network</h2>
      <p class="text-[#7A7A6A] max-w-2xl mx-auto mb-20 text-[13px] uppercase tracking-[0.2em] font-bold">With competitive pricing and reliable performance, our goods are exported to Southeast Asia, Europe, the Americas, and the Middle East.</p>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-1">
        <div v-for="i in 4" :key="i" class="aspect-square bg-[#F5F4F0] border border-[#ECEBE4] flex items-center justify-center grayscale hover:grayscale-0 transition-all cursor-crosshair">
          <span class="text-[#A0A090] font-bold text-[10px] uppercase tracking-widest">Market Cluster {{ i }}</span>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from '../assets/i18n';
const { t } = useI18n();

const values = [
  { title: 'ISO Certified', desc: 'ISO 9001:2015 certified production ensures international quality standards.' },
  { title: 'Global Supply', desc: 'Large-scale supply capacity with advanced production equipment.' },
  { title: 'Service', desc: 'Professionalism, quality, and sincerity in every partnership.' },
];
</script>
