import { ref } from 'vue'

/**
 * Base speed multiplier for the whole preloader sequence.
 *
 * 1   = designed speed (~6.4s for the implemented Step 2)
 * 2   = twice as fast
 * 0.5 = twice as slow
 *
 * To stretch the current Step 2 to roughly 15s, use ~0.42.
 */
export const SPEED = 1

const STORAGE_KEY = 'portfolio-preloader-seen'

// Module-level state so every usePreloader() call shares the same instance.
// Start visible so the preloader markup is rendered during SSR and can paint
// immediately. The inline boot script hides it before paint when already seen,
// and the component unmounts it after hydration in that case.
const visible = ref(true)
const alreadySeen = ref(false)
const forced = ref(false)

let initialized = false

function init() {
  if (initialized || typeof window === 'undefined') return
  initialized = true

  try {
    forced.value = new URLSearchParams(window.location.search).get('preloader') === '1'
  } catch {
    forced.value = false
  }

  try {
    alreadySeen.value = window.sessionStorage.getItem(STORAGE_KEY) === '1'
  } catch {
    alreadySeen.value = false
  }
}

export function usePreloader() {
  init()

  function markSeen() {
    if (typeof window === 'undefined') return
    try {
      window.sessionStorage.setItem(STORAGE_KEY, '1')
      alreadySeen.value = true
    } catch {
      // sessionStorage can be unavailable in private/restricted contexts.
    }
  }

  function hide() {
    visible.value = false
  }

  return {
    visible,
    alreadySeen,
    forced,
    markSeen,
    hide,
    SPEED,
  }
}
