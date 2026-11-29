<template>
  <Teleport to="body">
    <div
      v-if="visible"
      class="portal-preloader"
      :class="{ 'is-exiting': exiting, 'is-warping': warping }"
      role="status"
      aria-live="polite"
      :aria-label="`Portal transfer initializing. ${displayName}. ${displayRole}.`"
    >
      <button
        type="button"
        class="portal-skip"
        aria-label="Skip portal intro"
        @click="skipPortal"
      >
        Skip Portal
      </button>

      <div class="portal-field" aria-hidden="true">
        <div class="portal-grid" />
        <div class="portal-sweep" />
        <div class="portal-rings">
          <span
            v-for="ring in 5"
            :key="`ring-${ring}`"
            class="portal-ring"
            :style="{ '--index': ring }"
          />
        </div>
        <div class="portal-arcs">
          <span
            v-for="arc in 3"
            :key="`arc-${arc}`"
            class="portal-arc"
            :style="{ '--index': arc }"
          />
        </div>
        <div class="portal-core" />
        <div class="portal-flash" />
      </div>

      <div class="portal-frame">
        <div class="portal-status" aria-hidden="true">
          <span class="portal-status-dot" />
          <span>{{ statusText }}</span>
          <span class="portal-status-line" />
          <span class="portal-status-code">0x{{ displayAlias.toUpperCase() }}</span>
        </div>

        <div class="portal-identity" aria-hidden="true">
          <p class="portal-alias">{{ displayAlias }}</p>

          <h1 class="portal-name">
            <template v-for="(group, wordIndex) in nameWords" :key="`name-word-${wordIndex}`">
              <span class="portal-word">
                <span
                  v-for="(char, charIndex) in group.chars"
                  :key="`name-char-${wordIndex}-${charIndex}`"
                  class="portal-char"
                  :class="{ 'is-visible': group.offset + charIndex < nameCount }"
                >{{ char }}</span>
              </span>
              <span v-if="wordIndex < nameWords.length - 1" class="portal-word-space">{{ ' ' }}</span>
            </template>
          </h1>

          <p class="portal-role">
            <template v-for="(group, wordIndex) in roleWords" :key="`role-word-${wordIndex}`">
              <span class="portal-word">
                <span
                  v-for="(char, charIndex) in group.chars"
                  :key="`role-char-${wordIndex}-${charIndex}`"
                  class="portal-char"
                  :class="{ 'is-visible': group.offset + charIndex < roleCount }"
                >{{ char }}</span>
              </span>
              <span v-if="wordIndex < roleWords.length - 1" class="portal-word-space">{{ ' ' }}</span>
            </template>
          </p>
        </div>

        <div class="portal-stack" aria-hidden="true">
          <span
            v-for="(item, index) in stack"
            :key="item"
            class="portal-pill"
            :class="{ 'is-visible': index < stackCount }"
          >
            {{ item }}
          </span>
        </div>

        <p class="portal-footer" aria-hidden="true">
          <span>PORTAL TRANSFER / 2026</span>
          <span class="portal-footer-rule" />
          <span>ENTERING INTERFACE</span>
        </p>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { profile } from '~/data/portfolio'

const displayName = 'Marcelo Matias'
const displayRole = profile.role
const displayAlias = 'Lance'

const stack = [
  'Laravel 13',
  'Laravel Reverb',
  'Nuxt 4',
  'Vue 3',
  'TypeScript',
  'MySQL',
  'Docker',
  'Nginx',
]

type WordGroup = {
  word: string
  chars: string[]
  offset: number
}

function groupWords(value: string): WordGroup[] {
  let offset = 0

  return value.split(' ').map((word) => {
    const chars = Array.from(word)
    const group = { word, chars, offset }
    offset += chars.length
    return group
  })
}

const nameWords = groupWords(displayName)
const roleWords = groupWords(displayRole)
const nameChars = Array.from(displayName)
const roleChars = Array.from(displayRole)

const visible = ref(true)
const exiting = ref(false)
const reducedMotion = ref(false)
const warping = ref(false)
const nameCount = ref(0)
const roleCount = ref(0)
const stackCount = ref(0)
const statusText = ref('RIFT DETECTED // OPENING PORTAL')

const timers: ReturnType<typeof setTimeout>[] = []
let previousOverflow = ''

