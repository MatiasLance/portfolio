<script setup lang="ts">
import { onBeforeUnmount, ref, watch } from 'vue'

const canvasRef = ref<HTMLCanvasElement | null>(null)
let rafId: number | null = null
let cleanupFns: Array<() => void> = []

interface Snowflake {
  x: number
  y: number
  radius: number
  speed: number
  drift: number
  sway: number
  phase: number
  alpha: number
}

function stopAnimation() {
  if (rafId !== null) {
    window.cancelAnimationFrame(rafId)
    rafId = null
  }
  cleanupFns.forEach((fn) => fn())
  cleanupFns = []
}

function startAnimation(canvas: HTMLCanvasElement) {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (prefersReduced) return

  const context = canvas.getContext('2d')
  if (!context) return
  const ctx = context

  let width = window.innerWidth
  let height = window.innerHeight
  let dpr = Math.min(window.devicePixelRatio || 1, 2)
  let flakes: Snowflake[] = []
  let lastTime = performance.now()

  function createFlake(initial = false): Snowflake {
    const radius = 0.6 + Math.random() * 1.6
    return {
      x: Math.random() * width,
      y: initial ? Math.random() * height : -radius - Math.random() * 40,
      radius,
      speed: 18 + Math.random() * 38,
      drift: -4 + Math.random() * 14,
      sway: 5 + Math.random() * 13,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.24 + Math.random() * 0.48,
    }
  }

  function initFlakes() {
    const count = Math.min(140, Math.max(40, Math.round((width * height) / 15000)))
    flakes = Array.from({ length: count }, () => createFlake(true))
  }

  function resize() {
    width = window.innerWidth
    height = window.innerHeight
    dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas!.width = Math.floor(width * dpr)
    canvas!.height = Math.floor(height * dpr)
    canvas!.style.width = `${width}px`
    canvas!.style.height = `${height}px`
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)
    initFlakes()
  }

  function draw(now: number) {
    const delta = Math.min((now - lastTime) / 1000, 0.05)
    lastTime = now

    ctx.clearRect(0, 0, width, height)
    ctx.fillStyle = '#ffffff'

    for (const flake of flakes) {
      flake.y += flake.speed * delta
      flake.x += (flake.drift + Math.sin(now * 0.0004 + flake.phase) * flake.sway) * delta

      if (flake.y - flake.radius > height) {
        Object.assign(flake, createFlake())
      }
      if (flake.x < -flake.radius) {
        flake.x = width + flake.radius
      } else if (flake.x > width + flake.radius) {
        flake.x = -flake.radius
      }

      ctx.globalAlpha = flake.alpha
      ctx.beginPath()
      ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2)
      ctx.fill()
    }

    ctx.globalAlpha = 1
    rafId = window.requestAnimationFrame(draw)
  }

  window.addEventListener('resize', resize, { passive: true })

  resize()
  rafId = window.requestAnimationFrame(draw)

  cleanupFns = [
    () => {
      window.removeEventListener('resize', resize)
    },
  ]
}

// Nuxt's .client component initially mounts a placeholder, then rerenders the
// real DOM after hydration. Watch the template ref so initialization happens
// once the canvas actually exists rather than relying on onMounted.
watch(
  canvasRef,
  (canvas) => {
    stopAnimation()
    if (canvas) startAnimation(canvas)
  },
  { flush: 'post' },
)

onBeforeUnmount(stopAnimation)
</script>

<template>
  <canvas
    ref="canvasRef"
    class="pointer-events-none fixed inset-0 z-0 h-screen w-screen"
    aria-hidden="true"
  />
</template>
