
"<template>

  <div id="app">
    <AppHeader />
    <BannerSlider />
    <ServicesSection />
    <!-- Other page content can go here -->
    <AppFooter />
  </div>
</template>

<script setup>
import AppHeader from './components/AppHeader.vue'
import BannerSlider from './components/BannerSlider.vue'
import ServicesSection from './components/ServicesSection.vue'
import AppFooter from './components/AppFooter.vue'
import './assets/main.css'

</script>

<style>
body {
  margin: 0;
  font-family: 'Somar', sans-serif;
  background: #000;
  color: #fff;
}
</style>