function schedule(delay: number, callback: () => void) {
  const timer = setTimeout(callback, delay)
  timers.push(timer)
}

function unlockScroll() {
  if (typeof document !== 'undefined') {
    document.body.style.overflow = previousOverflow
  }
}

function skipPortal() {
  timers.forEach(clearTimeout)
  timers.length = 0
  statusText.value = 'PORTAL SKIPPED // ENTERING'
  warping.value = true
  exiting.value = true
  schedule(320, () => {
    visible.value = false
    unlockScroll()
  })
}

onMounted(() => {
  reducedMotion.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (reducedMotion.value) {
    visible.value = false
    return
  }

  previousOverflow = document.body.style.overflow
  document.body.style.overflow = 'hidden'

  const nameStart = 4000
  const nameInterval = 110
  const roleStart = 5600
  const roleInterval = 75
  const stackStart = 8200
  const pillInterval = 320
  const pillDuration = 300
  const stackEnd = stackStart + (stack.length - 1) * pillInterval + pillDuration
  const warpStart = 11000
  const exitStart = 11800
  const unmountAt = 12600

  nameChars.forEach((_, index) => {
    schedule(nameStart + index * nameInterval, () => {
      nameCount.value = index + 1
    })
  })

  roleChars.forEach((_, index) => {
    schedule(roleStart + index * roleInterval, () => {
      roleCount.value = index + 1
    })
  })

  stack.forEach((_, index) => {
    schedule(stackStart + index * pillInterval, () => {
      stackCount.value = index + 1
    })
  })

  schedule(4000, () => {
    statusText.value = 'IDENTITY SYNC // MARCELO MATIAS'
  })

  schedule(stackStart, () => {
    statusText.value = 'STACK TRANSFER // ACTIVE'
  })

  schedule(warpStart, () => {
    warping.value = true
    statusText.value = 'WARP SURGE // ENTERING'
  })

  schedule(exitStart, () => {
    exiting.value = true
  })

  schedule(unmountAt, () => {
    visible.value = false
    unlockScroll()
  })
})

onBeforeUnmount(() => {
  timers.forEach(clearTimeout)
  unlockScroll()
})
</script>

<style scoped>
.portal-preloader {
  position: fixed;
  inset: 0;
  z-index: 200;
  display: grid;
  place-items: center;
  overflow: hidden;
  background: #000000;
  color: #ffffff;
  pointer-events: none;
  opacity: 1;
  transition: opacity 0.45s cubic-bezier(0.16, 1, 0.3, 1);
}

.portal-preloader.is-exiting {
  opacity: 0;
}

.portal-skip {
  position: absolute;
  top: 1rem;
  right: 1rem;
  z-index: 3;
  pointer-events: auto;
  min-height: 2rem;
  padding: 0.45rem 0.75rem;
  border: 1px solid rgba(255, 255, 255, 0.24);
  border-radius: 0.375rem;
  background: rgba(255, 255, 255, 0.04);
  color: rgba(255, 255, 255, 0.72);
  font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 9px;
  line-height: 1;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  cursor: pointer;
  transition: background 0.2s ease, border-color 0.2s ease, color 0.2s ease;
}

.portal-skip:hover,
.portal-skip:focus-visible {
  border-color: rgba(255, 255, 255, 0.5);
  background: rgba(255, 255, 255, 0.09);
  color: #ffffff;
  outline: none;
}

.portal-field {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  overflow: hidden;
}

.portal-grid {
  position: absolute;
  inset: 0;
  opacity: 0.18;
  background-image:
    linear-gradient(to right, rgba(255, 255, 255, 0.055) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(255, 255, 255, 0.055) 1px, transparent 1px);
  background-size: 72px 72px;
  mask-image: radial-gradient(ellipse 62% 56% at 50% 50%, black 0%, transparent 78%);
  -webkit-mask-image: radial-gradient(ellipse 62% 56% at 50% 50%, black 0%, transparent 78%);
}

.portal-sweep {
  position: absolute;
  inset: -20% -40%;
  background: linear-gradient(
    100deg,
    transparent 42%,
    rgba(255, 255, 255, 0.1) 49%,
    rgba(255, 255, 255, 0.22) 50%,
    rgba(255, 255, 255, 0.1) 51%,
    transparent 58%
  );
  transform: translateX(-120%);
  animation: portal-sweep 3.2s cubic-bezier(0.22, 0.61, 0.36, 1) 0.2s both;
  mix-blend-mode: screen;
}

