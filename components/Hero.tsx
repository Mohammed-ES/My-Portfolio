'use client'

import Roll from './Roll'
import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { FiArrowUpRight } from 'react-icons/fi'
import Link from 'next/link'
import Image from 'next/image'

const waveStart = 'M-80 360 C220 350 340 130 670 274 S1000 475 870 180 S1100 430 1600 200'
const waveEnd = 'M-80 220 C220 460 340 155 670 225 S1090 420 825 90 S1100 530 1600 160'
const lines = ['Hi, I’m Mohammed.', 'I build modern']
const specialties = ['web applications.', 'mobile apps.', 'software systems.', '3D games.']

function RotatingLine() {
  const reduced = useReducedMotion()
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (reduced) return
    const timer = window.setInterval(() => {
      setIndex(current => (current + 1) % specialties.length)
    }, 5200)
    return () => window.clearInterval(timer)
  }, [reduced])

  return <span className="specialty" aria-hidden="true">
    <motion.span key={index} initial={false}
      animate={reduced ? {} : { y:['100%', '0%'], opacity:[0,1] }}
      transition={{ duration:.55, ease:[.2,.65,.25,1] }}>
      {specialties[index]}
    </motion.span>
  </span>
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '27%'])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.14])
  const lift = useTransform(scrollYProgress, [0, 1], [0, -110])
  const opacity = useTransform(scrollYProgress, [0.2, 0.72], [1, 0])
  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-19%'])

  return <section className="hero" id="home" ref={ref}>
    <motion.div className="light" aria-hidden="true" style={reduced ? {} : { x, scale }}>
      <svg viewBox="0 0 1500 600" preserveAspectRatio="none">
        <path d={waveStart}>
          {!reduced && <animate attributeName="d" values={`${waveStart};${waveEnd};${waveStart}`}
            dur="10s" repeatCount="indefinite" calcMode="spline" keyTimes="0;0.5;1"
            keySplines="0.42 0 0.58 1;0.42 0 0.58 1" />}
        </path>
      </svg>
    </motion.div>
    <motion.div className="art" style={reduced ? {} : { y, scale }}>
      <Image priority src="/images/portrait.png" alt="Mohammed El Ouazzani" width={1086} height={1448} unoptimized />
    </motion.div>
    <motion.div className="wrap intro" style={reduced ? {} : { y:lift, opacity }}>
      <span className="tag">Full-Stack Developer · AI Student</span>
      <h1 aria-label="Hi, I’m Mohammed. I build modern web applications, mobile apps, software systems and 3D games.">
        {lines.map((line,i) => <span key={line} aria-hidden="true">
          {Array.from(line, (letter,j) => <motion.span key={j}
            initial={false}
            animate={reduced ? {} : { y:['105%', '0%'], opacity:[0,1] }}
            transition={{ duration:.48, delay:2.05+i*.19+j*.024, ease:[.2,.65,.25,1] }}>
            {letter}
          </motion.span>)}
        </span>)}
        <RotatingLine />
      </h1>
      <p>I study artificial intelligence and build mobile apps, SaaS platforms and CRM systems.</p>
      <div className="actions"><a className="pill" href="/contact"><Roll>Let’s Build Together</Roll> <FiArrowUpRight/></a><Link href="/work"><Roll>Explore Projects</Roll></Link></div>

    </motion.div>
  </section>
}
