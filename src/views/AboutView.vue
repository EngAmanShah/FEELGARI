<template>
  <section class="about-section">
    <div class="container">
      <p class="breadcrumbs">
        <router-link to="/">{{ t.nav.home }} | </router-link>
        <span class="text-creamer">{{ t.about.pageTitle }}</span>
      </p>

      <!-- Section 1: What We Offer -->
      <div class="content-flex">
        <div class="image-column">
          <img
            alt="شركة تصميم داخلي وهندسة معمارية فاخرة في دبي"
            class="content-image"
            src="https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/about/1"
            loading="eager"
          />
        </div>
        <div class="text-column">
          <div class="text-wrapper">
            <h2 class="title">{{ t.about.section1Title }}</h2>
            <div class="description-scroller">
              <span class="block">{{ t.about.section1Block1 }}</span>
              <span class="block">{{ t.about.section1Block2 }}</span>
              <span class="block">{{ t.about.section1Block3 }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Section 2: Why Choose Us -->
      <div class="content-flex reverse">
        <div class="image-column">
           <a href="https://www.youtube.com/watch?v=8SNyvmOrtQI" target="_blank" class="video-thumbnail">
             <img src="https://i.ytimg.com/vi/8SNyvmOrtQI/hqdefault.jpg" alt="Watch video about our company" />
             <div class="play-button"></div>
           </a>
        </div>
        <div class="text-column">
          <div class="text-wrapper">
            <h2 class="title">{{ t.about.section2Title }}</h2>
            <div class="description-scroller">
                <span class="block">{{ t.about.section2Block1 }}</span>
                <span class="block">{{ t.about.section2Block2 }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Detailed Description Section -->
      <div class="detailed-description">
        <h3 class="desc-p font-normal">{{ t.about.detailsTitle }}</h3>
        <p class="desc-p">{{ t.about.detailsP1 }}</p>
        <p class="desc-p">{{ t.about.detailsP2 }}</p>
        <p class="desc-p">{{ t.about.detailsP3 }}</p>
      </div>

      <!-- CTA Button -->
      <div class="cta-container">
        <a class="cta-button" href="#">{{ t.common.cta }}</a>
      </div>
    </div>
  </section>
</template>

<script setup>
// This is the complete and correct script.
import { inject } from 'vue';

const t = inject('t');
</script>

<style scoped>
/* All your existing styles are correct and do not need to be changed */
.about-section {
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
.content-flex {
  display: flex;
  flex-direction: column;
  margin-top: 5rem;
}
.content-flex.reverse {
  flex-direction: column-reverse;
}
.image-column, .text-column {
  width: 100%;
}
.content-image {
  height: 24rem;
  width: 100%;
  object-fit: cover;
  border: 1px solid #d1a646;
}
.text-wrapper {
  padding: 1rem 0;
}
.title {
  margin-bottom: 1.25rem;
  font-weight: 500;
  font-size: 1.5rem;
  color: #d1a646;
}
.description-scroller {
  overflow-y: auto;
  max-height: 24rem;
  color: #d1a646;
  padding-left: 0.5rem;
}
.description-scroller .block {
  display: block;
  margin-bottom: 1.25rem;
  line-height: 1.6;
}
.description-scroller::-webkit-scrollbar { width: 6px; }
.description-scroller::-webkit-scrollbar-track { background: #2d2d2d; }
.description-scroller::-webkit-scrollbar-thumb { background-color: #d1a646; }
.video-thumbnail {
  display: block;
  position: relative;
  border: 1px solid #d1a646;
}
.video-thumbnail img {
  width: 100%;
  height: 24rem;
  object-fit: cover;
  display: block;
}
.play-button {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 60px;
  height: 60px;
  background-color: rgba(0, 0, 0, 0.5);
  border-radius: 50%;
  transition: background-color 0.3s ease;
}
.play-button::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 55%;
  transform: translate(-50%, -50%);
  border-style: solid;
  border-width: 10px 0 10px 20px;
  border-color: transparent transparent transparent white;
}
.video-thumbnail:hover .play-button {
  background-color: rgba(209, 166, 70, 0.8);
}
.detailed-description {
  padding-top: 2.5rem;
  text-align: center;
  color: white;
  font-size: 0.875rem;
  font-weight: 200;
  width: 91.66%;
  margin: 0 auto;
}
.desc-p {
  margin-bottom: 0.75rem;
}
.desc-p.font-normal {
  font-weight: 700; /* Bolder for titles */
  color: #d1a646;
  margin-top: 2rem;
  font-size: 1.1rem;
}
.cta-container {
  margin: 3.5rem auto 0;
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
@media (min-width: 640px) {
  .content-flex {
    flex-direction: row;
    align-items: center;
  }
  .content-flex.reverse {
    flex-direction: row-reverse;
  }
  .image-column, .text-column {
    width: 50%;
  }
  .text-wrapper {
    padding: 1rem;
  }
}
</style>