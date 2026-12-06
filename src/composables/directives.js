const fine = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches

// Pulls an element toward the pointer while hovered.
export const magnetic = {
  mounted(el, { value = 0.35 }) {
    if (!fine()) return
    const move = (e) => {
      const r = el.getBoundingClientRect()
      const x = (e.clientX - r.left - r.width / 2) * value
      const y = (e.clientY - r.top - r.height / 2) * value
      el.style.transform = `translate(${x}px, ${y}px)`
    }
    const leave = () => {
      el.style.transition = 'transform .5s cubic-bezier(.2,.9,.2,1)'
      el.style.transform = ''
      setTimeout(() => (el.style.transition = ''), 500)
    }
    el.addEventListener('mousemove', move)
    el.addEventListener('mouseleave', leave)
    el._mag = { move, leave }
  },
  unmounted(el) {
    if (!el._mag) return
    el.removeEventListener('mousemove', el._mag.move)
    el.removeEventListener('mouseleave', el._mag.leave)
  },
}

// 3D tilt with a moving glare, driven by CSS variables.
export const tilt = {
  mounted(el, { value = 8 }) {
    if (!fine()) return
    const move = (e) => {
      const r = el.getBoundingClientRect()
      const px = (e.clientX - r.left) / r.width
      const py = (e.clientY - r.top) / r.height
      el.style.setProperty('--rx', `${(0.5 - py) * value}deg`)
      el.style.setProperty('--ry', `${(px - 0.5) * value}deg`)
      el.style.setProperty('--gx', `${px * 100}%`)
      el.style.setProperty('--gy', `${py * 100}%`)
    }
    const leave = () => {
      el.style.setProperty('--rx', '0deg')
      el.style.setProperty('--ry', '0deg')
    }
    el.addEventListener('mousemove', move)
    el.addEventListener('mouseleave', leave)
    el._tilt = { move, leave }
  },
  unmounted(el) {
    if (!el._tilt) return
    el.removeEventListener('mousemove', el._tilt.move)
    el.removeEventListener('mouseleave', el._tilt.leave)
  },
}
