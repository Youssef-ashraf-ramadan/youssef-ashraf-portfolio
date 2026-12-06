<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { profile } from '../data'
import { gsap, scrollToId } from '../composables/useScroll'

const root = ref(null)
const copied = ref(false)
const headline = ['Remote roles,', 'Arabic or English teams.']
let ctx

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(profile.email)
    copied.value = true
    setTimeout(() => (copied.value = false), 1800)
  } catch {
    window.location.href = 'mailto:' + profile.email
  }
}

onMounted(() => {
  ctx = gsap.context(() => {
    gsap.from('.hl .in', { yPercent: 110, rotate: 4, stagger: 0.12, duration: 1.2, ease: 'power4.out', scrollTrigger: { trigger: '.hl', start: 'top 85%' } })
    gsap.from('.c-rest > *', { y: 40, opacity: 0, stagger: 0.1, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.c-rest', start: 'top 90%' } })
    gsap.fromTo('.big-ring', { rotate: 0 }, { rotate: 180, ease: 'none', scrollTrigger: { trigger: '#contact', start: 'top bottom', end: 'bottom bottom', scrub: true } })
  }, root.value)
})
onBeforeUnmount(() => ctx?.revert())
</script>

<template>
  <section id="contact" ref="root" class="section contact">
    <div class="big-ring" aria-hidden="true"></div>
    <div class="container">
      <div class="sec-num">05 · Contact</div>
      <h2 class="hl">
        <span v-for="(l, i) in headline" :key="i" class="ln"><span class="in" :class="{ grad: i === 1 }">{{ l }}</span></span>
      </h2>

      <div class="c-rest">
        <p class="sub">Hiring for a front-end role, or need someone who can take an RTL product from design to production? That's the work I want.</p>

        <div class="mail-row">
          <a v-magnetic="0.2" class="mail" :href="'mailto:' + profile.email" data-cursor="write">{{ profile.email }}</a>
          <button class="copy" type="button" @click="copyEmail">{{ copied ? 'Copied ✓' : 'Copy' }}</button>
        </div>

        <div class="links">
          <a v-magnetic class="btn ghost" :href="profile.linkedin" target="_blank" rel="noopener">LinkedIn <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17 17 7M8 7h9v9" /></svg></a>
          <a v-magnetic class="btn ghost" :href="profile.github" target="_blank" rel="noopener">GitHub <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17 17 7M8 7h9v9" /></svg></a>
        </div>
      </div>
    </div>

    <footer class="container foot">
      <span>© {{ new Date().getFullYear() }} {{ profile.name }} · {{ profile.location }}</span>
      <button type="button" class="top" @click="scrollToId('top')">Back to top ↑</button>
    </footer>
  </section>
</template>

<style scoped>
.contact { overflow: hidden; padding-bottom: 40px; }
.big-ring { position: absolute; width: 900px; height: 900px; right: -300px; top: 40px; border-radius: 50%; border: 1px dashed rgba(125, 211, 252, 0.18); pointer-events: none; }
.big-ring::before { content: ''; position: absolute; inset: 120px; border-radius: 50%; border: 1px solid rgba(125, 211, 252, 0.1); }
.big-ring::after { content: ''; position: absolute; top: -6px; left: 50%; width: 12px; height: 12px; border-radius: 50%; background: var(--sky-2); box-shadow: 0 0 20px 5px var(--sky); }
.hl { font-size: clamp(40px, 7.4vw, 112px); line-height: 1; letter-spacing: -0.045em; font-weight: 700; margin: 10px 0 34px; }
.ln { display: block; overflow: hidden; padding-bottom: 0.08em; }
.in { display: inline-block; }
.grad { background: linear-gradient(100deg, var(--sky-2), var(--sky) 40%, #60a5fa 70%, var(--ice)); -webkit-background-clip: text; background-clip: text; color: transparent; }
.sub { color: var(--muted); font-size: clamp(16px, 1.4vw, 20px); line-height: 1.6; max-width: 620px; margin-bottom: 40px; }
.mail-row { display: flex; align-items: center; gap: 14px; flex-wrap: wrap; margin-bottom: 34px; }
.mail { display: inline-block; font-size: clamp(20px, 3.4vw, 44px); font-weight: 600; letter-spacing: -0.02em; overflow-wrap: anywhere; background: linear-gradient(currentColor, currentColor) 0 100% / 0 2px no-repeat; transition: background-size 0.5s var(--ease), color 0.3s; padding-bottom: 6px; }
.mail:hover { background-size: 100% 2px; color: var(--sky-2); }
.copy { font-family: var(--mono); font-size: 12px; padding: 10px 14px; border-radius: 10px; border: 1px solid var(--line); background: rgba(56, 189, 248, 0.08); min-height: 44px; transition: background 0.3s; }
.copy:hover { background: rgba(56, 189, 248, 0.2); }
.links { display: flex; gap: 12px; flex-wrap: wrap; }
.foot { position: relative; display: flex; justify-content: space-between; gap: 16px; flex-wrap: wrap; margin-top: clamp(90px, 12vw, 150px); padding-top: 26px; border-top: 1px solid var(--line); font-family: var(--mono); font-size: 12px; color: var(--muted); }
.top { font-family: var(--mono); font-size: 12px; color: var(--sky-2); }
</style>
