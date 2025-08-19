import { ref, computed } from 'vue';

const translations = {
  en: {
    nav: {
      home: 'Home',
      about: 'About Us',
      services: 'Services',
      projects: 'Projects',
      interiorProjects: 'Interior Projects',
      blog: 'Blog',
      contact: 'Contact Us',
    },
    common: {
      cta: 'Start Your Project Now'
    },
    about: {
      pageTitle: 'About Us',
      section1Title: 'What Feelgari Offers',
      section1Block1: 'With its executed designs and projects, Feelgari is considered the best interior design company in Dubai. In terms of efficiency and effectiveness, we have always been the best on the list of interior design companies in the UAE.',
      section1Block2: 'Feelgari is a full-service interior design company offering luxury interior design and home decoration services. Our services include interior design, architecture, landscaping, and fit-outs for both residential and commercial units.',
      section1Block3: 'Our team of respected interior designers and decorators has earned a reputation for transforming spaces into elegant, sophisticated environments.',
      section2Title: 'Why Choose Feelgari?',
      section2Block1: 'We believe that every client has a different taste and unique requirements. To support this, our team at Feelgari, an interior design company in Dubai, does its utmost to understand the client\'s ideas and add their creativity to make the client\'s dream a reality.',
      section2Block2: 'We work on each project individually from the beginning of its planning to its final stages with high professionalism and quality to achieve the best desired results.',
      detailsTitle: 'A leader in interior design, architectural design, and decoration in Dubai and Abu Dhabi.',
      detailsP1: 'Feelgari is a reputable and internationally recognized company and one of the most successful interior design companies in Dubai and Abu Dhabi.',
      detailsP2: 'The Feelgari Group is the perfect and integrated choice for all your interior design and fit-out needs.',
      detailsP3: 'Feelgari, an interior design company in Dubai, specializes in providing elegant and luxurious interior design services for both residential and commercial projects.',
    },
      banner: {
      companyName: 'Feelgari',
      subheading: 'We believe in luxury and provide the most deluxe interior design services in Dubai and Abu Dhabi.',
      designWorksTitle: 'Our Design Works',
      interiorProjectsTitle: 'Interior Design Projects',
      interiorProjectsDesc: 'Feelgari is considered the best interior design company in Dubai and across the UAE, thanks to its professionalism and creativity in delivering outstanding interior designs. We are proud to have received prestigious awards for our elegant and unique projects.',
      architecturalDesignsTitle: 'Architectural Designs',
      architecturalDesignsDesc: 'We are an award-winning architectural design firm in the UAE and Dubai. Our team of designers and architects delivers unique architectural design projects across the UAE, MENA, UK, USA, and Europe.',
      executedProjectsTitle: 'Our Executed Projects',
      luxuryVillasTitle: 'Luxury Villas & Palaces',
      luxuryVillasDesc: 'Our expertise in designing luxury villas and palaces places us at the forefront of design firms in the region. We focus on the finest details to create spaces that reflect luxury and sophistication.',
      commercialProjectsTitle: 'Innovative Commercial Projects',
      commercialProjectsDesc: 'We provide innovative design solutions for commercial projects, from hotels and restaurants to offices and retail shops, creating environments that contribute to our clients\' success.'
    },
   blog: {
      pageTitle: 'Blog',
      posts: {
        gardenIdeas: 'Some Great, Untold Garden Design Ideas',
        budgetTips: '8 Budget-Friendly Home Improvement Tips',
        colorOfMonth: 'Summer Florals: Color of the Month in Interior Design',
        bedroomComfort: '12 Untold Ways to Bring Comfort to Your Bedroom',
        simpleChanges: 'Simple Ways to Change Your Home\'s Interior Design',
        creativeIdeas: '10 Creative Design Ideas for Interior Decor Projects',
        luxuryRenovations: 'Luxury Renovations to Complete Before Q4',
        spacePsychology: 'The Psychology of Space: How Architecture Shapes Behavior',
      }
    },
 contact: {
      pageTitle: 'Contact Us',
      mainTitle: 'Our offices are open and happy to welcome you',
      introText: 'We believe in the power of collaboration and would love to talk to you about any and all aspects of design. Visit us at our headquarters in Dubai, Jumeirah Lake Towers, or contact us via the phone numbers and email below.',
      form: {
        fullName: '*Full Name',
        phone: '*Phone Number',
        email: '*Email Address',
        subject: '*Subject',
        message: 'Message Text',
        submit: 'Send Message'
      },
      officesTitle: 'Our Offices',
      officeDubai: 'Dubai',
      officeIstanbul: 'Istanbul',
      workHours: 'Working Hours: Monday to Friday 08:30 AM - 07:00 PM'
    },
     services: {
      mainTitle: 'Our Services',
      cards: {
        architectDesign: 'Best Architectural Designs',
        modernArchitectDesign: 'Modern Architectural Designs',
        towersDesign: 'Towers Design',
        residentialBuildingDesign: 'Residential Building Design',
        palaceArchitecturalDesign: 'Palace Architectural Designs',
        villasDesign: 'Exterior Designs for Palaces & Villas',
        commercialArchitectDesign: 'Commercial Architectural Designs',
        mallsDesign: 'Malls Design',
        banksDesign: 'Banks Design',
        commercialBuildings: 'Commercial Buildings',
        commercialTowers: 'Commercial Towers',
        hospitalityProjects: 'Hospitality Projects',
        interiorDesign: 'Interior Design',
        residentialInteriorDesign: 'Residential Interior Design',
        majlisDesign: 'Majlis Design',
      }
    },
    serviceDetails: {
      'architect-design': {
        title: 'Best Architectural Designs',
        image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/ubdccmyseq5nfpfglmv7',
        description: `...`,
        related: [
          { href: '#', image: '...', title: 'Modern Architectural Designs', description: '<p>...</p>' 
          
          }
        
        ]
       },
      },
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
    },
   interiorProjects: {
      pageTitle: 'Interior Design Projects',
      mainTitle: 'Company Works',
      subtitle: 'Interior Design Projects',
      cities: {
        all: 'All',
        riyadh: 'Riyadh',
        jeddah: 'Jeddah',
        dammam: 'Dammam',
        makkah: 'Makkah',
        madinah: 'Madinah',
      },
      projects: {
        riyadhPalace: 'Modern Palace Design in Riyadh Combining Authenticity and Modernity',
        jeddahApartment: 'Luxury Apartment Design Project with a Sea View in Jeddah',
        dammamOffice: 'Elegant Commercial Office Design in Dammam',
        riyadhMajlis: 'Luxury Men\'s Majlis Decor in Najdi Style in Riyadh',
        makkahHotel: 'Interior Design for a 5-Star Hotel Near the Holy Mosque in Makkah',
        jeddahVilla: 'Modern Villa with Luxury Finishes in Jeddah',
        madinahMosque: 'Interior Design for a Mosque with Modern Islamic Design in Madinah',
        riyadhRestaurant: 'Luxury Restaurant Design Project in Riyadh',
      }
    },
       footer: {
      servicesTitle: 'Services',
      servicesItems: [
        'Residential Interior Design',
        'Palaces Designs',
        'Salon Interior Design',
        'Luxury Penthouses Design',
        'Luxury Villas Interior Consultants',
        'Best Hotel Interior Design',
        'Architectural Residential Designs',
      ],
      quickLinksTitle: 'Quick Links',
      quickLinksItems: {
        about: 'About Us',
        group: 'Our Group',
        team: 'Our Team',
        careers: 'Careers',
        contact: 'Contact Us',
        blog: 'Blog',
      },
      socialTitle: 'Stay Social @feelgari',
      contactUAE: 'From UAE: 800 (2542372)',
      contactInt: 'International: +971 52 811 1106',
      socialPlatforms: 'Facebook | Twitter | LinkedIn<br>Instagram | Snapchat | YouTube'
    }
  
  },
