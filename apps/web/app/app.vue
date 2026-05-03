<script setup lang="ts">
type ShortLink = {
  code: string
  url: string
  shortUrl: string
  visits: number
  createdAt: string
}

const config = useRuntimeConfig()
const url = ref('')
const link = ref<ShortLink | null>(null)
const error = ref('')
const loading = ref(false)

async function shorten() {
  error.value = ''
  link.value = null
  loading.value = true

  try {
    link.value = await $fetch<ShortLink>('/api/links', {
      baseURL: config.public.apiBase,
      method: 'POST',
      body: { url: url.value }
    })
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Something went wrong.'
  } finally {
    loading.value = false
  }
}

async function copyShortUrl() {
  if (link.value) {
    await navigator.clipboard.writeText(link.value.shortUrl)
  }
}
</script>

<template>
  <main class="page">
    <section class="card">
      <p class="eyebrow">Simple URL shortener</p>
      <h1>Short links, fast.</h1>
      <p class="lede">Paste a URL and get a tiny link from the Bun + Elysia API.</p>

      <form class="form" @submit.prevent="shorten">
        <input v-model="url" type="url" placeholder="https://example.com" required>
        <button :disabled="loading">{{ loading ? 'Shortening...' : 'Shorten' }}</button>
      </form>

      <p v-if="error" class="error">{{ error }}</p>

      <div v-if="link" class="result">
        <a :href="link.shortUrl" target="_blank" rel="noreferrer">{{ link.shortUrl }}</a>
        <button type="button" @click="copyShortUrl">Copy</button>
      </div>
    </section>
  </main>
</template>
