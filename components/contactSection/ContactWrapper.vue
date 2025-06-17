<template>
  <section class="contact-us" id="contact">
    <div class="container">
      <div class="section-title--container">
        <h2 class="section-title">{{ $t('TITLES.contact') }}</h2>
      </div>
      <div class="content-container row">
        <ContactInfo class="col-lg-6" :formInfo="contactData.form_info" />
        <ContactForm class="col-lg-6 contact" />
      </div>
    </div>
  </section>
</template>

<script setup>
  defineProps({
    contactData: {
      type: Object,
      required: true
    }
  });
</script>

<style>

</style>