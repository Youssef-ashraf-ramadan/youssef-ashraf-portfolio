<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from 'vue'
import { profile } from '../data'
import { gsap, scrollToId } from '../composables/useScroll'

const props = defineProps({ ready: Boolean })

const hello = [..."Hi, I'm"]
const typed = ref('')
const years = ref(0)
const stage = ref(null)
const visual = ref(null)
const copy = ref(null)
const cells = ref(Array.from({ length: 5 * 26 }, () => 0))
const levels = ['#0f2147', '#0c4a6e', '#0369a1', '#0ea5e9', '#7dd3fc']
const timers = []
let ctx

function typer() {
  let w = 0, i = 0, del = false
  const tick = () => {
    const s = profile.roles[w]
    typed.value = s.slice(0, i)
    if (!del && i < s.length) { i++; timers.push(setTimeout(tick, 55)) }
    else if (!del) { del = true; timers.push(setTimeout(tick, 1600)) }
    else if (i > 0) { i--; timers.push(setTimeout(tick, 28)) }
    else { del = false; w = (w + 1) % profile.roles.length; timers.push(setTimeout(tick, 300)) }
  }
  timers.push(setTimeout(tick, 1900))
}

function countUp() {
  timers.push(setTimeout(() => {
    const t = setInterval(() => { years.value++; if (years.value >= 5) clearInterval(t) }, 160)
    timers.push(t)
  }, 2500))
}

function grid() {
  const rand = () => { const r = Math.random(); return r < 0.35 ? 0 : r < 0.6 ? 1 : r < 0.8 ? 2 : r < 0.93 ? 3 : 4 }
  timers.push(setTimeout(() => {
    cells.value.forEach((_, i) => timers.push(setTimeout(() => (cells.value[i] = 1 + Math.floor(Math.random() * 4)), i * 12)))
    timers.push(setTimeout(() => (cells.value = cells.value.map(rand)), 2000))
  }, 2300))
  timers.push(setInterval(() => {
    const i = Math.floor(Math.random() * cells.value.length)
    cells.value[i] = 4
    timers.push(setTimeout(() => (cells.value[i] = Math.floor(Math.random() * 4)), 700))
  }, 140))
}

function onMove(e) {
  if (!stage.value) return
  const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5
  stage.value.style.transform = `rotateY(${x * 18}deg) rotateX(${-y * 14}deg)`
}

watch(() => props.ready, (v) => { if (v) { typer(); countUp(); grid() } })

onMounted(() => {
  if (matchMedia('(hover: hover)').matches) addEventListener('mousemove', onMove)
  ctx = gsap.context(() => {
    gsap.to(copy.value, { yPercent: -18, opacity: 0.2, ease: 'none', scrollTrigger: { trigger: '#top', start: 'top top', end: 'bottom top', scrub: true } })
    gsap.to(visual.value, { yPercent: 14, scale: 0.92, ease: 'none', scrollTrigger: { trigger: '#top', start: 'top top', end: 'bottom top', scrub: true } })
  })
})
onBeforeUnmount(() => {
  removeEventListener('mousemove', onMove)
  timers.forEach((t) => { clearTimeout(t); clearInterval(t) })
  ctx?.revert()
})
</script>

