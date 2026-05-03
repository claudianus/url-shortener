export default defineNuxtConfig({
  compatibilityDate: '2026-05-03',
  css: ['~/assets/main.css'],
  runtimeConfig: {
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_BASE ?? 'http://localhost:3001'
    }
  }
})
