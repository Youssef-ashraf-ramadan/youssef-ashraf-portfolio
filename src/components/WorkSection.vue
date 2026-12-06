<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { featured, more } from '../data'
import { gsap, ScrollTrigger } from '../composables/useScroll'

const root = ref(null)
let ctx

onMounted(() => {
  ctx = gsap.context(() => {
    gsap.from('.work-head > *', { y: 60, opacity: 0, stagger: 0.12, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.work-head', start: 'top 85%' } })

    const cards = gsap.utils.toArray('.feat')
    const mm = gsap.matchMedia()
    mm.add('(min-width: 900px)', () => {
      cards.forEach((card, i) => {
        if (i === cards.length - 1) return
        gsap.to(card.querySelector('.feat-inner'), {
          scale: 0.9 + i * 0.015, filter: 'brightness(0.45) blur(1px)', ease: 'none',
          scrollTrigger: { trigger: cards[i + 1], start: 'top bottom', end: 'top 120px', scrub: true },
        })
      })
    })

    cards.forEach((card) => {
      const shot = card.querySelector('.shot')
      gsap.fromTo(shot, { clipPath: 'inset(18% 18% 18% 18% round 24px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'power2.out', scrollTrigger: { trigger: card, start: 'top 90%', end: 'top 30%', scrub: true } })
      gsap.fromTo(shot.querySelector('img'), { scale: 1.3, yPercent: -6 }, { scale: 1.05, yPercent: 4, ease: 'none', scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: true } })
      gsap.from(card.querySelectorAll('.info > *'), { y: 40, opacity: 0, stagger: 0.08, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: card, start: 'top 70%' } })
    })

    gsap.from('.more-head > *', { y: 40, opacity: 0, stagger: 0.1, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: '.more-head', start: 'top 85%' } })
    gsap.from('.mcard', { y: 90, opacity: 0, rotateX: -18, stagger: 0.14, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: '.more-grid', start: 'top 85%' } })
  }, root.value)
  ScrollTrigger.refresh()
})
onBeforeUnmount(() => ctx?.revert())

const pad = (n) => String(n).padStart(2, '0')
</script>

