<template>
  <div class="py-20 bg-bg min-h-screen">
    <div class="section-container">
      <header class="mb-20 border-b border-border pb-12">
        <div class="text-accent font-bold text-[10px] tracking-[0.3em] uppercase mb-4">Catalog / Inventory</div>
        <h1 class="text-6xl font-black text-primary leading-none">{{ t('products') }}</h1>
      </header>

      <div class="flex flex-col lg:flex-row gap-16">
        <!-- Sidebar Filters -->
        <aside class="w-full lg:w-72 space-y-12">
          <div>
            <h3 class="text-[11px] uppercase tracking-[0.2em] font-black mb-8 text-primary border-l-4 border-accent pl-4">Categories</h3>
            <ul class="space-y-4">
              <li v-for="cat in categories" :key="cat">
                <button @click="activeCategory = cat" class="text-[12px] font-bold text-muted hover:text-accent transition-colors tracking-wide uppercase flex justify-between items-center w-full group" :class="{'text-accent': activeCategory === cat}">
                  {{ cat }}
                  <span v-if="activeCategory === cat" class="w-2 h-2 bg-accent rounded-full"></span>
                </button>
              </li>
            </ul>
          </div>
          
          <div class="bg-primary p-10 text-white">
            <h4 class="text-xl font-bold mb-4">Custom Solutions</h4>
            <p class="text-xs text-white/60 mb-8 font-medium leading-relaxed">Our R&D department can customize substrates, coatings, and sizes to your exact specifications.</p>
            <router-link to="/contact" class="btn-primary !px-0 bg-transparent text-accent hover:text-white border-b border-accent rounded-none w-full justify-start text-[10px]">
              Inquire Now
            </router-link>
          </div>
        </aside>

        <!-- Product Grid -->
        <div class="flex-1">
          <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            <div v-for="product in filteredProducts" :key="product.id" class="group bg-white border border-border p-6 hover:shadow-2xl transition-all duration-500">
              <div class="relative aspect-square overflow-hidden mb-6 bg-slate-50">
                <img :src="product.image" :alt="product.name" class="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110" />
              </div>
              <span class="text-[9px] text-faded font-bold tracking-[0.2em] uppercase mb-3 block">{{ product.category }}</span>
              <h3 class="text-xl font-bold text-primary mb-3 leading-tight group-hover:text-accent transition-colors">{{ product.name }}</h3>
              <p class="text-muted text-xs mb-8 line-clamp-2 leading-relaxed">{{ product.description }}</p>
              <div class="pt-6 border-t border-border">
                <router-link :to="'/products/' + product.id" class="text-[10px] font-bold uppercase tracking-widest text-primary hover:text-accent flex items-center group/btn transition-colors">
                  Details
                  <span class="ml-2 group-hover/btn:translate-x-1 transition-transform">→</span>
                </router-link>
              </div>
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
