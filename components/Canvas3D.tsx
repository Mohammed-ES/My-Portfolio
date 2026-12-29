'use client'

import { useEffect, useRef } from 'react'

export default function Canvas3D() {
  const canvas = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const el = canvas.current
    const ctx = el?.getContext('2d')
    if (!el || !ctx) return
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    const { sin, cos, PI } = Math
    // Sample a twisted torus once, then rotate and project its wire rings.
    const rings = Array.from({ length: 168 }, (_, i) => {
      const u = i * PI / 84
      return Array.from({ length: 65 }, (_, j) => {
        const v = j * PI / 32
        const r = 248 + 98 * cos(v) + 45 * sin(3*u)
        return [r*cos(u), r*sin(u), 125*sin(v) + 108*cos(3*u)]
      })
    })
    let frame = 0
    let visible = false
    let last = -100
    function draw(time: number) {
      if (!ctx) return
      if (!reduced.matches && visible) frame = requestAnimationFrame(draw)
      if (time && time-last < 32) return
      last = time
      const angle = 0.45 + time * 0.00014
      ctx.clearRect(0,0,900,900)
      ctx.lineWidth = 1.45
      for (const ring of rings) {
        ctx.beginPath()
        let depth = 0
        for (const [x,y,z] of ring) {
          const a = x*cos(angle)-y*sin(angle)
          const b = x*sin(angle)+y*cos(angle)
          depth = b*0.74+z*0.67
          const scale = 1150/(1150-depth)
          const h = b*0.67-z*0.74
          ctx.lineTo(450+(a*0.84+h*0.54)*scale,450+(h*0.84-a*0.54)*scale)
        }
        ctx.strokeStyle = 'rgba(255,248,240,'+(0.38+depth/920)+')'
        ctx.stroke()
      }
    }
    function refresh() {
      cancelAnimationFrame(frame)
      if (visible) draw(0)
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      refresh()
    })
    observer.observe(el)
    reduced.addEventListener('change', refresh)
    return () => {
      observer.disconnect()
      reduced.removeEventListener('change', refresh)
      cancelAnimationFrame(frame)
    }
  }, [])
  return <canvas ref={canvas} width="900" height="900" aria-hidden="true"/>
}
