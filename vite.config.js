import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

function claudeProxy() {
  let apiKey
  return {
    name: 'claude-proxy',
    configResolved(config) {
      apiKey = loadEnv(config.mode, process.cwd(), '').VITE_CLAUDE_API_KEY || ''
    },
    configureServer(server) {
      server.middlewares.use('/api/claude', async (req, res) => {
        const chunks = []
        req.on('data', (c) => chunks.push(c))
        req.on('end', async () => {
          try {
            const response = await fetch('https://api.anthropic.com/v1/messages', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'x-api-key': apiKey,
                'anthropic-version': '2023-06-01',
              },
              body: Buffer.concat(chunks),
            })
            const data = await response.text()
            res.writeHead(response.status, { 'Content-Type': 'application/json' })
            res.end(data)
          } catch (err) {
            res.writeHead(500, { 'Content-Type': 'application/json' })
            res.end(JSON.stringify({ error: err.message }))
          }
        })
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), claudeProxy()],
})
