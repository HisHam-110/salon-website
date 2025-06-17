// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2024-11-01",
  devtools: { enabled: true },
  // Global page headers: Defines meta tags and favicon for the app
  app: {
    head: {
      meta: [
        { charset: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { name: "format-detection", content: "telephone=no" },
      ],
      link: [
        { rel: "icon", type: "image/x-icon", href: "/favicon.ico" },
        {
          rel: "stylesheet",
          href: "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.2.0/css/all.min.css",
        },
      ],
    },
  },
  // Global CSS: List of global stylesheets for the application
  css: [
    "~/assets/sass/main.scss",
    "bootstrap/dist/css/bootstrap.min.css",
    "swiper/css",
  ],

  // Build configurations: Transpile certain packages during the build process
  build: {
    transpile: ["bootstrap", "@popperjs/core"],
  },

  // Auto-import components: Automatically import components in the project
  components: [
    {
      path: "~/components",
      pathPrefix: false,
    },
  ],

  modules: [
    [
      // i18n Configurations: Language support settings
      "@nuxtjs/i18n",
      {
        locales: [
          {
            name: "عربي",
            code: "ar",
            language: "ar-AR",
            file: "ar.json",
            dir: "rtl",
          },
          {
            name: "English",
            code: "en",
            language: "en-US",
            file: "en.json",
            dir: "ltr",
          },
        ],
        langDir: "locales",
        lazy: true,
        defaultLocale: "ar",
        fallbackLocale: "ar",
        strategy: "prefix",
        detectBrowserLanguage: false,
        rootRedirect: "ar",
      },
    ],
    [
      // AOS Configurations: Animate on scroll library settings
      "nuxt-aos",
      {
        duration: 800,
        once: true,
        easing: "ease-in-out",
      },
    ],
  ],

  //
  runtimeConfig: {
    public: {
      PORT: process.env.PORT || "3002",
      API: process.env.API_URL || "https://salon-v2.spider-te8.com/api/v2/",
    },
  },
});
