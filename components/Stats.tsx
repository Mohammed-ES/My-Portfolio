'use client'

import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { projects } from './work'
import { skills } from './skills-data'

export default function Stats() {
  const ref = useRef<HTMLDListElement>(null)
  const reduced = useReducedMotion()
  const [progress, setProgress] = useState(1)
  useEffect(() => {
    if (!ref.current || reduced) return
    let frame = 0
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      const start = performance.now()
      function tick(now:number) {
        const t = Math.max(0, Math.min(1, (now-start)/1100))
        setProgress(1-(1-t)**3)
        if (t<1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    })
    observer.observe(ref.current)
    return () => { observer.disconnect(); cancelAnimationFrame(frame) }
  }, [reduced])
  const counts = {
    'Selected projects': projects.length,
    'Skill areas': skills.length,
    'Skills & tools': new Set(skills.flatMap(s=>s.tools)).size,
  }
  return <dl ref={ref} className="stats">{Object.entries(counts).map(([label,count]) =>
    <div key={label}><dt>{label}</dt><dd>{Math.round(count*(reduced ? 1 : progress))}</dd></div>)}</dl>
}
