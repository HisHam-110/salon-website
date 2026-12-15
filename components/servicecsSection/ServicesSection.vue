<template>
  <section class="services" id="services">
    <div class="container">
      <div class="section-title--container" data-aos="fade-up">
        <h2 class="section-title">{{ $t('TITLES.services') }}</h2>
      </div>

      <div class="services-search-bar" data-aos="fade-up" data-aos-delay="100">
        <div class="search-input-wrapper">
          <i class="fa-solid fa-magnifying-glass search-icon" aria-hidden="true"></i>
          <input
            v-model.trim="searchQuery"
            type="search"
            class="search-input"
            :placeholder="$t('SEARCH.placeholder')"
            :aria-label="$t('SEARCH.placeholder')"
          />
          <button
            v-if="searchQuery"
            type="button"
            class="clear-search-btn"
            aria-label="Clear search"
            @click="searchQuery = ''"
          >
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>
      </div>

      <div v-if="filteredServices.length > 0" data-aos="fade-up" data-aos-delay="150">
        <BaseSwiper :key="swiperKey" :options="swiperOptions">
          <SwiperSlide v-for="service in filteredServices" :key="service.id" class="item">
            <div class="service-card">
              <div class="service-image">
                <img :src="service.img" :alt="service.title" loading="lazy" />
              </div>
              <div class="service-content">
                <h3 class="service-title">{{ service.title }}</h3>
                <p class="service-copy">
                  {{ service.description }}
                </p>
              </div>
            </div>
          </SwiperSlide>
        </BaseSwiper>
      </div>

      <div v-else class="no-results-box" data-aos="fade-up">
        <i class="fa-solid fa-magnifying-glass"></i>
        <p>{{ $t('SEARCH.noResults') }}</p>
        <button type="button" class="btn reset-btn" @click="searchQuery = ''">
          {{ $t('SEARCH.reset') }}
        </button>
      </div>
    </div>
  </section>
</template>

<script setup>
  const props = defineProps({
    servicesData: {
      type: Array,
      required: true,
    },
  });

  const searchQuery = ref('');

  const filteredServices = computed(() => {
    const q = searchQuery.value.toLowerCase();
    if (!q) return props.servicesData;
    return props.servicesData.filter((service) => {
      const title = String(service.title || '').toLowerCase();
      const desc = String(service.description || '').toLowerCase();
      return title.includes(q) || desc.includes(q);
    });
  });

  const swiperKey = computed(() => `${searchQuery.value}-${filteredServices.value.length}`);

  const swiperOptions = computed(() => ({
    grabCursor: true,
    speed: 900,
    loop: filteredServices.value.length > 3,
    autoplay:
      filteredServices.value.length > 1
        ? {
            delay: 2800,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }
        : false,
    spaceBetween: 20,
    slidesPerView: 1,
    breakpoints: {
      320: {
        slidesPerView: 1,
      },
      576: {
        slidesPerView: Math.min(2, filteredServices.value.length),
      },
      992: {
        slidesPerView: Math.min(3, filteredServices.value.length),
      },
    },
  }));
</script>
