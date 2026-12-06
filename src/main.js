import { createApp } from 'vue'
import App from './App.vue'
import { magnetic, tilt } from './composables/directives'
import './style.css'

createApp(App).directive('magnetic', magnetic).directive('tilt', tilt).mount('#app')