<template>
  <section id="top" class="hero container" :class="{ ready }">
    <div ref="copy" class="copy">
      <div class="badge fade" style="--d: 1.3s"><span class="dot"></span>{{ profile.location.toUpperCase() }} <span class="sep">/</span> {{ profile.availability.toUpperCase() }}</div>

      <h1>
        <span class="line">
          <span v-for="(c, i) in hello" :key="i" class="ch" :style="{ animationDelay: 0.9 + i * 0.045 + 's' }">{{ c === ' ' ? ' ' : c }}</span>
          <span class="ch" style="animation-delay: 1.3s">&nbsp;</span>
          <span class="ch" style="animation-delay: 1.35s"><span class="wave">👋</span></span>
        </span>
        <span class="line"><span class="gline grad">{{ profile.name }}</span></span>
      </h1>

      <div class="role fade" style="--d: 1.9s" aria-live="off"><span class="pfx">&gt; </span>{{ typed }}<span class="caret"></span></div>
      <p class="lead fade" style="--d: 2.05s">
        Front-end developer building <em>ERP, accounting and admin interfaces</em> that work in Arabic and English — five years of <em>Vue, Nuxt and React</em>, right to left from the first component.
      </p>

      <div class="ctas fade" style="--d: 2.2s">
        <a v-magnetic class="btn primary" href="#work" @click.prevent="scrollToId('work')">
          See selected work
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </a>
        <a v-magnetic class="btn ghost" :href="'mailto:' + profile.email">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
          Email me
        </a>
      </div>

      <div class="socials fade" style="--d: 2.35s">
        <a v-magnetic :href="profile.github" target="_blank" rel="noopener" aria-label="GitHub">
          <svg viewBox="0 0 24 24"><path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.1c-3.3.7-4-1.4-4-1.4-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z" /></svg>
        </a>
        <a v-magnetic :href="profile.linkedin" target="_blank" rel="noopener" aria-label="LinkedIn">
          <svg viewBox="0 0 24 24"><path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6h.1c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2ZM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2Zm1.8 13.1H3.5V9h3.6v11.5ZM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0Z" /></svg>
        </a>
        <a v-magnetic :href="'mailto:' + profile.email" aria-label="Email">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="5" width="20" height="14" rx="1" /><path d="m2 6 10 7 10-7" /></svg>
        </a>
      </div>

      <div class="stats fade" style="--d: 2.5s">
        <div><div class="k">Experience</div><div class="v">{{ years }}+ <small>years</small></div></div>
        <div><div class="k">Stack</div><div class="v sm">Vue · Nuxt · React · Next</div></div>
        <div><div class="k">Languages</div><div class="v sm">Arabic / English <small>RTL</small></div></div>
      </div>
    </div>

    <div ref="visual" class="visual">
      <div ref="stage" class="stage">
        <div class="orbit b"><span class="sat" style="background: #60a5fa"></span></div>
        <div class="orbit a"><span class="sat"></span></div>
        <div class="halo"></div>
        <div class="avatar">
          <div class="in"><img :src="profile.avatar" alt="Youssef Ashraf" width="452" height="452" /><div class="scan"></div></div>
        </div>
        <div class="chip c1"><i>V</i>Vue.js</div>
        <div class="chip c2"><i>⚛</i>React · Next.js</div>
        <div class="chip c3"><i>N</i>Nuxt.js</div>
        <div class="chip c4"><i>ع</i>Arabic RTL first</div>
        <div class="chip c5"><i>TS</i>TypeScript</div>
        <div class="code">
          <div class="tb"><span></span><span></span><span></span></div>
          <div><span class="kw">const</span> <span class="fn">youssef</span> = {</div>
          <div>&nbsp; role: <span class="st">'Front-end'</span>,</div>
          <div>&nbsp; builds: [<span class="st">'ERP'</span>, <span class="st">'POS'</span>],</div>
          <div>&nbsp; dir: <span class="st">'rtl'</span>, <span class="cm">// first</span></div>
          <div>&nbsp; years: <span class="fn">5</span></div>
          <div>}</div>
        </div>
        <div class="contrib">
          <div class="t"><span>contributions</span><b>182 repos</b></div>
          <div class="grid"><span v-for="(c, i) in cells" :key="i" :style="{ background: levels[c] }"></span></div>
        </div>
      </div>
    </div>

    <button class="scroll fade" style="--d: 2.8s" aria-label="Scroll to work" @click="scrollToId('work')"><span class="mouse"></span>SCROLL</button>
  </section>
</template>

