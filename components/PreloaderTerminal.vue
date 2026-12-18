<template>
  <Teleport to="body">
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

      <!-- Exit stub: shred into horizontal strips -->
      <div v-if="exiting" class="shred-layer" aria-hidden="true">
        <div
          v-for="n in STRIP_COUNT"
          :key="n"
          class="shred-strip"
          :style="stripStyle(n - 1)"
        ></div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, reactive, ref } from 'vue'
import { SPEED, usePreloader } from '~/composables/usePreloader'

/**
 * CLI terminal preloader — implemented Step 2 (greeting + fake loading).
 *
 * Tunables:
 * - SPEED in composables/usePreloader.ts scales the entire sequence.
 * - TYPING_SPEED / TYPE_JITTER control character-by-character typing.
 * - STRIP_COUNT controls the exit "shred" strip count (12–20).
 */
const TYPING_SPEED = 55
const TYPE_JITTER = 22
const STRIP_COUNT = 16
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

// ---- Rendering helpers ------------------------------------------------------
function progressString(progress: number) {
  const total = 10
  const filled = Math.max(0, Math.min(total, Math.round((progress / 100) * total)))
  return '█'.repeat(filled) + '░'.repeat(total - filled)
}

function stripStyle(index: number): Record<string, string> {
  const height = 100 / STRIP_COUNT
  return {
    top: `${(index * height).toFixed(3)}%`,
    height: `${Math.min(100, height + 0.15).toFixed(3)}%`,
    animationDelay: `${index * 18}ms`,
    '--rot': `${(index % 2 === 0 ? -1 : 1) * (2 + (index % 5))}deg`,
    '--fall': `${28 + (index % 4) * 12}vh`,
    '--drift': `${(index % 2 === 0 ? -1 : 1) * (2 + (index % 3) * 3)}vw`,
  }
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

// ---- Exit stub --------------------------------------------------------------
function restoreBody() {
  if (!bodyLocked || typeof document === 'undefined') return
  document.body.style.overflow = previousBodyOverflow
  bodyLocked = false
}

function finishExit() {
  restoreBody()
  hide()
}

function startExit() {
  if (exiting.value || !visible.value) return

  exiting.value = true
  markSeen()
  cancelled = true
  clearTimers()

  const delay = reducedMotion.value ? 180 : 1050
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

  if (!visible.value) return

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
  restoreBody()
})
</script>

<style scoped src="./PreloaderTerminal.css"></style>
