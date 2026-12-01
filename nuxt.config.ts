export default defineNuxtConfig({
  compatibilityDate: '2026-11-27',
  devtools: { enabled: false },
  css: ['@fontsource-variable/montserrat', '@fontsource-variable/nunito-sans', '~/assets/main.css'],
  app: { head: { htmlAttrs: { lang: 'ru' }, title: 'WorkFlow — управление заявками', meta: [{ name: 'description', content: 'Заявки, команда и результат. Учебное приложение WorkFlow.' }] } },
  ssr: process.env.WORKFLOW_PAGES !== '1',
  runtimeConfig: { public: { apiBase: '' } },
  routeRules: {
    '/api/**': {
      cors: true,
      headers: {
        'cache-control': 'no-store',
        'access-control-allow-origin': 'https://hehe23p-dotcom.github.io',
        'access-control-allow-methods': 'GET, POST, PATCH, OPTIONS',
        'access-control-allow-headers': 'content-type'
      }
    }
  }
})
