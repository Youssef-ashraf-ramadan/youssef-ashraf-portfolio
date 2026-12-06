<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { about } from '../data'
import { gsap } from '../composables/useScroll'

const root = ref(null)
const words = about.paragraphs.map((p) => p.split(' '))
let ctx

onMounted(() => {
  ctx = gsap.context(() => {
    gsap.from('.about-head > *', { y: 60, opacity: 0, stagger: 0.12, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.about-head', start: 'top 85%' } })
    gsap.utils.toArray('.para').forEach((p) => {
      gsap.fromTo(p.querySelectorAll('.w'), { opacity: 0.15 }, { opacity: 1, stagger: 0.05, ease: 'none', scrollTrigger: { trigger: p, start: 'top 80%', end: 'bottom 45%', scrub: true } })
    })
    gsap.from('.fact', { x: 60, opacity: 0, stagger: 0.12, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.facts', start: 'top 80%' } })
    gsap.fromTo('.facts .rail i', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.facts', start: 'top 75%', end: 'bottom 50%', scrub: true } })
  }, root.value)
})
onBeforeUnmount(() => ctx?.revert())
</script>

<template>
  <section id="about" ref="root" class="section">
    <div class="container">
      <div class="sec-head about-head">
        <div>
          <div class="sec-num">03</div>
          <h2 class="sec-title">About <span class="grad">me</span></h2>
        </div>
      </div>

      <div class="cols">
        <div class="text">
          <p v-for="(p, i) in words" :key="i" class="para" :class="{ big: i === 0 }">
            <template v-for="(w, j) in p" :key="j"><span class="w">{{ w }}</span>{{ ' ' }}</template>
          </p>
        </div>

        <aside class="facts">
          <div class="rail"><i></i></div>
          <div v-for="f in about.facts" :key="f.k" class="fact">
            <span class="node"></span>
            <div class="k">{{ f.k }}</div>
            <div class="v">{{ f.v }}</div>
          </div>
        </aside>
      </div>
    </div>
  </section>
</template>

<style scoped>
.cols { display: grid; grid-template-columns: 1.4fr 1fr; gap: clamp(40px, 7vw, 110px); align-items: start; }
.para { font-size: clamp(18px, 1.6vw, 22px); line-height: 1.65; color: var(--ice); margin-bottom: 28px; }
.para.big { font-size: clamp(24px, 2.6vw, 36px); line-height: 1.35; letter-spacing: -0.02em; font-weight: 500; }
.w { display: inline; }
.facts { position: relative; padding-left: 34px; display: grid; gap: 30px; }
.rail { position: absolute; left: 6px; top: 6px; bottom: 6px; width: 1px; background: var(--line); }
.rail i { position: absolute; inset: 0; background: linear-gradient(var(--sky-2), var(--blue)); transform-origin: top; box-shadow: 0 0 10px var(--sky); }
.fact { position: relative; padding: 20px 22px; border-radius: 18px; border: 1px solid var(--line); background: rgba(10, 22, 48, 0.6); backdrop-filter: blur(10px); transition: border-color 0.3s, transform 0.4s var(--ease); }
.fact:hover { border-color: rgba(56, 189, 248, 0.45); transform: translateX(6px); }
.node { position: absolute; left: -34px; top: 26px; width: 13px; height: 13px; border-radius: 50%; background: var(--bg); border: 2px solid var(--sky); box-shadow: 0 0 12px var(--sky); }
.k { font-family: var(--mono); font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: var(--sky-2); margin-bottom: 6px; }
.v { font-size: 18px; font-weight: 600; line-height: 1.4; }
@media (max-width: 900px) { .cols { grid-template-columns: minmax(0, 1fr); } }
</style>
