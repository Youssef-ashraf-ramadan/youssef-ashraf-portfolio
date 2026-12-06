<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { nav, profile } from '../data'
import { scrollToId, setScrollLocked } from '../composables/useScroll'

defineProps({ ready: Boolean })
const active = ref('')
const open = ref(false)
const progress = ref(0)
const scrolled = ref(false)
let io

function go(id) {
  open.value = false
  setScrollLocked(false)
  scrollToId(id)
}
function toggle() {
  open.value = !open.value
  setScrollLocked(open.value)
}
function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight
  progress.value = max > 0 ? scrollY / max : 0
  scrolled.value = scrollY > 40
}

onMounted(() => {
  io = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.isIntersecting && (active.value = e.target.id)),
    { rootMargin: '-45% 0px -50% 0px' }
  )
  ;['top', ...nav.map((n) => n.id)].forEach((id) => {
    const el = document.getElementById(id)
    el && io.observe(el)
  })
  addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})
onBeforeUnmount(() => { io?.disconnect(); removeEventListener('scroll', onScroll) })
</script>

<template>
  <div class="progress" :style="{ transform: `scaleX(${progress})` }" aria-hidden="true"></div>
  <header class="nav" :class="{ in: ready, scrolled }">
    <a href="#top" class="logo" @click.prevent="go('top')"><b>YA</b><span>{{ profile.first }}</span></a>
    <nav aria-label="Main">
      <ul>
        <li v-for="n in nav" :key="n.id">
          <a :href="'#' + n.id" :class="{ active: active === n.id }" @click.prevent="go(n.id)">{{ n.label }}</a>
        </li>
      </ul>
    </nav>
    <a v-magnetic class="cta" :href="'mailto:' + profile.email">Let's talk</a>
    <button class="burger" :class="{ open }" :aria-expanded="open" aria-label="Menu" @click="toggle"><i></i><i></i></button>
  </header>

  <Transition name="sheet">
    <div v-if="open" class="sheet">
      <a v-for="(n, i) in nav" :key="n.id" :href="'#' + n.id" :style="{ transitionDelay: i * 60 + 'ms' }" @click.prevent="go(n.id)">
        <small>0{{ i + 1 }}</small>{{ n.label }}
      </a>
      <a class="mail" :href="'mailto:' + profile.email">{{ profile.email }}</a>
    </div>
  </Transition>
</template>

<style scoped>
.progress { position: fixed; top: 0; left: 0; right: 0; height: 2px; z-index: 120; transform-origin: 0 50%; background: linear-gradient(90deg, var(--blue), var(--sky), var(--sky-2)); box-shadow: 0 0 12px var(--sky); }
.nav { position: fixed; top: 18px; left: 50%; z-index: 110; display: flex; align-items: center; gap: 28px; padding: 10px 12px 10px 20px; border: 1px solid var(--line); border-radius: 999px; background: rgba(10, 22, 48, 0.55); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px); transform: translate(-50%, -140px); transition: transform 1s var(--ease) 1.4s, box-shadow 0.4s; }
.nav.in { transform: translate(-50%, 0); }
.nav.scrolled { box-shadow: 0 20px 50px -20px rgba(0, 0, 0, 0.8); }
.logo { font-weight: 700; display: flex; align-items: center; gap: 8px; }
.logo b { width: 28px; height: 28px; border-radius: 8px; display: grid; place-items: center; background: linear-gradient(135deg, var(--sky), var(--blue)); color: #03101f; font-size: 12px; }
ul { display: flex; gap: 4px; list-style: none; }
ul a { position: relative; display: block; font-size: 14px; color: var(--muted); padding: 8px 14px; border-radius: 999px; transition: color 0.3s, background 0.3s; }
ul a:hover { color: var(--ice); }
ul a.active { color: var(--ice); background: rgba(56, 189, 248, 0.12); }
ul a.active::after { content: ''; position: absolute; left: 50%; bottom: 2px; width: 4px; height: 4px; margin-left: -2px; border-radius: 50%; background: var(--sky); box-shadow: 0 0 8px var(--sky); }
.cta { white-space: nowrap; font-size: 14px; padding: 9px 18px; border-radius: 999px; background: var(--ice); color: #03101f; font-weight: 600; }
.burger { display: none; width: 40px; height: 40px; border-radius: 50%; border: 1px solid var(--line); position: relative; }
.burger i { position: absolute; left: 12px; right: 12px; height: 1.5px; background: var(--ice); transition: transform 0.35s var(--ease); }
.burger i:first-child { top: 16px; }
.burger i:last-child { top: 22px; }
.burger.open i:first-child { transform: translateY(3px) rotate(45deg); }
.burger.open i:last-child { transform: translateY(-3px) rotate(-45deg); }
.sheet { position: fixed; inset: 0; z-index: 105; background: rgba(5, 11, 26, 0.94); backdrop-filter: blur(20px); display: flex; flex-direction: column; justify-content: center; gap: 8px; padding: 0 8vw; }
.sheet a { font-size: 44px; font-weight: 700; letter-spacing: -0.03em; display: flex; align-items: baseline; gap: 14px; transition: transform 0.5s var(--ease), opacity 0.5s; }
.sheet a small { font-family: var(--mono); font-size: 12px; color: var(--sky-2); font-weight: 400; }
.sheet a.mail { font-size: 14px; font-weight: 400; color: var(--muted); margin-top: 30px; font-family: var(--mono); overflow-wrap: anywhere; }
.sheet-enter-active, .sheet-leave-active { transition: opacity 0.4s; }
.sheet-enter-from, .sheet-leave-to { opacity: 0; }
.sheet-enter-from a { transform: translateY(30px); opacity: 0; }
@media (max-width: 860px) {
  nav, .cta { display: none; }
  .burger { display: block; }
  .nav { gap: 16px; left: 20px; right: 20px; justify-content: space-between; transform: translateY(-140px); }
  .nav.in { transform: translateY(0); }
}
</style>
