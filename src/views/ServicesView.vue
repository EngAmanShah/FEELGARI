<template>
  <section class="service-detail-section" v-if="currentService">
    <div class="container">
      <!-- Breadcrumb Navigation -->
      <p class="breadcrumbs">
        <router-link to="/">الرئيسية | </router-link>
        <span class="text-creamer">{{ currentService.title }}</span>
      </p>

      <!-- Main Content Block -->
      <div class="main-content-flex">
        <!-- Left Side: Image -->
        <div class="image-column">
          <img
            :alt="currentService.title"
            class="main-image"
            :src="currentService.image"
          />
        </div>

        <!-- Right Side: Text Description -->
        <div class="text-column">
          <div class="text-wrapper">
            <h2 class="title">{{ currentService.title }}</h2>
            <div class="description-scroller" v-html="currentService.description"></div>
          </div>
        </div>
      </div>

      <!-- Image Gallery -->
      <div class="gallery-container" v-if="currentService.gallery && currentService.gallery.length">
        <div class="gallery-grid">
          <div
            v-for="(image, index) in currentService.gallery"
            :key="index"
            class="gallery-item"
          >
            <img
              :alt="image.alt"
              class="gallery-image"
              :src="image.src"
              loading="lazy"
            />
          </div>
        </div>
      </div>

      <!-- Call to Action Button -->
      <div class="cta-container">
        <a class="cta-button" href="#">ابدأ مشروعك الآن</a>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();
const currentService = ref(null);

