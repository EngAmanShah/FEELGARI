<template>
  <div id="app">
    <AppHeader />
    <router-view />
    <AppFooter />
  </div>
</template>

<script setup>
import { provide } from 'vue'; // 1. Import provide
import { useTranslations } from './locales/translations'; // 2. Import our new function
import AppHeader from './components/AppHeader.vue'
import AppFooter from './components/AppFooter.vue'

// 3. Get language state and functions
const { lang, setLanguage, t } = useTranslations();

// 4. Provide them to all child components
provide('lang', lang);
provide('setLanguage', setLanguage);
provide('t', t);
</script>

<style>
/* Global styles remain the same */
body {
  margin: 0;
  font-family: 'Somar', sans-serif;
  background: #000;
  color: #fff;
}
</style>