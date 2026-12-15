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

    <div class="phone-mockup-frame">
      <span class="phone-side-btn btn-vol-up" aria-hidden="true"></span>
      <span class="phone-side-btn btn-vol-down" aria-hidden="true"></span>
      <span class="phone-side-btn btn-power" aria-hidden="true"></span>

      <div class="phone-screen">
        <div class="phone-notch" aria-hidden="true">
          <span class="notch-camera"></span>
        </div>

        <BaseSwiper :options="appSwiperOptions" class="phone-swiper">
          <!-- Screen 1: Home & Featured Services -->
          <SwiperSlide>
            <div class="app-ui-screen">
              <div class="ui-header">
                <div class="ui-brand">
                  <img src="/media/images/logo.png" alt="Salon" />
                  <span>{{ isAr ? 'أهلاً بك في صالون' : 'Welcome to Salon' }}</span>
                </div>
                <span class="ui-bell"><i class="fa-regular fa-bell"></i></span>
              </div>

              <div class="ui-hero-banner">
                <span class="ui-tag">{{ isAr ? 'خصم 25%' : '25% OFF' }}</span>
                <h4>{{ isAr ? 'إطلالة متألقة اليوم' : 'Glow Up Today' }}</h4>
                <p>{{ isAr ? 'احجز موعدك في ثوانٍ' : 'Book in seconds' }}</p>
              </div>

              <div class="ui-section-label">
                <span>{{ isAr ? 'أبرز الخدمات' : 'Top Services' }}</span>
              </div>

              <div class="ui-mini-grid">
                <div class="ui-mini-card">
                  <img src="/media/images/services/haircut.jpg" alt="Haircut" />
                  <span>{{ isAr ? 'قص وتصفيف' : 'Haircut' }}</span>
                </div>
                <div class="ui-mini-card">
                  <img src="/media/images/services/makeup.jpg" alt="Makeup" />
                  <span>{{ isAr ? 'مكياج' : 'Makeup' }}</span>
                </div>
                <div class="ui-mini-card">
                  <img src="/media/images/services/skincare.jpg" alt="Skincare" />
                  <span>{{ isAr ? 'بشرة' : 'Skincare' }}</span>
                </div>
              </div>
            </div>
          </SwiperSlide>

          <!-- Screen 2: Services & Pricing -->
          <SwiperSlide>
            <div class="app-ui-screen">
              <div class="ui-top-title">
                <i class="fa-solid fa-scissors"></i>
                <span>{{ isAr ? 'قائمة الخدمات' : 'Services Menu' }}</span>
              </div>

              <div class="ui-list">
                <div class="ui-list-item">
                  <img src="/media/images/services/nails.jpg" alt="Nails" />
                  <div class="ui-item-info">
                    <strong>{{ isAr ? 'مانيكير وباديكير' : 'Manicure & Pedicure' }}</strong>
                    <small>{{ isAr ? '45 دقيقة' : '45 mins' }}</small>
                  </div>
                  <span class="ui-price">120 {{ isAr ? 'ر.س' : 'SAR' }}</span>
                </div>

                <div class="ui-list-item">
                  <img src="/media/images/services/grooming.jpg" alt="Grooming" />
                  <div class="ui-item-info">
                    <strong>{{ isAr ? 'حلاقة وعناية بالذقن' : 'Beard & Grooming' }}</strong>
                    <small>{{ isAr ? '30 دقيقة' : '30 mins' }}</small>
                  </div>
                  <span class="ui-price">85 {{ isAr ? 'ر.س' : 'SAR' }}</span>
                </div>

                <div class="ui-list-item">
                  <img src="/media/images/services/spa.jpg" alt="Spa" />
                  <div class="ui-item-info">
                    <strong>{{ isAr ? 'جلسة سبا واسترخاء' : 'Relaxing Spa' }}</strong>
                    <small>{{ isAr ? '60 دقيقة' : '60 mins' }}</small>
                  </div>
                  <span class="ui-price">210 {{ isAr ? 'ر.س' : 'SAR' }}</span>
                </div>
              </div>
            </div>
          </SwiperSlide>

          <!-- Screen 3: Appointment Booking -->
          <SwiperSlide>
            <div class="app-ui-screen">
              <div class="ui-top-title">
                <i class="fa-regular fa-calendar-check"></i>
                <span>{{ isAr ? 'تأكيد الموعد' : 'Book Appointment' }}</span>
              </div>

              <div class="ui-days-row">
                <div class="ui-day"><span>{{ isAr ? 'أحد' : 'Sun' }}</span><strong>14</strong></div>
                <div class="ui-day active"><span>{{ isAr ? 'إثنين' : 'Mon' }}</span><strong>15</strong></div>
                <div class="ui-day"><span>{{ isAr ? 'ثلاثاء' : 'Tue' }}</span><strong>16</strong></div>
                <div class="ui-day"><span>{{ isAr ? 'أربعاء' : 'Wed' }}</span><strong>17</strong></div>
              </div>

              <div class="ui-slots">
                <span class="ui-slot">10:30 AM</span>
                <span class="ui-slot active">01:00 PM</span>
                <span class="ui-slot">04:30 PM</span>
                <span class="ui-slot">07:00 PM</span>
              </div>

              <div class="ui-confirm-card">
                <div class="ui-confirm-badge">
                  <i class="fa-solid fa-check"></i>
                  <span>{{ isAr ? 'تم تأكيد الحجز' : 'Confirmed' }}</span>
                </div>
                <p>{{ isAr ? 'ننتظركم بكل حب في صالونكم المفضل' : 'See you at your favorite salon!' }}</p>
              </div>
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
      padding-inline: 2.5rem;
    }

    .deco-badge {
      position: absolute;
      width: 3.2rem;
      height: 3.2rem;
      border-radius: 1rem;
      background: #ffffff;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.25rem;
      box-shadow: 0 12px 28px rgba(130, 129, 248, 0.22);
      z-index: 5;
      animation: floatPhone 4.5s ease-in-out infinite;

      @media (max-width: 575px) {
        display: none;
      }
    }

    .deco-scissors {
      top: 14%;
      inset-inline-start: 0.5rem;
      color: #ec8e6c;
      animation-delay: -1s;
    }

    .deco-sparkles {
      top: 24%;
      inset-inline-end: 0.5rem;
      color: #8281f8;
      animation-delay: -2.2s;
    }

    .deco-spa {
      bottom: 16%;
      inset-inline-end: 1rem;
      color: #ec8e6c;
      animation-delay: -0.5s;
    }
  }

  .phone-mockup-frame {
    position: relative;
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

    .app-ui-screen {
      padding: 2.5rem 1rem 2.5rem;
      height: 100%;
      display: flex;
      flex-direction: column;
      gap: 0.9rem;

      .ui-header {
        display: flex;
        align-items: center;
        justify-content: space-between;

        .ui-brand {
          display: flex;
          align-items: center;
          gap: 0.45rem;

          img {
            width: 26px;
            height: 26px;
            object-fit: contain;
          }

          span {
            font-size: 0.82rem;
            font-weight: 700;
            color: #212121;
          }
        }

        .ui-bell {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: rgba(130, 129, 248, 0.12);
          color: #8281f8;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 0.8rem;
        }
      }

      .ui-hero-banner {
        border-radius: 1.15rem;
        padding: 1rem;
        background: linear-gradient(135deg, #8281f8, #ec8e6c);
        color: #ffffff;

        .ui-tag {
          display: inline-block;
          background: rgba(255, 255, 255, 0.24);
          font-size: 0.68rem;
          font-weight: 700;
          padding: 0.15rem 0.55rem;
          border-radius: 50px;
          margin-block-end: 0.35rem;
        }

        h4 {
          font-size: 0.98rem;
          font-weight: 700;
          margin-block-end: 0.2rem;
        }

        p {
          font-size: 0.74rem;
          color: rgba(255, 255, 255, 0.9);
          line-height: 1.4;
        }
      }

      .ui-section-label {
        font-size: 0.82rem;
        font-weight: 700;
        color: #212121;
      }

      .ui-mini-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 0.55rem;

        .ui-mini-card {
          background: #ffffff;
          border-radius: 0.9rem;
          padding: 0.5rem 0.3rem;
          text-align: center;
          box-shadow: 0 6px 14px rgba(130, 129, 248, 0.08);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.35rem;

          img {
            width: 44px;
            height: 44px;
            border-radius: 50%;
            object-fit: cover;
          }

          span {
            font-size: 0.68rem;
            font-weight: 600;
            color: #212121;
          }
        }
      }

      .ui-top-title {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        font-size: 0.92rem;
        font-weight: 700;
        color: #8281f8;
        padding-block-end: 0.35rem;
        border-bottom: 1px solid rgba(130, 129, 248, 0.14);
      }

      .ui-list {
        display: flex;
        flex-direction: column;
        gap: 0.65rem;

        .ui-list-item {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          background: #ffffff;
          padding: 0.55rem;
          border-radius: 0.95rem;
          box-shadow: 0 6px 14px rgba(130, 129, 248, 0.08);

          img {
            width: 42px;
            height: 42px;
            border-radius: 50%;
            object-fit: cover;
            flex-shrink: 0;
          }

          .ui-item-info {
            flex: 1;
            display: flex;
            flex-direction: column;

            strong {
              font-size: 0.76rem;
              color: #212121;
            }

            small {
              font-size: 0.66rem;
              color: #6b7280;
            }
          }

          .ui-price {
            font-size: 0.72rem;
            font-weight: 700;
            color: #ec8e6c;
            white-space: nowrap;
          }
        }
      }

      .ui-days-row {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 0.45rem;

        .ui-day {
          background: #ffffff;
          border-radius: 0.85rem;
          padding: 0.55rem 0.25rem;
          text-align: center;
          display: flex;
          flex-direction: column;
          gap: 0.15rem;
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.04);

          span {
            font-size: 0.65rem;
            color: #6b7280;
          }

          strong {
            font-size: 0.88rem;
            color: #212121;
          }

          &.active {
            background: linear-gradient(135deg, #8281f8, #ec8e6c);
            span,
            strong {
              color: #ffffff;
            }
          }
        }
      }

      .ui-slots {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 0.5rem;

        .ui-slot {
          background: #ffffff;
          border: 1px solid rgba(130, 129, 248, 0.22);
          border-radius: 0.75rem;
          padding: 0.45rem;
          text-align: center;
          font-size: 0.74rem;
          font-weight: 600;
          color: #212121;
          direction: ltr;

          &.active {
            background: rgba(130, 129, 248, 0.14);
            border-color: #8281f8;
            color: #8281f8;
          }
        }
      }

      .ui-confirm-card {
        margin-block-start: auto;
        background: #ffffff;
        border-radius: 1rem;
        padding: 0.85rem;
        text-align: center;
        box-shadow: 0 8px 18px rgba(130, 129, 248, 0.12);

        .ui-confirm-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          background: linear-gradient(135deg, #25d366, #128c7e);
          color: #ffffff;
          padding: 0.3rem 0.85rem;
          border-radius: 50px;
          font-size: 0.76rem;
          font-weight: 700;
          margin-block-end: 0.4rem;
        }

        p {
          font-size: 0.72rem;
          line-height: 1.5;
          color: #4b5563;
        }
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
</style>
