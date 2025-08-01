// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  app: {
    head: {
      title: 'IB&B — Specialists in Timeless Brows & Beauty',
      meta: [
        { charset: 'utf-8' },
        {
          name: 'viewport',
          content: 'width=device-width, initial-scale=1, shrink-to-fit=no',
        },
        {name:'description',
          content:"We are IB & B, the creative minds behind IngeBrows and IngeBrow to Stay. With a sharp eye for detail and a passion for natural enhancement, we craft brow experiences that elevate your features — effortlessly. Rooted in precision, powered by individuality."
        }
      ],

      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/icon.png' },
      ],
    },
    pageTransition: { name: 'page', mode: 'out-in' },
  },

  devtools: { enabled: false },

  modules: [
    '@nuxt/image',
    '@nuxtjs/tailwindcss',
    [
      '@nuxtjs/google-fonts',
      {
        families: {
          "Fjalla One": {
            wght: [300, 400, 500, 600, 700],
          },
          Inter: {
            wght: [300, 400, 500, 600, 700],
          },
          Figtree:{
            wght: [300, 400, 500, 600, 700],
          }
        },
      },
    ],
    '@nuxtjs/i18n',
  ],

  devServer: {
    port: Number(process.env.NUXT_PUBLIC_PORT_SERVER) || 4200,
  },

  runtimeConfig: {
    mollieApiKey: process.env.NUXT_MOLLIE_API_KEY,
    public: {
      api_url: process.env.NUXT_PUBLIC_API_URL || 'https://dev-backend-ingebrows.x-tribal.com',
      ws_url: process.env.NUXT_PUBLIC_WS_URL,
      port: process.env.NUXT_PUBLIC_PORT_SERVER,
    },
  },

  css: ['@/assets/style.css'],
  compatibilityDate: '2025-04-30',

  i18n: {
    vueI18n: './i18n.config.ts'
  },

  nitro: {
    routeRules: {
      // "/api/**": { proxy: "  apiUrl: https://dev-backend-ingebrows.x-tribal.com/api/**", cors: true },
    },
  }
});