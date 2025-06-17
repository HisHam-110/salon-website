<template>
  <nav class="main-nav container" id="navbar" :class="{'fixed': isFixed, 'open': isMenuOpen}">
    <div class="logo">
      <a href="#">
        <img
          src="/media/images/logo.png"
          alt="Salon Logo"
          class="logo-icon"
        />
      </a>
      <div class="menu" @click="toggleMenu">
        <span class="burger-line"></span>
        <span class="burger-line"></span>
        <span class="burger-line"></span>
      </div>
    </div>
    <ul class="nav justify-content-center">
      <li class="nav-item">
        <a
          class="nav-link active-tab"
          aria-current="page"
          href="#"
          >{{$t('NAV.home')}}</a
        >
      </li>
      <li class="nav-item">
        <a class="nav-link services" href="#services">{{$t('NAV.services')}}</a>
      </li>
      <li class="nav-item">
        <a class="nav-link application" href="#application">{{$t('NAV.app')}}</a>
      </li>
      <li class="nav-item">
        <a class="nav-link contact" href="#contact">{{$t('NAV.contact')}}</a>
      </li>
    </ul>
    <div class="lang_switcher">
      <a class="nav-link" aria-labelledby="Language Switcher" :href="$i18n.locale  == 'ar' ? 'en' : 'ar'">
        <span>{{ $t('LANG') }}</span>
        <img src="/media/images/header/globe.svg" alt="Language Switcher Icon" />
      </a>
    </div>
  </nav>
</template>

<script setup>
  // Define reactive state for menu and active section
  const isMenuOpen = ref(false);
  const isFixed = ref(false);
  const activeSection = ref('');

  const toggleMenu = () => {
    isMenuOpen.value = !isMenuOpen.value;
  };

  // Update the active section based on the scroll position
  const updateActiveSection = () => {
    let current = '';
    const sections = document.querySelectorAll('section');

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      if (window.scrollY >= sectionTop - 100) {
        current = section.getAttribute('id');
      }
    });

    activeSection.value = current;
  };

  // Handle scroll event for sticky navbar and active tab update
  onMounted(() => {
    window.addEventListener('scroll', () => {
      isFixed.value = window.scrollY > 0;
      updateActiveSection();
    });
  });

  // Clean up event listeners
  onBeforeUnmount(() => {
    window.removeEventListener('scroll', updateActiveSection);
  });
</script>

<style>

</style>