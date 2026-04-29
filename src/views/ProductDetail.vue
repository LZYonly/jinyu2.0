<template>
  <div v-if="product" class="py-20 bg-bg min-h-screen">
    <div class="section-container">
      <nav class="flex text-[10px] uppercase font-bold tracking-[0.2em] text-faded mb-12 space-x-3 items-center">
        <router-link to="/" class="hover:text-accent transition-colors">{{ t('home') }}</router-link>
        <span class="w-1 h-px bg-border"></span>
        <router-link to="/products" class="hover:text-accent transition-colors">{{ t('products') }}</router-link>
        <span class="w-1 h-px bg-border"></span>
        <span class="text-primary truncate" v-if="product.name">{{ product.name }}</span>
      </nav>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-24">
        <!-- Gallery -->
        <div class="space-y-6">
          <div class="aspect-square bg-white overflow-hidden border border-border p-4 shadow-sm group">
            <img :src="product.image" class="w-full h-full object-contain grayscale group-hover:grayscale-0 transition-all duration-1000" />
          </div>
          <div class="grid grid-cols-4 gap-4">
            <div v-for="i in 4" :key="i" class="aspect-square bg-white border border-border hover:border-accent cursor-pointer transition-colors p-2">
              <img :src="product.image" class="w-full h-full object-cover opacity-30 grayscale" />
            </div>
          </div>
        </div>

        <!-- Info -->
        <div class="flex flex-col">
          <div class="flex items-center gap-3 mb-6">
            <span class="w-8 h-px bg-accent"></span>
            <span class="text-accent font-bold text-[10px] uppercase tracking-[0.3em]">{{ product.category }}</span>
          </div>
          <h1 class="text-6xl font-black text-primary mb-8 leading-[0.9] tracking-tighter">{{ product.name }}</h1>
          <p class="text-muted text-lg mb-12 leading-relaxed font-medium italic border-l-4 border-accent/20 pl-8">
            {{ product.description }}
          </p>

          <!-- Simple Meta -->
          <div class="bg-primary/5 p-8 border border-primary/5 space-y-4 mb-12">
            <div class="flex justify-between text-[11px] uppercase tracking-[0.2em]">
              <span class="text-faded font-bold">Origin / Facility</span>
              <span class="text-primary font-black">Foshan Enterprise District</span>
            </div>
            <div class="flex justify-between text-[11px] uppercase tracking-[0.2em] pt-4 border-t border-primary/5">
              <span class="text-faded font-bold">Output Capacity</span>
              <span class="text-primary font-black">10,000 SQM / 24H</span>
            </div>
          </div>

          <!-- Features Section -->
          <div v-if="product.features && product.features.length" class="mb-12">
            <h3 class="text-[11px] font-black uppercase mb-8 tracking-[0.3em] text-primary flex items-center gap-2">
              Engineering Advantages
              <span class="flex-1 h-px bg-border"></span>
            </h3>
            <ul class="space-y-5">
              <li v-for="feature in product.features" :key="feature" class="flex items-start">
                <CheckCircle2 class="w-4 h-4 text-accent mt-0.5 mr-4 flex-shrink-0" />
                <span class="text-sm text-muted font-medium leading-relaxed">{{ feature }}</span>
              </li>
            </ul>
          </div>

          <div class="mt-auto flex gap-4">
            <button class="btn-primary flex-1 shadow-lg shadow-primary/20">Request Technical Quote</button>
          </div>
        </div>
      </div>

      <!-- Technical Specifications Table -->
      <div class="mt-32">
        <div class="flex items-center gap-6 mb-12">
          <h3 class="text-[11px] font-black uppercase tracking-[0.3em] text-primary whitespace-nowrap">Technical Matrix</h3>
          <span class="flex-1 h-px bg-primary/10"></span>
        </div>
        <div class="overflow-x-auto ring-1 ring-border rounded-sm">
          <table class="w-full text-left text-xs border-collapse min-w-[900px]">
            <thead class="bg-primary text-white text-[10px] uppercase tracking-[0.2em]">
              <tr>
                <th class="p-6 border-r border-white/10">Item Name</th>
                <th class="p-6 border-r border-white/10">Model Type</th>
                <th class="p-6 border-r border-white/10">Weight / Oz</th>
                <th class="p-6 border-r border-white/10">Yam (D)</th>
                <th class="p-6 border-r border-white/10">Size (M)</th>
                <th class="p-6 border-r border-white/10">Thread Density</th>
                <th class="p-6">Surface Finish</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-border">
              <tr class="text-primary bg-white hover:bg-slate-50 transition-colors">
                <td class="p-6 border-r border-border font-bold">{{ product.specs?.itemName || product.name }}</td>
                <td class="p-6 border-r border-border font-medium text-muted uppercase tracking-tight">{{ product.specs?.modelType || '-' }}</td>
                <td class="p-6 border-r border-border font-black text-accent">{{ product.specs?.weight || '-' }}</td>
                <td class="p-6 border-r border-border font-mono text-muted">{{ product.specs?.yam || '-' }}</td>
                <td class="p-6 border-r border-border font-mono text-muted">{{ product.specs?.size || '-' }}</td>
                <td class="p-6 border-r border-border font-mono text-muted">{{ product.specs?.thread || '-' }}</td>
                <td class="p-6 text-muted font-medium italic">{{ product.specs?.finishing || '-' }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { mockApi } from '../api/service';
import { useI18n } from '../assets/i18n';
import { CheckCircle2 } from 'lucide-vue-next';

const { t } = useI18n();
const route = useRoute();
const product = ref<any>(null);

onMounted(async () => {
  // Mock fetching single product
  const all = await mockApi.getProducts();
  product.value = all.find(p => p.id === parseInt(route.params.id as string)) || all[0];
});
</script>
