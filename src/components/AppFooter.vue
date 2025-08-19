<template>
  <footer dir="rtl">
    <div class="footer-container">
      <!-- Services Column -->
      <div class="footer-column">
        <h2>الخدمات</h2>
        <ul>
          <li>خدمات تصميم داخلي استثنائية في الكويت</li>
          <li>خدمات تصميم الجدرا – جزيرة اللؤلؤ، أبو ظبي</li>
          <li>جزر جميرا دبي – حلول تصميمية</li>
          <li>تصميم داخلي سكني</li>
          <li>تصاميم قصور</li>
          <li>تصميم وديكور صالونات</li>
          <li>مدينة دبي لايف ستايل – مشاريع مفصلة</li>
          <li>تصميم بنتهاوس فاخر</li>
          <li>استشاريو تصميم داخلي للفلل الفاخرة – دبي</li>
          <li>أفضل تصميم داخلي للفنادق</li>
          <li>تصميم داخلي لمحلات الزهور</li>
          <li>شركة تصميم داخلي – أبو ظبي</li>
          <li>جميع الأعمال المدنية المنسقة</li>
          <li>تصاميم معمارية سكنية</li>
        </ul>
      </div>

      <!-- Quick Links Column -->
      <div class="footer-column">
        <h2>روابط سريعة</h2>
        <ul>
          <li><a href="#">من نحن</a></li>
          <li><a href="#">مجموعتنا</a></li>
          <li><a href="#">فريقنا</a></li>
          <li><a href="#">وظائف</a></li>
          <li><a href="#">اتصل بنا</a></li>
          <li><a href="#">الشهادات</a></li>
          <li><a href="#">معرض الفيديو</a></li>
          <li><a href="#">الأخبار</a></li>
          <li><a href="#">المدونة</a></li>
        </ul>
      </div>

      <!-- Social Column -->
      <div class="footer-column">
        <h2>تواصل معنا @algedradesign</h2>
        <p>📞 من الإمارات: 800 (2542372)</p>
        <p>📞 دولي: 97152811106+</p>
        <p>
          فيسبوك | تويتر | لينكد إن<br>
          انستغرام | سناب شات | يوتيوب
        </p>
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: 'AppFooter'
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Somar&display=swap');

footer {
  background-color: #111;
  color: #d1a646;
  font-family: 'Somar', sans-serif;
  padding: 20px 10px;
  direction: rtl; /* Sets the direction to right-to-left */
}

.footer-container {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  max-width: 1200px;
  margin: 0 auto;
}

.footer-column {
  flex: 1;
  padding: 10px;
  min-width: 250px; /* Ensures columns don't get too narrow */
}

.footer-column h2 {
  font-size: 1.5em;
  margin-bottom: 15px;
}

.footer-column ul {
  list-style: none;
  padding: 0;
}

.footer-column ul li {
  margin-bottom: 10px;
}

.footer-column ul li a {
  color: #d1a646;
  text-decoration: none;
  transition: color 0.3s;
}

.footer-column ul li a:hover {
  color: #ffffff;
}

.footer-column p {
  margin: 0 0 10px;
}

/* Responsive styles */
@media (max-width: 768px) {
  .footer-container {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .footer-column {
    width: 100%;
    max-width: 400px; /* Set a max-width for better readability on mobile */
    margin-bottom: 20px;
  }
}
</style>