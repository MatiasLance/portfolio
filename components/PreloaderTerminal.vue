<template>
  <div
    v-if="visible"
    class="preloader-terminal"
    :class="{ 'is-exiting': exiting, 'is-reduced': reducedMotion }"
    role="status"
    aria-live="polite"
    aria-label="Terminal preloader. Click or press any key to skip."
    @click="onSkip"
  >
    <!-- Ambient matrix rain -->
    <div v-if="!reducedMotion" class="matrix-rain" aria-hidden="true">
      <span
        v-for="column in matrixColumns"
        :key="column.id"
        class="matrix-column"
        :style="column.style"
      >{{ column.chars }}</span>
    </div>

    <!-- CRT scanline + vignette are ::before / ::after on the root -->
    <div class="terminal-main" aria-hidden="true">
      <div class="terminal-chrome">
        <span class="chrome-dots" aria-hidden="true">
          <span class="chrome-dot chrome-dot-red"></span>
          <span class="chrome-dot chrome-dot-amber"></span>
          <span class="chrome-dot chrome-dot-green"></span>
        </span>
        <span class="chrome-title">guest@portfolio — zsh</span>
        <span class="chrome-hint">click or press any key to skip</span>
      </div>

      <div class="terminal-body">
        <div class="terminal-output">
          <div class="terminal-line command-line">
            <span class="terminal-prompt">{{ PROMPT }}</span>
            <span class="typed-command">{{ typedCommand }}</span>
            <span class="block-cursor" aria-hidden="true">█</span>
          </div>

          <div v-if="greetingVisible" class="terminal-line output-line">
            <span class="line-text">{{ GREETING }}</span>
          </div>

          <template v-for="line in loadingLines" :key="line.id">
            <div v-if="line.visible" class="terminal-line loading-line">
              <span class="badge" :class="line.status === 'ok' ? 'badge-ok' : 'badge-spinner'">
                <span class="badge-bracket">[</span>
                <span class="badge-state">{{ line.status === 'ok' ? 'OK' : (reducedMotion ? '..' : spinnerChar) }}</span>
                <span class="badge-bracket">]</span>
              </span>
              <span class="line-text">{{ line.text }}</span>
              <span v-if="line.status === 'ok'" class="inline-progress">{{ progressString(line.progress) }}</span>
              <span v-if="line.showCheck" class="progress-check" aria-hidden="true">✓</span>
              <span
                v-if="line.sweep && !reducedMotion"
                :key="line.sweepId"
                class="scan-sweep"
                aria-hidden="true"
              ></span>
            </div>
          </template>

          <div v-if="readyVisible" class="terminal-line ready-line">
            <span class="ready-check" aria-hidden="true">✓</span>
            <span class="ready-text">{{ READY }}</span>
            <span v-if="!reducedMotion" class="ready-ring" aria-hidden="true"></span>
          </div>
        </div>
      </div>

      <div v-if="!reducedMotion" class="terminal-ticker" aria-hidden="true">
        <span class="ticker-label">sys:</span>
        <span class="ticker-value">{{ tickerPercent }}%</span>
        <span class="ticker-bars">{{ tickerBars }}</span>
      </div>

      <div v-if="!reducedMotion" class="terminal-hint" aria-hidden="true">
        click or press any key to skip
      </div>
    </div>

    <!-- Exit: electric lightning burst -->
    <div v-if="exiting" class="lightning-exit" aria-hidden="true">
      <div class="lightning-flash"></div>

      <svg
        class="lightning-bolts"
        viewBox="0 0 1000 1000"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <polyline
          v-for="bolt in lightningBolts"
          :key="bolt.id"
          :points="bolt.points"
          :stroke-width="bolt.width"
          class="lightning-bolt"
          :style="{
            '--bolt-delay': bolt.delay,
            '--bolt-duration': bolt.duration,
            '--bolt-opacity': bolt.opacity,
          }"
          fill="none"
          stroke="currentColor"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, reactive, ref } from 'vue'
import { SPEED, usePreloader } from '~/composables/usePreloader'

/**
 * CLI terminal preloader — greeting + fake loading + lightning exit.
 *
 * Tunables:
 * - SPEED in composables/usePreloader.ts scales the entire sequence.
 * - TYPING_SPEED / TYPE_JITTER control character-by-character typing.
 * - BOLT_COUNT controls lightning bolts during exit.
 */
const TYPING_SPEED = 55
const TYPE_JITTER = 22
const BOLT_COUNT = 9
const SPEED_VALUE = Math.max(0.1, SPEED)

const COMMAND = './greet --user'
const PROMPT = 'guest@portfolio:~$'
const GREETING = 'Hello, welcome! Initializing portfolio...'
const READY = 'Portfolio ready'