ar: {
  nav: {
    home: 'الرئيسية',
    about: 'من نحن',
    services: 'خدماتنا',
    projects: 'مشاريعنا',
    interiorProjects: 'مشاريع التصميم الداخلي',
    blog: 'المدونة',
    contact: 'تواصل معنا',
  },
  common: {
    cta: 'ابدأ مشروعك الآن'
  },
  about: {
    pageTitle: 'من نحن',
    section1Title: 'ماذا تقدم فيلجر؟',
    section1Block1: 'بفضل التصاميم والمشاريع المنفذة، تُعد فيلجر أفضل شركة تصميم داخلي في دبي، حيث نقدم الكفاءة والفعالية ضمن قائمة الشركات الرائدة في الإمارات.',
    section1Block2: 'فيلجر هي شركة متكاملة تقدم خدمات التصميم الداخلي الفاخر والديكور المنزلي، بما يشمل التصميم الداخلي، الهندسة المعمارية، تنسيق الحدائق، وتنفيذ الأعمال للمساحات السكنية والتجارية.',
    section1Block3: 'فريقنا من المصممين والديكور المرموقين اكتسب سمعة طيبة في تحويل المساحات إلى بيئات راقية وأنيقة.',
    section2Title: 'لماذا تختار فيلجر؟',
    section2Block1: 'نؤمن بأن لكل عميل ذوقه الخاص ومتطلباته الفريدة، ومن هذا المنطلق يسعى فريق فيلجر بكل جدية لفهم أفكار العميل وإضافة لمسته الإبداعية لتحقيق حلمه.',
    section2Block2: 'نقوم بتنفيذ كل مشروع بشكل فردي من مرحلة التخطيط وحتى الإنجاز، باحترافية عالية وجودة متميزة لتحقيق أفضل النتائج.',
    detailsTitle: 'روّاد في التصميم الداخلي والمعماري والديكور في دبي وأبو ظبي',
    detailsP1: 'فيلجر شركة مرموقة ومعترف بها دوليًا، وتُعد من أنجح شركات التصميم الداخلي في دبي وأبو ظبي.',
    detailsP2: 'مجموعة فيلجر هي الخيار المثالي والمتكامل لجميع احتياجات التصميم الداخلي والتنفيذ.',
    detailsP3: 'تتخصص فيلجر في تقديم تصاميم داخلية أنيقة وفاخرة للمشاريع السكنية والتجارية.'
  },
  banner: {
    companyName: 'فيلجر',
    subheading: 'نؤمن بالرفاهية ونقدم أرقى خدمات التصميم الداخلي في دبي وأبو ظبي',
    designWorksTitle: 'أعمالنا في التصميم',
    interiorProjectsTitle: 'مشاريع التصميم الداخلي',
    interiorProjectsDesc: 'تُعد فيلجر أفضل شركة تصميم داخلي في دبي والإمارات بفضل احترافيتها وإبداعها في تقديم تصاميم داخلية استثنائية. نحن فخورون بحصولنا على جوائز مرموقة لمشاريعنا الأنيقة والمميزة.',
    architecturalDesignsTitle: 'تصاميمنا المعمارية',
    architecturalDesignsDesc: 'نحن شركة حائزة على جوائز في التصميم المعماري في دبي والإمارات. يقدم فريقنا من المصممين والمهندسين المعماريين مشاريع فريدة في الإمارات، الشرق الأوسط، المملكة المتحدة، الولايات المتحدة الأمريكية، وأوروبا.',
    executedProjectsTitle: 'مشاريعنا المنفذة',
    luxuryVillasTitle: 'الفلل والقصور الفاخرة',
    luxuryVillasDesc: 'خبرتنا في تصميم الفلل والقصور الفاخرة تجعلنا في طليعة شركات التصميم في المنطقة. نركز على أدق التفاصيل لإنشاء مساحات تعكس الفخامة والرقي.',
    commercialProjectsTitle: 'مشاريع تجارية مبتكرة',
    commercialProjectsDesc: 'نقدم حلولًا تصميمية مبتكرة للمشاريع التجارية، من الفنادق والمطاعم إلى المكاتب والمتاجر، لنصنع بيئات تساهم في نجاح عملائنا.'
  },
  blog: {
    pageTitle: 'المدونة',
    posts: {
      gardenIdeas: 'أفكار مبتكرة وغير مطروقة لتصميم الحدائق',
      budgetTips: '٨ نصائح لتحسين المنزل بميزانية محدودة',
      colorOfMonth: 'زهور الصيف: لون الشهر في التصميم الداخلي',
      bedroomComfort: '١٢ طريقة مبتكرة لتحقيق الراحة في غرفة النوم',
      simpleChanges: 'طرق بسيطة لتجديد التصميم الداخلي لمنزلك',
      creativeIdeas: '١٠ أفكار مبتكرة لديكور المشاريع الداخلية',
      luxuryRenovations: 'تجديدات فاخرة يجب إكمالها قبل الربع الرابع',
      spacePsychology: 'سيكولوجية المكان: كيف تؤثر العمارة على السلوك'
    }
  },
  contact: {
    pageTitle: 'تواصل معنا',
    mainTitle: 'مكاتبنا مفتوحة وسعداء باستقبالكم',
    introText: 'نؤمن بقوة التعاون ونتطلع للحديث معكم حول كافة جوانب التصميم. زورونا في مقرنا بدبي، أبراج بحيرات جميرا، أو تواصلوا معنا عبر الأرقام والبريد الإلكتروني أدناه.',
    form: {
      fullName: '*الاسم الكامل',
      phone: '*رقم الهاتف',
      email: '*البريد الإلكتروني',
      subject: '*الموضوع',
      message: 'نص الرسالة',
      submit: 'إرسال الرسالة'
    },
    officesTitle: 'مكاتبنا',
    officeDubai: 'دبي',
    officeIstanbul: 'إسطنبول',
    workHours: 'ساعات العمل: من الإثنين إلى الجمعة من ٨:٣٠ صباحًا إلى ٧:٠٠ مساءً'
  },
  services: {
    mainTitle: 'خدماتنا',
    cards: {
      architectDesign: 'أفضل التصاميم المعمارية',
      modernArchitectDesign: 'تصاميم معمارية حديثة',
      towersDesign: 'تصميم الأبراج',
      residentialBuildingDesign: 'تصميم المباني السكنية',
      palaceArchitecturalDesign: 'تصاميم القصور المعمارية',
      villasDesign: 'تصاميم خارجية للقصور والفلل',
      commercialArchitectDesign: 'تصاميم معمارية تجارية',
      mallsDesign: 'تصميم المولات',
      banksDesign: 'تصميم البنوك',
      commercialBuildings: 'المباني التجارية',
      commercialTowers: 'الأبراج التجارية',
      hospitalityProjects: 'مشاريع الضيافة',
      interiorDesign: 'التصميم الداخلي',
      residentialInteriorDesign: 'تصميم داخلي سكني',
      majlisDesign: 'تصميم المجالس'
    }
  },
  serviceDetails: {
    'architect-design': {
      title: 'أفضل التصاميم المعمارية',
      image: 'https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/ubdccmyseq5nfpfglmv7',
      description: '...',
      related: [
        { href: '#', image: '...', title: 'تصاميم معمارية حديثة', description: '<p>...</p>' }
      ]
    }
  },
  fitoutProjects: {
    pageTitle: 'مشاريع التنفيذ الداخلي والخارجي',
    projects: {
      luxuryVillaDubai: 'فيلا فاخرة بتصميم داخلي وخارجي معاصر في دبي',
      dubaiVillaFitout: 'تنفيذ شامل لتصميم داخلي وخارجي لفيلا في دبي',
      elegantApartmentDubai: 'تصميم داخلي لشقة فاخرة في دبي بواسطة فيلجر',
      gentsSalonDubai: 'تصميم داخلي فاخر لصالون رجالي في دبي',
      villaModernStyle: 'إبداع معماري: تصميم فيلا بأسلوب حديث في دبي',
      restaurantDubai: 'مشروع مطعم فاخر في قلب دبي مول',
      romanPalace: 'مشروع قصر بتصميم روماني في الممزر، دبي',
      smartHomeBluewaters: 'تصميم وتنفيذ شقة منزل ذكي في بلو ووترز، دبي'
    }
  },
  interiorProjects: {
    pageTitle: 'مشاريع التصميم الداخلي',
    mainTitle: 'أعمال الشركة',
    subtitle: 'مشاريع التصميم الداخلي',
    cities: {
      all: 'الكل',
      riyadh: 'الرياض',
      jeddah: 'جدة',
      dammam: 'الدمام',
      makkah: 'مكة',
      madinah: 'المدينة'
    },
    projects: {
      riyadhPalace: 'تصميم قصر حديث في الرياض يجمع بين الأصالة والحداثة',
      jeddahApartment: 'مشروع تصميم شقة فاخرة بإطلالة بحرية في جدة',
      dammamOffice: 'تصميم مكتب تجاري أنيق في الدمام',
      riyadhMajlis: 'ديكور مجلس رجالي فاخر بالطابع النجدي في الرياض',
      makkahHotel: 'تصميم داخلي لفندق خمس نجوم قرب المسجد الحرام في مكة',
      jeddahVilla: 'فيلا حديثة بلمسات فاخرة في جدة',
      madinahMosque: 'تصميم داخلي لمسجد بطراز إسلامي عصري في المدينة',
      riyadhRestaurant: 'مشروع تصميم مطعم فاخر في الرياض'
    },
  },
}
};

// 2. Language state management
const lang = ref('ar'); // Default language is Arabic

// 3. Composable function to provide translations
export function useTranslations() {
  const setLanguage = (newLang) => {
    lang.value = newLang;
    // Set the dir attribute on the <html> element for CSS styling
    document.documentElement.lang = newLang;
    document.documentElement.dir = newLang === 'ar' ? 'rtl' : 'ltr';
  };

  const t = computed(() => translations[lang.value]);

  return { lang, setLanguage, t };
}