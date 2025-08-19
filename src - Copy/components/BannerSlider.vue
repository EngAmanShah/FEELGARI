 


<template>

  <div class="banner-container" dir="rtl">
    <!-- Cover Banner Section -->
    <section 
      class="cover-banner"
      :style="{
        backgroundImage: `url(${coverImage})`,
        height: '900px'
      }"
    >
      <div class="banner-overlay"></div>
      <div class="banner-content">
        <h1 class="company-name">فيلجر</h1>
      </div>
    </section>


<p class="sub-heading">نؤمن بالرفاهية ونقدم أكثر خدمات التصميم الداخلي فخامة في دبي وأبو ظبي</p>

<!-- Alternating Image/Text Sections -->
<div class="design-sections">
  <h1>أعمالنا في التصميم</h1>

  <!-- First Section - Image Right, Text Left -->
  <section class="design-section">
   
    <div class="text-half">
      <h2>مشاريع التصميم الداخلي  </h2>
      <p>          تعتبر الكيدرا أفضل شركة تصميم داخلي في دبي وفي جميع أنحاء دولة الإمارات العربية المتحدة، وذلك بفضل احترافها وإبداعها في تقديم تصاميم داخلية متميزة في دبي وأبوظبي. نفتخر بحصولنا على جوائز مرموقة لمشاريعنا الأنيقة والفريدة، مما يعزز مكانتنا كواحدة من أفضل شركات تصميم داخلي في الإمارات. يتم تنفيذ خدماتنا على يد مصممي ديكور داخلي ذوي خبرة واسعة، متخصصين في ابتكار تصاميم داخلية فاخرة تلبي تطلعات وأذواق عملائنا</p>
    </div>
     <div class="image-half">
      <img :src="sectionImages[0]" alt="أعمال تصميم فيلجر" class="section-image">
    </div>
  </section>

  <!-- Second Section - Text Right, Image Left -->
  <section class="design-section reversed">
     <div class="image-half">
      <img :src="sectionImages[1]" alt="تصاميم فيلجر المبتكرة" class="section-image">
    </div>
    <div class="text-half">
      <h2>التصاميم المعمارية</h2>
      <p>
        نحن شركة تصميم معماري حائزة على جوائز في الإمارات ودبي. نكمل ونصمم مشاريع معمارية عبر الإمارات، الشرق الأوسط وشمال أفريقيا، المملكة المتحدة، الولايات المتحدة وأوروبا. فريقنا من المصممين والمعماريين يقدم مشاريع فريدة للتصميم المعماري. اتصل بنا للحصول على أفضل تصميم معماري في دبي والإمارات.
      </p>
    </div>
   
  </section>
        <section class="design-section">
   
    <div class="text-half">
      <h2>مشاريع التصميم الداخلي  </h2>
      <p>          تعتبر الكيدرا أفضل شركة تصميم داخلي في دبي وفي جميع أنحاء دولة الإمارات العربية المتحدة، وذلك بفضل احترافها وإبداعها في تقديم تصاميم داخلية متميزة في دبي وأبوظبي. نفتخر بحصولنا على جوائز مرموقة لمشاريعنا الأنيقة والفريدة، مما يعزز مكانتنا كواحدة من أفضل شركات تصميم داخلي في الإمارات. يتم تنفيذ خدماتنا على يد مصممي ديكور داخلي ذوي خبرة واسعة، متخصصين في ابتكار تصاميم داخلية فاخرة تلبي تطلعات وأذواق عملائنا</p>
    </div>
     <div class="image-half">
      <img :src="sectionImages[0]" alt="أعمال تصميم فيلجر" class="section-image">
    </div>
  </section>

      <h1>مشاريعنا المنفذة</h1>

            <section class="design-section">
   
    <div class="text-half">
      <h2>مشاريع التصميم الداخلي  </h2>
      <p>          تعتبر الكيدرا أفضل شركة تصميم داخلي في دبي وفي جميع أنحاء دولة الإمارات العربية المتحدة، وذلك بفضل احترافها وإبداعها في تقديم تصاميم داخلية متميزة في دبي وأبوظبي. نفتخر بحصولنا على جوائز مرموقة لمشاريعنا الأنيقة والفريدة، مما يعزز مكانتنا كواحدة من أفضل شركات تصميم داخلي في الإمارات. يتم تنفيذ خدماتنا على يد مصممي ديكور داخلي ذوي خبرة واسعة، متخصصين في ابتكار تصاميم داخلية فاخرة تلبي تطلعات وأذواق عملائنا</p>
    </div>
     <div class="image-half">
      <img :src="sectionImages[0]" alt="أعمال تصميم فيلجر" class="section-image">
    </div>
  </section>
        <section class="design-section">
   
    <div class="text-half">
      <h2>مشاريع التصميم الداخلي  </h2>
      <p>          تعتبر الكيدرا أفضل شركة تصميم داخلي في دبي وفي جميع أنحاء دولة الإمارات العربية المتحدة، وذلك بفضل احترافها وإبداعها في تقديم تصاميم داخلية متميزة في دبي وأبوظبي. نفتخر بحصولنا على جوائز مرموقة لمشاريعنا الأنيقة والفريدة، مما يعزز مكانتنا كواحدة من أفضل شركات تصميم داخلي في الإمارات. يتم تنفيذ خدماتنا على يد مصممي ديكور داخلي ذوي خبرة واسعة، متخصصين في ابتكار تصاميم داخلية فاخرة تلبي تطلعات وأذواق عملائنا</p>
    </div>
     <div class="image-half">
      <img :src="sectionImages[0]" alt="أعمال تصميم فيلجر" class="section-image">
    </div>
  </section>
        <section class="design-section">
   
    <div class="text-half">
      <h2>مشاريع التصميم الداخلي  </h2>
      <p>          تعتبر الكيدرا أفضل شركة تصميم داخلي في دبي وفي جميع أنحاء دولة الإمارات العربية المتحدة، وذلك بفضل احترافها وإبداعها في تقديم تصاميم داخلية متميزة في دبي وأبوظبي. نفتخر بحصولنا على جوائز مرموقة لمشاريعنا الأنيقة والفريدة، مما يعزز مكانتنا كواحدة من أفضل شركات تصميم داخلي في الإمارات. يتم تنفيذ خدماتنا على يد مصممي ديكور داخلي ذوي خبرة واسعة، متخصصين في ابتكار تصاميم داخلية فاخرة تلبي تطلعات وأذواق عملائنا</p>
    </div>
     <div class="image-half">
      <img :src="sectionImages[0]" alt="أعمال تصميم فيلجر" class="section-image">
    </div>
  </section>
        <section class="design-section">
   
    <div class="text-half">
      <h2>مشاريع التصميم الداخلي  </h2>
      <p>          تعتبر الكيدرا أفضل شركة تصميم داخلي في دبي وفي جميع أنحاء دولة الإمارات العربية المتحدة، وذلك بفضل احترافها وإبداعها في تقديم تصاميم داخلية متميزة في دبي وأبوظبي. نفتخر بحصولنا على جوائز مرموقة لمشاريعنا الأنيقة والفريدة، مما يعزز مكانتنا كواحدة من أفضل شركات تصميم داخلي في الإمارات. يتم تنفيذ خدماتنا على يد مصممي ديكور داخلي ذوي خبرة واسعة، متخصصين في ابتكار تصاميم داخلية فاخرة تلبي تطلعات وأذواق عملائنا</p>
    </div>
     <div class="image-half">
      <img :src="sectionImages[0]" alt="أعمال تصميم فيلجر" class="section-image">
    </div>
  </section>
        <section class="design-section">
   
    <div class="text-half">
      <h2>مشاريع التصميم الداخلي  </h2>
      <p>          تعتبر الكيدرا أفضل شركة تصميم داخلي في دبي وفي جميع أنحاء دولة الإمارات العربية المتحدة، وذلك بفضل احترافها وإبداعها في تقديم تصاميم داخلية متميزة في دبي وأبوظبي. نفتخر بحصولنا على جوائز مرموقة لمشاريعنا الأنيقة والفريدة، مما يعزز مكانتنا كواحدة من أفضل شركات تصميم داخلي في الإمارات. يتم تنفيذ خدماتنا على يد مصممي ديكور داخلي ذوي خبرة واسعة، متخصصين في ابتكار تصاميم داخلية فاخرة تلبي تطلعات وأذواق عملائنا</p>
    </div>
     <div class="image-half">
      <img :src="sectionImages[0]" alt="أعمال تصميم فيلجر" class="section-image">
    </div>
  </section>
        <section class="design-section">
   
    <div class="text-half">
      <h2>مشاريع التصميم الداخلي  </h2>
      <p>          تعتبر الكيدرا أفضل شركة تصميم داخلي في دبي وفي جميع أنحاء دولة الإمارات العربية المتحدة، وذلك بفضل احترافها وإبداعها في تقديم تصاميم داخلية متميزة في دبي وأبوظبي. نفتخر بحصولنا على جوائز مرموقة لمشاريعنا الأنيقة والفريدة، مما يعزز مكانتنا كواحدة من أفضل شركات تصميم داخلي في الإمارات. يتم تنفيذ خدماتنا على يد مصممي ديكور داخلي ذوي خبرة واسعة، متخصصين في ابتكار تصاميم داخلية فاخرة تلبي تطلعات وأذواق عملائنا</p>
    </div>
     <div class="image-half">
      <img :src="sectionImages[0]" alt="أعمال تصميم فيلجر" class="section-image">
    </div>
  </section>
        <section class="design-section">
   
    <div class="text-half">
      <h2>مشاريع التصميم الداخلي  </h2>
      <p>          تعتبر الكيدرا أفضل شركة تصميم داخلي في دبي وفي جميع أنحاء دولة الإمارات العربية المتحدة، وذلك بفضل احترافها وإبداعها في تقديم تصاميم داخلية متميزة في دبي وأبوظبي. نفتخر بحصولنا على جوائز مرموقة لمشاريعنا الأنيقة والفريدة، مما يعزز مكانتنا كواحدة من أفضل شركات تصميم داخلي في الإمارات. يتم تنفيذ خدماتنا على يد مصممي ديكور داخلي ذوي خبرة واسعة، متخصصين في ابتكار تصاميم داخلية فاخرة تلبي تطلعات وأذواق عملائنا</p>
    </div>
     <div class="image-half">
      <img :src="sectionImages[0]" alt="أعمال تصميم فيلجر" class="section-image">
    </div>
  </section>
        <section class="design-section">
   
    <div class="text-half">
      <h2>مشاريع التصميم الداخلي  </h2>
      <p>          تعتبر الكيدرا أفضل شركة تصميم داخلي في دبي وفي جميع أنحاء دولة الإمارات العربية المتحدة، وذلك بفضل احترافها وإبداعها في تقديم تصاميم داخلية متميزة في دبي وأبوظبي. نفتخر بحصولنا على جوائز مرموقة لمشاريعنا الأنيقة والفريدة، مما يعزز مكانتنا كواحدة من أفضل شركات تصميم داخلي في الإمارات. يتم تنفيذ خدماتنا على يد مصممي ديكور داخلي ذوي خبرة واسعة، متخصصين في ابتكار تصاميم داخلية فاخرة تلبي تطلعات وأذواق عملائنا</p>
    </div>
     <div class="image-half">
      <img :src="sectionImages[0]" alt="أعمال تصميم فيلجر" class="section-image">
    </div>
  </section>

        <section class="design-section">
   
    <div class="text-half">
      <h2>مشاريع التصميم الداخلي  </h2>
      <p>          تعتبر الكيدرا أفضل شركة تصميم داخلي في دبي وفي جميع أنحاء دولة الإمارات العربية المتحدة، وذلك بفضل احترافها وإبداعها في تقديم تصاميم داخلية متميزة في دبي وأبوظبي. نفتخر بحصولنا على جوائز مرموقة لمشاريعنا الأنيقة والفريدة، مما يعزز مكانتنا كواحدة من أفضل شركات تصميم داخلي في الإمارات. يتم تنفيذ خدماتنا على يد مصممي ديكور داخلي ذوي خبرة واسعة، متخصصين في ابتكار تصاميم داخلية فاخرة تلبي تطلعات وأذواق عملائنا</p>
    </div>
     <div class="image-half">
      <img :src="sectionImages[0]" alt="أعمال تصميم فيلجر" class="section-image">
    </div>
  </section>
  
