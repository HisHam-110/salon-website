export default defineNuxtConfig({
  compatibilityDate: "2024-11-01",
  devtools: { enabled: true },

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

  css: [
    "~/assets/sass/main.scss",
    "bootstrap/dist/css/bootstrap.min.css",
    "swiper/css",
  ],

  build: {
    transpile: ["bootstrap", "@popperjs/core"],
    postcss: {},
  },

  components: [
    {
      path: "~/components",
      pathPrefix: false,
    },
  ],

  modules: [
    [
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
      "nuxt-aos",
      {
        duration: 800,
        once: true,
        easing: "ease-in-out",
      },
    ],
  ],

  server: {
    host: "127.0.0.1",
    port: 3105,
  },

  runtimeConfig: {
    public: {
      API: process.env.API_URL || "https://salon-v2.spider-te8.com/api/v2/",
    },
  },
});
