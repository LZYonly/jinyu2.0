<template>
  <header class="sticky top-0 z-50 bg-[#FDFDFB] border-b border-[#ECEBE4]">
    <div class="section-container">
      <div class="flex justify-between items-center h-24">
        <!-- Logo -->
        <router-link to="/" class="flex-shrink-0 flex items-center">
          <div class="text-2xl font-bold tracking-tight text-[#1A1A1A] uppercase">Jin Yu<span class="text-[#7A7A6A]">Material</span></div>
        </router-link>

        <!-- Desktop Menu -->
        <nav class="hidden md:flex space-x-6 lg:space-x-8 items-center text-[13px] font-medium uppercase tracking-wider text-[#4A4A3A]">
          <router-link to="/" class="hover:text-primary transition-colors duration-200 whitespace-nowrap" active-class="text-primary border-b-2 border-primary pb-1">{{ t('home') }}</router-link>
          
          <router-link to="/products" class="hover:text-primary transition-colors duration-200 whitespace-nowrap" active-class="text-primary border-b-2 border-primary pb-1">{{ t('products') }}</router-link>
          <router-link to="/cases" class="hover:text-primary transition-colors duration-200 whitespace-nowrap" active-class="text-primary border-b-2 border-primary pb-1">{{ t('cases') }}</router-link>
          <router-link to="/application" class="hover:text-primary transition-colors duration-200 whitespace-nowrap" active-class="text-primary border-b-2 border-primary pb-1">{{ t('application') }}</router-link>
          <router-link to="/news" class="hover:text-primary transition-colors duration-200 whitespace-nowrap" active-class="text-primary border-b-2 border-primary pb-1">{{ t('news') }}</router-link>
          <router-link to="/about" class="hover:text-primary transition-colors duration-200 whitespace-nowrap" active-class="text-primary border-b-2 border-primary pb-1">{{ t('about') }}</router-link>
          <router-link to="/contact" class="hover:text-primary transition-colors duration-200 whitespace-nowrap" active-class="text-primary border-b-2 border-primary pb-1">{{ t('contact') }}</router-link>
          
          <div class="flex items-center gap-4 ml-4">
            <!-- Language Switcher -->
            <div class="flex items-center gap-2 text-[11px] font-semibold border border-[#ECEBE4] rounded-full px-3 py-1 bg-white">
              <button v-for="lang in langs" :key="lang" @click="setLanguage(lang)" 
                      :class="['cursor-pointer hover:text-primary uppercase transition-colors', 
                             currentLang === lang ? 'text-primary font-bold' : 'text-[#A0A090]']">
                {{ lang }}
              </button>
            </div>
          </div>
        </nav>

        <!-- Mobile Menu Toggle -->
        <div class="md:hidden flex items-center space-x-4">
           <button @click="isMobileMenuOpen = !isMobileMenuOpen" class="text-primary p-2">
            <Menu v-if="!isMobileMenuOpen" class="w-6 h-6" />
            <X v-else class="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile Menu -->
    <transition name="slide">
      <div v-if="isMobileMenuOpen" class="md:hidden bg-white border-t border-gray-100 h-screen fixed inset-0 top-20 z-40 px-6 py-8">
        <nav class="flex flex-col space-y-6">
          <router-link to="/" @click="isMobileMenuOpen = false" class="text-lg font-medium">{{ t('home') }}</router-link>
          <router-link to="/products" @click="isMobileMenuOpen = false" class="text-lg font-medium">{{ t('products') }}</router-link>
          <router-link to="/cases" @click="isMobileMenuOpen = false" class="text-lg font-medium">{{ t('cases') }}</router-link>
          <router-link to="/application" @click="isMobileMenuOpen = false" class="text-lg font-medium">{{ t('application') }}</router-link>
          <router-link to="/news" @click="isMobileMenuOpen = false" class="text-lg font-medium">{{ t('news') }}</router-link>
          <router-link to="/about" @click="isMobileMenuOpen = false" class="text-lg font-medium">{{ t('about') }}</router-link>
          <router-link to="/contact" @click="isMobileMenuOpen = false" class="text-lg font-medium">{{ t('contact') }}</router-link>
          
          <div class="pt-6 border-t border-gray-100 flex space-x-4">
            <button v-for="lang in langs" :key="lang" @click="setLanguage(lang)" :class="['uppercase text-xs font-bold px-2 py-1 border', currentLang === lang ? 'bg-primary text-white' : 'border-gray-200']">
              {{ lang }}
            </button>
          </div>
        </nav>
      </div>
    </transition>
  </header>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { ChevronDown, Globe, Menu, X } from 'lucide-vue-next';
import { useI18n } from '../../assets/i18n';

const { t, setLanguage, currentLang } = useI18n();
const isMobileMenuOpen = ref(false);
const langs: ('en' | 'zh' | 'de' | 'fr')[] = ['en', 'zh', 'de', 'fr'];
</script>

<style scoped>
.slide-enter-active, .slide-leave-active {
  transition: transform 0.3s ease;
}
.slide-enter-from, .slide-leave-to {
  transform: translateX(100%);
}
</style>
