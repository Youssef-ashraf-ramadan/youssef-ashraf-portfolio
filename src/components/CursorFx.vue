<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const dot = ref(null)
const ring = ref(null)
const spot = ref(null)
const enabled = ref(false)
const hovering = ref(false)
const label = ref('')
let raf = 0, mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my

function onMove(e) {
  mx = e.clientX; my = e.clientY
  dot.value.style.transform = `translate(${mx}px, ${my}px)`
  spot.value.style.transform = `translate(${mx}px, ${my}px)`
  const t = e.target.closest?.('a, button, [data-cursor]')
  hovering.value = !!t
  label.value = t?.dataset?.cursor || ''
}
function loop() {
  rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16
  ring.value.style.transform = `translate(${rx}px, ${ry}px)`
  raf = requestAnimationFrame(loop)
}

onMounted(() => {
  enabled.value = matchMedia('(hover: hover) and (pointer: fine)').matches
  if (!enabled.value) return
  requestAnimationFrame(() => {
    addEventListener('mousemove', onMove)
    loop()
  })
})
onBeforeUnmount(() => { cancelAnimationFrame(raf); removeEventListener('mousemove', onMove) })
</script>

<template>
  <div v-show="enabled" aria-hidden="true">
    <div ref="spot" class="spot"></div>
    <div ref="dot" class="dot" :class="{ hide: label }"></div>
    <div ref="ring" class="ring" :class="{ hover: hovering, labeled: label }"><span>{{ label }}</span></div>
  </div>
</template>

<style scoped>
.dot, .ring, .spot { position: fixed; left: 0; top: 0; pointer-events: none; }
.dot { z-index: 201; width: 10px; height: 10px; margin: -5px 0 0 -5px; border-radius: 50%; background: var(--sky-2); box-shadow: 0 0 18px var(--sky); transition: opacity 0.2s; }
.dot.hide { opacity: 0; }
.ring { z-index: 200; width: 42px; height: 42px; margin: -21px 0 0 -21px; border: 1px solid rgba(125, 211, 252, 0.6); border-radius: 50%; display: grid; place-items: center; transition: width 0.3s var(--ease), height 0.3s var(--ease), margin 0.3s var(--ease), background 0.3s; }
.ring.hover { width: 74px; height: 74px; margin: -37px 0 0 -37px; background: rgba(56, 189, 248, 0.1); }
.ring.labeled { width: 96px; height: 96px; margin: -48px 0 0 -48px; background: var(--sky); border-color: var(--sky); }
.ring span { font-family: var(--mono); font-size: 11px; font-weight: 500; color: #03101f; opacity: 0; transition: opacity 0.2s; text-transform: lowercase; }
.ring.labeled span { opacity: 1; }
.spot { z-index: 1; width: 600px; height: 600px; margin: -300px 0 0 -300px; border-radius: 50%; background: radial-gradient(circle, rgba(56, 189, 248, 0.1), transparent 60%); }
</style>
