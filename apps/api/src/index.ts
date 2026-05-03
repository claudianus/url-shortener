import { cors } from '@elysiajs/cors'
import { Elysia, t } from 'elysia'

const links = new Map<string, { url: string; visits: number; createdAt: string }>()
const alphabet = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
const port = Number(Bun.env.PORT ?? 3001)
const publicUrl = Bun.env.PUBLIC_URL ?? `http://localhost:${port}`

function createCode(length = 6) {
  let code = ''

  for (let i = 0; i < length; i++) {
    code += alphabet[Math.floor(Math.random() * alphabet.length)]
  }

  return code
}

function createUniqueCode() {
  let code = createCode()

  while (links.has(code)) {
    code = createCode()
  }

  return code
}

const app = new Elysia()
  .use(cors())
  .get('/health', () => ({ ok: true }))
  .post(
    '/api/links',
    ({ body, status }) => {
      let parsed: URL

      try {
        parsed = new URL(body.url)
      } catch {
        return status(400, { error: 'Enter a valid URL.' })
      }

      if (!['http:', 'https:'].includes(parsed.protocol)) {
        return status(400, { error: 'Only http and https URLs are allowed.' })
      }

      const code = createUniqueCode()
      const createdAt = new Date().toISOString()

      links.set(code, { url: parsed.toString(), visits: 0, createdAt })

      return {
        code,
        url: parsed.toString(),
        shortUrl: `${publicUrl}/${code}`,
        visits: 0,
        createdAt
      }
    },
    {
      body: t.Object({
        url: t.String({ minLength: 1 })
      })
    }
  )
  .get('/api/links/:code', ({ params, status }) => {
    const link = links.get(params.code)

    if (!link) {
      return status(404, { error: 'Link not found.' })
    }

    return {
      code: params.code,
      url: link.url,
      shortUrl: `${publicUrl}/${params.code}`,
      visits: link.visits,
      createdAt: link.createdAt
    }
  })
  .get('/:code', ({ params, status, redirect }) => {
    const link = links.get(params.code)

    if (!link) {
      return status(404, 'Link not found.')
    }

    link.visits += 1
    return redirect(link.url, 302)
  })
  .listen(port)

console.log(`API running at ${app.server?.url}`)
