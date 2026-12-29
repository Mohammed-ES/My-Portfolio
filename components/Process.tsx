'use client'

import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'
import Reveal from './Reveal'

const steps = [
  { title: 'Research', video: 0,
    description: 'I talk to the people who will use the product and map out their tasks. For a rental app, that starts with finding a car and ends with returning it.' },
  { title: 'Architecture & Planning',
    description: 'I map the data, APIs and user permissions, then break the work into milestones. I plan how to handle cases like two people booking the same car.' },
  { title: 'Design', video: 1,
    description: 'I sketch the key screens and build a prototype. We try a booking together and refine any confusing steps.' },
  { title: 'Development', video: 2,
    description: 'I connect the interface to the API, write unit tests and check performance with k6 before deployment.' },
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
      {steps.map(({title,description,video}) => <Reveal key={title} className="step">
        {video === undefined
          ? <div className="architecture" aria-hidden="true"><i/><i/><i/></div>
          : <Visual index={video}/>}
        <h3>{title}</h3>
        <p>{description}</p>
      </Reveal>)}
    </div>
  </section>
}
