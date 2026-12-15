<template>
  <section class="contact-us" id="contact">
    <div class="container">
      <div class="section-title--container" data-aos="fade-up">
        <h2 class="section-title">{{ $t('TITLES.contact') }}</h2>
      </div>
      <div class="content-container row">
        <ContactInfo class="col-lg-6" :formInfo="contactData.form_info" data-aos="fade-up" data-aos-delay="100" />
        <ContactForm class="col-lg-6 contact" data-aos="fade-up" data-aos-delay="200" />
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