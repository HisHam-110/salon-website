<template>
  <div class="floating-actions" aria-label="Quick actions">
    <Transition name="scroll-btn">
      <button
        v-show="showScrollTop"
        type="button"
        class="floating-btn scroll-top-btn"
        :aria-label="$t('BUTTONS.scrollTop')"
        :title="$t('BUTTONS.scrollTop')"
        @click="scrollToTop"
      >
        <i class="fa-solid fa-arrow-up"></i>
      </button>
    </Transition>

    <a
      :href="whatsappUrl"
      target="_blank"
      rel="noopener noreferrer"
      class="floating-btn whatsapp-btn"
      :aria-label="$t('BUTTONS.whatsapp')"
      :title="$t('BUTTONS.whatsapp')"
    >
      <span class="pulse-ring" aria-hidden="true"></span>
      <i class="fa-brands fa-whatsapp"></i>
    </a>
  </div>
</template>

<script setup>
  const props = defineProps({
    whatsappNumber: {
      type: String,
      default: '966500000000',
    },
  });

  const showScrollTop = ref(false);

  const cleanNumber = computed(() => {
    const digits = String(props.whatsappNumber || '').replace(/\D/g, '');
    return digits || '966500000000';
  });

  const whatsappUrl = computed(() => `https://wa.me/${cleanNumber.value}`);

  const handleScroll = () => {
    showScrollTop.value = window.scrollY > 300;
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  onMounted(() => {
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
  });

  onBeforeUnmount(() => {
    window.removeEventListener('scroll', handleScroll);
  });
</script>

<style lang="scss" scoped>
  .floating-actions {
    position: fixed;
    bottom: 1.5rem;
    right: 1.5rem;
    z-index: 1050;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.85rem;

    @media (max-width: 767px) {
      bottom: 1rem;
      right: 1rem;
      gap: 0.7rem;
    }
  }

  .floating-btn {
    position: relative;
    width: 3.25rem;
    height: 3.25rem;
    border-radius: 50%;
    border: none;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #ffffff;
    font-size: 1.35rem;
    cursor: pointer;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.16);
    transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1),
      box-shadow 0.3s ease, background-color 0.3s ease;
    text-decoration: none;

    @media (max-width: 767px) {
      width: 2.9rem;
      height: 2.9rem;
      font-size: 1.2rem;
    }

    &:hover {
      transform: translateY(-4px) scale(1.06);
      box-shadow: 0 12px 28px rgba(0, 0, 0, 0.22);
      color: #ffffff;
    }

    &:active {
      transform: translateY(-1px) scale(0.98);
    }
  }

  .whatsapp-btn {
    background: linear-gradient(135deg, #25d366, #128c7e);
    font-size: 1.65rem;

    @media (max-width: 767px) {
      font-size: 1.45rem;
    }

    .pulse-ring {
      position: absolute;
      inset: 0;
      border-radius: 50%;
      background: rgba(37, 211, 102, 0.45);
      z-index: -1;
      animation: whatsappPulse 2.4s infinite cubic-bezier(0.4, 0, 0.2, 1);
    }
  }

  .scroll-top-btn {
    background: linear-gradient(135deg, #8281f8, #ec8e6c);

    &:hover i {
      animation: arrowBounce 0.6s ease infinite alternate;
    }
  }

  .scroll-btn-enter-active,
  .scroll-btn-leave-active {
    transition: opacity 0.3s ease, transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
  }

  .scroll-btn-enter-from,
  .scroll-btn-leave-to {
    opacity: 0;
    transform: translateY(14px) scale(0.85);
  }

  @keyframes whatsappPulse {
    0% {
      transform: scale(1);
      opacity: 0.7;
    }
    70% {
      transform: scale(1.45);
      opacity: 0;
    }
    100% {
      transform: scale(1.45);
      opacity: 0;
    }
  }

  @keyframes arrowBounce {
    from {
      transform: translateY(0);
    }
    to {
      transform: translateY(-3px);
    }
  }
</style>
