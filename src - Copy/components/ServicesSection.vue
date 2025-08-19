<template>

  <section class="services-section" dir="rtl">
    <h2 class="section-title">خدماتنا</h2>
    <div class="services-grid">
      <a
        v-for="(service, index) in services"
        :key="index"
        :href="service.link"
        class="service-card"
      >
        <div class="image-container">
          <img
            :src="service.image"
            :alt="service.title"
            class="service-image"
            loading="lazy"
          />
          <div class="overlay">
            <h3 class="service-title">{{ service.title }}</h3>
          </div>
        </div>
      </a>
    </div>
  </section>
</template>

<script setup>
const services = [
  {
    title: 'تصاميم معمارية للقصور',
    image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/x1qbhq7kyowqrczcm0rw',
    link: '/ar/services/palace-design'
  },
  {
    title: 'تصميم المباني السكنية',
    image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/jroo4lb1zsjvuftnsche',
    link: '/ar/services/residential-building'
  },
  {
    title: 'تصاميم خارجية للقصور والفلل',
    image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/jroo4lb1zsjvuftnsche',
    link: '/ar/services/exterior-palace'
  }
  // ... add more as needed
]



</script>

<style scoped>
.services-section {
  background-color: #000;
  padding: 4rem 1rem;
}

.section-title {
  color: #d1a646;
  font-size: 2.5rem;
  text-align: center;
  margin-bottom: 3rem;
  text-transform: uppercase;
}

.services-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 2rem;
  max-width: 1400px;
  margin: 0 auto;
}

.service-card {
  position: relative;
  overflow: hidden;
  border-radius: 8px;
  aspect-ratio: 4/3;
  transition: transform 0.3s ease;
}

.service-card:hover {
  transform: translateY(-5px);
}

.image-container {
  position: relative;
  width: 100%;
  height: 100%;
}

.service-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: brightness(0.7);
  transition: all 0.3s ease;
}

.service-card:hover .service-image {
  filter: brightness(1);
}

.overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 1.5rem 1rem;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.9), rgba(0, 0, 0, 0.5));
  transition: opacity 0.3s ease;
}

.service-card:hover .overlay {
  opacity: 0;
}

.service-title {
  color: #f5ebcd;
  font-size: 1.2rem;
  margin: 0;
  text-align: center;
  font-weight: normal;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
}

@media (max-width: 768px) {
  .services-grid {
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 1.5rem;
  }
  
  .section-title {
    font-size: 2rem;
  }
  
  .service-title {
    font-size: 1rem;
  }
}
</style>