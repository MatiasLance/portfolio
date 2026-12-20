function getHashId(hash: string): string {
  const raw = hash.replace(/^#/, '')
  try {
    return decodeURIComponent(raw)
  } catch {
    return raw
  }
}

function normalizeHash(hash: string): string {
  const id = getHashId(hash)
  return id ? `#${id}` : ''
}

function scrollToHashTarget(hash: string): boolean {
  if (!import.meta.client) return false

  const target = document.getElementById(getHashId(hash))
  if (!target) return false

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  target.scrollIntoView({
    behavior: reducedMotion ? 'auto' : 'smooth',
    block: 'start',
  })
  return true
}

/**
 * Scrolls to the section referenced by `route.hash` whenever it changes.
 * Handles deep links, browser back/forward, and hash updates from any link.
 */
export function useHashScrollWatcher() {
  const route = useRoute()

  watch(
    () => route.hash,
    async (hash: string) => {
      if (!import.meta.client || !hash) return
      await nextTick()
      scrollToHashTarget(hash)
    },
    { immediate: true },
  )
}

/**
 * Handles in-page bookmark links without touching the current pathname.
 * The anchor still has a real `href="#section"` so it works without JS.
 */
export function useHashNavigation() {
  const route = useRoute()
  const router = useRouter()

  async function navigateToHash(event: MouseEvent, hash: string) {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return
    }

    if (!import.meta.client) return

    const normalizedHash = normalizeHash(hash)
    if (!normalizedHash || !document.getElementById(getHashId(normalizedHash))) return

    event.preventDefault()

    if (route.hash === normalizedHash) {
      scrollToHashTarget(normalizedHash)
      return
    }

    // Preserve path/query and only update the hash. Vue Router re-applies
    // app.baseURL (/portfolio/) exactly once.
    await router.replace({
      path: route.path,
      query: route.query,
      hash: normalizedHash,
    })
  }

  return { navigateToHash }
}
