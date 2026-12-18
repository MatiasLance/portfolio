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

      <!-- Full-screen Ubuntu CLI overlay -->
      <div class="ubuntu-cli">
        <div class="cli-header">
          <span class="cli-title">marcelo@portfolio:~$</span>
        </div>

        <div class="cli-container">
          <div class="cli-output" ref="cliOutput" aria-live="polite">
            <div class="cli-line">
              <span class="cli-prompt">marcelo@portfolio:</span>
              <span class="cli-path">~/portfolio</span>
              <span class="cli-cursor"></span>
            </div>

            <div class="cli-line">
              <span class="cli-output-text">Welcome back, Marcelo.</span>
            </div>

            <div class="cli-line">
              <span class="cli-output-text">I see you're ready to build something remarkable.</span>
            </div>

            <div class="cli-line">
              <span class="cli-output-text">Your portfolio needs a resilient platform.</span>
            </div>

            <div class="cli-line">
              <span class="cli-output-text">Shall we start with Docker Compose?</span>
            </div>
          </div>

          <!-- Command input area -->
          <div class="cli-input-area">
            <div class="cli-input-box">
              <span class="cli-prompt">marcelo@portfolio:~$ </span>
              <input
                ref="cliInput"
                type="text"
                @keydown.enter="handleCommand"
                autocomplete="off"
                class="cli-input"
                placeholder="Start project..."
                aria-label="Command input"
              />
            </div>

            <div class="cli-suggestions" ref="cliSuggestions">
              <span class="cli-suggestion" v-for="cmd in suggestions" :key="cmd" @click="selectSuggestion(cmd)">
                {{ cmd }}
              </span>
            </div>
          </div>
        </div>

        <!-- Progress area (simulates docker compose) -->
        <div class="cli-progress" v-if="showProgress">
          <div class="cli-progress-bar" :style="{ width: progress + '%' }" />
          <span class="cli-progress-text">{{ progressText }}</span>
        </div>

        <!-- Success state -->
        <div class="cli-success" v-if="showSuccess">
          <div class="cli-success-icon" />
          <span class="cli-success-text">Infrastructure ready.</span>
          <button
            class="cli-continue-btn"
            @click="complete"
            aria-label="Continue to portfolio"
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { profile } from '~/data/portfolio'

const displayName = 'Marcelo Matias'
const displayRole = profile.role
const displayAlias = 'Lance'

const visible = ref(true)
const exiting = ref(false)
const warping = ref(false)
const reducedMotion = ref(false)

const timers: ReturnType<typeof setTimeout>[] = []
let previousOverflow = ''

const suggestions = [
  'docker compose up',
  'docker compose down',
  'docker compose build',
]

const promptHistory: string[] = []
let commandHistoryIndex = -1

const showProgress = ref(false)
const progress = ref(0)
const progressText = ref('')

const showSuccess = ref(false)

const cliOutput = ref<HTMLElement | null>(null)
const cliInput = ref<HTMLInputElement | null>(null)
const cliSuggestions = ref<HTMLElement | null>(null)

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
  exiting.value = true
  schedule(320, () => {
    visible.value = false
    unlockScroll()
  })
}

function appendLine(text: string, className = '') {
  if (!cliOutput.value) return
  const div = document.createElement('div')
  div.className = `cli-line${className ? ' ' + className : ''}`
  div.textContent = text
  cliOutput.value.appendChild(div)
  cliOutput.value.scrollTop = cliOutput.value.scrollHeight
}

