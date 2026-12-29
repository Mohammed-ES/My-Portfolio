import { FiArrowUpRight } from 'react-icons/fi'
import Stack from './Stack'
import Reveal from './Reveal'
import Roll from './Roll'
import { skills } from './skills-data'

export default function Skills() {
  return <section id="services" className="wrap block-space">
    <Reveal>
      <span className="tag">What I do</span>
      <h2>Skills <em>&amp; services</em></h2>
      <div className="service-intro"><p>Explore what I build, what I’m learning and how I work with a team.</p>
        <a href="/contact"><Roll>Get in touch</Roll> <FiArrowUpRight aria-hidden="true"/></a></div>
    </Reveal>
    {skills.map(({title,focus,description,tools,example}) =>
      <Reveal key={title}>
        <details className="service" name="services">
          <summary>{title} <em>{focus}</em></summary>
          <div className="service-body">
            <div><p>{description}</p>
              {example && <a href={'/work#'+example}><Roll>View example</Roll> <FiArrowUpRight aria-hidden="true"/></a>}
            </div>
            <Stack tools={tools} />
          </div>
        </details>
      </Reveal>)}
  </section>
}