<template>
  <section id="work" ref="root" class="section">
    <div class="container">
      <div class="sec-head work-head">
        <div>
          <div class="sec-num">01</div>
          <h2 class="sec-title">Selected <span class="grad">work</span></h2>
        </div>
        <p class="sec-sub">Live demos open in a new tab.</p>
      </div>

      <div class="stack">
        <article v-for="(p, i) in featured" :key="p.slug" class="feat" :style="{ '--accent': p.accent, top: 100 + i * 16 + 'px' }">
          <div class="feat-inner">
            <a class="shot" :href="p.url" target="_blank" rel="noopener" data-cursor="visit" :aria-label="'Open ' + p.title">
              <div class="chrome"><i></i><i></i><i></i><span>{{ p.host }}</span></div>
              <div class="frame"><img :src="`/projects/${p.slug}.webp`" :alt="p.title + ' screenshot'" loading="lazy" width="1260" height="788" /></div>
            </a>
            <div class="info">
              <div class="idx">{{ pad(i + 1) }} <span>/ {{ pad(featured.length) }}</span></div>
              <div class="meta">{{ p.meta }}</div>
              <h3 :class="{ ar: p.rtlTitle }" :dir="p.rtlTitle ? 'rtl' : null">{{ p.title }}</h3>
              <p>{{ p.text }}</p>
              <div class="tags"><span v-for="t in p.tags" :key="t" class="tag">{{ t }}</span></div>
              <a v-magnetic="0.25" class="link" :href="p.url" target="_blank" rel="noopener">
                {{ p.cta }}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17 17 7M8 7h9v9" /></svg>
              </a>
            </div>
          </div>
        </article>
      </div>

      <div class="sec-head more-head">
        <div>
          <div class="sec-num">02</div>
          <h2 class="sec-title">More live <span class="grad">builds</span></h2>
        </div>
      </div>

      <div class="more-grid">
        <a v-for="p in more" :key="p.slug" v-tilt="10" class="mcard" :href="p.url" target="_blank" rel="noopener" data-cursor="visit">
          <div class="mshot"><img :src="`/projects/${p.slug}.webp`" :alt="p.title + ' screenshot'" loading="lazy" width="1260" height="788" /></div>
          <div class="mbody">
            <div class="host">{{ p.host }}</div>
            <div class="meta">{{ p.meta }}</div>
            <h3>{{ p.title }}</h3>
            <p>{{ p.text }}</p>
            <div class="tags"><span v-for="t in p.tags" :key="t" class="tag">{{ t }}</span></div>
            <span class="mcta">{{ p.cta }} →</span>
          </div>
          <span class="glare"></span>
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.stack { display: grid; gap: 40px; margin-bottom: clamp(100px, 12vw, 160px); }
.feat { position: sticky; }
.feat-inner { display: grid; grid-template-columns: 1.25fr 1fr; gap: clamp(24px, 4vw, 56px); align-items: center; padding: clamp(18px, 2.4vw, 30px); border-radius: 28px; border: 1px solid var(--line); background: linear-gradient(160deg, #0d1d40, #060e20); box-shadow: 0 40px 80px -40px rgba(0, 0, 0, 0.9), inset 0 1px 0 rgba(125, 211, 252, 0.08); transform-origin: 50% 0; overflow: hidden; position: relative; }
.feat-inner::before { content: ''; position: absolute; width: 420px; height: 420px; border-radius: 50%; background: var(--accent); filter: blur(120px); opacity: 0.16; right: -120px; top: -160px; pointer-events: none; }
.feat:nth-child(even) .shot { order: 2; }
.shot { display: block; border-radius: 18px; overflow: hidden; border: 1px solid var(--line); background: #071027; will-change: clip-path; }
.chrome { display: flex; align-items: center; gap: 6px; padding: 10px 14px; border-bottom: 1px solid var(--line); background: rgba(10, 22, 48, 0.9); }
.chrome i { width: 9px; height: 9px; border-radius: 50%; background: #334155; }
.chrome i:nth-child(1) { background: #f87171; } .chrome i:nth-child(2) { background: #fbbf24; } .chrome i:nth-child(3) { background: #34d399; }
.chrome span { margin-left: 10px; font-family: var(--mono); font-size: 11px; color: var(--muted); padding: 3px 12px; border-radius: 6px; background: rgba(56, 189, 248, 0.06); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.frame { aspect-ratio: 16 / 10; overflow: hidden; }
.frame img { width: 100%; height: 100%; object-fit: cover; object-position: top; transition: filter 0.5s; }
.shot:hover img { filter: brightness(1.08); }
.info { position: relative; }
.idx { font-family: var(--mono); font-size: 13px; color: var(--sky-2); margin-bottom: 18px; }
.idx span { color: var(--muted); }
.meta { font-family: var(--mono); font-size: 11.5px; letter-spacing: 0.1em; text-transform: uppercase; color: var(--muted); margin-bottom: 12px; }
h3 { font-size: clamp(28px, 3.2vw, 44px); line-height: 1.05; letter-spacing: -0.03em; margin-bottom: 16px; }
h3.ar { font-family: var(--ar); letter-spacing: 0; line-height: 1.35; }
.info p { color: var(--muted); line-height: 1.7; font-size: 16px; margin-bottom: 20px; }
.tags { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 26px; }
.link { display: inline-flex; align-items: center; gap: 10px; padding: 13px 20px; border-radius: 12px; border: 1px solid var(--line); background: rgba(56, 189, 248, 0.08); font-weight: 600; font-size: 14px; transition: background 0.3s, border-color 0.3s; }
.link:hover { background: var(--sky); color: #03101f; border-color: var(--sky); }
.link svg { width: 16px; height: 16px; transition: transform 0.35s var(--ease); }
.link:hover svg { transform: translate(3px, -3px); }

.more-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; perspective: 1400px; }
.mcard { position: relative; display: flex; flex-direction: column; border-radius: 22px; overflow: hidden; border: 1px solid var(--line); background: linear-gradient(170deg, rgba(15, 33, 71, 0.85), rgba(6, 14, 32, 0.95)); transform: rotateX(var(--rx, 0)) rotateY(var(--ry, 0)); transform-style: preserve-3d; transition: transform 0.25s ease-out, border-color 0.3s, box-shadow 0.3s; }
.mcard:hover { border-color: rgba(56, 189, 248, 0.5); box-shadow: 0 30px 60px -30px rgba(56, 189, 248, 0.45); }
.mshot { aspect-ratio: 16 / 10; overflow: hidden; border-bottom: 1px solid var(--line); }
.mshot img { width: 100%; height: 100%; object-fit: cover; object-position: top; transition: transform 0.8s var(--ease); }
.mcard:hover .mshot img { transform: scale(1.07); }
.mbody { padding: 22px; display: flex; flex-direction: column; flex: 1; }
.host { font-family: var(--mono); font-size: 11px; color: var(--sky-2); margin-bottom: 8px; overflow-wrap: anywhere; }
.mbody .meta { font-size: 10.5px; margin-bottom: 10px; }
.mbody h3 { font-size: 24px; margin-bottom: 10px; }
.mbody p { color: var(--muted); font-size: 14.5px; line-height: 1.65; margin-bottom: 18px; flex: 1; }
.mbody .tags { margin-bottom: 18px; }
.mcta { font-weight: 600; font-size: 14px; color: var(--sky-2); }
.glare { position: absolute; inset: 0; pointer-events: none; background: radial-gradient(500px circle at var(--gx, 50%) var(--gy, 50%), rgba(125, 211, 252, 0.13), transparent 40%); opacity: 0; transition: opacity 0.3s; }
.mcard:hover .glare { opacity: 1; }

@media (max-width: 900px) {
  .feat { position: relative; top: auto !important; }
  .feat-inner { grid-template-columns: minmax(0, 1fr); }
  .feat:nth-child(even) .shot { order: 0; }
  .more-grid { grid-template-columns: minmax(0, 1fr); }
}
@media (min-width: 640px) and (max-width: 900px) {
  .more-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
</style>
