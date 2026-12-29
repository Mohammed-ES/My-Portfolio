import Idea from './Idea'
import Image from 'next/image'
import Hero from '@/components/Hero'
import Projects from '@/components/Projects'
import Reveal from '@/components/Reveal'
import Roll from './Roll'
import { FiArrowUpRight } from 'react-icons/fi'

import Skills from './Skills'
import Stats from './Stats'
import Process from './Process'
import Faq from './Faq'

export default function Portfolio() {
  return <main>
      <Hero />
      <section id="about" className="paper">
        <Reveal className="wrap profile">
          <div><span className="tag">About me</span><div className="avatar"><Image src="/images/portrait.png" width={1086} height={1448} alt="" unoptimized /></div></div>
          <div><h2>I’m Mohammed El Ouazzani, a full-stack developer studying <em>artificial intelligence.</em></h2>
          <p>I’ve built tools for managing vehicle fleets and planning courses. I’ve also worked with a team to build a 3D game and create its models.</p>
          <a className="pill" href="/contact"><Roll>Get in touch</Roll> <FiArrowUpRight/></a><Stats /></div>
        </Reveal>
      </section>
      <Skills />
      <Projects />
      <Idea />
      <Process />
      <Faq />
    </main>
}
