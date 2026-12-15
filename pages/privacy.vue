<template>
  <LegalPage
    :title="content.title"
    :subtitle="content.subtitle"
    :lastUpdated="content.lastUpdated"
    :intro="content.intro"
    :sections="content.sections"
    iconClass="fa-solid fa-shield-halved"
    :backLabel="$t('NAV.home')"
    otherPagePath="/terms"
    :otherPageLabel="$t('TITLES.terms')"
  />
</template>

<script setup>
  const { locale, t } = useI18n();

  useHead({
    title: () => `${t('TITLES.privacy')} | ${t('APP_NAME')}`,
  });

  const content = computed(() => {
    const isAr = locale.value === 'ar';
    return isAr
      ? {
          title: 'سياسة الخصوصية',
          subtitle: 'حماية بياناتك أولويتنا',
          lastUpdated: 'آخر تحديث: ديسمبر 2026',
          intro:
            'نحن في تطبيق صالون نحترم خصوصيتك ونلتزم بحماية بياناتك الشخصية. توضح هذه السياسة كيفية جمع المعلومات واستخدامها وحمايتها عند استخدامك لموقعنا أو تطبيقنا.',
          sections: [
            {
              heading: 'المعلومات التي نجمعها',
              body: 'نقوم بجمع المعلومات التي تقدمها لنا طواعية عند الحجز أو التواصل معنا، مثل الاسم، رقم الجوال، البريد الإلكتروني، وتفاصيل المواعيد والخدمات المختارة.',
            },
            {
              heading: 'كيفية استخدام المعلومات',
              body: 'نستخدم بياناتك لتأكيد حجوزاتك في الصالونات، تحسين جودة الخدمة، الرد على استفساراتك، وإرسال إشعارات وتحديثات مهمة تتعلق بمواعيدك.',
            },
            {
              heading: 'حماية البيانات ومشاركتها',
              body: 'نطبق معايير أمان وتشفير حديثة لحماية معلوماتك من الوصول غير المصرح به. لا نقوم ببيع بياناتك لأي طرف ثالث، وتُشارك فقط مع الصالون الذي اخترته لإتمام الحجز.',
            },
            {
              heading: 'حقوقك والتواصل معنا',
              body: 'يحق لك طلب الاطلاع على بياناتك الشخصية أو تعديلها أو حذفها في أي وقت من خلال التواصل مع فريق الدعم عبر البريد الإلكتروني أو واتساب.',
            },
          ],
        }
      : {
          title: 'Privacy Policy',
          subtitle: 'Your Data Protection Comes First',
          lastUpdated: 'Last updated: December 2026',
          intro:
            'At Salon, we respect your privacy and are committed to safeguarding your personal information. This policy explains how we collect, use, and protect your data when you use our website or mobile application.',
          sections: [
            {
              heading: 'Information We Collect',
              body: 'We collect information you voluntarily provide when booking an appointment or contacting us, such as your name, phone number, email address, and selected service preferences.',
            },
            {
              heading: 'How We Use Your Information',
              body: 'Your information is used to confirm salon bookings, improve our services, respond to your inquiries, and send essential updates regarding your appointments.',
            },
            {
              heading: 'Data Security & Sharing',
              body: 'We apply modern security and encryption standards to protect your data from unauthorized access. We never sell your personal information and only share booking details with your chosen salon.',
            },
            {
              heading: 'Your Rights & Contact',
              body: 'You may request access to, correction of, or deletion of your personal data at any time by reaching out to our support team via email or WhatsApp.',
            },
          ],
        };
  });
</script>
