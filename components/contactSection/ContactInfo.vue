<template>
  <div class="contact-info">
    <h3 class="form-title">{{ $t('TITLES.contactInfo') }}</h3>
    <div class="info-box">
      <div class="icon-container">
        <i class="fa-solid fa-phone icon"></i>
      </div>
      <p class="info-copy phone-number"><a :href="`tel:${ formInfo.phone}`">{{ formInfo.phone }}</a></p>
    </div>
    <div class="info-box">
      <div class="icon-container">
        <i class="fa-solid fa-envelope icon"></i>
      </div>
      <p class="info-copy"><a :href="`mailto:${formInfo.email}`">{{ formInfo.email }}</a>​</p>
    </div>
    <div class="info-box">
      <div class="icon-container">
        <i class="fa-solid fa-location-dot icon"></i>
      </div>
      <p class="info-copy">
        {{ formInfo.address }}
      </p>
    </div>
  </div>
</template>

<script setup>
  defineProps({
    formInfo: {
      type: Object,
      required: true
    }
  })
</script>

<style>

</style>