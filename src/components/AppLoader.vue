<script setup>
import { ref, onMounted } from 'vue'
const emit = defineEmits(['done'])
const pct = ref(0)
const done = ref(false)
const gone = ref(false)

onMounted(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const timer = setInterval(() => {
    pct.value = Math.min(100, pct.value + (reduce ? 100 : Math.ceil(Math.random() * 9)))
    if (pct.value >= 100) {
      clearInterval(timer)
      setTimeout(() => {
        done.value = true
        emit('done')
        setTimeout(() => (gone.value = true), 1100)
      }, 250)
    }
  }, 45)
})
</script>

<template>
  <div v-if="!gone" class="loader" :class="{ done }" aria-hidden="true">
    <div class="box">
      <div class="ld">&lt;youssef /&gt; <span>{{ pct }}</span>%</div>
      <div class="bar"><i :style="{ width: pct + '%' }"></i></div>
    </div>
  </div>
</template>

<style scoped>
.loader { position: fixed; inset: 0; background: var(--bg); z-index: 300; display: grid; place-items: center; clip-path: inset(0 0 0 0); transition: clip-path 1s cubic-bezier(0.77, 0, 0.18, 1); }
.loader.done { clip-path: inset(0 0 100% 0); }
.box { text-align: center; }
.ld { font-family: var(--mono); color: var(--sky-2); font-size: 14px; letter-spacing: 0.1em; }
.bar { width: 220px; height: 2px; background: var(--line); margin-top: 14px; overflow: hidden; }
.bar i { display: block; height: 100%; background: linear-gradient(90deg, var(--sky), var(--sky-2)); box-shadow: 0 0 12px var(--sky); transition: width 0.1s; }
</style>