.portal-rings {
  position: relative;
  width: min(72vmin, 46rem);
  aspect-ratio: 1;
}

.portal-ring {
  position: absolute;
  inset: calc(var(--index) * 5.5%);
  border: 1px solid rgba(255, 255, 255, 0.72);
  border-radius: 9999px;
  scale: 0;
  opacity: 0;
  will-change: scale, opacity, rotate;
  animation:
    portal-ring-open 1.1s cubic-bezier(0.16, 1, 0.3, 1) both,
    portal-ring-spin 8s linear infinite;
  animation-delay: calc((var(--index) - 1) * 0.16s), calc((var(--index) - 1) * 0.16s);
}

.is-warping .portal-ring {
  scale: 1.28;
  opacity: 1;
  transition: scale 0.6s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.35s ease;
}

.portal-arcs {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
}

.portal-arc {
  position: absolute;
  inset: 0;
  margin: auto;
  width: min(62vmin, 40rem);
  aspect-ratio: 1;
  border-radius: 9999px;
  border: 2px solid transparent;
  border-top-color: #ffffff;
  border-right-color: rgba(255, 255, 255, 0.34);
  opacity: 0.82;
  filter: drop-shadow(0 0 12px rgba(255, 255, 255, 0.45));
  rotate: 0deg;
  animation: portal-arc-spin 2.2s linear infinite;
  animation-delay: calc((var(--index) - 1) * 0.28s);
}

.is-warping .portal-arc {
  scale: 1.18;
  opacity: 1;
  transition: scale 0.5s ease, opacity 0.3s ease;
}

.portal-core {
  position: absolute;
  inset: 0;
  margin: auto;
  width: 1.25rem;
  height: 1.25rem;
  border-radius: 9999px;
  background: #ffffff;
  box-shadow:
    0 0 22px rgba(255, 255, 255, 0.95),
    0 0 72px rgba(255, 255, 255, 0.42);
  animation: portal-core-pulse 1.5s ease-in-out infinite;
}

.is-warping .portal-core {
  scale: 2.8;
  opacity: 0;
  transition: scale 0.55s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.4s ease;
}

.portal-flash {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0.95), transparent 34%);
  opacity: 0;
  scale: 0.4;
  pointer-events: none;
}

.is-warping .portal-flash {
  animation: portal-flash 0.75s cubic-bezier(0.16, 1, 0.3, 1) both;
}

.portal-frame {
  position: relative;
  z-index: 1;
  display: flex;
  width: min(100%, 78rem);
  min-height: min(74vh, 40rem);
  flex-direction: column;
  justify-content: space-between;
  padding: 1.5rem 1.25rem;
}

.portal-status {
  display: flex;
  align-items: center;
  gap: 0.625rem;
  font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 9px;
  line-height: 1;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.58);
  animation: portal-status-in 0.8s cubic-bezier(0.16, 1, 0.3, 1) both;
}

.portal-status-dot {
  width: 0.375rem;
  height: 0.375rem;
  border-radius: 9999px;
  background: #ffffff;
  box-shadow: 0 0 12px rgba(255, 255, 255, 0.8);
  animation: portal-dot 1.4s ease-in-out infinite;
}

.portal-status-line {
  height: 1px;
  flex: 1;
  max-width: 5rem;
  background: linear-gradient(to right, rgba(255, 255, 255, 0.28), transparent);
}

.portal-status-code {
  color: rgba(255, 255, 255, 0.34);
}

.portal-identity {
  margin-top: auto;
  margin-bottom: auto;
  padding: 3.5rem 0;
}

.portal-alias {
  margin-bottom: 1rem;
  font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 10px;
  line-height: 1;
  letter-spacing: 0.36em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.42);
  animation: portal-status-in 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.2s both;
}

.portal-name {
  font-size: clamp(2.5rem, 8.5vw, 6.75rem);
  font-weight: 600;
  line-height: 0.98;
  letter-spacing: -0.055em;
  text-transform: uppercase;
  white-space: pre-wrap;
}

.portal-role {
  margin-top: 1.25rem;
  font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: clamp(0.62rem, 1.5vw, 0.82rem);
  line-height: 1.7;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.62);
  white-space: pre-wrap;
}

.portal-word {
  display: inline-block;
  white-space: nowrap;
}

