<template>
  <div class="bg-[#FDFDFB]">
    <!-- Hero Section -->
    <section class="section-container relative pt-20 pb-32 flex items-center overflow-hidden">
      <div class="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
        <!-- Hero Text -->
        <div class="md:col-span-7 z-10">
          <span class="text-[#7A7A6A] font-semibold text-xs tracking-widest uppercase mb-4 block animate-fade-in-up">Professional Advertising Materials • Since 2009</span>
          <h1 class="text-6xl md:text-8xl font-light leading-[1.05] tracking-tight mb-8 text-[#1A1A1A]">
            Engineering <span class="italic font-serif">Impact</span> for Global Signage
          </h1>
          <p class="text-[#5A5A4A] text-lg md:text-xl max-w-lg mb-10 leading-relaxed">
            Premium advertising media and display solutions for professionals. ISO 9001 certified quality exported to Southeast Asia, Europe, and Americas.
          </p>
          <div class="flex gap-6">
            <router-link to="/products" class="border-2 border-[#1A1A1A] px-10 py-4 text-[12px] font-bold tracking-widest uppercase hover:bg-primary hover:text-white transition-all">Products</router-link>
            <router-link to="/about" class="text-[#1A1A1A] underline underline-offset-8 px-4 py-4 text-[12px] font-bold tracking-widest uppercase hover:text-accent transition-all">About Us</router-link>
          </div>
        </div>
        
        <!-- Hero Image with Theme Style -->
        <div class="md:col-span-5 relative hidden md:block">
          <div class="aspect-[4/5] bg-[#F5F4F0] rounded-tl-[120px] overflow-hidden border border-[#ECEBE4]">
            <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80" 
                 alt="Industrial Architecture" 
                 class="w-full h-full object-cover opacity-80 mix-blend-multiply transition-transform duration-1000 hover:scale-105" />
          </div>
          <!-- Floating Badge -->
          <div class="absolute -bottom-6 -left-6 bg-white p-6 shadow-xl border border-[#ECEBE4] max-w-[200px] animate-fade-in-up">
            <div class="text-4xl font-serif italic mb-1 text-primary">99.8%</div>
            <div class="text-[10px] text-[#7A7A6A] uppercase tracking-widest font-bold">In-Time Compliance</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Category Highlights (Integrated with theme layout) -->
    <section class="section-container border-t border-[#ECEBE4] py-16">
      <div class="grid grid-cols-2 md:grid-cols-4 gap-12">
        <div v-for="scene in scenes" :key="scene.title" class="border-t border-[#ECEBE4] pt-8 group cursor-pointer">
          <h3 class="text-[11px] font-bold uppercase tracking-widest mb-3 text-primary group-hover:text-accent transition-colors">{{ scene.title }}</h3>
          <p class="text-xs text-[#7A7A6A] leading-relaxed">{{ scene.desc }}</p>
        </div>
      </div>
    </section>

    <!-- Stats Section (Minimal) -->
    <section class="py-24 bg-[#F5F4F0] border-y border-[#ECEBE4]">
      <div class="section-container">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-12">
          <div v-for="stat in stats" :key="stat.label" class="text-center md:text-left">
            <div class="text-4xl font-serif italic text-primary mb-2">{{ stat.value }}</div>
            <div class="text-[10px] uppercase tracking-widest text-[#7A7A6A] font-bold">{{ stat.label }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Selected Work Showcase -->
    <section class="py-32 bg-[#FDFDFB]">
      <div class="section-container">
        <div class="flex flex-col md:flex-row justify-between items-baseline mb-20">
          <div>
            <h2 class="text-4xl font-light mb-4">{{ t('products') }}</h2>
            <div class="h-0.5 w-16 bg-[#7A7A6A]"></div>
          </div>
          <router-link to="/products" class="text-[#1A1A1A] text-[11px] font-bold uppercase tracking-widest border-b border-[#1A1A1A] pb-1 mt-6 md:mt-0">{{ t('more') }}</router-link>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-1 grid-rows-1 md:h-[600px] border border-[#ECEBE4] p-1 bg-[#ECEBE4]">
          <div v-for="(product, idx) in products" :key="product.id" 
               :class="['group relative overflow-hidden bg-white', idx === 0 ? 'md:col-span-1' : '']">
            <img :src="product.image" :alt="product.name" class="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 opacity-90 group-hover:opacity-100 group-hover:scale-110" />
            <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-10 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
              <span class="text-[9px] uppercase tracking-widest text-[#7A7A6A] font-bold mb-2">{{ product.category }}</span>
              <h3 class="text-white text-xl font-medium mb-6">{{ product.name }}</h3>
              <router-link :to="'/products/' + product.id" class="text-white text-[10px] font-bold border-b border-white pb-1 w-max">{{ t('more') }}</router-link>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useI18n } from '../assets/i18n';
import { mockApi } from '../api/service';

const { t } = useI18n();
const products = ref<any[]>([]);

const stats = [
  { label: 'Years Experience', value: '15+' },
  { label: 'Global Markets', value: '50+' },
  { label: 'Production Lines', value: '12+' },
  { label: 'ISO Certified', value: '9001' },
];

const scenes = [
  { title: 'Sign Making', desc: 'Premium substrates for durable outdoor signage and detailed channel letters.' },
  { title: 'Car Wrapping', desc: 'High-performance self-adhesive vinyl for professional vehicle graphics and protection.' },
  { title: 'Exhibitions', desc: 'Portable display stands and panels for high-impact trade show presentations.' },
  { title: 'Advertising', desc: 'Wide range of media for digital printing and light box applications.' },
];

onMounted(async () => {
  const allProducts = await mockApi.getProducts();
  products.value = allProducts.slice(0, 3);
});
</script>