function typeText(element: HTMLElement, text: string, speed = 30) {
  return new Promise<void>(resolve => {
    let i = 0
    element.textContent = ''
    const timer = setInterval(() => {
      if (i < text.length) {
        element.textContent += text.charAt(i)
        i++
      } else {
        clearInterval(timer)
        resolve()
      }
    }, speed)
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

  // Initialize CLI animation sequence
  schedule(500, () => {
    const cursor = cliOutput.value?.querySelector('.cli-cursor')
    if (cursor) cursor.style.opacity = '1'
  })

  schedule(1200, () => {
    appendLine('Welcome back, Marcelo.', '')
  })

  schedule(2200, () => {
    appendLine('I see you\'re ready to build something remarkable.', '')
  })

  schedule(3200, () => {
    appendLine('Your portfolio needs a resilient platform.', '')
  })

  schedule(4200, () => {
    appendLine('Shall we start with Docker Compose?', '')
    // Focus the input after a brief delay
    schedule(4300, () => {
      cliInput.value?.focus()
    })
  })

  // Handle command input
  function onInput(e: Event) {
    const input = e.target as HTMLInputElement
    const value = input.value.trim()

    if (value && e.key === 'Enter') {
      handleCommand(value)
    }
  }

  // Prevent default form submission etc.
  if (cliInput.value) {
    cliInput.value.addEventListener('keydown', onInput)
  }
})

onBeforeUnmount(() => {
  timers.forEach(clearTimeout)
  unlockScroll()
})

// Command handling
function handleCommand(cmd: string) {
  const lowerCmd = cmd.toLowerCase().trim()
  promptHistory.push(cmd)
  commandHistoryIndex = promptHistory.length

  // Add user command to output
  appendLine(`marcelo@portfolio:~$ ${cmd}`, 'user-command')

  // Process commands
  switch (lowerCmd) {
    case 'docker compose up':
      startDockerCompose()
      break
    case 'docker compose down':
      startDockerComposeDown()
      break
    case 'docker compose build':
      startDockerComposeBuild()
      break
    case 'help':
      showHelp()
      break
    default:
      appendLine('<span class="cli-unknown">Command not found.</span>', 'error')
      setTimeout(() => {
        resetInput()
      }, 1500)
  }
}

function startDockerCompose() {
  showProgress.value = true
  progress.value = 0
  progressText.value = 'Building services...'

  // Simulate docker compose steps
  const steps = [
    { text: 'Building web service...', duration: 1000 },
    { text: 'Building db service...', duration: 1000 },
    { text: 'Building nginx service...', duration: 1000 },
    { text: 'Creating network...', duration: 500 },
    { text: 'Starting containers...', duration: 1500 },
    { text: 'Container web-1 is healthy', duration: 500 },
    { text: 'Container db-1 is healthy', duration: 500 },
  ]

  let stepIndex = 0
  const interval = setInterval(() => {
    if (stepIndex < steps.length) {
      const step = steps[stepIndex]
      progressText.value = step.text
      progress.value = Math.min(100, ((stepIndex + 1) / steps.length) * 100)
      stepIndex++
    } else {
      clearInterval(interval)
      showProgress.value = false
      showSuccess.value = true
    }
  }, 600)
}

function startDockerComposeDown() {
  appendLine('<span class="cli-output-text">Stopping containers...</span>', '')
  appendLine('<span class="cli-output-text">Removing containers...</span>', '')
  appendLine('<span class="cli-output-text">Network removed.</span>', '')
  schedule(2000, () => {
    appendLine('<span class="cli-output-text">Done. Type `docker compose up` to restart.</span>', '')
    resetInput()
  })
}

function startDockerComposeBuild() {
  showProgress.value = true
  progress.value = 0
  progressText.value = 'Building images...'

  let stepIndex = 0
  const steps = [
    { text: 'Building web service image...', duration: 800 },
    { text: 'Building db service image...', duration: 800 },
    { text: 'Building nginx service image...', duration: 800 },
    { text: 'Images built successfully.', duration: 500 },
  ]

  const interval = setInterval(() => {
    if (stepIndex < steps.length) {
      const step = steps[stepIndex]
      progressText.value = step.text
      progress.value = Math.min(100, ((stepIndex + 1) / steps.length) * 100)
      stepIndex++
    } else {
      clearInterval(interval)
      progressText.value = 'Build complete.'
      schedule(1500, () => {
        showProgress.value = false
        showSuccess.value = true
      })
    }
  }, 500)
}

function showHelp() {
  appendLine('<span class="cli-output-text">Available commands:</span>', '')
  appendLine('<span class="cli-output-text">  docker compose up     Start the project</span>', '')
  appendLine('<span class="cli-output-text">  docker compose down   Stop the project</span>', '')
  appendLine('<span class="cli-output-text">  docker compose build  Build images</span>', '')
  appendLine('<span class="cli-output-text">  help                Show this help</span>', '')
  schedule(2000, resetInput)
}

function selectSuggestion(cmd: string) {
  handleCommand(cmd)
}

function resetInput() {
  if (cliInput.value) {
    cliInput.value.value = ''
    cliInput.value.focus()
  }
  schedule(1000, () => {
    showSuccess.value = true
  })
}

function complete() {
  visible.value = false
  unlockScroll()
}
</script>

<style scoped>
/* --- Portal preloader base --- */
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

/* --- Skip button --- */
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

/* --- Ubuntu CLI overlay --- */
.ubuntu-cli {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  background: #1e1e1e;
  color: #c5c5c5;
  font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.cli-header {
  height: 3rem;
  border-bottom: 1px solid #3a3a3a;
  display: flex;
  align-items: center;
  padding: 0 1rem;
  justify-content: flex-end;
}

.cli-title {
  color: #7a7a7a;
  font-size: 11px;
  letter-spacing: 0.1em;
}

.cli-container {
  flex: 1;
  padding: 2rem 1.5rem;
  overflow: auto;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.cli-output {
  flex: 1;
  min-height: 120px;
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}

.cli-line {
  display: flex;
  gap: 0.3rem;
}

.cli-prompt {
  color: #7a7a7a;
  font-size: 12px;
}

.cli-cursor {
  color: #c5c5c5;
  animation: blink 1s step-end infinite;
  display: inline-block;
  width: 0;
}

@keyframes blink {
  0%, 50% { opacity: 1; }
  51%, 100% { opacity: 0; }
}

.cli-output-text {
  color: #e5e5e5;
  font-size: 13px;
  line-height: 1.5;
}

.cli-input-area {
  padding-top: 1rem;
  display: flex;
  gap: 0.5rem;
}

.cli-input-box {
  flex: 1;
  display: flex;
  align-items: center;
  background: #252525;
  border: 1px solid #3a3a3a;
  border-radius: 4px;
  padding: 0 0.75rem;
}

.cli-input {
  all: unset;
  color: #c5c5c5;
  font-size: 13px;
  background: transparent;
  outline: none;
  width: 100%;
}

.cli-input::placeholder {
  color: #6a6a6a;
}

.cli-suggestions {
  margin-top: 0.5rem;
  max-height: 120px;
  overflow-y: auto;
}

.cli-suggestion {
  padding: 0.25rem 0.5rem;
  cursor: pointer;
  color: #c5c5c5;
  font-size: 12px;
  transition: background 0.15s;
}

.cli-suggestion:hover {
  background: #3a3a3a;
}

.cli-progress {
  margin-top: 1rem;
  height: 8px;
  background: #252525;
  border-radius: 4px;
  overflow: hidden;
}

.cli-progress-bar {
  height: 100%;
  background: #39db77;
  width: 0%;
  transition: width 0.3s ease;
}

.cli-progress-text {
  margin-left: 1rem;
  color: #888;
  font-size: 12px;
  line-height: 8px;
}

.cli-success {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 3rem 1rem;
  text-align: center;
}

.cli-success-icon {
  width: 48px;
  height: 48px;
  background: #39db77;
  border-radius: 50%;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.cli-success-text {
  color: #c5c5c5;
  font-size: 14px;
}

.cli-continue-btn {
  margin-top: 1rem;
  padding: 0.5rem 1rem;
  background: #39db77;
  border: none;
  border-radius: 4px;
  color: #000;
  font-size: 13px;
  font-family: inherit;
  cursor: pointer;
  transition: background 0.15s;
}

.cli-continue-btn:hover {
  background: #2fcc6a;
}

.cli-unknown {
  color: #ff5f5f;
  font-size: 12px;
}

/* Scrollbar */
.cli-output::-webkit-scrollbar {
  width: 6px;
}

.cli-output::-webkit-scrollbar-track {
  background: #1e1e1e;
}

.cli-output::-webkit-scrollbar-thumb {
  background: #3a3a3a;
  border-radius: 3px;
}

/* Focus styles */
.cli-input:focus {
  outline: none;
  border-color: #39db77;
}

/* Animation for cursor blink */
@keyframes blink {
  0%, 50% { opacity: 1; }
  51%, 100% { opacity: 0; }
}
</style>