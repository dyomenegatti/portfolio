import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  modules: [
    '@nuxt/fonts',
    '@nuxt/icon'
  ],

  app: {
    head: {
      htmlAttrs: { lang: 'pt-BR' },
      title: 'Dyovana',
      meta: [
        { name: 'description', content: 'Portfólio de Dyovana, Software Engineer full stack. Aplicações web completas com Vue, Laravel e PostgreSQL.' }
      ],
      link: [
        {
          rel: 'icon',
          type: 'image/svg+xml',
          href: '/dyo-dev.svg'
        }
      ],
      script: [
        {
          type: 'application/ld+json',
          innerHTML: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Person',
            name: 'Dyovana Menegatti',
            jobTitle: 'Software Engineer',
            url: 'https://www.dyomenegatti.com.br/',
            sameAs: [
              'https://github.com/dyomenegatti',
              'https://linkedin.com/in/dyomenegatti'
            ]
          })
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