// Use a char code for backslash to avoid escaping pitfalls in setup code.
const SPINNER_FRAMES = ['|', '/', '-', String.fromCharCode(92)]
const MATRIX_GLYPHS = '01<>[]{}#$%&*+=?/|ABCDEF'.split('')

interface LoadingLine {
  id: number
  text: string
  visible: boolean
  status: 'spinner' | 'ok'
  progress: number
  showCheck: boolean
  sweep: boolean
  sweepId: number
}

interface MatrixColumn {
  id: number
  chars: string
  style: Record<string, string>
}

interface LightningBolt {
  id: number
  points: string
  width: number
  delay: string
  duration: string
  opacity: number
}

const { visible, hide, markSeen } = usePreloader()

const reducedMotion = ref(false)
const exiting = ref(false)

const typedCommand = ref('')
const greetingVisible = ref(false)
const readyVisible = ref(false)

const spinnerFrame = ref(0)
const spinnerChar = computed(() => SPINNER_FRAMES[spinnerFrame.value % SPINNER_FRAMES.length])

const loadingLines = reactive<LoadingLine[]>([
  { id: 1, text: 'Loading profile...', visible: false, status: 'spinner', progress: 0, showCheck: false, sweep: false, sweepId: 0 },
  { id: 2, text: 'Mounting projects...', visible: false, status: 'spinner', progress: 0, showCheck: false, sweep: false, sweepId: 0 },
  { id: 3, text: 'Starting server...', visible: false, status: 'spinner', progress: 0, showCheck: false, sweep: false, sweepId: 0 },
])

const tickerPercent = ref(12)
const tickerBars = computed(() => {
  const filled = Math.min(5, Math.max(2, Math.round(tickerPercent.value / 12)))
  return '▮'.repeat(filled) + '▯'.repeat(5 - filled)
})

const matrixColumns = ref<MatrixColumn[]>([])
const lightningBolts = ref<LightningBolt[]>([])

// ---- Cancellable timers -----------------------------------------------------
const timers = new Map<number, () => void>()
let spinnerTimer: ReturnType<typeof setInterval> | null = null
let tickerTimer: ReturnType<typeof setInterval> | null = null
let exitTimer: ReturnType<typeof setTimeout> | null = null
let cancelled = false
let bodyLocked = false
let previousBodyOverflow = ''

function scaled(ms: number) {
  return Math.max(16, ms / SPEED_VALUE)
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => {
    if (cancelled) {
      resolve()
      return
    }
    const id = window.setTimeout(() => {
      timers.delete(id)
      resolve()
    }, ms)
    timers.set(id, resolve)
  })
}

function clearTimers() {
  timers.forEach((resolve, id) => {
    window.clearTimeout(id)
    resolve()
  })
  timers.clear()
}

// ---- Ambient effects --------------------------------------------------------
function startSpinner() {
  spinnerTimer = window.setInterval(() => {
    spinnerFrame.value = (spinnerFrame.value + 1) % SPINNER_FRAMES.length
  }, scaled(110))
}

function startTicker() {
  tickerTimer = window.setInterval(() => {
    const delta = Math.round(Math.random() * 6 - 3)
    tickerPercent.value = Math.min(34, Math.max(6, tickerPercent.value + delta))
  }, scaled(1200))
}

function buildMatrix() {
  const count = 18
  matrixColumns.value = Array.from({ length: count }, (_, i) => {
    const chars = Array.from(
      { length: 14 },
      () => MATRIX_GLYPHS[Math.floor(Math.random() * MATRIX_GLYPHS.length)] ?? '0',
    ).join('\n')

    const style: Record<string, string> = {
      left: `${((i / count) * 100 + Math.random() * 2).toFixed(2)}%`,
      animationDuration: `${(8 + Math.random() * 8).toFixed(2)}s`,
      animationDelay: `${(-Math.random() * 12).toFixed(2)}s`,
      fontSize: `${(10 + Math.random() * 4).toFixed(1)}px`,
      opacity: (0.12 + Math.random() * 0.22).toFixed(2),
    }

    return { id: i, chars, style }
  })
}

