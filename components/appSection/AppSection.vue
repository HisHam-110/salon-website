<template>
  <section class="app" id="application">
    <div class="container">
      <div class="row content-container">
        <div class="col-lg-6 col-md-12" data-aos="fade-up" data-aos-duration="900">
          <PhoneCarousel />
        </div>

        <div
          class="col-lg-6 col-md-12 content-box"
          data-aos="fade-up"
          data-aos-duration="900"
          data-aos-delay="150"
        >
          <h3 class="box-title">
            <BrandText :text="appData?.title" />
          </h3>
          <p class="box-copy">
            {{ appData?.desc }}
          </p>
          <div class="app-btns">
            <a
              href="https://play.google.com/store/apps/details?id=com.spiderte8.salon"
              target="_blank"
              rel="noopener noreferrer"
              class="app-link"
            >
              <img src="/media/images/google_play.png" alt="Google Play Icon" />
            </a>
            <a
              href="https://apps.apple.com/us/app/salon-%D8%B5%D8%A7%D9%84%D9%88%D9%86/id6450271778"
              target="_blank"
              rel="noopener noreferrer"
              class="app-link"
            >
              <img src="/media/images/app_store.png" alt="App Store Icon" />
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
  defineProps({
    appData: {
      type: Object,
      required: true,
    },
  });
</script>
