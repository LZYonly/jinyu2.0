<template>
  <footer class="bg-[#F5F4F0] text-[#4A4A3A] pt-20 pb-10 border-t border-[#ECEBE4]">
    <div class="section-container">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <!-- Logo & Desc -->
        <div class="col-span-1 md:col-span-1">
          <span class="text-2xl font-bold tracking-tight mb-6 block text-primary uppercase">Jin Yu<span class="text-accent">Material</span></span>
          <p class="text-[#7A7A6A] text-[13px] leading-relaxed">
            Foshan Jin Yu Advertising Material Co., Ltd. Established 2009. ISO 9001 certified manufacturer focusing on quality, innovation, and global customer satisfaction.
          </p>
        </div>

        <!-- Links -->
        <div>
          <h4 class="text-primary font-bold mb-6 uppercase tracking-[0.2em] text-[11px]">{{ t('products') }}</h4>
          <ul class="space-y-3">
            <li><router-link to="/products" class="text-[#7A7A6A] hover:text-primary text-[13px] transition-colors">Advertising Media</router-link></li>
            <li><router-link to="/products" class="text-[#7A7A6A] hover:text-primary text-[13px] transition-colors">Advertising Panel</router-link></li>
            <li><router-link to="/products" class="text-[#7A7A6A] hover:text-primary text-[13px] transition-colors">Display Stand</router-link></li>
            <li><router-link to="/products" class="text-[#7A7A6A] hover:text-primary text-[13px] transition-colors">Accessory</router-link></li>
          </ul>
        </div>

        <div>
          <h4 class="text-primary font-bold mb-6 uppercase tracking-[0.2em] text-[11px]">Quick Links</h4>
          <ul class="space-y-3">
            <li><router-link to="/cases" class="text-[#7A7A6A] hover:text-primary text-[13px] transition-colors">{{ t('cases') }}</router-link></li>
            <li><router-link to="/news" class="text-[#7A7A6A] hover:text-primary text-[13px] transition-colors">{{ t('news') }}</router-link></li>
            <li><router-link to="/about" class="text-[#7A7A6A] hover:text-primary text-[13px] transition-colors">{{ t('about') }}</router-link></li>
            <li><router-link to="/contact" class="text-[#7A7A6A] hover:text-primary text-[13px] transition-colors">{{ t('contact') }}</router-link></li>
          </ul>
        </div>

        <!-- Contact Info -->
        <div>
          <h4 class="text-primary font-bold mb-6 uppercase tracking-[0.2em] text-[11px]">{{ t('contact') }}</h4>
          <ul class="space-y-4">
            <li class="flex items-start space-x-3 text-[#7A7A6A] text-[13px]">
              <MapPin class="w-4 h-4 flex-shrink-0 text-accent mt-0.5" />
              <span>Foshan, Guangdong, China</span>
            </li>
            <li class="flex items-center space-x-3 text-[#7A7A6A] text-[13px]">
              <Mail class="w-4 h-4 flex-shrink-0 text-accent" />
              <span>sales@jinyumaterial.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div class="border-t border-[#ECEBE4] pt-8 flex flex-col md:flex-row justify-between items-center text-[#A0A090] text-[10px] font-medium tracking-wide uppercase">
        <p>&copy; 2026 Foshan Jin Yu Advertising Material Co., Ltd. All rights reserved.</p>
        <div class="flex gap-8 mt-4 md:mt-0 font-bold tracking-widest text-[#4A4A3A]">
          <a href="#" class="hover:text-primary">Privacy Policy</a>
          <a href="#" class="hover:text-primary">Certifications</a>
          <a href="#" class="hover:text-primary">Global Logistics</a>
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
