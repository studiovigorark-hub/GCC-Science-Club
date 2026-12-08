import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.dirname(fileURLToPath(import.meta.url))
const dist = path.join(root, 'dist')
const port = Number(process.env.PORT || 3000)
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon' }

function safeFilePath(urlPath) {
  const decoded = decodeURIComponent(urlPath.split('?')[0])
  const candidate = path.resolve(dist, decoded.replace(/^\/+/, ''))
  return candidate.startsWith(dist) ? candidate : null
}

const server = http.createServer((request, response) => {
  if (request.url === '/health') {
    response.writeHead(200, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' })
    response.end(JSON.stringify({ ok: true }))
    return
  }
  const requested = safeFilePath(request.url || '/')
  const fallback = path.join(dist, 'index.html')
  const filePath = requested && fs.existsSync(requested) && fs.statSync(requested).isFile() ? requested : fallback
  if (!fs.existsSync(filePath)) {
    response.writeHead(503, { 'content-type': 'text/plain; charset=utf-8' })
    response.end('Build output is not available')
    return
  }
  response.writeHead(200, { 'content-type': types[path.extname(filePath)] || 'application/octet-stream' })
  fs.createReadStream(filePath).pipe(response)
})

server.listen(port, '0.0.0.0', () => console.log(`GCCSC server listening on ${port}`))
