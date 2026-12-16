<template>
  <div class="phone-showcase" :class="{ 'with-decorations': showDecorations }">
    <div v-if="showDecorations" class="deco-badge deco-scissors" aria-hidden="true">
      <i class="fa-solid fa-scissors"></i>
    </div>
    <div v-if="showDecorations" class="deco-badge deco-sparkles" aria-hidden="true">
      <i class="fa-solid fa-wand-magic-sparkles"></i>
    </div>
    <div v-if="showDecorations" class="deco-badge deco-spa" aria-hidden="true">
      <i class="fa-solid fa-spa"></i>
    </div>
    <div v-if="showDecorations" class="deco-badge deco-calendar" aria-hidden="true">
      <i class="fa-regular fa-calendar-check"></i>
    </div>

    <div class="phone-mockup-frame">
      <span class="phone-side-btn btn-vol-up" aria-hidden="true"></span>
      <span class="phone-side-btn btn-vol-down" aria-hidden="true"></span>
      <span class="phone-side-btn btn-power" aria-hidden="true"></span>

      <div class="phone-screen">
        <div class="phone-notch" aria-hidden="true">
          <span class="notch-camera"></span>
        </div>

        <BaseSwiper :options="appSwiperOptions" class="phone-swiper">
          <SwiperSlide v-for="(screen, idx) in appScreens" :key="screen.src">
            <div class="app-screenshot-slide">
              <img
                :src="screen.src"
                :alt="isAr ? screen.altAr : screen.altEn"
                class="app-screenshot-img"
                :loading="idx === 0 ? 'eager' : 'lazy'"
              />
            </div>
          </SwiperSlide>
        </BaseSwiper>

        <div class="phone-home-bar" aria-hidden="true"></div>
      </div>
    </div>
  </div>
</template>

<script setup>
  defineProps({
    showDecorations: {
      type: Boolean,
      default: false,
    },
  });

  const { locale } = useI18n();
  const isAr = computed(() => locale.value === 'ar');

  const appScreens = [
    {
      src: '/media/images/app-screens/screen-3.png',
      altAr: 'الشاشة الرئيسية لتطبيق صالون وحجز الخدمات',
      altEn: 'Salon app home and services booking screen',
    },
    {
      src: '/media/images/app-screens/screen-4.png',
      altAr: 'شاشة إضافة موعد واختيار اليوم',
      altEn: 'Salon app add appointment and calendar screen',
    },
    {
      src: '/media/images/app-screens/screen-1.png',
      altAr: 'شاشة الترحيب في تطبيق صالون',
      altEn: 'Salon app onboarding welcome screen',
    },
    {
      src: '/media/images/app-screens/screen-5.png',
      altAr: 'شاشة الملف الشخصي والمواعيد',
      altEn: 'Salon app profile and appointments screen',
    },
    {
      src: '/media/images/app-screens/screen-2.png',
      altAr: 'شاشة تسجيل الدخول في تطبيق صالون',
      altEn: 'Salon app login screen',
    },
  ];

  const appSwiperOptions = {
    grabCursor: true,
    speed: 750,
    loop: true,
    autoplay: {
      delay: 2600,
      disableOnInteraction: false,
      pauseOnMouseEnter: true,
    },
    pagination: {
      clickable: true,
    },
    slidesPerView: 1,
  };
</script>

