<template>
  <div class="py-20">
    <div class="section-container">
      <h1 class="text-4xl font-bold mb-16 underline decoration-accent decoration-4 underline-offset-8">Industry News & Insights</h1>
      
      <div class="space-y-16">
        <article v-for="i in 3" :key="i" class="flex flex-col md:flex-row gap-10 border-b border-gray-100 pb-16">
          <div class="w-full md:w-96 aspect-video bg-gray-100 overflow-hidden">
            <img src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80" class="w-full h-full object-cover" />
          </div>
          <div class="flex-1 space-y-4">
            <span class="text-xs font-bold text-accent uppercase tracking-widest">Industry Trends</span>
            <h2 class="text-2xl font-bold hover:text-accent cursor-pointer transition-colors">Sustainable Substrates: The Future of Urban Advertising</h2>
            <p class="text-gray-500 text-sm leading-relaxed line-clamp-3">The advertising materials industry is undergoing a massive shift towards recyclable substrates. New PVC-free options are now matching the durability of traditional materials while reducing carbon footprint...</p>
            <div class="flex items-center space-x-4 text-xs text-gray-400 pt-4">
              <span>April 28, 2026</span>
              <span class="w-1 h-1 bg-gray-300 rounded-full"></span>
              <span>5 min read</span>
            </div>
            <router-link to="/news/1" class="inline-block text-xs font-bold uppercase border-b border-primary pb-1">Read Full Article</router-link>
          </div>
        </article>
      </div>
    </div>
  </div>
</template>
