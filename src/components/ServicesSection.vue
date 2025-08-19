<template>
  <section class="services-section">
    <!-- This now correctly uses the translation object -->
    <h2 class="section-title">{{ t.services.mainTitle }}</h2>
    <div class="container">
      <div class="services-grid">
        <router-link
          v-for="service in services"
          :key="service.id"
          :to="`/ar/services/${service.id}`"
          class="service-card"
        >
          <img
            :src="service.image"
            :alt="t.services.cards[service.titleKey]"
            class="service-image"
            loading="lazy"
          />
          <div class="card-overlay"></div>
          <div class="title-container">
            <!-- This now correctly uses the translation object -->
            <h2 class="card-title">{{ t.services.cards[service.titleKey] }}</h2>
          </div>
        </router-link>
      </div>
    </div>
  </section>
</template>

<script setup>
import { inject } from 'vue';

// 1. Inject the translation object from App.vue
const t = inject('t');

// 2. The services array is now clean, containing only IDs, image URLs, and a 'titleKey'
//    which matches the keys in your translations.js file.
const services = [
  { id: 'architect-design', titleKey: 'architectDesign', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/ubdccmyseq5nfpfglmv7' },
  { id: 'modern-architect-design', titleKey: 'modernArchitectDesign', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/jeqcmdjk7whktxf48vqw' },
  { id: 'towers-design', titleKey: 'towersDesign', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/b89dg4shlxiwtz162nzw' },
  { id: 'residential-building-design', titleKey: 'residentialBuildingDesign', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/jroo4lb1zsjvuftnsche' },
  { id: 'palace-architectural-design', titleKey: 'palaceArchitecturalDesign', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/x1qbhq7kyowqrczcm0rw' },
  { id: 'villas-design', titleKey: 'villasDesign', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/dtfctpssvdgcszivuugq' },
  { id: 'commercial-architect-design', titleKey: 'commercialArchitectDesign', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/y58aefxlcyqo6825uy1k' },
  { id: 'malls-design', titleKey: 'mallsDesign', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/baogenllvbbrhtkndtt0' },
  { id: 'banks-design', titleKey: 'banksDesign', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/jp2yasduwpa9evaevugz' },
  { id: 'commercial-buildings', titleKey: 'commercialBuildings', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/yyyad4yomhjxcu9jaoio' },
  { id: 'commercial-towers', titleKey: 'commercialTowers', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/mfpcrg5wldgocixjm8fc' },
  { id: 'hospitality-projects', titleKey: 'hospitalityProjects', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/jfj1ro8ejfzmojl6k75w' },
  { id: 'interior-design', titleKey: 'interiorDesign', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/encvvprcigy2tdgeoavz' },
  { id: 'residential-interior-design', titleKey: 'residentialInteriorDesign', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/vsc0rasky6h3jjoqte85' },
  { id: 'architect-design', titleKey: 'architectDesign', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/ubdccmyseq5nfpfglmv7' },
  { id: 'modern-architect-design', titleKey: 'modernArchitectDesign', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/jeqcmdjk7whktxf48vqw' },
  { id: 'towers-design', titleKey: 'towersDesign', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/b89dg4shlxiwtz162nzw' },
  { id: 'residential-building-design', titleKey: 'residentialBuildingDesign', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/jroo4lb1zsjvuftnsche' },
  { id: 'palace-architectural-design', titleKey: 'palaceArchitecturalDesign', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/x1qbhq7kyowqrczcm0rw' },
  { id: 'villas-design', titleKey: 'villasDesign', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/dtfctpssvdgcszivuugq' },
  { id: 'commercial-architect-design', titleKey: 'commercialArchitectDesign', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/y58aefxlcyqo6825uy1k' },
  { id: 'malls-design', titleKey: 'mallsDesign', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/baogenllvbbrhtkndtt0' },
  { id: 'banks-design', titleKey: 'banksDesign', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/jp2yasduwpa9evaevugz' },
  { id: 'commercial-buildings', titleKey: 'commercialBuildings', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/yyyad4yomhjxcu9jaoio' },
  { id: 'commercial-towers', titleKey: 'commercialTowers', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/mfpcrg5wldgocixjm8fc' },
  { id: 'hospitality-projects', titleKey: 'hospitalityProjects', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/jfj1ro8ejfzmojl6k75w' },
  { id: 'interior-design', titleKey: 'interiorDesign', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/encvvprcigy2tdgeoavz' },
  { id: 'residential-interior-design', titleKey: 'residentialInteriorDesign', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/vsc0rasky6h3jjoqte85' },
  { id: 'villas-design', titleKey: 'villasDesign', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/dtfctpssvdgcszivuugq' },
  { id: 'commercial-architect-design', titleKey: 'commercialArchitectDesign', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/y58aefxlcyqo6825uy1k' },
  { id: 'malls-design', titleKey: 'mallsDesign', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/baogenllvbbrhtkndtt0' },
  { id: 'banks-design', titleKey: 'banksDesign', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/jp2yasduwpa9evaevugz' },
  { id: 'commercial-buildings', titleKey: 'commercialBuildings', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/yyyad4yomhjxcu9jaoio' },
  { id: 'commercial-towers', titleKey: 'commercialTowers', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/mfpcrg5wldgocixjm8fc' },
  { id: 'hospitality-projects', titleKey: 'hospitalityProjects', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/jfj1ro8ejfzmojl6k75w' },
  { id: 'interior-design', titleKey: 'interiorDesign', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/encvvprcigy2tdgeoavz' },
  { id: 'residential-interior-design', titleKey: 'residentialInteriorDesign', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/vsc0rasky6h3jjoqte85' },
  { id: 'architect-design', titleKey: 'architectDesign', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/ubdccmyseq5nfpfglmv7' },
  { id: 'modern-architect-design', titleKey: 'modernArchitectDesign', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/jeqcmdjk7whktxf48vqw' },
  { id: 'towers-design', titleKey: 'towersDesign', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/b89dg4shlxiwtz162nzw' },
  { id: 'residential-building-design', titleKey: 'residentialBuildingDesign', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/jroo4lb1zsjvuftnsche' },
  { id: 'palace-architectural-design', titleKey: 'palaceArchitecturalDesign', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/x1qbhq7kyowqrczcm0rw' },
  { id: 'villas-design', titleKey: 'villasDesign', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/dtfctpssvdgcszivuugq' },
  { id: 'commercial-architect-design', titleKey: 'commercialArchitectDesign', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/y58aefxlcyqo6825uy1k' },
  { id: 'malls-design', titleKey: 'mallsDesign', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/baogenllvbbrhtkndtt0' },
  { id: 'banks-design', titleKey: 'banksDesign', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/jp2yasduwpa9evaevugz' },
  { id: 'commercial-buildings', titleKey: 'commercialBuildings', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/yyyad4yomhjxcu9jaoio' },
  { id: 'commercial-towers', titleKey: 'commercialTowers', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/mfpcrg5wldgocixjm8fc' },
  { id: 'hospitality-projects', titleKey: 'hospitalityProjects', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/jfj1ro8ejfzmojl6k75w' },
  { id: 'interior-design', titleKey: 'interiorDesign', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/encvvprcigy2tdgeoavz' },
  { id: 'residential-interior-design', titleKey: 'residentialInteriorDesign', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/vsc0rasky6h3jjoqte85' },
   { id: 'architect-design', titleKey: 'architectDesign', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/ubdccmyseq5nfpfglmv7' },
  { id: 'modern-architect-design', titleKey: 'modernArchitectDesign', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/jeqcmdjk7whktxf48vqw' },
  { id: 'towers-design', titleKey: 'towersDesign', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/b89dg4shlxiwtz162nzw' },
  { id: 'majlis-design', titleKey: 'majlisDesign', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/zuhlibzydpujnyv3pg4t' }
];
</script>

<style scoped>
.services-section {
  padding: 4rem 1rem;
  background-color: #111;
}
.section-title {
  font-weight: 500;
  font-size: 2.25rem;
  text-align: center;
  text-transform: uppercase;
  color: #d1a646;
  margin-bottom: 4rem;
}
.container {
  max-width: 1536px;
  margin-left: auto;
  margin-right: auto;
  padding: 0 1rem;
}
.services-grid {
  display: grid;
  grid-template-columns: repeat(1, 1fr);
}
.service-card {
  position: relative;
  border: 1px solid #d1a646;
  overflow: hidden;
  text-decoration: none;
}
.service-image {
  width: 100%;
  height: 18rem;
  object-fit: cover;
  transition: all 0.5s ease-out;
  filter: brightness(0.5);
}
.service-card:hover .service-image {
  filter: brightness(1);
  transform: scale(1.05);
}
.card-overlay {
  position: absolute;
  background-color: black;
  inset: 0;
  transition: all 0.5s ease-out;
  opacity: 0.2;
}
.service-card:hover .card-overlay {
  opacity: 0;
}
.title-container {
  position: absolute;
  width: 83.33%;
  margin-left: auto;
  margin-right: auto;
  inset: 0;
  top: 50%;
  transform: translateY(-50%);
  height: fit-content;
}
.card-title {
  font-weight: 300;
  font-size: 1.25rem;
  text-align: center;
  transition: all 0.5s ease-out;
  color: #fff;
}
.service-card:hover .card-title {
  color: transparent;
  opacity: 0;
}
@media (min-width: 768px) {
  .services-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
@media (min-width: 1024px) {
  .services-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}
@media (min-width: 1280px) {
  .services-grid {
    grid-template-columns: repeat(5, 1fr);
  }
}
@media (min-width: 640px) {
  .section-title {
    font-size: 3rem;
  }
}
</style>