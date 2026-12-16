export function useSalonFallbackData(locale = 'ar') {
  const isAr = locale === 'ar';

  return {
    landing: {
      hero: {
        title: isAr
          ? 'احجز موعدك في أفضل صالونات التجميل والعناية'
          : 'Book Your Appointment at Top Beauty & Grooming Salons',
        desc: isAr
          ? 'تطبيق صالون يجمع لك أرقى خدمات العناية بالشعر والبشرة والمكياج والحلاقة للرجال والنساء في مكان واحد وبضغطة زر.'
          : 'Salon App brings together the finest hair, skincare, makeup, and grooming services for both men and women in one place with a single tap.',
        img: '/media/images/hero.jpg',
      },
      service: [
        {
          id: 1,
          title: isAr ? 'تصفيف وقص الشعر' : 'Haircut & Styling',
          description: isAr
            ? 'أحدث قصات الشعر والتصفيف الاحترافي بأيدي أمهر الخبراء للرجال والنساء.'
            : 'Modern haircuts and professional styling crafted by top specialists for men and women.',
          img: '/media/images/services/haircut.jpg',
        },
        {
          id: 2,
          title: isAr ? 'المكياج والتجميل' : 'Makeup & Beauty',
          description: isAr
            ? 'إطلالات مكياج ساحرة للمناسبات والسهرات باستخدام أرقى المستحضرات العالمية.'
            : 'Glamorous makeup looks for special occasions using premium international cosmetics.',
          img: '/media/images/services/makeup.jpg',
        },
        {
          id: 3,
          title: isAr ? 'العناية بالبشرة' : 'Skincare & Facial',
          description: isAr
            ? 'جلسات تنظيف عميق ونضارة للبشرة تمنحك إشراقة صحية وحيوية فائقة.'
            : 'Deep cleansing and rejuvenating facial treatments for healthy, radiant skin.',
          img: '/media/images/services/skincare.jpg',
        },
        {
          id: 4,
          title: isAr ? 'العناية بالأظافر' : 'Manicure & Pedicure',
          description: isAr
            ? 'خدمات مانيكير وباديكير متكاملة مع أحدث ألوان وتصاميم طلاء الأظافر.'
            : 'Complete manicure and pedicure care with the latest nail polish trends and designs.',
          img: '/media/images/services/nails.jpg',
        },
        {
          id: 5,
          title: isAr ? 'حلاقة وعناية بالذقن' : "Men's Grooming & Beard",
          description: isAr
            ? 'تجربة حلاقة راقية وتحديد الذقن بأسلوب عصري واهتمام بأدق التفاصيل.'
            : 'Refined barbering and modern beard styling with meticulous attention to detail.',
          img: '/media/images/services/grooming.jpg',
        },
        {
          id: 6,
          title: isAr ? 'السبا والاسترخاء' : 'Spa & Relaxation',
          description: isAr
            ? 'جلسات مساج وسبا فاخرة لتجديد الطاقة والتخلص من التوتر والضغوط.'
            : 'Luxury massage and spa sessions to renew your energy and melt away stress.',
          img: '/media/images/services/spa.jpg',
        },
      ],
      app: {
        title: isAr
          ? 'حمل تطبيق صالون الآن واستمتع بتجربة حجز سلسة'
          : 'Download Salon App Now for a Seamless Booking Experience',
        desc: isAr
          ? 'تصفح أقرب الصالونات إليك، قارن الأسعار والتقييمات، واختر الوقت المناسب لك بكل سهولة. متوفر الآن على متجر جوجل بلاي وأبل ستور.'
          : 'Browse nearby salons, compare prices and reviews, and book your preferred time effortlessly. Available now on Google Play and App Store.',
        img: '/media/images/app-screens/screen-3.png',
        images: [
          '/media/images/app-screens/screen-1.png',
          '/media/images/app-screens/screen-2.png',
          '/media/images/app-screens/screen-3.png',
          '/media/images/app-screens/screen-4.png',
          '/media/images/app-screens/screen-5.png',
        ],
      },
    },
    contacts: {
      logo: {
        img: '/media/images/logo.png',
      },
      form_info: {
        phone: '+966500000000',
        email: 'info@salon-app.com',
        address: isAr
          ? 'الرياض، المملكة العربية السعودية'
          : 'Riyadh, Saudi Arabia',
      },
      footer: {
        pages: {
          terms: '/terms',
          privacy: '/privacy',
        },
        socials: {
          facebook: 'https://facebook.com',
          twitter: 'https://twitter.com',
          instagram: 'https://instagram.com',
          whatsapp: '966500000000',
        },
      },
    },
  };
}
