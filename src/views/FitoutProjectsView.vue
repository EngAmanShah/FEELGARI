import { ref, computed } from 'vue';

const translations = {
  en: {
    nav: { /* ... */ },
    // ... other sections
    // --- ADD THIS NEW SECTION ---
    fitoutProjects: {
      pageTitle: 'Fit-Out Projects',
      projects: {
        luxuryVillaDubai: 'Contemporary Luxury Villa Exterior & Interior Fit-Out in Dubai',
        dubaiVillaFitout: 'Dubai Villa Fit-Out: A Comprehensive Look at Interior & Exterior Design',
        elegantApartmentDubai: 'Elegant Apartment Interior Design in Dubai by Feelgari',
        gentsSalonDubai: 'Sophisticated Gents Salon Interior Design in Dubai - A Haven of Luxury',
        villaModernStyle: 'Architectural Creativity in Dubai: Villa Design with a Modern Style',
        restaurantDubai: 'Luxury Restaurant Project in the Heart of Dubai Mall',
        romanPalace: 'Roman Style Palace Project in Al Mamzar, Dubai',
        smartHomeBluewaters: 'Design and Execution of a Smart Home Apartment in Bluewaters, Dubai',
      }
    }
  },
  ar: {
    nav: { /* ... */ },
    // ... other sections
    // --- ADD THIS NEW SECTION ---
    fitoutProjects: {
      pageTitle: 'مشاريعنا المنفذة',
      projects: {
        luxuryVillaDubai: 'مشروع فيلا فاخرة معاصرة – التصميم الخارجي والتشطيب الداخلي في دبي',
        dubaiVillaFitout: 'تأثيث فيلا في دبي: نظرة شاملة على التصميم الداخلي والخارجي',
        elegantApartmentDubai: 'تصميم داخلي أنيق لشقة فاخرة في دبي من شركة فيلجر',
        gentsSalonDubai: 'تصميم داخلي راقٍ لصالون رجالي في دبي - ملاذ من الفخامة',
        villaModernStyle: 'إبداع معماري في دبي: تصميم فيلا بأسلوب عصري وتشطيبات فاخرة',
        restaurantDubai: 'مشروع تصميم مطعم فاخر في قلب دبي مول - شارع الصين الجديد',
        romanPalace: 'مشروع تنفيذ قصر على الطراز الروماني في منطقة الممزر بدبي',
        smartHomeBluewaters: 'تصميم وتنفيذ شقة فخمة بنظام المنزل الذكي في بلو ووترز، دبي',
      }
    }
  }
};

export function useTranslations() {
  // ... function remains the same
}```

---

### **Step 2: Update `FitoutProjectsView.vue`**

Now, we will modify the component to inject the translation object `t` and use the keys we just created.

**Replace the entire content of `src/views/FitoutProjectsView.vue` with this code.**

```html
<template>
  <section class="projects-section">
    <div class="container">
      <!-- BREADCRUMBS CAN ALSO BE TRANSLATED IF NEEDED -->
      <p class="breadcrumbs">
        <router-link to="/">{{ t.nav.home }} | </router-link>
        <span class="text-creamer">{{ t.fitoutProjects.pageTitle }}</span>
      </p>

      <div class="projects-grid">
        <a
          v-for="project in projects"
          :key="project.id"
          :href="project.href"
          class="project-card"
        >
          <img
            :src="project.image"
            :alt="t.fitoutProjects.projects[project.titleKey]"
            class="project-image"
            loading="lazy"
          />
          <h2 class="project-title">{{ t.fitoutProjects.projects[project.titleKey] }}</h2>
        </a>
      </div>
    </div>
  </section>
</template>

<script setup>
import { inject } from 'vue';

// Inject the translation object
const t = inject('t');

// The array now uses a 'titleKey' to look up the correct translation
const projects = [
  { id: 1, href: '#', titleKey: 'luxuryVillaDubai', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/q6yo5oa3x62bz8seve3k' },
  { id: 2, href: '#', titleKey: 'dubaiVillaFitout', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/kbtek5h5mpstujcwzkuc' },
  { id: 3, href: '#', titleKey: 'elegantApartmentDubai', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/miphkqyba0wixyzrzj4p' },
  { id: 4, href: '#', titleKey: 'gentsSalonDubai', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/tfgnyzkiwxsvys5ox426' },
  { id: 5, href: '#', titleKey: 'villaModernStyle', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/jo1fymc4al4umi8tuurx' },
  { id: 6, href: '#', titleKey: 'restaurantDubai', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/sfice1dlgfzzjjretmb2' },
  { id: 7, href: '#', titleKey: 'romanPalace', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/enqjflox2eo0dqamdbbh' },
  { id: 8, href: '#', titleKey: 'smartHomeBluewaters', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/kbdbabz70smt4an9xvep' },
];
</script>

<style scoped>
/* All your existing styles for this component are correct and do not need to be changed */
.projects-section {
  padding-top: 2rem;
  padding-bottom: 4rem;
  background-color: #111;
}
.container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 1rem;
}
.breadcrumbs {
  margin-bottom: 2rem;
  font-size: 0.875rem;
}
.projects-grid {
  display: grid;
  gap: 1.25rem;
  grid-template-columns: repeat(1, 1fr);
}
.project-card {
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  border: 0.1px solid #d1a646;
  padding: 1rem;
  overflow: hidden;
  text-decoration: none;
  background-color: #1a1a1a;
  transition: background-color 0.3s ease;
}
.project-card:hover {
  background-color: #2a2a2a;
}
.project-image {
  height: 15rem;
  width: 100%;
  object-fit: cover;
  transition: transform 0.5s ease-out;
}
.project-card:hover .project-image {
  transform: scale(1.10);
}
.project-title {
  padding: 1.25rem;
  width: 100%;
  font-weight: 700;
  color: #d1a646;
  transition: color 0.3s ease;
  text-align: right;
}
.project-card:hover .project-title {
  color: #ffffff;
}
@media (min-width: 768px) {
  .projects-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (min-width: 1024px) {
  .projects-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>