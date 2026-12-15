<template>
  <LegalPage
    :title="content.title"
    :subtitle="content.subtitle"
    :lastUpdated="content.lastUpdated"
    :intro="content.intro"
    :sections="content.sections"
    iconClass="fa-solid fa-file-contract"
    :backLabel="$t('NAV.home')"
    otherPagePath="/privacy"
    :otherPageLabel="$t('TITLES.privacy')"
  />
</template>

<script setup>
  const { locale, t } = useI18n();

  useHead({
    title: () => `${t('TITLES.terms')} | ${t('APP_NAME')}`,
  });

  const content = computed(() => {
    const isAr = locale.value === 'ar';
    return isAr
      ? {
          title: 'الشروط والأحكام',
          subtitle: 'شروط استخدام منصة صالون',
          lastUpdated: 'آخر تحديث: ديسمبر 2026',
          intro:
            'باستخدامك لموقع أو تطبيق صالون، فإنك توافق على الالتزام بهذه الشروط والأحكام. يرجى قراءتها بعناية قبل إجراء أي حجز.',
          sections: [
            {
              heading: 'استخدام المنصة والحجوزات',
              body: 'تتيح لك منصة صالون استعراض الصالونات والخدمات المتاحة وحجز المواعيد إلكترونياً. يلتزم المستخدم بإدخال بيانات صحيحة ودقيقة عند إتمام الحجز.',
            },
            {
              heading: 'سياسة الإلغاء وتعديل المواعيد',
              body: 'يمكنك تعديل أو إلغاء موعدك قبل الموعد المحدد بوقت كافٍ وفقاً لسياسة الصالون المختار. قد يترتب على التأخر أو عدم الحضور إلغاء الحجز تلقائياً.',
            },
            {
              heading: 'الأسعار والدفع',
              body: 'تُعرض أسعار الخدمات بوضوح داخل التطبيق قبل تأكيد الحجز، وقد تختلف حسب الباقة أو الخدمات الإضافية المختارة داخل الصالون.',
            },
            {
              heading: 'الملكية الفكرية والتعديلات',
              body: 'جميع العلامات التجارية والتصاميم والمحتوى المعروض على المنصة مملوكة لتطبيق صالون. نحتفظ بالحق في تحديث هذه الشروط عند الحاجة مع إشعار المستخدمين بذلك.',
            },
          ],
        }
      : {
          title: 'Terms & Conditions',
          subtitle: 'Salon Platform Terms of Use',
          lastUpdated: 'Last updated: December 2026',
          intro:
            'By accessing or using the Salon website or mobile application, you agree to be bound by these Terms & Conditions. Please read them carefully before making a booking.',
          sections: [
            {
              heading: 'Platform Use & Bookings',
              body: 'Salon enables you to browse salons, compare services, and book appointments online. Users agree to provide accurate and up-to-date information when completing any reservation.',
            },
            {
              heading: 'Cancellation & Rescheduling Policy',
              body: 'You may reschedule or cancel your appointment in advance in accordance with the selected salon’s policy. Late arrivals or no-shows may result in automatic cancellation.',
            },
            {
              heading: 'Pricing & Payments',
              body: 'Service prices are clearly displayed in the app prior to booking confirmation and may vary based on selected packages or additional in-salon treatments.',
            },
            {
              heading: 'Intellectual Property & Updates',
              body: 'All trademarks, designs, and content displayed on the platform belong to Salon. We reserve the right to update these terms when necessary and notify users accordingly.',
            },
          ],
        };
  });
</script>
