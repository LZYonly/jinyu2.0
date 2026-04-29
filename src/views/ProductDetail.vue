<template>
  <div v-if="product" class="py-20 bg-[#FDFDFB]">
    <div class="section-container">
      <nav class="flex text-[10px] uppercase font-bold tracking-widest text-[#A0A090] mb-12 space-x-2">
        <router-link to="/" class="hover:text-primary">{{ t('home') }}</router-link>
        <span>/</span>
        <router-link to="/products" class="hover:text-primary">{{ t('products') }}</router-link>
        <span>/</span>
        <span class="truncate text-primary" v-if="product.name">{{ product.name }}</span>
      </nav>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-24">
        <!-- Gallery -->
        <div class="space-y-6">
          <div class="aspect-square bg-[#F5F4F0] overflow-hidden border border-[#ECEBE4]">
            <img :src="product.image" class="w-full h-full object-cover mix-blend-multiply opacity-90" />
          </div>
          <div class="grid grid-cols-4 gap-2">
            <div v-for="i in 4" :key="i" class="aspect-square bg-[#F5F4F0] border border-transparent hover:border-[#7A7A6A] cursor-pointer transition-colors"></div>
          </div>
        </div>

        <!-- Info -->
        <div>
          <span class="text-[#7A7A6A] font-bold text-[10px] uppercase tracking-[0.2em]">{{ product.category }}</span>
          <h1 class="text-5xl font-light mt-6 mb-8 leading-tight">{{ product.name }}</h1>
          <p class="text-[#5A5A4A] text-lg mb-12 leading-relaxed font-light italic font-serif">"{{ product.description }}"</p>

          <!-- Simple Meta -->
          <div class="border-t border-[#ECEBE4] pt-8 space-y-4">
            <div class="flex justify-between text-[11px] uppercase tracking-wider">
              <span class="text-[#A0A090]">Origin</span>
              <span class="text-primary font-bold">Foshan, China</span>
            </div>
            <div class="flex justify-between text-[11px] uppercase tracking-wider">
              <span class="text-[#A0A090]">Capacity</span>
              <span class="text-primary font-bold">10,000 sqm / day</span>
            </div>
          </div>

          <!-- Features Section -->
          <div v-if="product.features && product.features.length" class="mt-12">
            <h3 class="text-[11px] font-bold uppercase mb-8 tracking-[0.2em] text-primary">Key Features</h3>
            <ul class="space-y-4">
              <li v-for="feature in product.features" :key="feature" class="flex items-start">
                <span class="w-1.5 h-1.5 bg-accent rounded-full mt-1.5 mr-3 flex-shrink-0"></span>
                <span class="text-[13px] text-[#5A5A4A] leading-relaxed">{{ feature }}</span>
              </li>
            </ul>
          </div>

          <div class="mt-16 flex gap-4">
            <button class="btn-primary flex-1">Request Quote</button>
          </div>
        </div>
      </div>

      <!-- Technical Specifications Table -->
      <div class="mt-24 border-t border-[#ECEBE4] pt-20">
        <h3 class="text-[11px] font-bold uppercase mb-12 tracking-[0.2em] text-primary">Technical Specifications</h3>
        <div class="overflow-x-auto">
          <table class="w-full text-left text-[13px] border-collapse min-w-[800px]">
            <thead class="bg-[#F5F4F0] text-[10px] uppercase tracking-widest text-[#7A7A6A]">
              <tr>
                <th class="p-6 border border-[#ECEBE4]">Item Name</th>
                <th class="p-6 border border-[#ECEBE4]">Model Type</th>
                <th class="p-6 border border-[#ECEBE4]">Weight/ Oz</th>
                <th class="p-6 border border-[#ECEBE4]">Yam</th>
                <th class="p-6 border border-[#ECEBE4]">Size(m)</th>
                <th class="p-6 border border-[#ECEBE4]">Thread</th>
                <th class="p-6 border border-[#ECEBE4]">Finishing</th>
              </tr>
            </thead>
            <tbody>
              <tr class="text-primary hover:bg-[#F9F8F4] transition-colors">
                <td class="p-6 border border-[#ECEBE4] font-medium">{{ product.specs?.itemName || product.name }}</td>
                <td class="p-6 border border-[#ECEBE4] font-light">{{ product.specs?.modelType || '-' }}</td>
                <td class="p-6 border border-[#ECEBE4] font-light">{{ product.specs?.weight || '-' }}</td>
                <td class="p-6 border border-[#ECEBE4] font-light">{{ product.specs?.yam || '-' }}</td>
                <td class="p-6 border border-[#ECEBE4] font-light">{{ product.specs?.size || '-' }}</td>
                <td class="p-6 border border-[#ECEBE4] font-light">{{ product.specs?.thread || '-' }}</td>
                <td class="p-6 border border-[#ECEBE4] font-light">{{ product.specs?.finishing || '-' }}</td>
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

const { t } = useI18n();
const route = useRoute();
const product = ref<any>(null);

onMounted(async () => {
  // Mock fetching single product
  const all = await mockApi.getProducts();
  product.value = all.find(p => p.id === parseInt(route.params.id as string)) || all[0];
});
</script>