function buildLightningBolts() {
  const bolts: LightningBolt[] = []

  for (let i = 0; i < BOLT_COUNT; i++) {
    const startX = Math.random() * 1000
    const startY = Math.random() * 160
    const endX = startX + (Math.random() - 0.5) * 560
    const endY = 820 + Math.random() * 200

    const segments = 7 + Math.floor(Math.random() * 5)
    const pts: Array<{ x: number; y: number }> = [{ x: startX, y: startY }]

    for (let s = 1; s < segments; s++) {
      const t = s / segments
      const baseX = startX + (endX - startX) * t
      const baseY = startY + (endY - startY) * t
      const jitter = 55 + Math.random() * 70
      pts.push({
        x: baseX + (Math.random() - 0.5) * jitter,
        y: baseY + (Math.random() - 0.5) * jitter * 0.55,
      })
    }
    pts.push({ x: endX, y: endY })

    bolts.push({
      id: i,
      points: pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' '),
      width: 1.4 + Math.random() * 2.4,
      delay: `${(Math.random() * 0.18).toFixed(2)}s`,
      duration: `${(0.48 + Math.random() * 0.32).toFixed(2)}s`,
      opacity: Number((0.68 + Math.random() * 0.32).toFixed(2)),
    })
  }

  lightningBolts.value = bolts
}

// ---- Rendering helpers ------------------------------------------------------
function progressString(progress: number) {
  const total = 10
  const filled = Math.max(0, Math.min(total, Math.round((progress / 100) * total)))
  return '█'.repeat(filled) + '░'.repeat(total - filled)
}

// ---- Sequence ---------------------------------------------------------------
async function runLoadingLine(line: LoadingLine) {
  line.visible = true

  if (reducedMotion.value) {
    line.status = 'ok'
    line.progress = 100
    line.showCheck = true
    await sleep(scaled(120))
    return
  }

  line.status = 'spinner'
  await sleep(scaled(350))
  if (cancelled) return

  // Snap spinner -> bright green OK, trigger pop/glow + sweep.
  line.status = 'ok'
  line.sweepId += 1
  line.sweep = true

  await sleep(scaled(40))
  if (cancelled) return

  // Inline block progress bar to 100% over ~400ms.
  for (let step = 1; step <= 10; step++) {
    if (cancelled) return
    await sleep(scaled(40))
    line.progress = step * 10
  }

  line.showCheck = true
  await sleep(scaled(80))
}

async function runSequence() {
  await sleep(scaled(120))
  if (cancelled) return

  if (reducedMotion.value) {
    typedCommand.value = COMMAND
  } else {
    for (const char of COMMAND) {
      if (cancelled) return
      typedCommand.value += char
      await sleep(scaled(TYPING_SPEED + Math.random() * TYPE_JITTER))
    }
  }

  if (cancelled) return
  await sleep(scaled(150))
  if (cancelled) return

  greetingVisible.value = true
  await sleep(scaled(450))
  if (cancelled) return

  for (const line of loadingLines) {
    if (cancelled) return
    await runLoadingLine(line)
  }

  if (cancelled) return

  readyVisible.value = true
  await sleep(scaled(850))
  if (cancelled) return

  startExit()
}

// ---- Exit: lightning burst --------------------------------------------------
function restoreBody() {
  if (!bodyLocked || typeof document === 'undefined') return
  document.body.style.overflow = previousBodyOverflow
  bodyLocked = false
}

function clearDocumentState() {
  if (typeof document === 'undefined') return
  const root = document.documentElement
  root.removeAttribute('data-preloader-exiting')
  root.removeAttribute('data-preloader-pending')
}

function finishExit() {
  clearDocumentState()
  restoreBody()
  hide()
}

function startExit() {
  if (exiting.value || !visible.value) return

  exiting.value = true
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('data-preloader-exiting', '')
  }

  markSeen()
  cancelled = true
  clearTimers()

  if (!reducedMotion.value) {
    buildLightningBolts()
  }

  const delay = reducedMotion.value ? 180 : 940
  exitTimer = window.setTimeout(() => {
    exitTimer = null
    finishExit()
  }, delay)
}

function onSkip() {
  startExit()
}

onMounted(() => {
  reducedMotion.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const pending = document.documentElement.hasAttribute('data-preloader-pending')

  if (!visible.value || !pending) {
    visible.value = false
    return
  }

  previousBodyOverflow = document.body.style.overflow
  document.body.style.overflow = 'hidden'
  bodyLocked = true

  window.addEventListener('click', onSkip)
  window.addEventListener('keydown', onSkip)

  if (!reducedMotion.value) {
    startSpinner()
    startTicker()
    buildMatrix()
  }

  runSequence()
})

onBeforeUnmount(() => {
  cancelled = true
  clearTimers()

  if (spinnerTimer) {
    clearInterval(spinnerTimer)
    spinnerTimer = null
  }
  if (tickerTimer) {
    clearInterval(tickerTimer)
    tickerTimer = null
  }
  if (exitTimer) {
    clearTimeout(exitTimer)
    exitTimer = null
  }

  window.removeEventListener('click', onSkip)
  window.removeEventListener('keydown', onSkip)
  clearDocumentState()
  restoreBody()
})
</script>

<style scoped src="./PreloaderTerminal.css"></style>