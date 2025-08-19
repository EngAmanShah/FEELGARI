<template>
  <section class="pt-40 bg-neutral-1000" style="background-image: url('https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto//patterns/horizontal'); background-position: center center; background-repeat: repeat;">
    <div class="container mx-auto px-4">
      <!-- Breadcrumb Navigation -->
      <p class="mb-5 text-sm font-light">
        <a href="/ar"><span class="">الرئيسية | </span></a>
        <a href="/ar/services"><span class="">خدماتنا | </span></a>
        <a href="/ar/services/architect-design"><span class="">أفضل تصاميم معمارية | </span></a>
        <a href="/ar/services/architect-design/residential"><span class="">تصاميم معمارية حديثة | </span></a>
        <a href="/ar/services/architect-design/residential/palaces-design"><span class="text-creamer">تصاميم معمارية للقصور</span></a>
      </p>

      <!-- Main Content -->
      <div class="mb-20 flex flex-wrap justify-between">
        <!-- Main Image -->
        <div class="w-full sm:w-3/5 lg:w-2/3">
          <img 
            alt="تصاميم معمارية للقصور" 
            loading="eager" 
            width="500" 
            height="500" 
            decoding="async" 
            class="max-h-160 w-full object-contain" 
            src="https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/x1qbhq7kyowqrczcm0rw" 
            style="color: transparent;"
          >
        </div>

        <!-- Content Section -->
        <div class="w-full sm:w-2/5 lg:w-1/3">
          <div class="sm:ps-6 sm:pe-2">
            <h2 class="my-5 sm:mt-0 font-bold text-2xl uppercase">تصاميم معمارية للقصور</h2>
            
            <!-- Scrollable Content -->
            <div class="overflow-y-auto max-h-80 sm:max-h-72 lg:max-h-128 2xl:max-h-160 scrollbar pe-2 text-creamer text-justify">
              <p class="ql-align-right">تمثل القصور أعلى مستويات الفخامة والرفاهية في العمارة السكنية، حيث تجتمع فيها العظمة المعمارية والأهمية الثقافية والمعيشة الفاخرة.</p>
              <p class="ql-align-right">تشتهر مجموعة الكيدرا للتصميم الداخلي بتقديم تصاميم فريدة للقصور، مستوحاة من التقاليد العريقة ومزجها بالأسلوب المعاصر.</p>
              <p class="ql-align-right">&nbsp;</p>
              <p class="ql-align-right">تعكس تصاميمنا تاريخاً غنياً وروعة معمارية، مع التركيز على توفير بيئة معيشية فاخرة وفريدة من نوعها.</p>
              <p class="ql-align-right">كما نجمع بين الأناقة التقليدية واللمسات الحديثة، لنقدم تجربة استثنائية لكل عميل.</p>
              <!-- ... rest of your content paragraphs ... -->
            </div>
          </div>
        </div>
      </div>

      <!-- Image Gallery -->
      <div class="2xl:container 2xl:mx-auto mt-8">
        <div class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-2">
          <!-- Gallery Items -->
          <div 
            v-for="(image, index) in galleryImages" 
            :key="index" 
            class="relative border border-golden group overflow-hidden cursor-pointer"
          >
            <img 
              :alt="image.alt" 
              loading="lazy" 
              width="500" 
              height="500" 
              decoding="async" 
              class="w-full sm:h-36 xl:h-44 2xl:h-52 object-cover group-hover:scale-110 transition ease-out duration-500" 
              :src="image.src" 
              style="color: transparent;"
            >
          </div>
        </div>
      </div>

      <!-- Call to Action -->
      <div class="mx-auto py-14 text-center">
        <a 
          class="px-8 py-2 border border-golden rounded-full text-lg font-light hover:bg-golden hover:text-white block max-w-fit mx-auto" 
          href="/ar/contact-us"
        >
          ابدأ مشروعك الآن
        </a>
      </div>
    </div>
  </section>
</template>

<script setup>
// Gallery images data
const galleryImages = [
  { 
    alt: 'تصميم منزل قصر صغير',
    src: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/mv15ya4r8rq4qcnznces'
  },
  { 
    alt: 'تصميم منزل القصر الملكي',
    src: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/cmetlxgjpjuth5qhsdle'
  },
  // ... add all other gallery images here
];
</script>

<style scoped>
/* Custom scrollbar styling */
.scrollbar::-webkit-scrollbar {
  width: 4px;
}

.scrollbar::-webkit-scrollbar-track {
  background: rgba(209, 166, 70, 0.1);
}

.scrollbar::-webkit-scrollbar-thumb {
  background: rgba(209, 166, 70, 0.5);
  border-radius: 2px;
}

.scrollbar::-webkit-scrollbar-thumb:hover {
  background: rgba(209, 166, 70, 0.8);
}

/* Text color for creamer class */
.text-creamer {
  color: #f5ebcd;
}

/* Border color for golden */
.border-golden {
  border-color: #d1a646;
}

/* Hover effects for golden elements */
.hover\:bg-golden:hover {
  background-color: #d1a646;
}

/* Background color for neutral-1000 */
.bg-neutral-1000 {
  background-color: #000;
}
</style>