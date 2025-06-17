<template>
  <div>
    <HeaderWrapper :headerData="landing" />
    <main class="container">
      <ServicesSection :servicesData="landing.service" />
      <AppSection :appData="landing.app" />
      <ContactWrapper :contactData="contacts" />
    </main>
    <FooterWrapper :footerData="contacts" />
  </div>
</template>

<script setup>
  const { t } = useI18n();
  
  useSeoMeta({
    title: () => t('SEO.title'),
    description: () => t('SEO.description'),
    image: () => "",
    ogTitle: () => t('SEO.title'),
    ogDescription: () => t('SEO.description'),
    ogImage: () => "",
    twitterTitle: () => t('SEO.title'),
    twitterDescription: () => t('SEO.description'),
    twitterImage: () => "",
    keywords: () => t('SEO.keywords'),
  });
  
  useHead({
    titleTemplate: () => t('APP_NAME'),
  });

  // Fetching landing page data
  const { data: pageData } = await useLocalizedAsyncData('getLandingPageData',
    async ({ $axiosRequest }) => {
        const [landingRes, contactsRes] = await Promise.all([
        $axiosRequest.get('landing'),
        $axiosRequest.get('contacts')
      ])
      return {
        landing: landingRes.data.data,
        contacts: contactsRes.data.data
      }
    }, {
      lazy: true
    }
  )
  const {landing, contacts} = pageData.value
</script>