</div>

  </div>
</template>

<script setup>
const coverImage = 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/slider/2';
const sectionImages = [
  'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/slider/2',
  'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/slider/1'
];
</script>

 <style scoped>
/* RTL specific styles */
[dir="rtl"] {
  text-align: right;
}

.banner-container {
  width: 100%;
  font-family: 'Noto Kufi Arabic', sans-serif !important;
}

.cover-banner {
  position: relative;
  width: 100%;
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
  font-size: 5rem;
  font-weight: bold;
  letter-spacing: 0;
  font-family: 'Traditional Arabic', 'Arial', sans-serif;
}

.design-sections {
  width: 100%;
  max-width: 1300px;
  margin: 0 auto;
  padding: 0px 20px;
}

.design-section {
  display: flex;
  align-items: stretch; /* Key addition */
  min-height: 400px;
  margin-bottom: 40px;
  background-color: #97928825;
  padding: 0;
}

.design-sections h1 {
  text-align: center;
  margin-bottom: 2rem;
  font-size: 2.5rem;
  color: #999281;
}

.design-section.reversed {
  flex-direction: row-reverse;
}

.image-half {
  flex: 1.2; /* Slightly more space than the text-half */
  padding: 2rem 1rem;
    color: #d1a646;
}
.text-half {
  flex: 0.8; /* Slightly less space */
  padding: 4rem 2rem;
  flex-direction: column;
}

