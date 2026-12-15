<template>
  <footer class="site-footer">
    <div class="container">
      <div class="top-footer row gy-4 align-items-start">
        <div class="col-lg-4 col-md-12 footer-brand">
          <NuxtLink :to="localePath('/')" class="logo">
            <img
              :src="footerData?.logo?.img || '/media/images/logo.png'"
              alt="Salon Logo Icon"
              class="logo-icon"
            />
          </NuxtLink>
          <p class="footer-desc">
            <BrandText :text="$t('SEO.description')" />
          </p>
        </div>

        <div class="col-lg-3 col-sm-6 footer-col">
          <h4 class="footer-heading">{{ $t('FOOTER.quickLinks') }}</h4>
          <ul class="footer-links">
            <li>
              <NuxtLink class="footer-link" :to="localePath('/')">
                {{ $t('NAV.home') }}
              </NuxtLink>
            </li>
            <li>
              <NuxtLink class="footer-link" :to="`${localePath('/')}#services`">
                {{ $t('NAV.services') }}
              </NuxtLink>
            </li>
            <li>
              <NuxtLink class="footer-link" :to="`${localePath('/')}#application`">
                {{ $t('NAV.app') }}
              </NuxtLink>
            </li>
            <li>
              <NuxtLink class="footer-link" :to="`${localePath('/')}#contact`">
                {{ $t('NAV.contact') }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <div class="col-lg-2 col-sm-6 footer-col">
          <h4 class="footer-heading">{{ $t('FOOTER.legal') }}</h4>
          <ul class="footer-links">
            <li v-for="(url, page) in footerData.footer.pages" :key="page">
              <NuxtLink
                v-if="String(url).startsWith('/')"
                class="footer-link"
                :to="localePath(url)"
              >
                {{ $t(`TITLES.${page}`) }}
              </NuxtLink>
              <a
                v-else
                class="footer-link"
                :href="url"
                target="_blank"
                rel="noopener noreferrer"
              >
                {{ $t(`TITLES.${page}`) }}
              </a>
            </li>
          </ul>
        </div>

        <div class="col-lg-3 col-md-12 footer-col">
          <h4 class="footer-heading">{{ $t('FOOTER.followUs') }}</h4>
          <div class="social-icons">
            <a
              v-for="(url, platform) in footerData.footer.socials"
              :key="platform"
              :href="getSocialLink(platform, url)"
              class="icon"
              target="_blank"
              rel="noopener noreferrer"
              :aria-label="platform"
            >
              <i :class="['fa-brands', getIconClass(platform)]"></i>
            </a>
          </div>
        </div>
      </div>

      <div class="bottom-footer">
        <p class="copyright-text">
          © {{ currentYear }} {{ $t('APP_NAME') }} — {{ $t('FOOTER.copyright') }}
        </p>
        <p class="made-by-text">
          <span>{{ $t('FOOTER.madeByPrefix') }}</span>
          <a
            href="https://tharadtech.com/"
            target="_blank"
            rel="noopener noreferrer"
            class="tharad-badge"
          >
            <i class="fa-solid fa-code"></i>
            <span>{{ $t('FOOTER.madeByBrand') }}</span>
          </a>
        </p>
      </div>
    </div>
  </footer>
</template>

<script setup>
  const localePath = useLocalePath();
  const currentYear = new Date().getFullYear();

  defineProps({
    footerData: {
      type: Object,
      required: true,
    },
  });

  const getIconClass = (platform) => {
    switch (platform) {
      case 'facebook':
        return 'fa-facebook-f';
      case 'twitter':
        return 'fa-twitter';
      case 'instagram':
        return 'fa-instagram';
      case 'whatsapp':
        return 'fa-whatsapp';
      case 'google':
        return 'fa-google-play';
      case 'apple':
        return 'fa-apple';
      default:
        return '';
    }
  };

  const getSocialLink = (platform, url) => {
    if (platform === 'whatsapp') {
      return `https://wa.me/${url}`;
    }
    return url;
  };
</script>
