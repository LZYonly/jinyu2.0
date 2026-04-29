<template>
  <div class="py-20 bg-[#FDFDFB] min-h-screen">
    <div class="section-container">
      <header class="mb-20 border-b border-[#ECEBE4] pb-12">
        <h1 class="text-5xl font-light mb-6">{{ t('products') }}</h1>
        <p class="text-[#5A5A4A] max-w-2xl text-lg">High-performance interior and exterior solutions for architectural and advertising industries.</p>
      </header>

      <div class="flex flex-col lg:flex-row gap-16">
        <!-- Sidebar Filters -->
        <aside class="w-full lg:w-72 space-y-12">
          <div>
            <h3 class="text-[11px] uppercase tracking-[0.2em] font-bold mb-8 text-[#1A1A1A]">Categories</h3>
            <ul class="space-y-4">
              <li v-for="cat in categories" :key="cat">
                <button @click="activeCategory = cat" class="text-[13px] font-medium text-[#7A7A6A] hover:text-primary transition-colors tracking-wide" :class="{'text-primary font-bold': activeCategory === cat}">
                  {{ cat }}
                </button>
              </li>
            </ul>
          </div>
          
          <div class="bg-[#F5F4F0] p-10 border border-[#ECEBE4]">
            <h4 class="text-lg font-medium mb-4">Specified Solutions</h4>
            <p class="text-xs text-[#7A7A6A] mb-8 font-light leading-relaxed">Our R&D team can customize thickness, alloy, and coating to your blueprint specifications.</p>
            <router-link to="/contact" class="text-primary text-[11px] font-bold uppercase tracking-widest border-b border-primary pb-1">Inquire Now</router-link>
          </div>
        </aside>

        <!-- Product Grid -->
        <div class="flex-1">
          <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-1">
            <div v-for="product in filteredProducts" :key="product.id" class="group bg-white border border-[#ECEBE4] p-8 hover:shadow-xl transition-all duration-300">
              <div class="relative aspect-square overflow-hidden mb-8 bg-[#F5F4F0]">
                <img :src="product.image" :alt="product.name" class="w-full h-full object-cover grayscale opacity-90 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500" />
              </div>
              <span class="text-[10px] text-[#A0A090] font-bold tracking-[0.1em] uppercase mb-3 block">{{ product.category }}</span>
              <h3 class="text-xl font-medium mb-3 leading-tight">{{ product.name }}</h3>
              <p class="text-[#5A5A4A] text-xs mb-8 line-clamp-2 leading-relaxed">{{ product.description }}</p>
              <router-link :to="'/products/' + product.id" class="text-[11px] font-bold uppercase tracking-widest border-b border-primary pb-1 hover:text-accent hover:border-accent transition-colors">Details</router-link>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { useI18n } from '../assets/i18n';
import { mockApi } from '../api/service';

const { t } = useI18n();
const products = ref<any[]>([]);
const activeCategory = ref('All Products');
const categories = ['All Products', 'Advertising Media', 'Advertising Panel', 'Display Stand', 'Accessory'];

const filteredProducts = computed(() => {
  if (activeCategory.value === 'All Products') return products.value;
  return products.value.filter(p => p.category === activeCategory.value);
});

onMounted(async () => {
  products.value = await mockApi.getProducts();
});
</script>
