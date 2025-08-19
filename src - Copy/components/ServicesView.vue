
<template>

  <section class="py-16 bg-black text-white" dir="rtl">
    <div class="container mx-auto px-4">
      <!-- Breadcrumb Navigation -->
      <div class="mb-8 text-sm text-gray-400">
        <router-link to="/ar" class="hover:text-golden">الرئيسية</router-link>
        <span class="mx-2">|</span>
        <router-link to="/ar/services" class="hover:text-golden">خدماتنا</router-link>
        <span class="mx-2">|</span>
        <span class="text-golden">{{ currentService.title }}</span>
      </div>


<!-- Main Content Section -->
  <div class="flex flex-col lg:flex-row gap-8">
    <!-- Main Image -->
    <div class="lg:w-2/3">
      <img 
        :src="currentService.image" 
        :alt="currentService.title"
        class="w-full h-auto max-h-96 object-cover rounded-lg"
      >
    </div>

    <!-- Text Content -->
    <div class="lg:w-1/3">
      <h1 class="text-3xl font-bold mb-6 text-golden">{{ currentService.title }}</h1>
      
      <div class="h-96 overflow-y-auto pr-4 scrollbar">
        <p class="mb-4 text-justify">{{ currentService.description }}</p>
        <!-- Add more content sections as needed -->
      </div>
    </div>
  </div>

  <!-- Gallery Section -->
  <div class="mt-16" v-if="currentService.gallery && currentService.gallery.length">
    <h2 class="text-2xl font-bold mb-8 text-center text-golden">معرض الصور</h2>
    <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      <div 
        v-for="(image, index) in currentService.gallery" 
        :key="index"
        class="group overflow-hidden rounded-lg border-2 border-golden"
      >
        <img
          :src="image.src"
          :alt="image.alt"
          class="w-full h-48 object-cover group-hover:scale-110 transition duration-300"
        >
      </div>
    </div>
  </div>

  <!-- Call to Action -->
  <div class="mt-16 text-center">
    <router-link 
      to="/ar/contact-us" 
      class="inline-block px-8 py-3 border-2 border-golden text-golden rounded-full hover:bg-golden hover:text-black transition duration-300"
    >
      ابدأ مشروعك الآن
    </router-link>
  </div>
</div>

  </section>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const currentService = ref({})

// This would typically come from an API or Pinia store
const servicesData = {
  'exterior-palace': {
    id: 'exterior-palace',
    title: 'تصاميم معمارية للقصور',
    image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/x1qbhq7kyowqrczcm0rw',
    description: 'تمثل القصور أعلى مستويات الفخامة والرفاهية في العمارة السكنية...',
    gallery: [
      { src: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/mv15ya4r8rq4qcnznces', alt: 'تصميم قصر' },
      // More gallery images...
    ]
  }
  // Other services...
}

// Watch for route changes
watch(() => route.params.serviceId, (newId) => {
  currentService.value = servicesData[newId] || {}
}, { immediate: true })
</script>