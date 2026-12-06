<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { skills } from '../data'
import { gsap } from '../composables/useScroll'

const root = ref(null)
let ctx

onMounted(() => {
  ctx = gsap.context(() => {
    gsap.from('.skills-head > *', { y: 60, opacity: 0, stagger: 0.12, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.skills-head', start: 'top 85%' } })
    gsap.from('.scard', { y: 100, opacity: 0, rotate: (i) => (i % 2 ? 4 : -4), stagger: 0.12, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: '.sgrid', start: 'top 85%' } })
    gsap.from('.pill', { scale: 0.4, opacity: 0, stagger: 0.03, duration: 0.6, ease: 'back.out(2)', scrollTrigger: { trigger: '.sgrid', start: 'top 70%' } })
  }, root.value)
})
onBeforeUnmount(() => ctx?.revert())
</script>

<template>
  <section id="skills" ref="root" class="section">
    <div class="container">
      <div class="sec-head skills-head">
        <div>
          <div class="sec-num">04</div>
          <h2 class="sec-title">What I reach for, <span class="grad">day to day.</span></h2>
        </div>
      </div>

      <div class="sgrid">
        <div v-for="(s, i) in skills" :key="s.group" v-tilt="8" class="scard">
          <div class="top">
            <span class="ico">{{ s.icon }}</span>
            <span class="num">0{{ i + 1 }}</span>
          </div>
          <h3>{{ s.group }}</h3>
          <div class="pills"><span v-for="it in s.items" :key="it" class="pill">{{ it }}</span></div>
          <span class="glare"></span>
          <span class="border"></span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.sgrid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 20px; perspective: 1200px; }
.scard { position: relative; padding: 26px; border-radius: 22px; min-height: 300px; display: flex; flex-direction: column; border: 1px solid var(--line); background: linear-gradient(170deg, rgba(15, 33, 71, 0.85), rgba(6, 14, 32, 0.95)); transform: rotateX(var(--rx, 0)) rotateY(var(--ry, 0)); transition: transform 0.25s ease-out, box-shadow 0.3s; overflow: hidden; }
.scard:hover { box-shadow: 0 30px 60px -30px rgba(56, 189, 248, 0.5); }
.top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 40px; }
.ico { width: 48px; height: 48px; border-radius: 14px; display: grid; place-items: center; background: linear-gradient(135deg, rgba(56, 189, 248, 0.22), rgba(37, 99, 235, 0.22)); border: 1px solid rgba(125, 211, 252, 0.3); color: var(--sky-2); font-family: var(--mono); font-size: 16px; font-weight: 600; }
.num { font-family: var(--mono); font-size: 12px; color: var(--muted); }
h3 { font-size: 22px; margin-bottom: 18px; letter-spacing: -0.02em; }
.pills { display: flex; flex-wrap: wrap; gap: 8px; margin-top: auto; }
.pill { padding: 8px 12px; border-radius: 10px; font-size: 13.5px; background: rgba(56, 189, 248, 0.08); border: 1px solid var(--line); transition: background 0.3s, color 0.3s; }
.pill:hover { background: var(--sky); color: #03101f; }
.glare { position: absolute; inset: 0; pointer-events: none; background: radial-gradient(400px circle at var(--gx, 50%) var(--gy, 50%), rgba(125, 211, 252, 0.14), transparent 45%); opacity: 0; transition: opacity 0.3s; }
.scard:hover .glare { opacity: 1; }
.border { position: absolute; inset: 0; border-radius: inherit; padding: 1px; pointer-events: none; background: radial-gradient(300px circle at var(--gx, 50%) var(--gy, 50%), var(--sky), transparent 50%); -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask-composite: exclude; opacity: 0; transition: opacity 0.3s; }
.scard:hover .border { opacity: 1; }
@media (max-width: 1000px) { .sgrid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 560px) { .sgrid { grid-template-columns: minmax(0, 1fr); } .scard { min-height: 0; } }
</style>
