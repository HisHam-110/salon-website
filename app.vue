<template>
  <div class="salon-app-wrapper">
    <NuxtPage :landing="landing" :contacts="contacts" />
    <FooterWrapper :footerData="contacts" />
    <FloatingActions
      :whatsappNumber="contacts?.footer?.socials?.whatsapp || contacts?.form_info?.phone"
    />
  </div>
</template>

<script setup>
  const { t, locale } = useI18n();

  useSeoMeta({
    title: () => t('SEO.title'),
    description: () => t('SEO.description'),
    image: () => '/media/images/hero.jpg',
    ogTitle: () => t('SEO.title'),
    ogDescription: () => t('SEO.description'),
    ogImage: () => '/media/images/hero.jpg',
    twitterTitle: () => t('SEO.title'),
    twitterDescription: () => t('SEO.description'),
    twitterImage: () => '/media/images/hero.jpg',
    keywords: () => t('SEO.keywords'),
  });

  useHead({
    titleTemplate: () => t('APP_NAME'),
    htmlAttrs: {
      lang: () => locale.value,
      dir: () => (locale.value === 'ar' ? 'rtl' : 'ltr'),
    },
  });

  const fallback = computed(() => useSalonFallbackData(locale.value));

  // Fetching landing page data with graceful fallback when remote API is unavailable
  const { data: pageData } = await useLocalizedAsyncData(
    'getLandingPageData',
    async ({ $axiosRequest }) => {
      try {
        const [landingRes, contactsRes] = await Promise.all([
          $axiosRequest.get('landing', { timeout: 3500 }),
          $axiosRequest.get('contacts', { timeout: 3500 }),
        ]);
        const apiLanding = landingRes?.data?.data;
        const apiContacts = contactsRes?.data?.data;
        if (apiLanding && apiContacts) {
          return {
            landing: apiLanding,
            contacts: apiContacts,
          };
        }
      } catch {
        // Fallback to local data when remote API is unreachable
      }
      return useSalonFallbackData(locale.value);
    }
  );

  const landing = computed(() => pageData.value?.landing || fallback.value.landing);
  const contacts = computed(() => pageData.value?.contacts || fallback.value.contacts);
</script>
