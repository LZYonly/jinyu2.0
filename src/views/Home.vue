<template>
  <div class="bg-bg">
    <!-- Hero Section -->
    <section class="relative pt-12 md:pt-20 pb-32 overflow-hidden">
      <!-- Background Ornament -->
      <div class="absolute top-0 right-0 w-1/3 h-full bg-slate-100 -z-10 translate-x-1/2 rounded-full blur-3xl opacity-50"></div>
      
      <div class="section-container">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <!-- Hero Text -->
          <div class="lg:col-span-7 z-10">
            <div class="flex items-center gap-3 mb-8">
              <span class="w-12 h-px bg-accent"></span>
              <span class="text-accent font-bold text-[10px] tracking-[0.3em] uppercase">Est. 2009 • Foshan China</span>
            </div>
            <h1 class="text-6xl md:text-8xl lg:text-[7.5rem] font-black leading-[0.9] tracking-tighter mb-10 text-primary">
              Bolder <br/>
              <span class="text-accent group">Substrates.</span><br/>
              Better <span class="italic font-serif font-light text-muted">Ads.</span>
            </h1>
            <p class="text-muted text-lg md:text-xl max-w-lg mb-12 leading-relaxed font-medium">
              Professional-grade advertising media for the global market. ISO 9001 certified quality exported to 50+ countries.
            </p>
            <div class="flex flex-wrap gap-6 items-center">
              <router-link to="/products" class="btn-primary group">
                {{ t('products') }}
                <ArrowRight class="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </router-link>
              <router-link to="/about" class="text-primary text-[11px] font-bold tracking-[0.2em] uppercase hover:text-accent transition-colors">
                {{ t('about') }}
              </router-link>
            </div>
          </div>
          
          <!-- Hero Image -->
          <div class="lg:col-span-5 relative">
            <div class="aspect-[4/5] bg-white p-4 shadow-2xl rounded-sm rotate-2 hover:rotate-0 transition-transform duration-700">
              <img src="https://images.unsplash.com/photo-1541746972996-4e0b0f43e02a?auto=format&fit=crop&w=800&q=80" 
                   alt="Industrial Material Production" 
                   class="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" />
            </div>
            <!-- Floating Badge -->
            <div class="absolute -bottom-10 -left-10 bg-primary text-white p-10 shadow-2xl rounded-sm">
              <div class="text-5xl font-black mb-1">99.8%</div>
              <div class="text-[9px] text-accent font-bold uppercase tracking-widest">Quality Assurance Rate</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Stats Section (More Graphical) -->
    <section class="py-12 bg-primary text-white overflow-hidden relative">
      <div class="absolute inset-0 opacity-10 pointer-events-none">
        <div class="grid grid-cols-12 h-full">
          <div v-for="i in 12" :key="i" class="border-r border-white/20 h-full"></div>
        </div>
      </div>
      <div class="section-container relative">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-12 lg:gap-24">
          <div v-for="stat in stats" :key="stat.label" class="group">
            <div class="text-4xl lg:text-6xl font-black text-accent mb-3 tabular-nums group-hover:scale-110 transition-transform origin-left duration-500">{{ stat.value }}</div>
            <div class="text-[10px] uppercase tracking-[0.2em] text-white/50 font-bold">{{ stat.label }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Selected Products Showcase -->
    <section class="py-32 bg-bg">
      <div class="section-container">
        <div class="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div class="max-w-xl">
            <div class="text-accent font-bold text-[10px] tracking-[0.3em] uppercase mb-4">Featured Selection</div>
            <h2 class="text-5xl md:text-6xl font-black text-primary leading-tight">Elite B2B <br/>Material <span class="italic font-serif font-light text-muted">Solutions</span></h2>
          </div>
          <router-link to="/products" class="btn-outline group">
            {{ t('more') }}
            <ArrowUpRight class="w-4 h-4 ml-2 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </router-link>
        </div>
        
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div v-for="(product, idx) in products" :key="product.id" 
               class="group relative bg-white border border-border p-6 hover:shadow-xl transition-all duration-500 overflow-hidden">
            <div class="aspect-[4/3] overflow-hidden mb-8 relative">
              <img :src="product.image" :alt="product.name" class="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0" />
              <div class="absolute top-4 left-4 bg-primary text-white text-[9px] font-bold px-3 py-1 uppercase tracking-widest">{{ product.category }}</div>
            </div>
            <div class="space-y-4">
              <h3 class="text-2xl font-bold text-primary group-hover:text-accent transition-colors">{{ product.name }}</h3>
              <p class="text-muted text-sm leading-relaxed line-clamp-2">{{ product.description }}</p>
              <div class="pt-6 border-t border-border flex justify-between items-center text-[10px] font-bold uppercase tracking-widest">
                <span class="text-faded">Model #{{ 2024 + idx }}</span>
                <router-link :to="'/products/' + product.id" class="text-primary hover:text-accent transition-colors inline-flex items-center">
                  {{ t('more') }}
                  <ArrowRight class="w-3 h-3 ml-1" />
                </router-link>
              </div>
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
import { ArrowRight, ArrowUpRight } from 'lucide-vue-next';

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