.portal-word-space {
  white-space: pre;
}

.portal-char {
  display: inline-block;
  transform-origin: 50% 72%;
  opacity: 0;
  transform: scale(0.42) translateY(0.16em);
  will-change: opacity, filter, transform, text-shadow;
}

.portal-char.is-visible {
  animation: portal-char-pop 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

.portal-name .portal-char,
.portal-role .portal-char {
  text-shadow:
    0 1px 0 rgba(255, 255, 255, 0.16),
    0 2px 0 rgba(255, 255, 255, 0.06),
    0 14px 30px rgba(0, 0, 0, 0.95);
}

.portal-stack {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  padding-top: 0.5rem;
  padding-bottom: 0.75rem;
}

.portal-pill {
  display: inline-flex;
  align-items: center;
  min-height: 2rem;
  padding: 0 0.75rem;
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 0.375rem;
  background: rgba(255, 255, 255, 0.025);
  font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 10px;
  line-height: 1;
  letter-spacing: 0.08em;
  color: rgba(255, 255, 255, 0.72);
  opacity: 0;
  transform: scale(0.72) translateY(10px);
  transform-origin: 50% 60%;
  will-change: transform, opacity;
}

.portal-pill.is-visible {
  animation: portal-pill-pop 0.6s cubic-bezier(0.16, 1, 0.3, 1) both;
}

.portal-footer {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 9px;
  line-height: 1;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.3);
  animation: portal-status-in 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.35s both;
}

.portal-footer-rule {
  height: 1px;
  flex: 1;
  background: linear-gradient(to right, rgba(255, 255, 255, 0.18), transparent);
}

@keyframes portal-ring-open {
  0% {
    scale: 0;
    opacity: 0;
  }

  100% {
    scale: 1;
    opacity: 0.72;
  }
}

@keyframes portal-ring-spin {
  to {
    rotate: 360deg;
  }
}

@keyframes portal-arc-spin {
  to {
    rotate: 360deg;
  }
}

@keyframes portal-core-pulse {
  0%,
  100% {
    scale: 1;
    opacity: 0.88;
  }

  50% {
    scale: 1.18;
    opacity: 1;
  }
}

@keyframes portal-flash {
  0% {
    opacity: 0;
    scale: 0.35;
  }

  22% {
    opacity: 1;
    scale: 1;
  }

  100% {
    opacity: 0;
    scale: 1.9;
  }
}

@keyframes portal-sweep {
  0% {
    transform: translateX(-120%);
  }

  100% {
    transform: translateX(120%);
  }
}

@keyframes portal-status-in {
  0% {
    opacity: 0;
    transform: translateY(10px);
  }

  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes portal-dot {
  0%,
  100% {
    opacity: 0.45;
    scale: 0.85;
  }

  50% {
    opacity: 1;
    scale: 1.15;
  }
}

@keyframes portal-char-pop {
  0% {
    opacity: 0;
    transform: scale(0.42) translateY(0.16em);
    filter: blur(3px) brightness(2);
    text-shadow:
      0 0 22px rgba(255, 255, 255, 1),
      0 0 48px rgba(255, 255, 255, 0.6);
  }

  48% {
    opacity: 1;
    transform: scale(1.14) translateY(0);
    filter: blur(0) brightness(1.45);
    text-shadow:
      0 0 14px rgba(255, 255, 255, 0.9),
      0 0 34px rgba(255, 255, 255, 0.38);
  }

  72% {
    transform: scale(0.97);
  }

  100% {
    opacity: 1;
    transform: scale(1) translateY(0);
    filter: blur(0) brightness(1);
    text-shadow:
      0 1px 0 rgba(255, 255, 255, 0.16),
      0 2px 0 rgba(255, 255, 255, 0.06),
      0 14px 30px rgba(0, 0, 0, 0.95);
  }
}

@keyframes portal-pill-pop {
  0% {
    opacity: 0;
    transform: scale(0.72) translateY(10px);
  }

  55% {
    opacity: 1;
    transform: scale(1.06) translateY(0);
  }

  100% {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

@media (max-width: 640px) {
  .portal-frame {
    padding: 1.1rem 1rem;
  }

  .portal-identity {
    padding: 2.5rem 0;
  }

  .portal-name {
    font-size: clamp(2.1rem, 12vw, 4rem);
  }
}
</style>