<style lang="scss">
  .phone-showcase {
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
    padding-block: 1rem;

    &.with-decorations {
      padding-inline: 4.5rem;

      @media (max-width: 767px) {
        padding-inline: 2rem;
      }
    }

    .deco-badge {
      position: absolute;
      width: 3.6rem;
      height: 3.6rem;
      border-radius: 1.15rem;
      background: rgba(255, 255, 255, 0.78);
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
      border: 1px solid rgba(130, 129, 248, 0.14);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.35rem;
      box-shadow: 0 12px 28px rgba(130, 129, 248, 0.16);
      z-index: 1;
      pointer-events: none;
      will-change: transform;

      @media (max-width: 575px) {
        width: 2.8rem;
        height: 2.8rem;
        font-size: 1.05rem;
        opacity: 0.75;
      }
    }

    .deco-scissors {
      top: 10%;
      inset-inline-start: max(0.25rem, calc(50% - 14.5rem));
      color: #ec8e6c;
      animation: floatDecoA 6.5s ease-in-out infinite;
    }

    .deco-sparkles {
      top: 20%;
      inset-inline-end: max(0.25rem, calc(50% - 14.5rem));
      color: #8281f8;
      animation: floatDecoB 7.5s ease-in-out infinite;
    }

    .deco-spa {
      bottom: 14%;
      inset-inline-end: max(0.25rem, calc(50% - 14rem));
      color: #ec8e6c;
      animation: floatDecoC 7s ease-in-out infinite;
    }

    .deco-calendar {
      bottom: 18%;
      inset-inline-start: max(0.25rem, calc(50% - 14rem));
      color: #8281f8;
      animation: floatDecoD 8s ease-in-out infinite;
    }
  }

  .phone-mockup-frame {
    position: relative;
    z-index: 3;
    width: 286px;
    height: 575px;
    padding: 11px;
    border-radius: 2.8rem;
    background: linear-gradient(145deg, #2b2b36, #181820);
    box-shadow: 0 28px 60px rgba(130, 129, 248, 0.28),
      0 0 0 2px rgba(255, 255, 255, 0.14) inset;
    animation: floatPhone 5s ease-in-out infinite;

    @media (max-width: 767px) {
      width: 264px;
      height: 530px;
    }

    .phone-side-btn {
      position: absolute;
      width: 3px;
      background: #383846;
      border-radius: 3px;
    }

    .btn-vol-up {
      left: -3px;
      top: 105px;
      height: 36px;
    }

    .btn-vol-down {
      left: -3px;
      top: 152px;
      height: 36px;
    }

    .btn-power {
      right: -3px;
      top: 125px;
      height: 52px;
    }

    .phone-screen {
      position: relative;
      display: block;
      width: 100%;
      height: 100%;
      border-radius: 2.2rem;
      background: #fdf9f7;
      overflow: hidden;
    }

    .phone-notch {
      position: absolute;
      top: 10px;
      left: 50%;
      transform: translateX(-50%);
      width: 82px;
      height: 20px;
      background: #181820;
      border-radius: 999px;
      z-index: 20;
      display: flex;
      align-items: center;
      justify-content: flex-end;
      padding-inline: 8px;

      .notch-camera {
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: radial-gradient(circle, #4f46e5, #1e1b4b);
      }
    }

    .phone-home-bar {
      position: absolute;
      bottom: 7px;
      left: 50%;
      transform: translateX(-50%);
      width: 96px;
      height: 4px;
      border-radius: 999px;
      background: rgba(33, 33, 33, 0.22);
      z-index: 20;
    }

    .phone-swiper {
      width: 100%;
      height: 100%;
      overflow: hidden;

      .swiper-wrapper {
        height: 100%;
      }

      .swiper-slide {
        width: 100% !important;
        height: 100%;
        overflow: hidden;
      }

      .swiper-pagination {
        bottom: 18px;
        z-index: 25;
      }

      .swiper-pagination-bullet {
        width: 7px;
        height: 7px;
        background: rgba(130, 129, 248, 0.35);
        opacity: 1;
        transition: all 0.3s ease;
      }

      .swiper-pagination-bullet-active {
        width: 20px;
        border-radius: 999px;
        background: linear-gradient(90deg, #8281f8, #ec8e6c);
      }
    }

    .app-screenshot-slide {
      width: 100%;
      height: 100%;
      background: #fdf9f7;

      .app-screenshot-img {
        width: 100%;
        height: 100%;
        display: block;
        object-fit: cover;
        object-position: top center;
      }
    }
  }

  @keyframes floatPhone {
    0%,
    100% {
      transform: translateY(0px);
    }
    50% {
      transform: translateY(-10px);
    }
  }

  @keyframes floatDecoA {
    0%,
    100% {
      transform: translate3d(0, 0, 0) rotate(-6deg);
    }
    50% {
      transform: translate3d(-10px, -18px, 0) rotate(8deg);
    }
  }

  @keyframes floatDecoB {
    0%,
    100% {
      transform: translate3d(0, 0, 0) rotate(6deg);
    }
    50% {
      transform: translate3d(10px, 16px, 0) rotate(-8deg);
    }
  }

  @keyframes floatDecoC {
    0%,
    100% {
      transform: translate3d(0, 0, 0) rotate(4deg);
    }
    50% {
      transform: translate3d(12px, -18px, 0) rotate(-10deg);
    }
  }

  @keyframes floatDecoD {
    0%,
    100% {
      transform: translate3d(0, 0, 0) rotate(-5deg);
    }
    50% {
      transform: translate3d(-12px, 18px, 0) rotate(9deg);
    }
  }
</style>
