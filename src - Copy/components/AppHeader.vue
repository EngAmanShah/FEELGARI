"<template>

  <header class="header">
    <!-- Top Bar -->
    <div class="top-bar">
      <div class="contact-info">
        <i class="fas fa-phone-alt"></i> +971 52 811 1106
        <span class="divider">|</span>
        <i class="fas fa-envelope"></i> hello@algedra.ae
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
    <img src="@/assets/algedra-logo.png" alt="Algedra Logo" />
  </div>
  <div class="hamburger-menu" @click="toggleSidebar">
    <div class="line"></div>
    <div class="line"></div>
  </div>
</div>

 <!-- Sidebar with transition -->


<transition name="slide">
  <div v-show="sidebarOpen" class="sidebar">
    <!-- ❗ Close Button inside sidebar -->
    <button class="close-btn" @click="toggleSidebar">✕</button>

    <nav class="sidebar-menu">
      <a href="#">Home</a>
      <a href="#">Services</a>
      <a href="#">Projects</a>
      <a href="#">Contact</a>
    </nav>
  </div>
</transition>

  </header>
</template>

<script setup>
import { ref } from 'vue'

const sidebarOpen = ref(false)

const toggleSidebar = () => {
  sidebarOpen.value = !sidebarOpen.value
}
</script>

<style scoped>
.header {
  background-color: #111;
  color: #d1a646;
  font-family: 'Somar', sans-serif;
  position: relative;
  z-index: 10;
}

.top-bar,
.middle-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 5px 20px;
}

.contact-info,
.social-lang {
  display: flex;
  align-items: center;
  gap: 10px;
}

.divider {
  color: #fff;
  margin: 0 10px;
}

.logo-section {
  display: flex;
  align-items: center;
}

.logo-section img {
  height: 60px;
}

.hamburger-menu {
  cursor: pointer;
  display: flex; /* Always visible now */
  flex-direction: column;
  justify-content: center;
  align-items: flex-end;
}

.hamburger-menu .line {
  width: 25px;
  height: 2px;
  background: #d1a646;
  margin: 4px 0;
}

/* Sidebar default style */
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

/* Transition classes */
.slide-enter-active,
.slide-leave-active {
  transition: all 0.4s ease;
}

.slide-enter-from,
.slide-leave-to {
  transform: translateX(100%);
  opacity: 0;
}

.slide-enter-to,
.slide-leave-from {
  transform: translateX(0);
  opacity: 1;
}

.close-btn {
  background: none;
  border: none;
  font-size: 24px;
  color: #fff;
  align-self: flex-end;
  cursor: pointer;
}

.sidebar-menu {
  display: flex;
  flex-direction: column;
  gap: 15px;
  margin-top: 30px;
}

.sidebar-menu a {
  color: #d1a646;
  text-decoration: none;
  font-size: 18px;
}

.sidebar-menu a:hover {
  color: #fff;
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


/* Overlay */
.overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 999;
}

/* Responsive Tweaks */
@media (max-width: 768px) {
  .top-bar {
    flex-direction: column;
    align-items: center;
    gap: 5px;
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

  .middle-bar {
    padding: 10px 20px;
  }

  .logo-section img {
    height: 45px;
  }
}

/* Optional: remove unused desktop nav menu */
.nav-menu {
  display: none;
}
</style>