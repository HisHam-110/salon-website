<template>
  <div class="landing-section container">
    <div class="content col-md-6 col-sm-12">
      <p class="subtitle">
        <i class="fa-solid fa-scissors"></i>
        <span>{{ heroData.title }}</span>
      </p>
      <h1 class="heading">{{ heroData.desc }}</h1>
      <div class="app-btns">
        <a href="https://play.google.com/store/apps/details?id=com.spiderte8.salon" class="app-link">
          <img src="/media/images/google_play.png" alt="Google Play App" />
        </a>
        <a href="https://apps.apple.com/us/app/salon-%D8%B5%D8%A7%D9%84%D9%88%D9%86/id6450271778" class="app-link">
          <img src="/media/images/app_store.png" alt="App Store App" />
        </a>
      </div>
    </div>
    <div class="content-image col-md-6 col-sm-12">
      <img :src="heroData.img" alt="Salon App" />
    </div>
  </div>
</template>

<script setup>
  defineProps({
    heroData: Object,
  });
</script>

<style>

</style>