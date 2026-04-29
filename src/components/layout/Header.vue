<template>
  <header class="sticky top-0 z-50 bg-surface/80 backdrop-blur-md border-b border-border">
    <div class="section-container">
      <div class="flex justify-between items-center h-20 md:h-24">
        <!-- Logo -->
        <router-link to="/" class="flex-shrink-0 flex items-center group">
          <div class="text-xl md:text-2xl font-black tracking-tighter text-primary uppercase flex items-center gap-2">
            <span class="bg-primary text-white px-2 py-0.5 rounded-sm group-hover:bg-accent transition-colors duration-300">Jin Yu</span>
            <span class="text-primary/70 group-hover:text-primary transition-colors duration-300">Material</span>
          </div>
        </router-link>

        <!-- Desktop Menu -->
        <nav class="hidden lg:flex space-x-6 xl:space-x-10 items-center">
          <router-link to="/" class="nav-link" active-class="text-primary after:!w-full">{{ t('home') }}</router-link>
          <router-link to="/products" class="nav-link" active-class="text-primary after:!w-full">{{ t('products') }}</router-link>
          <router-link to="/cases" class="nav-link" active-class="text-primary after:!w-full">{{ t('cases') }}</router-link>
          <router-link to="/application" class="nav-link" active-class="text-primary after:!w-full">{{ t('application') }}</router-link>
          <router-link to="/news" class="nav-link" active-class="text-primary after:!w-full">{{ t('news') }}</router-link>
          <router-link to="/about" class="nav-link" active-class="text-primary after:!w-full">{{ t('about') }}</router-link>
          <router-link to="/contact" class="nav-link" active-class="text-primary after:!w-full">{{ t('contact') }}</router-link>
          
          <div class="flex items-center gap-4 ml-6 pl-6 border-l border-border">
            <!-- Language Switcher -->
            <div class="flex items-center gap-3 text-[10px] font-bold tracking-widest bg-slate-100 rounded-full px-4 py-1.5 grayscale hover:grayscale-0 transition-all duration-300">
              <button v-for="lang in langs" :key="lang" @click="setLanguage(lang)" 
                      :class="['cursor-pointer hover:text-primary uppercase transition-colors', 
                             currentLang === lang ? 'text-primary font-bold' : 'text-faded']">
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
