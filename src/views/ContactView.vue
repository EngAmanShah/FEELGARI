<template>
  <section class="contact-section">
    <div class="container">
      <p class="breadcrumbs">
        <router-link to="/">{{ t.nav.home }} | </router-link>
        <span class="text-creamer">{{ t.contact.pageTitle }}</span>
      </p>
      
      <div class="intro-text">
        <h2 class="main-title">{{ t.contact.mainTitle }}</h2>
        <p>{{ t.contact.introText }}</p>
      </div>

      <!-- Contact Form -->
      <div class="form-container">
        <form @submit.prevent="handleSubmit">
          <div class="form-row">
            <div class="form-group">
              <input type="text" :placeholder="t.contact.form.fullName" name="name" v-model="formData.name" required />
            </div>
            <div class="form-group">
              <input type="tel" :placeholder="t.contact.form.phone" name="phoneNumber" v-model="formData.phone" required />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <input type="email" :placeholder="t.contact.form.email" name="contactEmail" v-model="formData.email" required />
            </div>
            <div class="form-group">
              <input type="text" :placeholder="t.contact.form.subject" name="subject" v-model="formData.subject" required />
            </div>
          </div>
          <div class="form-row">
            <textarea :placeholder="t.contact.form.message" name="message" rows="5" v-model="formData.message"></textarea>
          </div>
          <div class="form-row">
            <button type="submit" class="submit-button">{{ t.contact.form.submit }}</button>
          </div>
        </form>
      </div>

      <!-- Offices Section -->
      <div>
        <h2 class="offices-title">{{ t.contact.officesTitle }}</h2>
        <div class="offices-grid">
          <div class="office-card">
            <img alt="مكتب دبي" src="https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/offices/1" class="office-image" />
            <div class="office-info">
              <h2 class="office-name">{{ t.contact.officeDubai }}</h2>
              <h3 class="office-hours">{{ t.contact.workHours }}</h3>
            </div>
          </div>
          <div class="office-card">
            <img alt="مكتب اسطنبول" src="https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/offices/2" class="office-image" />
            <div class="office-info">
              <h2 class="office-name">{{ t.contact.officeIstanbul }}</h2>
              <h3 class="office-hours">{{ t.contact.workHours.replace('08:30', '08:00').replace('07:00', '05:00') }}</h3>
            </div>
          </div>
        </div>
        
        <div class="map-container">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3613.6971160477383!2d55.153767!3d25.078253000000004!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f6ca6ce6fffff%3A0xfe79c8cc4f94b83d!2sAlgedra%20Interior%20Design!5e0!3m2!1sen!2sus!4v1684797594233!5m2!1sen!2sus" 
            aria-hidden="false" 
            title="google maps" 
            class="google-map">
          </iframe>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, inject } from 'vue';

// Inject the translation object
const t = inject('t');

const formData = ref({
  name: '',
  phone: '',
  email: '',
  subject: '',
  message: '',
});

const handleSubmit = () => {
  console.log('Form Submitted:', formData.value);
  alert('شكراً لتواصلك معنا!');
  formData.value = { name: '', phone: '', email: '', subject: '', message: '' };
};
</script>

<style scoped>
/* All your existing styles are correct and do not need to be changed */
.contact-section {
  padding: 2.5rem 0 4rem;
  background-color: #111;
  background-image: url("https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto//patterns/horizontal");
  direction: rtl;
}
.container {
  max-width: 1200px;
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
.intro-text {
  max-width: 800px;
  margin: 0 auto 3rem;
  text-align: center;
}
.main-title {
  color: #d1a646;
  font-size: 2.25rem;
  font-weight: 200;
  padding: 1rem;
}
.intro-text p {
  color: white;
  font-weight: 200;
  padding: 0.5rem;
  line-height: 1.7;
}
.form-container {
  max-width: 900px;
  margin: 4rem auto;
  padding: 2rem;
  background-color: rgba(0, 0, 0, 0.2);
  border: 1px solid #333;
  border-radius: 8px;
}
.form-row {
  display: flex;
  flex-direction: column;
  margin-bottom: 1.5rem;
  gap: 1.5rem;
}
.form-row:has(textarea) .form-group {
  width: 100%;
}
.form-group {
  width: 100%;
}
input, textarea {
  display: block;
  width: 100%;
  padding: 1rem;
  font-size: 1rem;
  background-color: #1a1a1a;
  border: 1px solid #444;
  border-radius: 4px;
  color: #e0e0e0;
  transition: border-color 0.3s ease, box-shadow 0.3s ease;
}
input:focus, textarea:focus {
  outline: none;
  border-color: #d1a646;
  box-shadow: 0 0 0 3px rgba(209, 166, 70, 0.2);
}
input::placeholder, textarea::placeholder {
  font-size: 0.875rem;
  color: #888;
}
textarea {
  resize: vertical;
  min-height: 120px;
}
.submit-button {
  display: block;
  width: 100%;
  padding: 1rem;
  background-color: #d1a646;
  border: 1px solid #d1a646;
  border-radius: 4px;
  color: #111;
  font-weight: 700;
  font-size: 1.1rem;
  text-transform: uppercase;
  cursor: pointer;
  transition: all 0.3s ease;
}
.submit-button:hover {
  background-color: #e6b953;
  border-color: #e6b953;
  transform: translateY(-2px);
  box-shadow: 0 4px 15px rgba(209, 166, 70, 0.2);
}
.offices-title {
  color: white;
  font-size: 2.25rem;
  font-weight: 200;
  text-align: center;
  margin: 5rem 0 3rem;
}
.offices-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
}
.office-card {
  text-align: right;
}
.office-image {
  height: 14rem;
  width: 100%;
  object-fit: cover;
  border-radius: 4px;
}
.office-info {
  margin-top: 1rem;
}
.office-name {
  margin: 1rem 0;
  font-size: 1.875rem;
  text-transform: uppercase;
  color: #d1a646;
}
.office-hours {
  color: #ccc;
  font-size: 0.8rem;
}
.map-container {
  width: 100%;
  height: 36rem;
  margin-top: 3.5rem;
  border-radius: 8px;
  overflow: hidden;
}
.google-map {
  width: 100%;
  height: 100%;
  border: 0;
  filter: invert(100%) hue-rotate(180deg) contrast(0.9);
}
@media (min-width: 640px) {
  .main-title {
    font-size: 2.5rem;
  }
}
@media (min-width: 768px) {
  .form-row {
    flex-direction: row;
  }
  .form-group {
    width: 50%;
  }
  .offices-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>