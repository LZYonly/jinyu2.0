<template>
  <div class="py-20 min-h-screen bg-[#FDFDFB]">
    <div class="section-container">
      <header class="mb-32 text-center">
        <span class="text-[#7A7A6A] uppercase tracking-[0.3em] text-[10px] font-bold mb-6 block">Proven Performance</span>
        <h1 class="text-6xl font-light tracking-tight">Global Engineering <span class="italic font-serif">Cases</span></h1>
        <div class="h-0.5 w-16 bg-[#7A7A6A] mx-auto mt-10"></div>
      </header>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-2">
        <div v-for="item in cases" :key="item.id" class="group cursor-pointer border border-[#ECEBE4] p-2 bg-[#F5F4F0]">
          <div class="aspect-[16/9] overflow-hidden mb-8 rounded-tl-[80px]">
            <img :src="item.image" :alt="item.title" class="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 group-hover:mix-blend-multiply opacity-90 group-hover:opacity-100" />
          </div>
          <div class="flex justify-between items-end p-8 bg-white">
            <div>
              <h3 class="text-2xl font-light mb-2 group-hover:text-accent transition-colors">{{ item.title }}</h3>
              <p class="text-[#7A7A6A] text-[11px] uppercase tracking-widest font-bold">{{ item.location }}</p>
            </div>
            <router-link :to="'/cases/' + item.id" class="text-primary hover:text-accent transition-colors">
              <ArrowRight class="w-6 h-6" />
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { ArrowRight } from 'lucide-vue-next';
import { mockApi } from '../api/service';

const cases = ref<any[]>([]);
onMounted(async () => {
  cases.value = await mockApi.getCases();
});
</script>
