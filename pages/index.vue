<template>
  <div>
    <HeaderWrapper :headerData="landing" />
    <main class="container">
      <ServicesSection :servicesData="landing.service" />
      <AppSection :appData="landing.app" />
      <ContactWrapper :contactData="contacts" />
    </main>
  </div>
</template>

<script setup>
  defineProps({
    landing: {
      type: Object,
      required: true,
    },
    contacts: {
      type: Object,
      required: true,
    },
  });
</script>
