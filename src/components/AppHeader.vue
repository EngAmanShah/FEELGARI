<template>
  <header class="header">
    <!-- Top Bar -->
    <div class="top-bar">
      <div class="contact-info">
        <i class="fas fa-phone-alt"></i> +966 12345678
        <span class="divider">|</span>
        <i class="fas fa-envelope"></i> info@feelgari.com
      </div>

      <!-- NEW: Language Switcher -->
      <div class="lang-switcher">
        <button @click="setLanguage('ar')" :class="{ active: lang === 'ar' }">AR</button>
        <span class="divider">|</span>
        <button @click="setLanguage('en')" :class="{ active: lang === 'en' }">EN</button>
      </div>

      <div class="social-lang">
        <i class="fab fa-facebook-f"></i>
        <i class="fab fa-twitter"></i>
        <i class="fab fa-linkedin-in"></i>
        <i class="fab fa-instagram"></i>
        <i class="fab fa-snapchat-ghost"></i>
        <i class="fab fa-youtube"></i>
      </div>
    </div>

    <!-- Middle Bar -->
    <div class="middle-bar">
      <div class="logo-section">
        <img src="@/assets/algedra-logo.png" alt="Feelgari Logo" />
      </div>
      <div class="hamburger-menu" @click="toggleSidebar">
        <div class="line"></div>
        <div class="line"></div>
      </div>
    </div>

    <!-- Sidebar with transition -->
    <transition name="slide">
      <div v-show="sidebarOpen" class="sidebar">
        <button class="close-btn" @click="toggleSidebar">✕</button>
        <!-- UPDATED: Navigation now uses the 't' object for text -->
        <nav class="sidebar-menu">
          <router-link to="/">{{ t.nav.home }}</router-link>
          <router-link to="/about-us">{{ t.nav.about }}</router-link>
          <router-link to="/services">{{ t.nav.services }}</router-link>
          <router-link to="/fitout-projects">{{ t.nav.projects }}</router-link>
          <router-link to="/interior-projects">{{ t.nav.interiorProjects }}</router-link>
          <router-link to="/blog">{{ t.nav.blog }}</router-link>
          <router-link to="/contact-us">{{ t.nav.contact }}</router-link>
        </nav>
      </div>
    </transition>
  </header>
</template>

<script setup>
import { ref, inject } from 'vue';

// Inject the language functions and state from App.vue
const lang = inject('lang');
const setLanguage = inject('setLanguage');
const t = inject('t');

const sidebarOpen = ref(false);

const toggleSidebar = () => {
  sidebarOpen.value = !sidebarOpen.value;
};
</script>

<style scoped>
.header {
  background-color: #111;
  color: #d1a646;
  font-family: 'Somar', sans-serif;
  position: relative;
  z-index: 10;
}

.top-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 5px 20px;
}

.middle-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 5px 20px;
  flex-direction: row-reverse; /* Menu left, Logo right */
}

/* --- NEW STYLES for Language Switcher --- */
.lang-switcher {
  display: flex;
  align-items: center;
  gap: 5px;
}
.lang-switcher button {
  background: none;
  border: none;
  color: #fff; /* Default color */
  cursor: pointer;
  font-size: 1rem;
  font-family: 'Somar', sans-serif;
  padding: 5px;
  transition: color 0.3s ease;
}
.lang-switcher button.active {
  color: #d1a646; /* Active language color */
  font-weight: bold;
}
.lang-switcher button:hover {
  color: #d1a646;
}
/* -------------------------------------- */

.contact-info,
.social-lang {
  display: flex;
  align-items: center;
  gap: 15px;
}

.divider {
  color: #fff;
  margin: 0 5px;
}

.logo-section img {
  height: 60px;
}

.hamburger-menu {
  cursor: pointer;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 10px;
}

.hamburger-menu .line {
  width: 25px;
  height: 2px;
  background: #d1a646;
  margin: 4px 0;
}

.sidebar {
  position: fixed;
  top: 0;
  right: 0;
  width: 280px;
  height: 100vh;
  background-color: #111;
  color: #d1a646;
  padding: 20px;
  box-shadow: -2px 0 10px rgba(0, 0, 0, 0.5);
  z-index: 1000;
}

.slide-enter-active,
.slide-leave-active {
  transition: all 0.4s ease;
}

.slide-enter-from,
.slide-leave-to {
  transform: translateX(100%);
  opacity: 0;
}

.close-btn {
  background: none;
  border: none;
  color: #fff;
  font-size: 24px;
  position: absolute;
  top: 20px;
  right: 20px;
  cursor: pointer;
  z-index: 2000;
}

.sidebar-menu {
  display: flex;
  flex-direction: column;
  gap: 15px;
  margin-top: 50px;
}

.sidebar-menu :deep(a) { /* Use :deep to style router-link */
  color: #d1a646;
  text-decoration: none;
  font-size: 18px;
  padding: 10px;
  border-radius: 4px;
  transition: background-color 0.3s ease, color 0.3s ease;
}

.sidebar-menu :deep(a:hover) {
  background-color: #333;
  color: #fff;
}

/* Responsive Tweaks */
@media (max-width: 768px) {
  .top-bar {
    flex-direction: column;
    align-items: center;
    gap: 10px; /* Increased gap */
    padding-bottom: 10px;
    border-bottom: 1px solid #333;
  }

  .contact-info {
    display: none;
  }

  .social-lang {
    justify-content: center;
    flex-wrap: wrap;
    font-size: 14px;
  }
  
  /* Make switcher more prominent on mobile */
  .lang-switcher {
    order: -1; /* Move switcher to the top on mobile */
  }

  .middle-bar {
    padding: 10px 20px;
  }

  .logo-section img {
    height: 45px;
  }
}
</style>"