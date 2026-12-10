import path from "path"
import react from "@vitejs/plugin-react"
import { defineConfig, type Connect, type Plugin } from "vite"
import { inspectAttr } from 'kimi-plugin-inspect-react'

// The site is two pages: index.html (the choice page and Zen & Mindfulness) and
// roots/index.html (Roots & Herbs, the earlier site, kept as it was). On Vercel the
// rewrite in vercel.json serves /roots; this does the same in dev and preview.
function rootsPage(): Plugin {
  const serve: Connect.NextHandleFunction = (req, _res, next) => {
    const [pathname, query] = (req.url ?? '').split('?')
    if (pathname === '/roots' || pathname === '/roots/') {
      req.url = '/roots/index.html' + (query ? `?${query}` : '')
    }
    next()
  }
  return {
    name: 'lionpaw-roots-page',
    configureServer(server) {
      server.middlewares.use(serve)
    },
    configurePreviewServer(server) {
      server.middlewares.use(serve)
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  base: '/',
  plugins: [...(command === 'serve' ? [inspectAttr()] : []), react(), rootsPage()],
  server: {
    port: 3000,
  },
  build: {
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, 'index.html'),
        roots: path.resolve(__dirname, 'roots/index.html'),
      },
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
