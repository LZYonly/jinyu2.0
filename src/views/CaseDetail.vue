<template>
  <div class="py-20 bg-[#FDFDFB]">
    <div class="section-container max-w-4xl">
      <router-link to="/cases" class="text-[10px] font-bold text-[#A0A090] hover:text-primary mb-12 inline-block uppercase tracking-[0.2em] leading-none">← Back to Cases</router-link>
      <h1 class="text-5xl md:text-7xl font-light mb-10 tracking-tight leading-none">Global Plaza <span class="italic font-serif">Cladding</span></h1>
      
      <div class="flex space-x-8 text-[11px] uppercase tracking-widest font-bold text-[#7A7A6A] mb-16 border-y border-[#ECEBE4] py-8">
        <div>Location / <span class="text-primary italic">Dubai, UAE</span></div>
        <div>Year / <span class="text-primary italic">2024</span></div>
        <div>Material / <span class="text-primary italic">PVDF ACP</span></div>
      </div>
      
      <div class="aspect-video bg-[#F5F4F0] mb-20 rounded-tl-[120px] overflow-hidden border border-[#ECEBE4]">
        <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80" class="w-full h-full object-cover opacity-80 mix-blend-multiply" />
      </div>

      <article class="prose prose-lg max-w-none text-[#5A5A4A] leading-relaxed space-y-10">
        <p class="text-2xl font-light text-primary italic font-serif">A landmark architectural achievement using our Grade-A cladding solutions.</p>
        <p>This project required 50,000 sqm of custom-fabricated aluminum composite panels with extreme heat resistance ratings. The design team prioritized thermal efficiency and seamless aesthetic integration.</p>
        <p>Our technical team provided on-site consultation to ensure optimal panel layout and wind-load calculations, resulting in a sustainable and visually striking facade that has become a new standard for the district.</p>
      </article>
      
      <div class="mt-20 pt-10 border-t border-[#ECEBE4] flex justify-center">
        <router-link to="/contact" class="btn-primary">Discuss a similar project</router-link>
      </div>
    </div>
  </div>
</template>
