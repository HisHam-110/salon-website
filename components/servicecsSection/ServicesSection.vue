<template>
  <section class="services" id="services">
    <div class="container">
      <div class="section-title--container">
        <h2 class="section-title">{{$t('TITLES.services')}}</h2>
      </div>
      <BaseSwiper :options="servicesSwiperOptions">
        <SwiperSlide v-for="service in servicesData" :key="service.id" class="item">
          <div class="service-image">
            <img :src="service.img" :alt="service.title" />
          </div>
          <div class="service-content">
            <h3 class="service-title">{{ service.title }}</h3>
            <p class="service-copy">
              {{ service.description }}
            </p>
          </div>
        </SwiperSlide>
      </BaseSwiper>
    </div>
  </section>
</template>

<script setup>
  defineProps({
    servicesData:{
      type: Object,
      required: true
    },
  });

  const servicesSwiperOptions ={
    grabCursor: true,
    speed: 1000,
    loop: true,
    autoplay: {
      delay: 2000,
      disableOnInteraction: false,
    },
    spaceBetween: 12,
    slidesPerView: 1,
    breakpoints: {
      320: {
        slidesPerView: 1,
      },
      576: {
        slidesPerView: 2,
      },
      991: {
        slidesPerView: 3,
      },
    },
  }
</script>

<style>

</style>