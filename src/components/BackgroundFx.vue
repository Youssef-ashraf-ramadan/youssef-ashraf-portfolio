<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const canvas = ref(null)
let raf = 0
let points = []
const mouse = { x: -9999, y: -9999 }

function resize() {
  const c = canvas.value
  const d = Math.min(window.devicePixelRatio || 1, 2)
  c.width = innerWidth * d
  c.height = innerHeight * d
  const n = Math.min(110, Math.floor((innerWidth * innerHeight) / 14000))
  points = Array.from({ length: n }, () => ({
    x: Math.random() * c.width,
    y: Math.random() * c.height,
    vx: (Math.random() - 0.5) * 0.35 * d,
    vy: (Math.random() - 0.5) * 0.35 * d,
    r: (Math.random() * 1.6 + 0.4) * d,
  }))
}

function draw() {
  const c = canvas.value
  const ctx = c.getContext('2d')
  const d = Math.min(window.devicePixelRatio || 1, 2)
  const W = c.width, H = c.height, L = 130 * d
  const mx = mouse.x * d, my = mouse.y * d
  ctx.clearRect(0, 0, W, H)
  for (const p of points) {
    p.x += p.vx; p.y += p.vy
    if (p.x < 0 || p.x > W) p.vx *= -1
    if (p.y < 0 || p.y > H) p.vy *= -1
    const dx = p.x - mx, dy = p.y - my, dist = Math.hypot(dx, dy)
    if (dist < 160 * d && dist > 0) { p.x += (dx / dist) * 1.2; p.y += (dy / dist) * 1.2 }
    ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7)
    ctx.fillStyle = 'rgba(125,211,252,.7)'; ctx.fill()
  }
  for (let i = 0; i < points.length; i++) {
    for (let j = i + 1; j < points.length; j++) {
      const a = points[i], b = points[j], dist = Math.hypot(a.x - b.x, a.y - b.y)
      if (dist < L) {
        ctx.strokeStyle = `rgba(56,189,248,${(1 - dist / L) * 0.22})`
        ctx.lineWidth = d * 0.7
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke()
      }
    }
  }
  raf = requestAnimationFrame(draw)
}

const onMove = (e) => { mouse.x = e.clientX; mouse.y = e.clientY }

onMounted(() => {
  resize()
  addEventListener('resize', resize)
  addEventListener('mousemove', onMove)
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) draw()
})
onBeforeUnmount(() => {
  cancelAnimationFrame(raf)
  removeEventListener('resize', resize)
  removeEventListener('mousemove', onMove)
})
</script>

<template>
  <div class="bgfx" aria-hidden="true">
    <canvas ref="canvas"></canvas>
    <div class="orb o1"></div>
    <div class="orb o2"></div>
    <div class="orb o3"></div>
    <div class="grain"></div>
  </div>
</template>

<style scoped>
.bgfx { position: fixed; inset: 0; z-index: 0; pointer-events: none; }
canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
.orb { position: absolute; border-radius: 50%; filter: blur(90px); mix-blend-mode: screen; }
.o1 { width: 520px; height: 520px; background: #1d4ed8; opacity: 0.35; top: -160px; left: -120px; animation: drift 18s ease-in-out infinite; }
.o2 { width: 460px; height: 460px; background: #0ea5e9; opacity: 0.22; bottom: -180px; right: -80px; animation: drift 22s ease-in-out infinite reverse; }
.o3 { width: 300px; height: 300px; background: #6366f1; opacity: 0.16; top: 40%; left: 45%; animation: drift 26s ease-in-out infinite; }
@keyframes drift { 50% { transform: translate(80px, 60px) scale(1.15); } }
.grain { position: absolute; inset: 0; opacity: 0.06; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='.9' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"); }
</style>
