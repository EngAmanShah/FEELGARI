
---

### **Step 2: Update `BlogView.vue`**

Now, we will modify the component to inject the translation object and use the keys we just created.

**Replace the entire content of `src/views/BlogView.vue` with this code.**

```html
<template>
  <section class="blog-section">
    <div class="container">
      <p class="breadcrumbs">
        <router-link to="/">{{ t.nav.home }} | </router-link>
        <span class="text-creamer">{{ t.blog.pageTitle }}</span>
      </p>

      <div class="posts-grid">
        <a
          v-for="post in blogPosts"
          :key="post.id"
          :href="post.href"
          class="post-card"
        >
          <img
            :src="post.image"
            :alt="t.blog.posts[post.titleKey]"
            class="post-image"
            loading="lazy"
          />
          <h2 class="post-title">{{ t.blog.posts[post.titleKey] }}</h2>
        </a>
      </div>

      <div class="cta-container">
        <a class="cta-button" href="#">{{ t.common.cta }}</a>
      </div>
    </div>
  </section>
</template>

<script setup>
import { inject } from 'vue';

// Inject the translation object
const t = inject('t');

// The array now uses a 'titleKey' to look up the correct translation
const blogPosts = [
  { id: 1, href: '#', titleKey: 'gardenIdeas', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/cg558dg7puedeyflici8' },
  { id: 2, href: '#', titleKey: 'budgetTips', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/a4xhfrqkutq8njeykwgo' },
  { id: 3, href: '#', titleKey: 'colorOfMonth', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/t3c4i0slh1xv7pftork5' },
  { id: 4, href: '#', titleKey: 'bedroomComfort', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/cwezagdtswve97owhpuu' },
  { id: 5, href: '#', titleKey: 'simpleChanges', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/i6lklzqs5huzlpztspqs' },
  { id: 6, href: '#', titleKey: 'creativeIdeas', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/yieopqvpjgf83juwmlfe' },
  { id: 7, href: '#', titleKey: 'luxuryRenovations', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/teholxgizmlkn5m5tb4c' },
  { id: 8, href: '#', titleKey: 'spacePsychology', image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/zmsyuxs2appxtiszv36y' },
];
</script>

<style scoped>
/* All your existing styles for this component remain exactly the same */
.blog-section {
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
  margin-bottom: 2.5rem;
  font-size: 0.875rem;
  font-weight: 300;
  color: #fff;
}
.breadcrumbs a { color: #fff; text-decoration: none; }
.text-creamer { color: #d1a646; }
.posts-grid {
  display: grid;
  gap: 1.25rem;
  grid-template-columns: repeat(1, 1fr);
}
.post-card {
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
.post-card:hover {
  background-color: #2a2a2a;
}
.post-image {
  height: 15rem;
  width: 100%;
  object-fit: cover;
  transition: transform 0.5s ease-out;
}
.post-card:hover .post-image {
  transform: scale(1.10);
}
.post-title {
  padding: 1.25rem;
  width: 100%;
  font-weight: 700;
  color: #d1a646;
  transition: color 0.3s ease;
  text-align: right;
}
.post-card:hover .post-title {
  color: #ffffff;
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