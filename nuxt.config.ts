function normalizeBaseURL(value?: string) {
  if (!value) return '/portfolio/'
  if (value === '/') return '/'
  return `/${value.replace(/^\/+|\/+$/g, '')}/`
}

const baseURL = normalizeBaseURL(process.env.NUXT_APP_BASE_URL)

const preloaderBootScript = `(function(){try{var forced=new URLSearchParams(window.location.search).get('preloader')==='1';var seen=false;try{seen=window.sessionStorage.getItem('portfolio-preloader-seen')==='1'}catch(e){}if(forced||!seen){document.documentElement.setAttribute('data-preloader-pending','')}}catch(e){document.documentElement.setAttribute('data-preloader-pending','')}})();`

const preloaderCriticalCss = `
  html:not([data-preloader-pending]) .preloader-terminal { display: none !important; }
  html[data-preloader-pending], html[data-preloader-pending] body { overflow: hidden !important; }
  #site-shell { opacity: 1; visibility: visible; }
  html[data-preloader-pending] #site-shell { opacity: 0; visibility: hidden; pointer-events: none; }
  html[data-preloader-pending][data-preloader-exiting] #site-shell {
    opacity: 1; visibility: visible; pointer-events: auto;
    transition: opacity .5s ease;
  }
  @media (prefers-reduced-motion: reduce) {
    html[data-preloader-pending][data-preloader-exiting] #site-shell { transition: none; }
  }
  :where(html[data-preloader-pending]) .preloader-terminal {
    --term-bg: #050807;
    --term-panel: #08110c;
    --term-fg: #d7e3dc;
    --term-dim: #6f7f77;
    --term-green: #a5d600;
    --term-cyan: #7df9ff;
    --term-amber: #ffcc66;
    --term-font: 'JetBrains Mono', 'Fira Code', 'Courier New', monospace;
    position: fixed;
    inset: 0;
    z-index: 9999;
    display: block;
    overflow: hidden;
    box-sizing: border-box;
    background: radial-gradient(circle at 50% 40%, #0b1410 0%, var(--term-bg) 70%);
    color: var(--term-fg);
    font-family: var(--term-font);
    font-size: 13px;
    line-height: 1.6;
    text-align: left;
  }
  :where(html[data-preloader-pending] .preloader-terminal) .matrix-rain { display: none; }
  :where(html[data-preloader-pending] .preloader-terminal) .terminal-main {
    position: relative;
    z-index: 2;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    width: 100%;
    height: 100%;
    padding: clamp(16px, 4vw, 40px);
  }
  :where(html[data-preloader-pending] .preloader-terminal) .terminal-chrome {
    display: flex;
    align-items: center;
    gap: 12px;
    box-sizing: border-box;
    padding: 8px 12px;
    border: 1px solid rgba(215, 227, 220, 0.12);
    border-radius: 8px;
    background: rgba(8, 17, 12, 0.85);
    color: var(--term-dim);
    font-size: 11px;
  }
  :where(html[data-preloader-pending] .preloader-terminal) .chrome-dots { display: flex; gap: 6px; }
  :where(html[data-preloader-pending] .preloader-terminal) .chrome-dot {
    display: inline-block; width: 9px; height: 9px; border-radius: 50%; background: var(--term-dim);
  }
  :where(html[data-preloader-pending] .preloader-terminal) .chrome-title {
    margin: 0 auto; color: var(--term-dim); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  }
  :where(html[data-preloader-pending] .preloader-terminal) .chrome-hint { white-space: nowrap; }
  :where(html[data-preloader-pending] .preloader-terminal) .terminal-body {
    flex: 1; min-height: 0; display: flex; flex-direction: column; justify-content: center; overflow: hidden;
  }
  :where(html[data-preloader-pending] .preloader-terminal) .terminal-output {
    width: 100%; max-width: 880px; margin: 0 auto; font-family: var(--term-font);
  }
  :where(html[data-preloader-pending] .preloader-terminal) .terminal-line {
    display: flex; align-items: center; flex-wrap: wrap; gap: 0.4em; min-height: 1.7em;
  }
  :where(html[data-preloader-pending] .preloader-terminal) .terminal-prompt {
    color: var(--term-green); white-space: nowrap; text-shadow: 0 0 8px rgba(165, 214, 0, 0.35);
  }
  :where(html[data-preloader-pending] .preloader-terminal) .typed-command { color: var(--term-fg); }
  :where(html[data-preloader-pending] .preloader-terminal) .block-cursor {
    color: var(--term-green); text-shadow: 0 0 8px rgba(165, 214, 0, 0.65);
  }
  :where(html[data-preloader-pending] .preloader-terminal) .terminal-ticker {
    position: absolute; right: clamp(16px, 4vw, 40px); bottom: clamp(16px, 4vw, 40px);
    z-index: 3; display: flex; align-items: center; gap: 8px; color: var(--term-dim); font-size: 11px;
  }
  :where(html[data-preloader-pending] .preloader-terminal) .ticker-value { color: var(--term-green); }
  :where(html[data-preloader-pending] .preloader-terminal) .ticker-bars { color: var(--term-green); letter-spacing: 0.05em; }
  :where(html[data-preloader-pending] .preloader-terminal) .terminal-hint {
    position: absolute; left: clamp(16px, 4vw, 40px); bottom: clamp(16px, 4vw, 40px);
    z-index: 3; color: var(--term-dim); font-size: 11px;
  }
`

export default defineNuxtConfig({
  cacheDir: '/tmp/nuxt-cache',
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  ssr: true,

  modules: ['@nuxtjs/tailwindcss', 'nuxt-github-pages'],

  components: [{ path: '~/components', pathPrefix: false }],

  tailwindcss: {
    cssPath: '~/assets/css/main.css',
    viewer: false,
  },

  app: {
    baseURL,
    head: {
      htmlAttrs: {
        lang: 'en',
        class: 'scroll-smooth',
      },
      script: [
        {
          key: 'preloader-boot',
          tagPriority: -5,
          innerHTML: preloaderBootScript,
        },
      ],
      style: [
        {
          key: 'preloader-critical',
          tagPriority: -4,
          innerHTML: preloaderCriticalCss,
        },
      ],
      meta: [
        { name: 'theme-color', content: '#000000' },
        { name: 'color-scheme', content: 'dark' },
        { name: 'author', content: 'Marcelo Matias' },
        { name: 'robots', content: 'index, follow' },
        {
          'http-equiv': 'Content-Security-Policy',
          content:
            "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; img-src 'self' data: https: blob:; font-src 'self' data: https://fonts.gstatic.com; connect-src 'self' https: ws: wss:; media-src 'self' data: blob: https:; object-src 'none'; base-uri 'self'; form-action 'self';",
        },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: `${baseURL}favicon.svg` },
        { rel: 'manifest', href: `${baseURL}site.webmanifest` },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap',
        },
      ],
    },
  },

  runtimeConfig: {
    public: {
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'https://matiaslance.github.io',
      contactApiToken: process.env.CONTACT_API_TOKEN,
    },
  },

  nitro: {
    compressPublicAssets: true,
  },

  server: {
    proxy: {
      '/api/contact': {
        target: 'http://localhost:3001',
        changeOrigin: true,
        secure: false,
      },
    },
  },

  typescript: {
    strict: true,
    typeCheck: false,
    shim: false,
  },
})