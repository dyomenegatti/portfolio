import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  modules: [
    '@nuxt/fonts',
    '@nuxt/icon'
  ],

  app: {
    head: {
      title: 'Dyovana',
      link: [
        {
          rel: 'icon',
          type: 'image/svg+xml',
          href: '/dyo-dev.svg'
        }
      ]
    }
  },

  icon: {
    provider: 'none',

    clientBundle: {
      icons: [
        'mdi:arrow-right',
        'mdi:mail',
        'mdi:github',
        'mdi:linkedin',
        'mdi:open-in-new',
        'lucide:mail',
        'lucide:circle-small',
    ],
      scan: true,
    },
  },

  vite: {
    plugins: [
      tailwindcss(),
    ],
  },

  css: [
    '~/assets/css/main.css',
  ],
})