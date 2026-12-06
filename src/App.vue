<script setup>
import { ref, onMounted } from 'vue'
import AppLoader from './components/AppLoader.vue'
import BackgroundFx from './components/BackgroundFx.vue'
import CursorFx from './components/CursorFx.vue'
import NavBar from './components/NavBar.vue'
import HeroSection from './components/HeroSection.vue'
import MarqueeBand from './components/MarqueeBand.vue'
import WorkSection from './components/WorkSection.vue'
import AboutSection from './components/AboutSection.vue'
import SkillsSection from './components/SkillsSection.vue'
import ContactSection from './components/ContactSection.vue'
import { initSmoothScroll, ScrollTrigger } from './composables/useScroll'

const ready = ref(false)
document.documentElement.classList.add('is-loading')

function onLoaded() {
  ready.value = true
  document.documentElement.classList.remove('is-loading')
  document.documentElement.classList.add('is-ready')
  requestAnimationFrame(() => ScrollTrigger.refresh())
}

onMounted(() => {
  initSmoothScroll()
  window.addEventListener('load', () => ScrollTrigger.refresh())
})
</script>

<template>
  <AppLoader @done="onLoaded" />
  <BackgroundFx />
  <CursorFx />
  <NavBar :ready="ready" />
  <main id="main">
    <HeroSection :ready="ready" />
    <MarqueeBand />
    <WorkSection />
    <AboutSection />
    <SkillsSection />
    <ContactSection />
  </main>
</template>