<style scoped>
.hero { position: relative; z-index: 2; min-height: 100vh; min-height: 100svh; display: grid; grid-template-columns: 1.15fr 0.85fr; align-items: center; gap: 40px; padding: 130px 0 90px; }
.badge { display: inline-flex; align-items: center; gap: 10px; padding: 7px 14px 7px 10px; border: 1px solid var(--line); border-radius: 999px; background: rgba(15, 33, 71, 0.5); font-family: var(--mono); font-size: 12px; color: var(--sky-2); letter-spacing: 0.06em; }
.dot { width: 8px; height: 8px; border-radius: 50%; background: #34d399; animation: ping 1.8s infinite; }
@keyframes ping { 0% { box-shadow: 0 0 0 0 rgba(52, 211, 153, 0.7); } 70%, 100% { box-shadow: 0 0 0 10px rgba(52, 211, 153, 0); } }
.sep { opacity: 0.4; }

h1 { font-size: clamp(46px, 7.2vw, 108px); line-height: 0.95; font-weight: 700; letter-spacing: -0.04em; margin: 26px 0 22px; }
.line { display: block; overflow: hidden; padding-bottom: 0.08em; }
.ch { display: inline-block; transform: translateY(110%) rotate(8deg); opacity: 0; }
.ready .ch { animation: up 0.9s var(--ease) forwards; }
@keyframes up { to { transform: none; opacity: 1; } }
.gline { display: inline-block; transform: translateY(110%); clip-path: inset(0 100% 0 0); }
.ready .gline { animation: gup 1.3s var(--ease) 1.25s forwards; }
@keyframes gup { to { transform: none; clip-path: inset(0 0 0 0); } }
.grad { background: linear-gradient(100deg, var(--sky-2) 0%, var(--sky) 35%, #60a5fa 55%, var(--ice) 75%, var(--sky-2) 100%); background-size: 250% 100%; -webkit-background-clip: text; background-clip: text; color: transparent; animation: shine 6s linear infinite; }
.ready .grad { animation: gup 1.3s var(--ease) 1.25s forwards, shine 6s linear infinite; }
@keyframes shine { to { background-position: -250% 0; } }
.wave { display: inline-block; transform-origin: 70% 70%; animation: wave 2.4s ease-in-out 3s infinite; }
@keyframes wave { 0%, 60%, 100% { transform: rotate(0); } 10%, 30% { transform: rotate(14deg); } 20% { transform: rotate(-8deg); } 40% { transform: rotate(-4deg); } 50% { transform: rotate(10deg); } }

.role { font-family: var(--mono); font-size: clamp(15px, 1.5vw, 19px); color: var(--sky-2); margin-bottom: 20px; min-height: 1.6em; }
.pfx { color: var(--muted); }
.caret { display: inline-block; width: 10px; height: 1.1em; background: var(--sky); vertical-align: -3px; margin-left: 3px; animation: blink 1s steps(1) infinite; }
@keyframes blink { 50% { opacity: 0; } }
.lead { font-size: clamp(16px, 1.3vw, 19px); line-height: 1.65; color: var(--muted); max-width: 600px; }
.lead em { font-style: normal; color: var(--ice); }

.fade { opacity: 0; transform: translateY(24px); filter: blur(8px); transition: opacity 1s var(--ease), transform 1s var(--ease), filter 1s var(--ease); transition-delay: var(--d, 0s); }
.ready .fade { opacity: 1; transform: none; filter: none; }

.ctas { display: flex; gap: 14px; margin-top: 36px; flex-wrap: wrap; }
.socials { display: flex; gap: 10px; margin-top: 28px; }
.socials a { width: 44px; height: 44px; border-radius: 12px; display: grid; place-items: center; border: 1px solid var(--line); background: rgba(15, 33, 71, 0.4); transition: border-color 0.3s, background 0.3s, box-shadow 0.3s; }
.socials a:hover { border-color: var(--sky); background: rgba(56, 189, 248, 0.14); box-shadow: 0 10px 25px -8px rgba(56, 189, 248, 0.6); }
.socials svg { width: 19px; height: 19px; fill: var(--ice); }
.socials svg[fill='none'] { fill: none; stroke: var(--ice); }

.stats { display: grid; grid-template-columns: repeat(3, auto); justify-content: start; gap: 34px; margin-top: 46px; padding-top: 28px; border-top: 1px solid var(--line); max-width: 620px; }
.k { font-family: var(--mono); font-size: 11px; letter-spacing: 0.14em; color: var(--muted); text-transform: uppercase; }
.v { font-size: 26px; font-weight: 700; margin-top: 6px; }
.v.sm { font-size: 17px; line-height: 1.9; }
.v small { font-size: 14px; color: var(--sky-2); font-weight: 500; }

.visual { position: relative; height: 620px; display: grid; place-items: center; perspective: 1200px; }
.stage { position: relative; width: 440px; height: 440px; transform-style: preserve-3d; transition: transform 0.2s ease-out; }
.halo { position: absolute; inset: -40px; border-radius: 50%; background: conic-gradient(from 0deg, transparent, rgba(56, 189, 248, 0.65), transparent 30%, rgba(37, 99, 235, 0.6), transparent 60%, rgba(125, 211, 252, 0.6), transparent 90%); filter: blur(28px); animation: spin 9s linear infinite; opacity: 0.8; }
.orbit { position: absolute; border-radius: 50%; border: 1px dashed rgba(125, 211, 252, 0.25); }
.orbit.a { inset: -30px; animation: spin 40s linear infinite; }
.orbit.b { inset: -80px; border-style: solid; border-color: rgba(125, 211, 252, 0.1); animation: spin 60s linear infinite reverse; }
.sat { position: absolute; top: -5px; left: 50%; width: 10px; height: 10px; border-radius: 50%; background: var(--sky-2); box-shadow: 0 0 16px 4px var(--sky); }
@keyframes spin { to { transform: rotate(360deg); } }
.avatar { position: absolute; inset: 0; border-radius: 50%; padding: 6px; background: linear-gradient(135deg, var(--sky-2), #1d4ed8 50%, var(--sky)); transform: translateZ(40px) scale(0.6); opacity: 0; transition: transform 1.4s var(--ease) 0.5s, opacity 1.4s var(--ease) 0.5s; }
.ready .avatar { transform: translateZ(40px) scale(1); opacity: 1; }
.in { width: 100%; height: 100%; border-radius: 50%; overflow: hidden; background: #0b1a38; position: relative; }
.in img { width: 100%; height: 100%; object-fit: cover; }
.in::after { content: ''; position: absolute; inset: 0; background: linear-gradient(180deg, transparent 55%, rgba(5, 11, 26, 0.55)), radial-gradient(circle at 30% 20%, rgba(125, 211, 252, 0.18), transparent 55%); }
.scan { position: absolute; left: 0; right: 0; height: 30%; background: linear-gradient(180deg, transparent, rgba(56, 189, 248, 0.22), transparent); animation: scan 4s ease-in-out infinite; z-index: 1; }
@keyframes scan { 0% { top: -30%; } 100% { top: 100%; } }

.chip { position: absolute; display: flex; align-items: center; gap: 9px; padding: 10px 14px; border-radius: 14px; border: 1px solid var(--line); background: rgba(10, 22, 48, 0.72); backdrop-filter: blur(14px); font-size: 13px; font-weight: 500; white-space: nowrap; box-shadow: 0 18px 40px -18px rgba(0, 0, 0, 0.8); opacity: 0; transform: translateZ(90px) scale(0.5); }
.ready .chip { animation: pop 0.8s cubic-bezier(0.2, 1.4, 0.4, 1) forwards, float 6s ease-in-out infinite; }
@keyframes pop { to { opacity: 1; transform: translateZ(90px) scale(1); } }
@keyframes float { 0%, 100% { translate: 0 0; } 50% { translate: 0 -14px; } }
.chip i { width: 26px; height: 26px; border-radius: 8px; display: grid; place-items: center; font-style: normal; font-size: 12px; font-weight: 700; font-family: var(--mono); }
.ready .c1 { animation-delay: 1.2s, 1.2s; } .c1 { top: 2%; left: -18%; } .c1 i { background: rgba(66, 184, 131, 0.18); color: #42b883; }
.ready .c2 { animation-delay: 1.35s, 2s; } .c2 { top: 26%; right: -16%; } .c2 i { background: rgba(97, 218, 251, 0.16); color: #61dafb; }
.ready .c3 { animation-delay: 1.5s, 0.4s; } .c3 { bottom: 12%; left: -22%; } .c3 i { background: rgba(0, 220, 130, 0.15); color: #00dc82; }
.ready .c4 { animation-delay: 1.65s, 3s; } .c4 { bottom: -2%; right: -10%; } .c4 i { background: rgba(255, 255, 255, 0.1); color: #fff; }
.ready .c5 { animation-delay: 1.8s, 1.6s; } .c5 { top: 48%; left: -30%; } .c5 i { background: rgba(56, 189, 248, 0.16); color: var(--sky-2); }

.code { position: absolute; right: -16%; top: -22%; width: 250px; padding: 14px 16px; border-radius: 14px; border: 1px solid var(--line); background: rgba(6, 14, 32, 0.85); backdrop-filter: blur(14px); font-family: var(--mono); font-size: 11.5px; line-height: 1.7; transform: translateZ(120px) rotate(4deg); opacity: 0; transition: opacity 1s ease 2s; box-shadow: 0 30px 60px -25px rgba(0, 0, 0, 0.9); }
.ready .code { opacity: 1; }
.tb { display: flex; gap: 6px; margin-bottom: 8px; }
.tb span { width: 9px; height: 9px; border-radius: 50%; }
.tb span:nth-child(1) { background: #f87171; } .tb span:nth-child(2) { background: #fbbf24; } .tb span:nth-child(3) { background: #34d399; }
.kw { color: #c084fc; } .fn { color: var(--sky-2); } .st { color: #86efac; } .cm { color: #64748b; }

.contrib { position: absolute; bottom: -6px; left: 50%; transform: translateX(-50%) translateZ(60px); padding: 12px 14px; border-radius: 14px; border: 1px solid var(--line); background: rgba(6, 14, 32, 0.82); backdrop-filter: blur(12px); opacity: 0; transition: opacity 1s ease 2.2s; }
.ready .contrib { opacity: 1; }
.contrib .t { font-family: var(--mono); font-size: 10.5px; color: var(--muted); margin-bottom: 8px; display: flex; justify-content: space-between; gap: 20px; }
.contrib .t b { color: var(--sky-2); font-weight: 500; }
.grid { display: grid; grid-template-rows: repeat(5, 9px); grid-auto-flow: column; grid-auto-columns: 9px; gap: 3px; }
.grid span { border-radius: 2px; transition: background 0.5s; }

.scroll { position: absolute; left: 50%; bottom: 26px; transform: translateX(-50%); display: flex; flex-direction: column; align-items: center; gap: 10px; font-family: var(--mono); font-size: 10px; letter-spacing: 0.3em; color: var(--muted); }
.ready .scroll { transform: translateX(-50%); }
.mouse { width: 24px; height: 38px; border: 1.5px solid var(--muted); border-radius: 14px; position: relative; }
.mouse::after { content: ''; position: absolute; left: 50%; top: 7px; width: 3px; height: 7px; border-radius: 2px; background: var(--sky-2); transform: translateX(-50%); animation: wheel 1.8s infinite; }
@keyframes wheel { to { transform: translate(-50%, 12px); opacity: 0; } }

@media (max-width: 1000px) {
  .hero { grid-template-columns: minmax(0, 1fr); padding-top: 110px; gap: 10px; }
  .visual { height: 470px; order: -1; }
  .stage { width: 300px; height: 300px; }
  .code, .c5, .scroll { display: none; }
  .c1 { left: -10%; } .c2 { right: -14%; } .c3 { left: -14%; }
}
@media (max-width: 560px) {
  .visual { height: 400px; }
  .stage { width: 250px; height: 250px; }
  .stats { grid-template-columns: 1fr 1fr; gap: 22px; }
  .chip { font-size: 11px; padding: 7px 10px; }
  .chip i { width: 22px; height: 22px; }
  .contrib { display: none; }
  .badge { font-size: 10.5px; }
}
</style>
