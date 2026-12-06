<script setup>
import { marquee } from '../data'
const items = [...marquee, ...marquee]
</script>

<template>
  <div class="band" aria-hidden="true">
    <div class="row"><span v-for="(m, i) in items" :key="'a' + i">{{ m }}</span></div>
    <div class="row rev"><span v-for="(m, i) in items" :key="'b' + i">{{ m }}</span></div>
  </div>
</template>

<style scoped>
.band { position: relative; z-index: 2; border-block: 1px solid var(--line); background: rgba(10, 22, 48, 0.55); overflow: hidden; padding: 16px 0; transform: rotate(-1.5deg) scale(1.03); }
.row { display: flex; gap: 46px; width: max-content; animation: mq 36s linear infinite; font-size: clamp(18px, 2.2vw, 26px); font-weight: 600; color: var(--muted); padding: 6px 0; }
.row.rev { animation-direction: reverse; color: transparent; -webkit-text-stroke: 1px rgba(125, 211, 252, 0.45); }
.row span { display: flex; align-items: center; gap: 46px; white-space: nowrap; }
.row span::after { content: '✦'; color: var(--sky); font-size: 14px; -webkit-text-stroke: 0; }
@keyframes mq { to { transform: translateX(-50%); } }
</style>
