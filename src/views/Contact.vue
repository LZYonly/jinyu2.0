<template>
  <div class="py-20 bg-[#F5F4F0]">
    <div class="section-container">
      <div class="max-w-5xl mx-auto bg-[#FDFDFB] shadow-sm border border-[#ECEBE4] p-10 md:p-24">
        <div class="mb-20 text-center">
          <h1 class="text-5xl font-light mb-6">{{ t('contact') }}</h1>
          <p class="text-[#7A7A6A] uppercase tracking-widest text-[11px] font-bold">Contact our technical sales team for global solutions.</p>
        </div>

        <form @submit.prevent="handleSubmit" class="space-y-12">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div class="space-y-3">
              <label class="text-[10px] uppercase font-bold tracking-widest text-[#A0A090]">Full Name</label>
              <input type="text" required class="w-full border-b border-[#ECEBE4] bg-transparent py-4 focus:outline-none focus:border-primary transition-colors text-primary" />
            </div>
            <div class="space-y-3">
              <label class="text-[10px] uppercase font-bold tracking-widest text-[#A0A090]">Email Address</label>
              <input type="email" required class="w-full border-b border-[#ECEBE4] bg-transparent py-4 focus:outline-none focus:border-primary transition-colors text-primary" />
            </div>
          </div>

          <div class="space-y-3">
            <label class="text-[10px] uppercase font-bold tracking-widest text-[#A0A090]">Project Requirements</label>
            <textarea rows="4" class="w-full border-b border-[#ECEBE4] bg-transparent py-4 focus:outline-none focus:border-primary transition-colors resize-none text-primary italic font-serif"></textarea>
          </div>

          <div class="flex justify-center pt-8">
            <button type="submit" class="btn-primary w-full md:w-auto px-16">Submit Inquiry</button>
          </div>
        </form>

        <div class="mt-32 pt-20 border-t border-[#ECEBE4] grid grid-cols-1 md:grid-cols-3 gap-16 text-center md:text-left">
          <div>
            <h4 class="font-bold mb-6 text-[10px] uppercase tracking-widest text-primary">Office Address</h4>
            <p class="text-sm text-[#7A7A6A] leading-relaxed">Foshan, Guangdong, China</p>
          </div>
          <div>
            <h4 class="font-bold mb-6 text-[10px] uppercase tracking-widest text-primary">Technical Sales</h4>
            <p class="text-sm text-[#7A7A6A]">sales@jinyumaterial.com<br/>+86 (0757) 8888-8888</p>
          </div>
          <div>
            <h4 class="font-bold mb-6 text-[10px] uppercase tracking-widest text-primary">Certification</h4>
            <p class="text-sm text-[#7A7A6A]">ISO 9001:2015<br/>CE / SGS / BV Certified</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from '../assets/i18n';
const { t } = useI18n();

const handleSubmit = () => {
  console.log('Form submitted');
};
</script>