.sub-heading {
  text-align: center;
  margin: 2rem 0;
  font-size: inherit;
  color: #d1a646;
  padding: 0 20px;
}



.image-half {
  flex: 1.2;
  display: flex;
  align-items: center;
  justify-content: center;
   padding: 0; /* Container edge snug */
}


.text-half {
  flex: 0.8;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 2rem 3rem;
}

.section-image {
  padding: 0; /* Remove side gaps */
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.2); /* Optional, or remove for cleaner edge */

}

.text-half h2 {
  /* font-size: 2rem; */
  margin-bottom: 1.5rem;
    color: #d1a646;
}

.text-half p {
  font-size: 0.875rem;
  line-height: 1.55;
  color: #d1a646;
}

@media (max-width: 768px) {
  .design-section {
    flex-direction: column;
  }
  
  .design-section.reversed {
    flex-direction: column;
  }
  
  .company-name {
    font-size: 3rem;
  }
  
  .image-half, .text-half {
    padding: 1rem;
    width: 100%; /* Full width on mobile */
  }
  
  .text-half {
    order: 2;
  }
  
  .image-half {
    order: 1;
  }
  
  .section-image {
    width: 100%; /* Full width on mobile */
    height: 300px; /* Fixed height on mobile */
  }
  
  .text-half h2 {
    font-size: 1.8rem;
  }
  
  .text-half p {
    font-size: 1rem;
    padding: 1rem; /* Reduced padding on mobile */
  }
}
</style>