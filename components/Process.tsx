'use client'

import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'
import Reveal from './Reveal'

const steps = [
  ['Research', 'I start with the people who’ll use the product. For a course platform, that means mapping what students and teachers each need to do.'],
  ['Design', 'I sketch the key screens and build a prototype. We walk through a real task together and refine any confusing steps.'],
  ['Development', 'I connect the interface to the API, write unit tests and check performance with k6 before deployment.'],
]

function Visual({ index }: { index:number }) {
  const ref = useRef<HTMLVideoElement>(null)
  const reduced = useReducedMotion()
  useEffect(() => {
    const video = ref.current
    if (!video) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) {
        video.pause()
        return
      }
      if (!video.hasAttribute('src')) video.src = '/process-'+index+'.mp4'
      if (!reduced) video.play().catch(() => video.pause())
    }, {rootMargin:'80px'})
    observer.observe(video)
    return () => { observer.disconnect(); video.pause() }
  }, [index,reduced])
  return <video ref={ref} muted loop playsInline preload="auto" aria-hidden="true" />
}

export default function Process() {
  return <section className="wrap block-space process" id="process">
    <Reveal>
      <span className="tag">Process</span>
      <h2>My <em>Process</em></h2>
      <p>How I take a project from the first conversation to a working product.</p>
    </Reveal>
    <div className="steps">
      {steps.map(([title,description],i) => <Reveal key={title} className="step">
        <Visual index={i}/>
        <h3>{title}</h3>
        <p>{description}</p>
      </Reveal>)}
    </div>
  </section>
}
