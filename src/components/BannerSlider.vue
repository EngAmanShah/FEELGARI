<template>
  <!-- The 'dir' attribute will now be controlled globally by your language switcher -->
  <div class="banner-container">
    <!-- Cover Banner Section -->
    <section 
      class="cover-banner"
      :style="{ backgroundImage: `url(${coverImage})` }"
    >
      <div class="banner-overlay"></div>
      <div class="banner-content">
        <!-- UPDATED: Use translation object -->
        <h1 class="company-name">{{ t.banner.companyName }}</h1>
      </div>
    </section>

    <!-- UPDATED: Use translation object -->
    <p class="sub-heading">{{ t.banner.subheading }}</p>

    <!-- Alternating Image/Text Sections -->
    <div class="design-sections">
      <!-- UPDATED: Use translation object -->
      <h1>{{ t.banner.designWorksTitle }}</h1>

      <!-- Section 1 -->
      <section class="design-section">
        <div class="text-half">
          <!-- UPDATED: Use translation object -->
          <h2>{{ t.banner.interiorProjectsTitle }}</h2>
          <p>{{ t.banner.interiorProjectsDesc }}</p>
        </div>
        <div class="image-half">
          <img :src="sectionImages[0]" alt="أعمال تصميم فيلجر" class="section-image">
        </div>
      </section>

      <!-- Section 2 (Reversed) -->
      <section class="design-section reversed">
        <div class="image-half">
          <img :src="sectionImages[1]" alt="تصاميم فيلجر المبتكرة" class="section-image">
        </div>
        <div class="text-half">
          <!-- UPDATED: Use translation object -->
          <h2>{{ t.banner.architecturalDesignsTitle }}</h2>
          <p>{{ t.banner.architecturalDesignsDesc }}</p>
        </div>
      </section>
      
      <!-- UPDATED: Use translation object -->
      <h1>{{ t.banner.executedProjectsTitle }}</h1>

      <!-- Executed Projects Section 1 -->
      <section class="design-section">
        <div class="text-half">
          <!-- UPDATED: Use translation object -->
          <h2>{{ t.banner.luxuryVillasTitle }}</h2>
          <p>{{ t.banner.luxuryVillasDesc }}</p>
        </div>
        <div class="image-half">
          <img :src="sectionImages[0]" alt="مشاريع منفذة - فلل" class="section-image">
        </div>
      </section>

      <!-- Executed Projects Section 2 (Reversed) -->
      <section class="design-section reversed">
         <div class="image-half">
          <img :src="sectionImages[1]" alt="مشاريع منفذة - تجاري" class="section-image">
        </div>
        <div class="text-half">
          <!-- UPDATED: Use translation object -->
          <h2>{{ t.banner.commercialProjectsTitle }}</h2>
          <p>{{ t.banner.commercialProjectsDesc }}</p>
        </div>
      </section>
      
    </div>
  </div>
</template>

<script setup>
// --- SCRIPT UPDATED ---
import { inject } from 'vue';

// 1. Inject the 't' object provided by App.vue
const t = inject('t');

// 2. Your existing script logic remains
const coverImage = 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/slider/2';
const sectionImages = [
  'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/slider/2',
  'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/slider/1'
];
</script>
<style scoped>
/* Ensure a modern reset is active in your global CSS for best results */

/* Import Google Font */
@import url('https://fonts.googleapis.com/css2?family=Noto+Kufi+Arabic:wght@400;700&display=swap');

/* Main container styles */
.banner-container {
  width: 100%;
  font-family: 'Noto Kufi Arabic', sans-serif;
  text-align: right; /* Default for RTL */
  overflow-x: hidden; /* Prevents horizontal scroll */
}

/* Cover banner section */
.cover-banner {
  position: relative;
  width: 100%;
  height: 100vh; /* Full viewport height */
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  display: flex;
  align-items: center;
  justify-content: center;
}

.banner-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.4);
}

.banner-content {
  position: relative;
  z-index: 2;
  text-align: center;
  color: white;
}

.company-name {
  /* Fluid typography: scales from 3rem to 6rem */
  font-size: clamp(3rem, 10vw, 6rem);
  font-weight: bold;
  letter-spacing: 0;
}

.sub-heading {
  text-align: center;
  margin: 2rem 0;
  font-size: clamp(1rem, 2.5vw, 1.25rem);
  color: #d1a646;
  padding: 0 20px;
}

/* Design sections layout */
.design-sections {
  width: 100%;
  max-width: 1300px;
  margin: 0 auto;
  padding: 20px;
}

.design-sections h1 {
  text-align: center;
  margin-bottom: 2rem;
  font-size: clamp(2rem, 5vw, 2.5rem);
  color: #999281;
}

.design-section {
  display: flex;
  align-items: stretch;
  min-height: 400px;
  margin-bottom: 40px;
  background-color: #97928825;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  overflow: hidden; /* To contain the image */
  border-radius: 8px; /* Optional: adds rounded corners */
}

/* Reverse layout for alternating sections */
.design-section.reversed {
  flex-direction: row-reverse;
}

.image-half,
.text-half {
  flex: 1; /* Both halves take equal space */
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.image-half {
  padding: 0;
}

.section-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.text-half {
  padding: 2rem 3rem;
  color: #d1a646;
}

.text-half h2 {
  font-size: clamp(1.5rem, 4vw, 2rem);
  margin-bottom: 1.5rem;
  color: #d1a646;
}

.text-half p {
  font-size: clamp(0.875rem, 2vw, 1rem);
  line-height: 1.7;
}

/* --- Responsive Styles for Mobile and Tablets --- */

/* For tablets and smaller devices */
@media (max-width: 992px) {
  .text-half {
    padding: 2rem;
  }
}

/* For mobile devices (like iPhones) */
@media (max-width: 768px) {
  .cover-banner {
    height: 80vh; /* Reduced height on mobile */
  }

  .design-section,
  .design-section.reversed {
    flex-direction: column;
  }

  /* To maintain visual flow on mobile */
  .design-section.reversed {
    flex-direction: column-reverse;
  }

  .text-half {
    padding: 1.5rem;
    text-align: center;
  }

  .section-image {
    height: 300px; /* Fixed height for images on mobile */
  }
}
</style>