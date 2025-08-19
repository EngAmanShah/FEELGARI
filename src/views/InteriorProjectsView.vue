<template>
  <section class="projects-section">
    <div class="container">
      <p class="breadcrumbs">
        <router-link to="/">{{ t.nav.home }} | </router-link>
        <span class="text-creamer">{{ t.interiorProjects.pageTitle }}</span>
      </p>
      
      <h2 class="main-title">{{ t.interiorProjects.mainTitle }}</h2>
      <h2 class="subtitle">{{ t.interiorProjects.subtitle }}</h2>

      <!-- Filter Buttons -->
      <ul class="filter-buttons">
        <!-- Loop through the translated city names -->
        <button 
          v-for="(cityName, cityKey) in t.interiorProjects.cities" 
          :key="cityKey" 
          @click="setActiveFilter(cityName)"
          :class="{ 'active': activeFilter === cityName }"
          class="filter-button"
        >
          <li>{{ cityName }}</li>
        </button>
      </ul>

      <!-- Projects Grid -->
      <div class="posts-grid">
        <a
          v-for="project in filteredProjects"
          :key="project.id"
          :href="project.href"
          class="post-card"
        >
          <img
            :src="project.image"
            :alt="t.interiorProjects.projects[project.titleKey]"
            class="post-image"
            loading="lazy"
          />
          <h2 class="post-title">{{ t.interiorProjects.projects[project.titleKey] }}</h2>
        </a>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, inject } from 'vue';

const t = inject('t');

// The active filter is now based on the translated name
const activeFilter = ref(t.value.interiorProjects.cities.all);

// The list of all projects, now using titleKeys and cityKeys for translation
const allProjects = [
  { id: 1, cityKey: 'riyadh', href: '#', titleKey: 'riyadhPalace', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/zfpz2q5vx2qp4vc0mk48' },
  { id: 2, cityKey: 'jeddah', href: '#', titleKey: 'jeddahApartment', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/hvauopygcguzzwsxt6w2' },
  { id: 3, cityKey: 'dammam', href: '#', titleKey: 'dammamOffice', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/bftzvykas1kt6upwryjf' },
  { id: 4, cityKey: 'riyadh', href: '#', titleKey: 'riyadhMajlis', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/zuhlibzydpujnyv3pg4t' },
  { id: 5, cityKey: 'makkah', href: '#', titleKey: 'makkahHotel', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/gvx4gcrqa62x7vyvyb5d' },
  { id: 6, cityKey: 'jeddah', href: '#', titleKey: 'jeddahVilla', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/jo1fymc4al4umi8tuurx' },
  { id: 7, cityKey: 'madinah', href: '#', titleKey: 'madinahMosque', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/ujgnruamfiamjdnxw11q' },
  { id: 8, cityKey: 'riyadh', href: '#', titleKey: 'riyadhRestaurant', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/sfice1dlgfzzjjretmb2' },
];

const filteredProjects = computed(() => {
  // Check against the translated 'All' filter name
  if (activeFilter.value === t.value.interiorProjects.cities.all) {
    return allProjects;
  }
  // Filter by matching the translated city name
  return allProjects.filter(project => t.value.interiorProjects.cities[project.cityKey] === activeFilter.value);
});

const setActiveFilter = (cityName) => {
  activeFilter.value = cityName;
};
</script>

<style scoped>
.projects-section {
  padding-top: 2.5rem;
  padding-bottom: 4rem;
  background-color: #111;
  background-image: url("https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto//patterns/horizontal");
  direction: rtl;
}

.container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 1rem;
}

.breadcrumbs {
  margin-bottom: 2rem;
  font-size: 0.875rem;
  font-weight: 300;
  color: #fff;
}
.breadcrumbs a { color: #fff; text-decoration: none; }
.text-creamer { color: #d1a646; }

.main-title {
  color: #d1a646;
  font-size: 2.25rem;
  font-weight: 800;
  text-align: center;
  margin: 4rem 0;
}
.subtitle {
  color: #111;
  background-color: #d1a646;
  font-size: 1.5rem;
  text-align: center;
  padding: 2.5rem 0;
  margin-bottom: 1.25rem;
}

/* Filter Buttons */
.filter-buttons {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  list-style: none;
  padding: 0;
  margin: 0 -0.25rem; /* Counteract button margin */
}

.filter-button {
  width: 100%;
  background: transparent;
  border: none;
  padding: 0;
  cursor: pointer;
}
.filter-button li {
  background-color: transparent;
  color: #d1a646;
  border: 1px solid white;
  font-size: 1.25rem;
  text-align: center;
  padding: 1.5rem 0;
  margin: 0.25rem;
  transition: background-color 0.3s ease, color 0.3s ease;
}

.filter-button:hover li {
  background-color: rgba(255, 255, 255, 0.1);
}
.filter-button.active li {
  background-color: #d1a646;
  color: #111;
  border-color: #d1a646;
}


/* Posts Grid */
.posts-grid {
  margin-top: 2.5rem;
  display: grid;
  gap: 1.25rem;
  grid-template-columns: repeat(1, 1fr);
}

.post-card {
  display: flex;
  flex-wrap: wrap;
  border: 0.1px solid #d1a646;
  padding: 1rem;
  text-decoration: none;
  background-color: #1a1a1a;
  transition: background-color 0.3s ease;
}
.post-card:hover { background-color: #2a2a2a; }

.post-image {
  height: 15rem;
  width: 100%;
  object-fit: cover;
  transition: transform 0.5s ease-out;
}
.post-card:hover .post-image { transform: scale(1.05); }

.post-title {
  padding: 1.25rem;
  width: 100%;
  font-weight: 700;
  color: #d1a646;
  transition: color 0.3s ease;
  text-align: right;
}
.post-card:hover .post-title { color: #ffffff; }

/* Responsive */
@media (min-width: 640px) {
  .filter-button {
    width: 33.33%;
  }
}
@media (min-width: 768px) {
  .posts-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (min-width: 1024px) {
  .posts-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>