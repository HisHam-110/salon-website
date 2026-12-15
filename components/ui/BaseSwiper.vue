<!-- components/BaseSwiper.vue -->
<template>
  <ClientOnly>
    <Swiper
      :modules="swiperModules"
      v-bind="options"
      :dir="$i18n.locale === 'ar' ? 'rtl' : 'ltr'">
      <slot></slot>
    </Swiper>
  </ClientOnly>
</template>

<script setup>
  import { Navigation, Pagination, Autoplay } from 'swiper/modules';
  defineProps({
    options: {
      type: Object,
      default: () => ({}),
    },
  });

  const swiperModules = [Navigation, Pagination, Autoplay];
</script>
