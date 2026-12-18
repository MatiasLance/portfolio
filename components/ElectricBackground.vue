<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

const canvasRef = ref<HTMLCanvasElement | null>(null)
let rafId: number | null = null
let cleanupFns: Array<() => void> = []

onMounted(() => {
  const canvas = canvasRef.value
  if (!canvas) return

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (prefersReduced) return

  const ctx = canvas.getContext('2d')
  if (!ctx) return

  let width = window.innerWidth
  let height = window.innerHeight
  let dpr = Math.min(window.devicePixelRatio || 1, 2)

  type Node = {
    x: number
    y: number
    vx: number
    vy: number
    pulse: number
  }

  type Arc = {
    points: Array<{ x: number; y: number }>
    life: number
    maxLife: number
    alpha: number
  }

  const nodes: Node[] = []
  const arcs: Arc[] = []
  const mouse = { x: -9999, y: -9999, active: false, energy: 0 }

  function resize() {
    width = window.innerWidth
    height = window.innerHeight
    dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas!.width = Math.floor(width * dpr)
    canvas!.height = Math.floor(height * dpr)
    canvas!.style.width = `${width}px`
    canvas!.style.height = `${height}px`
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)
    initNodes()
  }

  function initNodes() {
    nodes.length = 0
    const count = Math.max(24, Math.floor((width * height) / 38000))
    for (let i = 0; i < count; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        pulse: Math.random() * Math.PI * 2,
      })
    }
  }

  function spawnLightning(x1: number, y1: number, x2: number, y2: number, jitter = 16) {
    const dist = Math.hypot(x2 - x1, y2 - y1)
    if (dist < 14) return
    const segments = Math.max(4, Math.min(14, Math.floor(dist / 26)))
    const points: Array<{ x: number; y: number }> = [{ x: x1, y: y1 }]
    const nx = -(y2 - y1) / dist
    const ny = (x2 - x1) / dist

    for (let i = 1; i < segments; i++) {
      const t = i / segments
      const offset = (Math.random() - 0.5) * jitter * Math.sin(t * Math.PI)
      points.push({
        x: x1 + (x2 - x1) * t + nx * offset,
        y: y1 + (y2 - y1) * t + ny * offset,
      })
    }
    points.push({ x: x2, y: y2 })

    arcs.push({
      points,
      life: 0,
      maxLife: 12 + Math.floor(Math.random() * 10),
      alpha: 0.35 + Math.random() * 0.45,
    })
  }

  function onPointerMove(e: PointerEvent) {
    const x = e.clientX
    const y = e.clientY
    const dx = x - mouse.x
    const dy = y - mouse.y
    const speed = Math.hypot(dx, dy)

    mouse.x = x
    mouse.y = y
    mouse.active = true
    mouse.energy = Math.min(1, mouse.energy + 0.12 + speed * 0.002)

    if (speed > 1.5 || Math.random() < 0.35) {
      const nearby = nodes
        .map((n) => ({ n, d: Math.hypot(n.x - x, n.y - y) }))
        .filter((item) => item.d < 220)
        .sort((a, b) => a.d - b.d)
        .slice(0, 2)

      for (const { n } of nearby) {
        if (Math.random() < 0.55) {
          spawnLightning(x, y, n.x, n.y, 14 + speed * 0.12)
          n.pulse += 1.5
        }
      }
    }
  }

  function onPointerLeave() {
    mouse.active = false
  }

  function draw() {
    if (!ctx) return
    ctx.clearRect(0, 0, width, height)

    mouse.energy *= 0.94
    if (!mouse.active && mouse.energy < 0.02) {
      mouse.x += (width / 2 - mouse.x) * 0.01
      mouse.y += (height / 2 - mouse.y) * 0.01
    }

    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i]
      n.x += n.vx
      n.y += n.vy
      n.pulse += 0.025

      if (mouse.active) {
        const dx = mouse.x - n.x
        const dy = mouse.y - n.y
        const dist = Math.hypot(dx, dy)
        if (dist < 190 && dist > 1) {
          const force = (1 - dist / 190) * 0.04
          n.x += dx * force
          n.y += dy * force
        }
      }

      if (n.x < 0 || n.x > width) n.vx *= -1
      if (n.y < 0 || n.y > height) n.vy *= -1
      n.x = Math.max(0, Math.min(width, n.x))
      n.y = Math.max(0, Math.min(height, n.y))

      const nodeAlpha = 0.14 + Math.sin(n.pulse) * 0.06 + mouse.energy * 0.24

      for (let j = i + 1; j < nodes.length; j++) {
        const m = nodes[j]
        const d = Math.hypot(n.x - m.x, n.y - m.y)
        if (d < 135) {
          const alpha = (1 - d / 135) * (0.1 + mouse.energy * 0.16)
          ctx.strokeStyle = `rgba(255,255,255,${alpha})`
          ctx.lineWidth = 0.7
          ctx.beginPath()
          ctx.moveTo(n.x, n.y)
          ctx.lineTo(m.x, m.y)
          ctx.stroke()
        }
      }

      ctx.fillStyle = `rgba(255,255,255,${nodeAlpha})`
      ctx.beginPath()
      ctx.arc(n.x, n.y, 1.3 + mouse.energy * 0.65, 0, Math.PI * 2)
      ctx.fill()
    }

    for (let i = arcs.length - 1; i >= 0; i--) {
      const arc = arcs[i]
      arc.life++
      const progress = arc.life / arc.maxLife
      if (progress >= 1) {
        arcs.splice(i, 1)
        continue
      }

      const fade = Math.sin(progress * Math.PI) * arc.alpha
      ctx.save()
      ctx.lineJoin = 'round'
      ctx.lineCap = 'round'

      ctx.strokeStyle = `rgba(255,255,255,${fade * 0.35})`
      ctx.lineWidth = 3
      ctx.beginPath()
      arc.points.forEach((p, idx) => {
        if (idx === 0) ctx.moveTo(p.x, p.y)
        else ctx.lineTo(p.x, p.y)
      })
      ctx.stroke()

      ctx.strokeStyle = `rgba(255,255,255,${fade})`
      ctx.lineWidth = 1
      ctx.beginPath()
      arc.points.forEach((p, idx) => {
        if (idx === 0) ctx.moveTo(p.x, p.y)
        else ctx.lineTo(p.x, p.y)
      })
      ctx.stroke()
      ctx.restore()
    }

    if (mouse.active || mouse.energy > 0.05) {
      const glow = 0.18 * mouse.energy
      const grad = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 90)
      grad.addColorStop(0, `rgba(255,255,255,${glow})`)
      grad.addColorStop(1, 'rgba(255,255,255,0)')
      ctx.fillStyle = grad
      ctx.beginPath()
      ctx.arc(mouse.x, mouse.y, 90, 0, Math.PI * 2)
      ctx.fill()
    }

    rafId = requestAnimationFrame(draw)
  }

  window.addEventListener('pointermove', onPointerMove, { passive: true })
  document.addEventListener('pointerleave', onPointerLeave, { passive: true })
  window.addEventListener('resize', resize)

  resize()
  rafId = requestAnimationFrame(draw)

  cleanupFns = [
    () => {
      window.removeEventListener('pointermove', onPointerMove)
      document.removeEventListener('pointerleave', onPointerLeave)
      window.removeEventListener('resize', resize)
    },
  ]
})

onBeforeUnmount(() => {
  if (rafId !== null) cancelAnimationFrame(rafId)
  cleanupFns.forEach((fn) => fn())
})
</script>

<template>
  <canvas
    ref="canvasRef"
    class="pointer-events-none fixed inset-0 z-0 h-screen w-screen"
    aria-hidden="true"
  />
</template>