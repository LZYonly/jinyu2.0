<template>
  <footer class="bg-primary text-white pt-24 pb-12 overflow-hidden relative">
    <!-- Background Texture -->
    <div class="absolute inset-0 opacity-5 pointer-events-none">
      <div class="grid grid-cols-6 lg:grid-cols-12 h-full">
        <div v-for="i in 12" :key="i" class="border-r border-white h-full"></div>
      </div>
    </div>

    <div class="section-container relative">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
        <!-- Logo & Desc -->
        <div class="md:col-span-1">
          <div class="text-xl font-black tracking-tighter uppercase mb-8 flex items-center gap-2">
            <span class="bg-accent text-primary px-2 py-0.5 rounded-sm">Jin Yu</span>
            <span class="text-white/80">Material</span>
          </div>
          <p class="text-white/50 text-xs font-semibold uppercase tracking-wider leading-relaxed">
            Foshan, Guangdong, China<br/>
            B2B Industry Standards Since 2009<br/>
            ISO 9001 Quality Confirmed
          </p>
        </div>

        <!-- Links -->
        <div>
          <h4 class="text-accent font-black mb-10 uppercase tracking-[0.3em] text-[10px] flex items-center gap-2">
            Core Portfolio
            <span class="flex-1 h-px bg-white/10"></span>
          </h4>
          <ul class="space-y-4">
            <li><router-link to="/products" class="text-white/60 hover:text-white text-[11px] font-bold uppercase transition-all tracking-widest">Advertising Media</router-link></li>
            <li><router-link to="/products" class="text-white/60 hover:text-white text-[11px] font-bold uppercase transition-all tracking-widest">Architectural Panels</router-link></li>
            <li><router-link to="/products" class="text-white/60 hover:text-white text-[11px] font-bold uppercase transition-all tracking-widest">Exhibition Gears</router-link></li>
            <li><router-link to="/products" class="text-white/60 hover:text-white text-[11px] font-bold uppercase transition-all tracking-widest">Global Sourcing</router-link></li>
          </ul>
        </div>

        <div>
          <h4 class="text-accent font-black mb-10 uppercase tracking-[0.3em] text-[10px] flex items-center gap-2">
            Company
            <span class="flex-1 h-px bg-white/10"></span>
          </h4>
          <ul class="space-y-4">
            <li><router-link to="/cases" class="text-white/60 hover:text-white text-[11px] font-bold uppercase transition-all tracking-widest">{{ t('cases') }}</router-link></li>
            <li><router-link to="/news" class="text-white/60 hover:text-white text-[11px] font-bold uppercase transition-all tracking-widest">{{ t('news') }}</router-link></li>
            <li><router-link to="/about" class="text-white/60 hover:text-white text-[11px] font-bold uppercase transition-all tracking-widest">{{ t('about') }}</router-link></li>
            <li><router-link to="/contact" class="text-white/60 hover:text-white text-[11px] font-bold uppercase transition-all tracking-widest">{{ t('contact') }}</router-link></li>
          </ul>
        </div>

        <!-- Contact Info -->
        <div>
          <h4 class="text-accent font-black mb-10 uppercase tracking-[0.3em] text-[10px] flex items-center gap-2">
            Global Desk
            <span class="flex-1 h-px bg-white/10"></span>
          </h4>
          <ul class="space-y-6">
            <li class="flex items-start space-x-4">
              <MapPin class="w-5 h-5 flex-shrink-0 text-accent/50 group-hover:text-accent transition-colors" />
              <span class="text-[11px] uppercase tracking-widest font-bold text-white/70">Foshan Enterprise District, Guangdong, China</span>
            </li>
            <li class="flex items-center space-x-4 group cursor-pointer">
              <Mail class="w-5 h-5 flex-shrink-0 text-accent/50 group-hover:text-accent transition-colors" />
              <span class="text-[11px] uppercase tracking-widest font-bold text-white/70 group-hover:text-white transition-colors">sales@jinyumaterial.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div class="border-t border-white/10 pt-12 flex flex-col md:flex-row justify-between items-center text-white/30 text-[9px] font-black uppercase tracking-[0.2em]">
        <p>&copy; 2026 Foshan Jin Yu Advertising Material. Global Logistics Integrated.</p>
        <div class="flex gap-10 mt-6 md:mt-0">
          <a href="#" class="hover:text-accent transition-colors">Digital Ethics</a>
          <a href="#" class="hover:text-accent transition-colors">ISO Standards</a>
          <a href="#" class="hover:text-accent transition-colors">Privacy</a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { MapPin, Phone, Mail } from 'lucide-vue-next';
import { useI18n } from '../../assets/i18n';
const { t } = useI18n();
</script>
