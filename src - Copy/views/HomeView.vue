<template>
  <div>
    <!-- These components will be created later if they don't exist -->
    <BannerSlider />
    <ServicesSection />
  </div>
</template>

<script setup>
// Note: We use relative paths here too for reliability
import BannerSlider from '../components/BannerSlider.vue'
import ServicesSection from '../components/ServicesSection.vue'
</script>