const servicesData = {
  'architect-design': {
    id: 'architect-design',
    title: 'أفضل تصاميم معمارية',
    image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/ubdccmyseq5nfpfglmv7',
    description: `
        <p><em>التصميم المعماري في دبي والإمارات العربية المتحدة وأبو ظبي والكثير من دول العالم هدفه إنشاء هياكل تتناسب مع مرور الزمن ومن شأنه الابتكار والاستدامة</em></p>
        <p>الكيدرا هي شركة تصميم معماري معترف بها عالمياً حائزة على جوائز وتشتهر بخبرتها التي لا مثيل لها وإبداعها وابتكارها في كل مشروع، مع سجل حافل من المشاريع الناجحة التي تغطي دبي والإمارات العربية المتحدة والشرق الأوسط وشمال إفريقيا والمملكة المتحدة والولايات المتحدة الأمريكية وأوروبا وخارجها.</p>
        <p><strong>نهجنا في التصميم المعماري</strong></p>
        <p>في الكيدرا ، نعتقد أن التصميم المعماري لا يتعلق فقط بالجماليات ولكن أيضاً بالوظيفة والاستدامة وتلبية الاحتياجات الفريدة لعملائنا.</p>
        <p><strong>التميز الحائز على جوائز</strong></p>
        <p>تم تكريم الكيدرا بالعديد من الجوائز لابداعها في التصاميم الاستثنائية ، ونهجها المبتكرة ، وإدارة المشاريع المتميزة.</p>
        <p><strong>الوصول العالمي</strong></p>
        <p>تمتد خبرتنا في الكيدرا إلى ما وراء دبي ، الإمارات العربية المتحدة ، لتشمل مشاريع في منطقة الشرق الأوسط وشمال إفريقيا والمملكة المتحدة والولايات المتحدة الأمريكية وأوروبا ومواقع دولية أخرى.</p>
        <p><strong>لماذا تختار الكيدرا لاحتياجاتك في التصميم المعماري</strong></p>
        <p>الكيدرا هي شركة تصميم معماري مشهورة ذات حضور عالمي ، تقدم خدمات استثنائية في دبي ، الإمارات العربية المتحدة ، الشرق الأوسط وشمال إفريقيا (الشرق الأوسط وشمال إفريقيا) ، المملكة المتحدة ، الولايات المتحدة الأمريكية ، أوروبا ، وخارجها.</p>
    `,
    related: [
      {
        href: '#', // Replace with link
        image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/jeqcmdjk7whktxf48vqw',
        title: 'تصاميم معمارية حديثة',
        description: '<p><em>الكيدرا: إنشاء منازل رائعة مع خبرة لا مثيل لها</em></p><p>تشتهر الكيدرا ، الشركة الرائدة في مجال التصميم المعماري ، بتصاميمها السكنية الاستثنائية.</p>'
      },
      {
        href: '#', // Replace with link
        image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/y58aefxlcyqo6825uy1k',
        title: 'تصاميم معمارية تجارية',
        description: '<p>الكيدرا هي شريكك الموثوق به لجميع احتياجات التصميم المعماري والتجاري في دبي وأبو ظبي وخارجها.</p>'
      },
      {
        href: '#', // Replace with link
        image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/jfj1ro8ejfzmojl6k75w',
        title: 'مشاريع الضيافة',
        description: '<p>في عالم التصميم المعماري لمشاريع الضيافة، يعد التخطيط الاستراتيجي وتصميم البيئة ركيزتين أساسيتين لإطلاق العملية بنجاح.</p>'
      },
      {
        href: '#', // Replace with link
        image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/fzss5im5hd8wn4mp2uqp',
        title: 'تصاميم مباني التعليم المعماري',
        description: '<p>يتسع الهدف من تصاميم مباني التعليم المعماري لتوفير بيئات ملهمة للمعلمين والطلاب، وذلك بغية تعزيز عملية التعلم بشكل مستمر.</p>'
      }
    ]
  },



  'palace-architectural-design': {
    id: 'palace-architectural-design',
    title: 'تصاميم معمارية للقصور',
    image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/x1qbhq7kyowqrczcm0rw',
    description: `
        <p>تمثل القصور أعلى مستويات الفخامة والرفاهية في العمارة السكنية، حيث تجتمع فيها العظمة المعمارية والأهمية الثقافية والمعيشة الفاخرة.</p>
        <p>تشتهر مجموعة الكيدرا للتصميم الداخلي بتقديم تصاميم فريدة للقصور، مستوحاة من التقاليد العريقة ومزجها بالأسلوب المعاصر.</p>
        <p>نولي اهتماماً خاصاً لكل تفصيل في تصميم القصور، بدءً من الهندسة المعمارية الراقية إلى الديكور الفاخر، ونضمن توافقاً مثالياً بين الجمال والوظيفة، لنخلق بيئات معيشية متفردة تلبي تطلعات عملائنا.</p>
        <p><strong>التصميم المعماري للقصور الفريدة</strong></p>
        <p>تعكس هندسة القصور جمالاً فريداً يمتزج بين الفخامة والقوة والتاريخ، حيث تشكل هذه الهياكل ليس فقط منازل بل أيضاً آثاراً تاريخية تعبّر عن تراث الثقافة والفن.</p>
        <p><strong>نهج الكيدرا في تصميم القصر</strong></p>
        <p>تفرض شركة الكيدرا نهجاً بصرياً مميزاً في تصميم القصور، حيث تجمع بين التقدير العميق للتراث التاريخي ورغبة مستمرة في تطبيق مفاهيم التصميم الحديثة.</p>
        <p><strong>التصميم الشامل: رؤية الكيدرا</strong></p>
        <p>في شركة الكيدرا، نتبنى نهجاً شاملاً للتصميم يشمل اهتمامنا بكل تفصيل، بدءًا من الرؤية العامة للمشروع وصولاً إلى أصغر التفاصيل الداخلية. يقوم فريقنا بالتعاون الوثيق مع كل عميل، مما يضمن أن كل عنصر في التصميم يعكس رؤية العميل ومتطلباته بشكل دقيق.</p>
        <p><strong>اتصل بنا</strong></p>
        <p>استعد لتحقيق أحلامك في عالم الفخامة والتميز المعماري مع فريقنا في الكيدرا، فنحن ندعوك لتكون جزءً من رحلة إنشاء قصر فريد يعكس ذوقك الرفيع ويجسد رؤيتك للأناقة والتفرد المعماري.</p>
    `,
    gallery: [
      { src: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/mv15ya4r8rq4qcnznces', alt: 'تصميم منزل قصر صغير' },
      { src: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/cmetlxgjpjuth5qhsdle', alt: 'تصميم منزل القصر الملكي' },
      { src: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/ipe5h7lwsnweiivqh8xa', alt: 'منزل تصميم القصر' },
      { src: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/xbdkedlxgssk43xjhxc2', alt: 'تصميم قصر الإمارات' },
      { src: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/cval3pguzlnmnstrrksh', alt: 'تصميم بيت القصر الملكي' },
      { src: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/atsit7yuj0mi4xdaehdd', alt: 'تصميم القصر' },
      { src: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/k1kijwkegbqr59xx9oig', alt: 'تصميم خارجي لقصر فيلا كلاسيكية فاخرة' },
      { src: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/f3nierm4tdc0r3xqiciq', alt: 'تصميم بيت قصر فاخر' },
      { src: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/oqtdkujxvoyacdhf5tbe', alt: 'تصميم داخلي لقصر ملكي' },
      { src: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/skbhgkwdndg0paxz5e17', alt: 'تصميم قصر عربي' },
      { src: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/h7lkmnyjdldizgxzl2v8', alt: 'تصميم بيت قصر ملكي فاخر' },
      { src: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/xe4lkei6limwo3emkg4i', alt: 'تصميم منزل على طراز القصر' }
    ]
  },

   'modern-architect-design': {
    id: 'modern-architect-design',
    title: 'تصاميم معمارية حديثة',
    image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/jeqcmdjk7whktxf48vqw',
    description: `
        <p><em>الكيدرا: إنشاء منازل رائعة مع خبرة لا مثيل لها</em></p>
        <p>تشتهر الكيدرا ، الشركة الرائدة في مجال التصميم المعماري ، بتصاميمها السكنية الاستثنائية. بحضور قوي في دبي وأبو ظبي في دولة الإمارات العربية المتحدة والولايات المتحدة الأمريكية والمملكة المتحدة ومنطقة الشرق الأوسط وشمال إفريقيا، حيث أنجزت الكيدرا العديد من المشاريع السكنية.</p>
        <p><strong>نهج التصميم المعماري لدى الكيدرا: مزج الوظائف والجماليات</strong></p>
        <p>تؤمن مجموعة الكيدرا في الوصول للهدف المراد من خلال إنشاء مساحات معيشة وظيفية وجمالية تتكامل بسلاسة مع المناطق المحيطة برفقة فريق من المهندسين المعماريين والمصممين المهرة.</p>
        <p><strong>التخصيص وإشراك العميل: تصاميم مخصصة لتلبية رؤى العملاء</strong></p>
        <p>تدرك الكيدرا أن كل عميل فريد من نوعه ، ويجب أن تعكس منازلهم شخصيتهم الفردية. مع تركيز قوي على التخصيص ومشاركة العملاء.</p>
        <p><strong>الالتزام برضا العميل: نضع عملائنا في قلب كل مشروع</strong></p>
        <p>في الكيدرا ، إرضاء العميل هو الأولوية القصوى. يتضمن نهج الكيدرا المرتكز على العميل إشراك العملاء في عملية التصميم وإبقائهم على اطلاع دائم في كل مرحلة من مراحل المشروع.</p>
    `,
    related: [
      {
        href: '#', // Replace with link
        image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/jroo4lb1zsjvuftnsche',
        title: 'تصميم المباني السكنية',
        description: '<p>تتعدى المباني المُصممة بعناية مفهومها التقليدي كهياكل مادية مصنوعة من الحجر والخرسانة، فهي تحمل في طياتها أبعاداً أعمق.</p>'
      },
      {
        href: '#', // Replace with link
        image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/b89dg4shlxiwtz162nzw',
        title: 'تصميم الأبراج',
        description: '<p>تعتبر الأبراج السكنية معالم عصرية تبرز بين المباني الحضرية في دبي وأبو ظبي، حيث تجسد تاريخاً حيّاً للعمارة الحضرية.</p>'
      },
      {
        href: '#', // Replace with link
        image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/x1qbhq7kyowqrczcm0rw',
        title: 'تصاميم معمارية للقصور',
        description: '<p>تمثل القصور أعلى مستويات الفخامة والرفاهية في العمارة السكنية، حيث تجتمع فيها العظمة المعمارية والأهمية الثقافية والمعيشة الفاخرة.</p>'
      },
      {
        href: '#', // Replace with link
        image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/dtfctpssvdgcszivuugq',
        title: 'تصاميم خارجية للقصور والفلل',
        description: '<p>تطور مفهوم الفيلا، الذي كان في السابق رمزاً للحياة الريفية الفاخرة، بشكل لافت للنظر وملحوظ، فقد أصبحت الفيلا اليوم تجسيداً للفخامة.</p>'
      }
    ]
  },

  'residential-building-design': {
    id: 'residential-building-design',
    title: 'تصميم المباني السكنية',
    image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/jroo4lb1zsjvuftnsche',
    description: `
        <p>تتعدى المباني المُصممة بعناية مفهومها التقليدي كهياكل مادية مصنوعة من الحجر والخرسانة، فهي تحمل في طياتها أبعاداً أعمق من مجرد الوظيفة العملية التقليدية.</p>
        <p>ندرك تماماً في تصاميم مجموعة الكيدرا سواءً في دبي أو أبو ظبي، بأن المباني تشكل جزءً أساسياً من حياتنا، ولها تأثير عميق على كيفية استمرار تجاربنا اليومية.</p>
        <p><strong>تواصَل معنا لبدء مشروعك المعماري في التصاميم المعمارية للمباني الحديثة اليوم</strong></p>
    `,
    gallery: [
      { src: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/trdcczh1xoydlaz3ypzn', alt: 'تصاميم البناء' },
      { src: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/fewy6ecrlp96jcovwjvw', alt: 'تصاميم البناء' },
      { src: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/n7lkd48cjnj0k1vespmc', alt: 'تصاميم البناء' },
    ]
  },
  'towers-design': {
    id: 'towers-design',
    title: 'تصميم الأبراج',
    image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/b89dg4shlxiwtz162nzw',
    description: `
        <p>تعتبر الأبراج السكنية معالم عصرية تبرز بين المباني الحضرية في دبي وأبو ظبي، حيث تجسد تاريخاً حيّاً للعمارة الحضرية.</p>
        <p>وبفضل خبرتنا ومهارتنا، نقدم مجموعة متنوعة من الأساليب التصميمية التي تتناسب مع مختلف الأذواق والتفضيلات.</p>
        <p><strong>اتصل بنا</strong> اليوم لمعرفة المزيد عن خدماتنا المتميزة.</p>
    `,
    gallery: [
      { src: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/k3mwa6trq7vpbnom0llm', alt: 'تصميم برج سكني في دبي' },
      { src: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/alftqalptqdx04fnzqps', alt: 'تصميم برج سكني في الشارقة' },
      { src: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/oxhd2xvr4esc0xxbkgxm', alt: 'تصميم برج سكني في دولة الإمارات العربية المتحدة' },
    ]
  },
'commercial-buildings': {
    id: 'commercial-buildings',
    title: 'المباني التجارية',
    image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/yyyad4yomhjxcu9jaoio',
    description: `
        <p>تُعد المباني التجارية شريان الحياة لأي اقتصاد مزدهر، حيث تتنوع بين المساحات المكتبية الشامخة ومتاجر البيع بالتجزئة المزدحمة، مُلبية احتياجات متعددة وموجهة نحو تحقيق الإيرادات.</p>
        <p>يلعب تصميم هذه المباني دوراً حاسماً في تحقيق الأداء الوظيفي المثالي وتعزيز تجربة المستخدم، وفي نهاية المطاف، نجاح الأعمال في السوق المتنافسة.</p>
        <p><strong>مفهوم مشهد التصميم التجاري يشمل مجموعة متنوعة من الهياكل المهمة، بما في ذلك:</strong></p>
        <ul>
            <li><strong>مباني البيع بالتجزئة: </strong>مصممة لعرض المنتجات وبيعها مباشرة للعملاء.</li>
            <li><strong>المستودعات:</strong> تركز على التخزين والتوزيع.</li>
            <li><strong>مباني المكاتب:</strong> تهدف لتوفير مساحات عمل ملائمة للشركات والمؤسسات.</li>
        </ul>
        <p><strong>الكيدرا لتصميم المباني التجارية الخاصة بك</strong></p>
        <p>في الكيدرا للتصميم، نتفهم التحديات والفرص الفريدة التي يقدمها تصميم المباني التجارية، يعمل فريقنا من المحترفين ذوي الخبرة بشكل وثيق مع العملاء لإنشاء مساحات متطورة وجميلة وتلبي جميع المتطلبات الوظيفية والتنظيمية.</p>
    `,
    gallery: [
      { src: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/bgflti41mvq13rwuehhk', alt: 'تصميمات الفنادق التجارية بمنظر ليلي' },
      { src: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/pe0cce5ghoth8wkqkzx8', alt: 'تصاميم البنوك التجارية' },
      { src: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/wg8fqofksnkokuhu9ig3', alt: 'تصاميم البنوك' }
    ]
  },


   'malls-design': {
    id: 'malls-design',
    title: 'تصميم المولات',
    image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/baogenllvbbrhtkndtt0',
    description: `
        <p><em>مع كل مركز تجاري ينبض بالحياة، تتألق الكيدرا كمعبر للإبداع والتميز في تصميم مراكز التسوق الحديثة</em></p>
        <p>في كل مدينة حديثة، تُعتبر مراكز التسوق أروقة حية تنبض بالحياة والنشاط، حيث تتجسد فيها الأنشطة التجارية والاجتماعية. فهي لا تُعَدُّ مجرد مواقع للتسوق، بل تمثل مراكز متعددة الأبعاد تحمل في طياتها ثراءً تاريخيًا.</p>
        <p>في شركة الكيدرا للتصميم الداخلي، نحن نتخصص بشغف في تصميم المراكز التجارية، ونهتم بخلق مساحات فريدة تلهم الزوار للاستمتاع بأوقاتهم.</p>
        <p><strong>نقدم في الكيدرا مجموعة شاملة من الخدمات لضمان تحقيق أهداف عملائنا:</strong></p>
        <ul>
            <li><strong>التصميم المعماري المخصص:</strong> نقوم بتطوير خطط معمارية مبتكرة وفريدة.</li>
            <li><strong>التخطيط الاستراتيجي:</strong> نصمم مخططات دقيقة تعزز تدفق الزوار.</li>
            <li><strong>التحسينات الجمالية:</strong> نقوم بتنفيذ الميزات المعمارية التي تعزز جاذبية المركز التجاري.</li>
        </ul>
        <p><strong>اتصل بنا اليوم</strong> للبدء في تحقيق رؤيتك لمركز تجاري مميز وفريد من نوعه.</p>
    `,
    gallery: [
      { src: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/mdbrrf2dnbcatgkpuaog', alt: 'التصميم المعماري للمراكز التجارية' },
      { src: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/tru7n8m6cfvhyxfkvb5k', alt: 'التصميم الجوي للمراكز التجارية المعمارية' },
      { src: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/jvwchtsn7en7h9tldss6', alt: 'تصاميم مول حديثة' },
      { src: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/k4a9mseqbtmdn4gadpfu', alt: 'تصاميم مول فاخرة' },
      { src: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/dqolrylwu6bitv1qhlng', alt: 'أفضل التصاميم المعمارية للمولات' },
      { src: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/k6yb9nvjuve27jd0recv', alt: 'تصميم مراكز تجارية' },
      { src: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/bvzvwyq7ya2k7yoieivr', alt: 'تصاميم المهندس المعماري مول' },
      { src: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/sd8najmgkwofwdvwj5fe', alt: 'التصميم الخارجي للمراكز التجارية' }
    ]
  },

'banks-design': {
    id: 'banks-design',
    title: 'تصميم البنوك',
    image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/jp2yasduwpa9evaevugz',
    description: `
        <p>ندرك في الكيدرا للتصميم، أهمية المساحات المصممة بعناية في خلق تجربة إيجابية وثقة قوية للعملاء.</p>
        <p>تتميز خدمة تصميم البنوك لدينا بالتطور والتفرد، حيث نقدم نهجاً معمارياً شاملاً يتناغم مع فلسفة وعلامة البنك الخاص بنك.</p>
        <p><strong>إنشاء وجهات مصرفية مميزة</strong></p>
        <p>يعمل فريقنا للتصميم بتفانٍ لإنشاء وجهات مصرفية مميزة تتمتع بالعديد من الخصائص:</p>
        <ul>
            <li><strong>وظيفية وفعالة:</strong> نحن نهتم بتحسين تخصيص المساحة لضمان سير العمل السلس.</li>
            <li><strong>آمنة وجديرة بالثقة:</strong> نضمن دمج الإجراءات الأمنية بسلاسة في التصميم المعماري.</li>
            <li><strong>ترحيبية ومريحة:</strong> نحرص على خلق جوٍ مريح ومهني في التصميم الخارجي والداخلي.</li>
        </ul>
        <p><strong>اتصل بنا</strong> اليوم لمناقشة مشروع تصميم البنك الخاص بك والحصول على استشارة مجانية.</p>
    `,
    gallery: [
      { src: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/rh0jzngfj7rrvj5qkmhm', alt: 'تصاميم البنوك الحديثة' },
      { src: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/ybsap3aqrnfxhcrrd9r9', alt: 'تصاميم معمارية فريدة للبنك' },
      { src: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/gcckgj9dcyl6b7uziduh', alt: 'تصاميم البنوك الفاخرة' },
      { src: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/molpvyg5sydhtp9da9v1', alt: 'التصاميم المعمارية للبنوك' },
      { src: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/jbbz9jrxxeojrqmgc9gu', alt: 'أفكار تصميم بنك فريدة من نوعها' },
      { src: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/wl4fwb4n9iqixkquphxe', alt: 'أفضل بنية البنك' }
    ]
  },


  'commercial-architect-design': {
    id: 'commercial-architect-design',
    title: 'تصاميم معمارية تجارية',
    image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/y58aefxlcyqo6825uy1k',
    description: `
        <p>الكيدرا هي شريكك الموثوق به لجميع احتياجات التصميم المعماري والتجاري في دبي وأبو ظبي وخارجها. من خلال تصاميمنا المتطورة وخبراتنا في هذا المجال ، نقدم خدمات من الدرجة الأولى لمجموعة واسعة من المشاريع التجارية.</p>
        <p>سواء كنت ترغب في إنشاء مساحة مكتبية وظيفية ، أو متجر بيع بالتجزئة أنيق وحصري، أو مركز رعاية صحية حديث ، أو أي مؤسسة تجارية أخرى ، لدينا المهارات والخبرة اللازمة لتحقيق رؤيتك في هذه الحياة.</p>
        <p><strong>خبرة في العمارة التجارية</strong></p>
        <p>في شركة الكيدرا للتصميم المعماري ، نتفهم التحديات والفرص الفريدة للمشاريع التجارية. فلدينا فريق من المهندسين المعماريين والمصممين المهرة على دراية جيدة بأحدث الاتجاهات وأفضل الممارسات في الهندسة المعمارية التجارية.</p>
        <p><strong>خدمات الكيدرا الشاملة</strong></p>
        <p>بالإضافة إلى خبرتنا في الهندسة المعمارية التجارية ، تقدم شركة الكيدرا للتصاميم المعمارية مجموعة واسعة من الخدمات الأخرى لاستكمال مشروعك التجاري. تشمل خدماتنا التصميم الداخلي وتخطيط المساحات والتصور ثلاثي الأبعاد وإدارة المشاريع والمشتريات.</p>
    `,
    related: [
      {
        href: '#', // Replace with link
        image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/baogenllvbbrhtkndtt0',
        title: 'تصميم المولات',
        description: '<p><em>مع كل مركز تجاري ينبض بالحياة، تتألق الكيدرا كمعبر للإبداع والتميز في تصميم مراكز التسوق الحديثة.</em></p>'
      },
      {
        href: '#', // Replace with link
        image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/jp2yasduwpa9evaevugz',
        title: 'تصميم البنوك',
        description: '<p>ندرك في الكيدرا للتصميم، أهمية المساحات المصممة بعناية في خلق تجربة إيجابية وثقة قوية للعملاء.</p>'
      },
      {
        href: '#', // Replace with link
        image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/yyyad4yomhjxcu9jaoio',
        title: 'المباني التجارية',
        description: '<p>تُعد المباني التجارية شريان الحياة لأي اقتصاد مزدهر، حيث تتنوع بين المساحات المكتبية الشامخة ومتاجر البيع بالتجزئة المزدحمة.</p>'
      },
      {
        href: '#', // Replace with link
        image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/mfpcrg5wldgocixjm8fc',
        title: 'الأبراج التجارية',
        description: '<p>في مجموعة الكيدرا، والتي يقع مقرها الرئيسي في دبي، الإمارات العربية المتحدة، ندرك القوة التحويلية للبرج التجاري المصمم بإتقان.</p>'
      }
    ]
  },

   'villas-design': {
    id: 'villas-design',
    title: 'تصاميم خارجية للقصور والفلل',
    image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/dtfctpssvdgcszivuugq',
    description: `
        <p>تطور مفهوم الفيلا، الذي كان في السابق رمزاً للحياة الريفية الفاخرة، بشكل لافت للنظر وملحوظ، فقد أصبحت الفيلا اليوم تجسيداً للفخامة والراحة والجمال المعماري الرفيع.</p>
        <p>وفي مجموعة الكيدرا للتصميم الداخلي والخارجي، نبذل جهوداً متفانية في تحويل الفلل إلى مساكن خلابة، تجمع بين الفخامة والحياة العملية.</p>
        <p><strong> رؤية الكيدرا في تصميم الفيلا</strong></p>
        <p>في رؤية الكيدرا لتصميم الفيلا، نسعى لخلق مساحات تعبر عن شخصية وأسلوب حياة كل عميل، ونؤمن بأن الفيلا تمثل ملاذاً شخصياً يعكس طابع المالك وتفضيلاته الخاصة.</p>
        <p><strong> تصاميم فخمة ومريحة</strong></p>
        <p>تتمحور تصاميمنا حول الفلل الفخمة وحول فكرة تحقيق أقصى درجات الراحة والأناقة، فهي تمثل نقطة التقاء بين التصاميم العصرية والتفاصيل الفاخرة.</p>
    `,
    gallery: [
      { src: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/ztt9pe6c9xbbmnbq7ujh', alt: 'تصميم الهندسة المعمارية' },
      { src: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/jwcozssratzzfowhdmgg', alt: 'شركات الهندسة المعمارية في منطقة دبي للتصميم' },
      { src: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/ny7ap2uznijy0hwarmga', alt: 'تصميم عمارة المنزل' },
      { src: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/fkclpe3jgcrf2qnqj3xw', alt: 'الهندسة المعمارية والتصميم' },
      { src: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/xbguwj7kndh9arvzvcgl', alt: 'الهندسة المعمارية والتصميم الداخلي' },
      { src: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/jt9xyxvdrboudcxfukug', alt: 'شركات الهندسة المعمارية في منطقة دبي للتصميم' },
      { src: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/xzar07tsw56daiya0a85', alt: 'تصميم الهندسة المعمارية للمنزل' },
      { src: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/jflqxztojewnfzzra8wv', alt: 'تصميم معماري ثلاثي الأبعاد' },
      { src: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/z4m3x8lvdn1oo63p9hcq', alt: 'تصميم منزل الهندسة المعمارية' },
      { src: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/lprixlzfcqvwrfiry3jg', alt: 'تصميم فيلا حديثة' },
    ]
  },
  
  'commercial-towers': {
    id: 'commercial-towers',
    title: 'الأبراج التجارية',
    image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/mfpcrg5wldgocixjm8fc',
    description: `
        <p>في مجموعة الكيدرا، والتي يقع مقرها الرئيسي في دبي، الإمارات العربية المتحدة، ندرك القوة التحويلية للبرج التجاري المصمم بإتقان.</p>
        <p>نعي تماماً أن هذه الأبراج المعمارية العملاقة تتجاوز مجرد الوظيفة، لتصبح رمزاً للطموح والابتكار والهوية المتطورة للمدينة.</p>
        <p><strong>الخبرة والرؤية الاستثنائية</strong></p>
        <p>يقدم فريق المهندسين المعماريين لدينا في الكيدرا خبرة ورؤية استثنائية، حيث يقومون بإنشاء أبراج تجارية تلبي المتطلبات المتغيرة باستمرار للشركات الحديثة.</p>
        <p><strong> فهم رؤيتك بوضوح</strong></p>
        <p>يعتمد تصميم البرج التجاري الناجح على الفهم الواضح لرؤيتك وأهدافك. نبدأ كل مشروع بمناقشة تعاونية، نستكشف خلالها بعناية احتياجاتك وتطلعاتك المحددة.</p>
        <p><strong>نبني المستقبل معاً</strong></p>
        <p>تشتهر مدينة دبي بابتكاراتها المعمارية، ويفخر فريقنا في الكيدرا بالمساهمة في تقدمها المستمر. لا تقتصر تصاميم أبراجنا التجارية على تلبية احتياجات الشركات فقط، بل تترك أيضًا بصمة دائمة على المناظر الحضرية للمدينة.</p>
    `,
    gallery: [
      { src: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/tqwh8wvuqmg9o3thlbe0', alt: 'تصاميم برج يتوهم المفاهيمي' },
      { src: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/ylmk4jpv4d80plopjjkm', alt: 'التصاميم التجارية المفاهيمية' },
      { src: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/i3q7kt0ilezny2nhjaqz', alt: 'تصاميم الأبراج المفاهيمية' },
      { src: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/so66y15q2mczmhug2yaz', alt: 'التصاميم المعمارية المفاهيمية' }
    ]
  },

  'hospitality-projects': {
    id: 'hospitality-projects',
    title: 'مشاريع الضيافة',
    image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/jfj1ro8ejfzmojl6k75w',
    description: `
        <p>في عالم التصميم المعماري لمشاريع الضيافة، يعد التخطيط الاستراتيجي وتصميم البيئة ركيزتين أساسيتين لإطلاق العملية بنجاح.</p>
        <p>يتمحور الهدف من ذلك حول خلق تجارب فريدة ومتميزة للزوار في الأماكن المتنوعة مثل المطاعم والفنادق والمنتجعات، مما يضمن لهم الراحة والرضا التام.</p>
        <p><strong>الاتجاهات الرئيسية في تصميم الضيافة المعمارية</strong></p>
        <ul>
            <li><strong>تكامل الثقافة المحلية:</strong> يتمثل في دمج الفنون المحلية والتقاليد والمواد في تصميم الأماكن الضيافية.</li>
            <li><strong>التقدم التكنولوجي والأتمتة:</strong> تقنيات الذكاء الاصطناعي والأتمتة تُستخدم بشكل متزايد.</li>
            <li><strong>التركيز على الصحة والعافية:</strong> تتمثل في تصاميم تركز على العافية والصحة.</li>
        </ul>
        <p>إذا كنت تبحث عن التميز في تصميم مشروع الضيافة الخاص بك، فمجموعة الكيدرا هي الخيار الأمثل.</p>
    `,
    related: [
      {
        href: '#', // Replace with link
        image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/dynaloobkpr3dgcjvjnm',
        title: 'المنتجعات',
        description: '<p>شهد مجال الضيافة تحولاً جذرياً، حيث لم تعد المنتجعات مجرد مكان للإقامة، بل أصبحت تمثل تجربة متكاملة تهدف إلى تلبية جميع احتياجات ورغبات الضيوف بأسلوب فريد.</p>'
      },
      {
        href: '#', // Replace with link
        image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/tyvm3qwqshjgljmclwji',
        title: 'المطاعم',
        description: '<p>نبتكر تجارب طعام لا تُنسى، حيث يتلاقى التصميم الاستثنائي بين الفن والمأكولات في تجربة شاملة تثري كل حواسنا.</p>'
      },
      {
        href: '#', // Replace with link
        image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/j6xaeb28csxsatzvraqs',
        title: 'الفنادق',
        description: '<p>تلعب الهندسة المعمارية في تصميم الفنادق دوراً جوهرياً يغني تجربة النزلاء، فهو يشكل الروح التي تنبض بالحياة في كل زاوية وتفصيله من مساحات الإقامة.</p>'
      }
    ]
  },

'interior-design': {
    id: 'interior-design',
    title: 'تصميم داخلي',
    image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/encvvprcigy2tdgeoavz',
    description: `
        <p>تُعدّ الكيدرا من بين أبرز شركات تصميم داخلي في دبي وأبو ظبي، الإمارات العربية المتحدة، وكذلك في قطر والمملكة المتحدة والولايات المتحدة، بل وتُعتبر من الرواد في هذا المجال على مستوى العالم!</p>
        <p>هل تبحث عن خدمات تصميم داخلي متخصصة لمشروعك المقبل؟</p>
        <p>شركة الكيدرا للتصميم الداخلي جاهزة لتلبية احتياجاتك. كواحدة من شركات تصميم داخلي في الإمارات والرائدة في هذا المجال، نقدم لك مجموعة متنوعة من الخدمات بفضل فريقنا من المصممين المتخصصين.</p>
        <p><strong>لماذا تختار الكيدرا للتصميم الداخلي؟</strong></p>
        <p><strong>الخدمات الشاملة:</strong> تقدم الكيدرا مجموعة متنوعة من خدمات التصميم الداخلي لتلبية احتياجات كل مشروع بشكل فريد.</p>
        <p><strong>الاحترافية والخبرة:</strong> يتمتع فريق مصممي الديكور الداخلي لدينا في دبي بعمق رؤية تصميمية وفهم متقدم لمبادئ التصميم. نحن نبدع تصاميم داخلية فريدة وفاخرة تتناسب تماماً مع احتياجاتك الخاصة.</p>
    `,
    related: [
      {
        href: '#', // Replace with link
        image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/vsc0rasky6h3jjoqte85',
        title: 'التصميم الداخلي السكني',
        description: '<p>الكيدرا هي شركة تصميم داخلي رائدة في دبي ، الإمارات العربية المتحدة. تمتلك مكاتب في الإمارات العربية المتحدة وتركيا والولايات المتحدة الأمريكية والمملكة المتحدة وقطر والشرق الأوسط.</p>'
      },
      {
        href: '#', // Replace with link
        image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/gvx4gcrqa62x7vyvyb5d',
        title: 'تصميم داخلي لمشاريع الضيافة',
        description: '<p>تتألق الصالونات والفنادق والمطاعم والمقاهي والمنتجعات الصحية كنماذج رائعة للضيافة المتقنة، حيث تجتمع فيها الراحة والأناقة والفاعلية ببراعة لصنع تجارب لا تُنسى للزوار.</p>'
      },
      {
        href: '#', // Replace with link
        image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/kvylpmchxgwk41q9ylwv',
        title: 'التصميم الداخلي التجاري',
        description: '<p>تعتبر خدمات التصميم الداخلي التجاري عنصر جوهري للشركات الساعية لتحسين مساحات عملها وتجسيد هوية علامتها التجارية بأسلوب جذاب وفعال.</p>'
      },
      {
        href: '#', // Replace with link
        image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/khbfkum12hkxthnd7vxi',
        title: 'التصاميم الداخلية لقطاع الرعاية الصحية',
        description: '<p>يشكل تصميم المساحات الداخلية للرعاية الصحية جزءً حيوياً من تطوير قطاع الصحة، وقد شهد هذا المجال نمواً ملحوظاً في السنوات الأخيرة.</p>'
      }
    ]
  },


  'residential-interior-design': {
    id: 'residential-interior-design',
    title: 'التصميم الداخلي السكني',
    image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/vsc0rasky6h3jjoqte85',
    description: `
        <p>الكيدرا هي شركة تصميم داخلي رائدة في دبي ، الإمارات العربية المتحدة.</p>
        <p>تمتلك مكاتب في الإمارات العربية المتحدة وتركيا والولايات المتحدة الأمريكية والمملكة المتحدة وقطر والشرق الأوسط ، نقدم خدمات تصميم داخلي استثنائية للعملاء في جميع أنحاء العالم. تكمن خبرتنا في إنشاء تصاميم داخلية حصرية وفاخرة للعقارات السكنية ، بما في ذلك الفيلات والقصور والبنتهاوس والشقق.</p>
        <p>من خلال تصاميم الفلل الفاخرة كاملة الخدمات ، نلبي أذواق عملائنا المميزة.</p>
        <p><strong>شبكة مكاتبنا العالمية</strong></p>
        <p>بتواجد مكاتبنا في أبو ظبي ، عاصمة دولة الإمارات العربية المتحدة ، تقدم شركة الكيدرا خدماتها للعملاء في هذه المدينة المرموقة. يتمتع فريق الخبراء لدينا في أبوظبي بخبرة واسعة في ابتكار التصاميم الداخلية التي تلبي التفضيلات الثقافية والجمالية الفريدة للمدينة.</p>
    `,
    related: [
      {
        href: '#', // Replace with link
        image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/xhwyhojumxlaakqildqa',
        title: 'التصميم الداخلي لمدخل الفيلا',
        description: '<p>المدخل هو أول جزء تقع عليه عين الزائر فهو مرآة للمنزل كاملاً، و من هنا يبدأ التحدي للتنسيق ما بين سلاسة الانتقال من الخارج الى الداخل.</p>'
      },
      {
        href: '#', // Replace with link
        image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/kfpgweinob7mp9f4hfaa',
        title: 'التصميم الداخلي للفلل',
        description: '<p>مرحباً بكم في الكيدرا ، شركة التصميم الداخلي الرائدة في الإمارات العربية المتحدة ، دبي ، أبو ظبي ، قطر ، المملكة المتحدة ، الولايات المتحدة الأمريكية وخارجها.</p>'
      },
      {
        href: '#', // Replace with link
        image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/glmzupedllui3v4rlzbc',
        title: 'التصميم الداخلي للمدخل (اللوبي)',
        description: '<p>لا تقل أهمية مدخل الفيلا أو اللوبي عن باقي الغرف بل تزداد أهميته والعناية به أكثر فهو كما يسمى ب ”مرآة المنزل".</p>'
      },
      {
        href: '#', // Replace with link
        image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/v5qnmgxc3xog1mjribrb',
        title: 'التصميم الداخلي للغرفة العائلية',
        description: '<p>غرفة العائلة هي قلب المنزل ، وهي المكان الذي تتجمع فيه العائلات للاسترخاء والترابط وخلق ذكريات دائمة.</p>'
      }
    ]
  },

  'majlis-design': {
    id: 'majlis-design',
    title: 'تصميم المجالس',
    image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/zuhlibzydpujnyv3pg4t',
    description: `
        <p>في الكيدرا، ندرك تماماً أهمية المجلس في البيت - فهو قلب الضيافة العربية التقليدية والمكان المثالي لسهولة تدفق المحادثات وتعزيز التواصل بين الأفراد.</p>
        <p>تخصصنا يكمن في استخلاص وتعزيز جوهر هذه العادة العريقة وترجمتها إلى تصاميم داخلية رائعة تثبت جاذبيتها عبر الزمن.</p>
        <p><strong>كن جزءً من هذه الأناقة المميزة الفريدة</strong></p>
        <p>يأتي مصممو الديكور الداخلي الخبراء لدينا من مجموعة متنوعة من الدول والخلفيات، لكنهم جميعًا يشتركون في شغف إنشاء تصميمات مجلس عربي رائعة. كل تصميم عبارة عن سيمفونية إبداعية.</p>
        <p><strong>تصاميم خاصة مصممة لتلبية رغباتك ورؤيتك</strong></p>
        <p>نحن في الكيدرا نؤمن ايماناً راسخاً بضرورة تحقيق الأحلام والتطلعات. يقوم مصممونا بالتفاعل معك بعناية لفهم رؤيتك واحتياجاتك الفريدة.</p>
    `,
    gallery: [
      { src: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/p9r62u96bzwnrc10hc7o', alt: 'تصميم داخلي للمجلس' },
      { src: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/xw858r8gpnqsnlfcljcd', alt: 'تصميم مجلس عصري فاخر' },
      { src: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/o6temkhngkppgaos5xfh', alt: 'أفكار تصميم المجلس' },
      { src: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/ohhrv1ytj05jgnst0xze', alt: 'تصميم داخلي لمجلس عربي' },
      { src: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/v1ruuwfaxffzjxplbpqo', alt: 'تصميم مجلس' },
      { src: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/wmaq1bpt6gxm4sz8wn0n', alt: 'تصميم مجلس الرجال' },
      { src: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/nw6r6jbbgy7ak5ai1ing', alt: 'شركة ديكور في أبو ظبي' },
      { src: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/efqknankmqawh8zro09d', alt: 'تصميم داخلي للمجلس' },
      { src: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/xonmj0aso2rhkrf8sksc', alt: 'تصميم جميل في دبي' },
    ]
  },
};

const fetchService = (id) => {
  currentService.value = servicesData[id] || null;
};

watch(() => route.params.serviceId, (newId) => {
  fetchService(newId);
});

onMounted(() => {
  fetchService(route.params.serviceId);
});
</script>

<style scoped>
/* --- General & Mobile First Styles (for all devices) --- */
.service-detail-section {
  padding-top: 2rem;
  padding-bottom: 2rem;
  background-color: #111;
  background-image: url("https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto//patterns/horizontal");
  background-position: center center;
  background-repeat: repeat;
  direction: rtl;
}

.container {
  max-width: 1400px;
  margin-left: auto;
  margin-right: auto;
  padding-left: 1rem;
  padding-right: 1rem;
}

.breadcrumbs {
  margin-bottom: 1.5rem;
  font-size: 0.8rem;
  font-weight: 300;
  color: #fff;
}
.breadcrumbs a {
  color: #fff;
  text-decoration: none;
  transition: color 0.3s ease;
}
.breadcrumbs a:hover {
  color: #d1a646;
}
.text-creamer {
  color: #d1a646;
}

/* Main content stacks vertically on mobile */
.main-content-flex {
  display: flex;
  flex-direction: column;
  gap: 2rem;
  margin-bottom: 3rem;
}

.main-image {
  width: 100%;
  max-height: 300px;
  object-fit: cover;
  border-radius: 8px;
}

.title {
  margin-top: 0;
  margin-bottom: 1rem;
  font-weight: 700;
  font-size: 1.25rem;
  text-transform: uppercase;
  color: #d1a646;
}

.description-scroller {
  overflow-y: auto;
  max-height: 25rem;
  color: #d1a646;
  text-align: justify;
  padding-left: 8px;
}
.description-scroller::-webkit-scrollbar { width: 6px; }
.description-scroller::-webkit-scrollbar-track { background: #2d2d2d; border-radius: 10px; }
.description-scroller::-webkit-scrollbar-thumb { background-color: #d1a646; border-radius: 10px; }
.description-scroller :deep(p) { margin-bottom: 1rem; }
.description-scroller :deep(strong) { font-weight: bold; display: block; margin-top: 1.5rem; }

/* Gallery starts as a 2-column grid on mobile for better viewing */
.gallery-container {
  margin-top: 3rem;
}
.gallery-grid {
  display: grid;
  gap: 0.75rem;
  grid-template-columns: repeat(2, 1fr);
}

.gallery-item {
  position: relative;
  border: 1px solid #d1a646;
  overflow: hidden;
  cursor: pointer;
  border-radius: 4px;
  aspect-ratio: 1 / 1;
}

.gallery-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease-out, filter 0.3s ease;
}
.gallery-item:hover .gallery-image {
  transform: scale(1.10);
  filter: brightness(1.1);
}

/* Call to Action */
.cta-container {
  margin: 3rem auto 0;
  text-align: center;
}
.cta-button {
  display: inline-block;
  padding: 0.75rem 2.5rem;
  border: 1px solid #d1a646;
  border-radius: 9999px;
  font-size: 1.125rem;
  font-weight: 300;
  color: #d1a646;
  text-decoration: none;
  transition: background-color 0.3s, color 0.3s;
}
.cta-button:hover {
  background-color: #d1a646;
  color: #111;
}

/* --- Tablet & Medium Screens (768px and up) --- */
@media (min-width: 768px) {
  .service-detail-section {
    padding-top: 4rem;
    padding-bottom: 4rem;
  }

  .main-content-flex {
    flex-direction: row;
    justify-content: space-between;
    gap: 2.5rem;
    margin-bottom: 5rem;
  }

  .image-column {
    flex: 2;
  }

  .text-column {
    flex: 1;
  }
  
  .main-image {
    max-height: 40rem;
    object-fit: contain;
  }

  .title {
    font-size: 1.5rem;
  }

  .text-wrapper {
    padding-left: 0;
  }

  .description-scroller {
    max-height: 32rem;
  }

  .gallery-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

/* --- Large Desktop Screens (1024px and up) --- */
@media (min-width: 1024px) {
  .gallery-grid {
    grid-template-columns: repeat(4, 1fr);
  }

  .title {
    font-size: 1.75rem;
  }
}

/* --- Extra-Large Screens (1280px and up) --- */
@media (min-width: 1280px) {
  .gallery-grid {
    grid-template-columns: repeat(5, 1fr);
  }
}
</style>