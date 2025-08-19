<template>
  <section class="all-services-section">
    <div class="container">
      <p class="breadcrumbs">
        <router-link to="/">الرئيسية | </router-link>
        <span class="text-creamer">خدماتنا</span>
      </p>
      <h2 class="main-title">خدماتنا</h2>
      <div class="services-grid">
        <router-link
          v-for="service in mainServices"
          :key="service.id"
          :to="`/ar/services/${service.id}`"
          class="service-card"
        >
          <img
            :alt="service.title"
            class="service-image"
            :src="service.image"
            loading="lazy"
          />
          <div class="card-overlay"></div>
          <div class="title-container">
            <h2 class="card-title">{{ service.title }}</h2>
          </div>
        </router-link>
      </div>
      <div class="cta-container">
        <a class="cta-button" href="#">ابدأ مشروعك الآن</a>
      </div>
    </div>
  </section>
</template>

<script setup>
// This data remains the same.
const mainServices = [
  { id: 'architect-design', title: 'أفضل تصاميم معمارية', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/ubdccmyseq5nfpfglmv7' },
  { id: 'interior-design', title: 'تصميم داخلي', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/encvvprcigy2tdgeoavz' },
  { id: 'architect-design', title: 'التصميم الخارجي', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/dapulmjztvofwwv36oze' },
  { id: 'commercial-architect-design', title: 'أفضل تصميم حديقة', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/p5pmuea4t6c0sxu4u2gd' },
  { id: 'commercial-towers', title: 'خدمات الاستشارات العقارية في الإمارات', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/vwkupshgqcbqbeehlkla' },
  { id: 'villas-design', title: 'خدمات العلامات التجارية والتسويق', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/xqqfhjy4sfrigelwxwky' },
];
</script>

<style scoped>
.all-services-section {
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
  color: #d1a646; /* text-golden */
  font-size: 2.25rem; /* text-4xl */
  font-weight: 800; /* font-extrabold */
  text-align: center;
  margin: 4rem 0; /* my-16 */
}

.services-grid {
  display: grid;
  gap: 2.5rem; /* gap-10 */
  grid-template-columns: 1fr; /* Mobile default */
}

.service-card {
  position: relative;
  border: 0.1px solid #d1a646;
  overflow: hidden;
  text-decoration: none;
}

.service-image {
  width: 100%;
  height: 36rem; /* h-144 */
  object-fit: cover;
  padding: 1.5rem; /* p-6 */
  filter: brightness(0.33); /* brightness-[0.33] */
  transition: all 0.5s ease-out;
}

.service-card:hover .service-image {
  transform: scale(1.10);
  filter: brightness(0.75);
}

.card-overlay {
  position: absolute;
  background-color: black;
  opacity: 0.2;
  inset: 0;
}

.title-container {
  position: absolute;
  width: 83.33%; /* w-5/6 */
  margin: 0 auto;
  inset: 0;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  justify-content: center;
}

.card-title {
  font-weight: 300; /* font-light */
  font-size: 1.875rem; /* text-3xl */
  color: white;
  text-align: center;
}

.cta-container {
  margin: 3.5rem auto 0; /* py-14 */
  text-align: center;
}
.cta-button {
  display: inline-block;
  padding: 0.5rem 2rem;
  border: 1px solid #d1a646;
  border-radius: 9999px;
  font-size: 1.125rem;
  color: #d1a646;
  text-decoration: none;
  transition: background-color 0.3s, color 0.3s;
}
.cta-button:hover {
  background-color: #d1a646;
  color: #111;
}

/* --- Responsive Grid --- */
@media (min-width: 768px) { /* md breakpoint */
  .services-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (min-width: 640px) { /* sm breakpoint */
  .card-title {
    font-size: 3rem; /* sm:text-5xl */
  }
}
</style>