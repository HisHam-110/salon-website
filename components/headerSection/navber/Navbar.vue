<template>
  <nav class="main-nav container" id="navbar" :class="{ fixed: isFixed, open: isMenuOpen }">
    <div class="logo">
      <NuxtLink :to="localePath('/')" @click="closeMenu">
        <img
          src="/media/images/logo.png"
          alt="Salon Logo"
          class="logo-icon"
        />
      </NuxtLink>
      <button
        type="button"
        class="menu"
        :aria-expanded="isMenuOpen"
        aria-label="Toggle navigation"
        @click="toggleMenu"
      >
        <span class="burger-line"></span>
        <span class="burger-line"></span>
        <span class="burger-line"></span>
      </button>
    </div>

    <ul class="nav justify-content-center">
      <li class="nav-item">
        <NuxtLink
          class="nav-link"
          :class="{ 'active-tab': isHome && (activeSection === '' || activeSection === 'home') }"
          aria-current="page"
          :to="localePath('/')"
          @click="closeMenu"
        >
          {{ $t('NAV.home') }}
        </NuxtLink>
      </li>
      <li class="nav-item">
        <NuxtLink
          class="nav-link services"
          :class="{ 'active-tab': isHome && activeSection === 'services' }"
          :to="`${localePath('/')}#services`"
          @click="closeMenu"
        >
          {{ $t('NAV.services') }}
        </NuxtLink>
      </li>
      <li class="nav-item">
        <NuxtLink
          class="nav-link application"
          :class="{ 'active-tab': isHome && activeSection === 'application' }"
          :to="`${localePath('/')}#application`"
          @click="closeMenu"
        >
          {{ $t('NAV.app') }}
        </NuxtLink>
      </li>
      <li class="nav-item">
        <NuxtLink
          class="nav-link contact"
          :class="{ 'active-tab': isHome && activeSection === 'contact' }"
          :to="`${localePath('/')}#contact`"
          @click="closeMenu"
        >
          {{ $t('NAV.contact') }}
        </NuxtLink>
      </li>
    </ul>

    <div class="lang_switcher">
      <NuxtLink
        class="nav-link"
        aria-label="Language Switcher"
        :to="switchLocalePath($i18n.locale === 'ar' ? 'en' : 'ar')"
        @click="closeMenu"
      >
        <span>{{ $t('LANG') }}</span>
        <img src="/media/images/header/globe.svg" alt="Language Switcher Icon" />
      </NuxtLink>
    </div>
  </nav>
</template>

<script setup>
  const switchLocalePath = useSwitchLocalePath();
  const localePath = useLocalePath();
  const route = useRoute();
  const isHome = computed(() => route.path === localePath('/'));

  const isMenuOpen = ref(false);
  const isFixed = ref(false);
  const activeSection = ref('');

  const toggleMenu = () => {
    isMenuOpen.value = !isMenuOpen.value;
  };

  const closeMenu = () => {
    isMenuOpen.value = false;
  };

  const updateActiveSection = () => {
    let current = '';
    const sections = document.querySelectorAll('section');

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      if (window.scrollY >= sectionTop - 140) {
        current = section.getAttribute('id') || '';
      }
    });

    activeSection.value = current;
  };

  const handleScroll = () => {
    isFixed.value = window.scrollY > 20;
    updateActiveSection();
  };

  onMounted(() => {
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
  });

  onBeforeUnmount(() => {
    window.removeEventListener('scroll', handleScroll);
  });
</script>
