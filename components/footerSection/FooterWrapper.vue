<template>
  <footer>
    <div class="container">
      <div class="top-footer">
        <a href="#" class="logo">
          <img :src="footerData.logo.img" alt="Salon Logo Icon" class="logo-icon" />
        </a>
        <ul class="footer-links">
          <li v-for="(url, page) in footerData.footer.pages" :key="page">
            <a
              class="footer-link"
              :href="url"
              target="_blank"
            >
              {{ $t(`TITLES.${page}`) }}
            </a>
          </li>
        </ul>
        <div class="social-icons">
          <a 
            v-for="(url, platform) in footerData.footer.socials" 
            :key="platform"
            :href="getSocialLink(platform, url)" 
            class="icon" 
            target="_blank"
            rel="noopener noreferrer"
          >
            <i :class="['fa-brands', getIconClass(platform)]"></i>
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
  const props = defineProps({
    footerData: {
      type: Object,
      required: true
    }
  });
  const getIconClass = (platform) => {
    switch (platform) {
      case 'facebook': return 'fa-facebook-f';
      case 'twitter': return 'fa-twitter';
      case 'instagram': return 'fa-instagram';
      case 'whatsapp': return 'fa-whatsapp';
      case 'google': return 'fa-google-play';
    case 'apple': return 'fa-apple';
      default: return '';
    }
  }

  // Method to return the proper link for WhatsApp or other platforms
  const getSocialLink = (platform, url) => {
    if (platform === 'whatsapp') {
      return `https://wa.me/${url}`; // WhatsApp has a specific link format
    }
    return url;
  }
</script>

<style>

</style>