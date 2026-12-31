'use client'

import { useState } from 'react'
import { FiArrowUpRight } from 'react-icons/fi'
import Reveal from './Reveal'

const questions = [
  ['How did you get into development?', 'I started with web projects and moved into full-stack development. I’m now studying artificial intelligence, including machine learning and deep learning.'],
  ['What can you help me build?', 'I build responsive websites, mobile apps, SaaS platforms, CRM systems and APIs. I also work on interactive 3D experiences.'],
  ['How do you estimate the cost of a project?', 'I look at the features, integrations and timeline you need. Send me a brief and I’ll outline the work and estimate the cost before we start.'],
  ['Can we work together remotely?', 'Yes. We can agree on milestones and review working demos together online.'],
  ['Where can I see examples of your work?', 'The Work page features my university projects, mobile apps, business platforms and 3D game. You can open the previews or follow the links to live sites.'],
]

export default function Faq() {
  const [active,setActive] = useState(-1)
  return <section id="faq" className="wrap block-space faq">
    <Reveal className="center">
      <span className="tag">Pricing</span>
      <h2>Frequently<br/>asked <em>questions</em></h2>
      <p>How I work, what I build and how to get started.</p>
    </Reveal>
      {questions.map(([question,answer], i) => {
        const open = active === i
        return <Reveal key={question} className="faq-item">
          <h3><button aria-expanded={open} aria-controls={'answer-'+i} onClick={()=>setActive(open ? -1 : i)}>
            {question}<span aria-hidden="true" />
          </button></h3>
          <div className="answer" id={'answer-'+i} aria-hidden={!open}>
            <div><p>{answer}{i===4 && <> <a tabIndex={open ? 0 : -1} href="/work">View work <FiArrowUpRight aria-hidden="true" className="inline" /></a></>}</p></div>
          </div>
        </Reveal>
      })}
  </section>
}
