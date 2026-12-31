'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { FiPlay, FiArrowLeft, FiArrowRight, FiArrowUpRight } from 'react-icons/fi'
import Reveal from './Reveal'
import Roll from './Roll'
import { projects, type Project } from './work'

function Gallery({ project }: { project: Project }) {
  const [selected, setSelected] = useState(0)
  if (project.layout === 'phones') return <figure className="gallery phone-pair">
    {project.media.map(([image, name]) =>
      <a key={image} href={'/images/'+image} target="_blank" rel="noopener noreferrer"
        aria-label={'Open Atlas Cars Mobile — '+name}>
        <Image src={'/images/'+image} alt={project.title+' — '+name}
          width={629} height={1280} sizes="(max-width:760px) 40vw, 230px"/>
      </a>)}
  </figure>
  const [file, label] = project.media[selected]
  return <figure className="gallery">
    {file.endsWith('.mp4') ?
      <video className="preview" controls playsInline preload="metadata"
        aria-label="Silent 3D tour of the EST Cyber Royale campus" src={'/images/'+file} /> :
      <a className="preview" href={'/images/'+file} target="_blank" rel="noopener noreferrer"
        aria-label={'Open full-size preview of '+project.title+' — '+label}>
        <Image key={file} src={'/images/'+file} alt={project.title+' — '+label}
          width={1440} height={900} sizes="(max-width:760px) 90vw, 600px" />
      </a>}
    {(project.media.length > 1 || project.caption) && <figcaption>
      {project.media.length > 1 && project.media.map(([image,caption],i) =>
        <button type="button" key={image} aria-pressed={i===selected} onClick={()=>setSelected(i)}>
          {image.endsWith('.mp4') && <FiPlay aria-hidden="true" />}{caption}
        </button>)}
      {project.caption}
    </figcaption>}
  </figure>
}

export default function Projects({ all = false }: { all?: boolean }) {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const Title = all ? 'h1' : 'h2'
  const move = (step:number) => {
    setDirection(step)
    setIndex(i=>(i+step+projects.length)%projects.length)
  }
  return <section id="work" className="wrap block-space" aria-label="Selected projects">
    <Reveal className="center work-title"><span className="tag">Work</span><Title>Selected <em>work</em></Title>
      <p>Explore the web platforms, mobile apps and games I’ve built, from real-time classroom attendance to cybersecurity simulations.</p>
    </Reveal>
    <div className={direction < 0 ? 'backward' : 'forward'} aria-live={all ? 'off' : 'polite'}>
      {(all ? projects : [projects[index]]).map((project,i)=>
        <Reveal key={all ? project.title : 'featured'} className={'project '+(i%2 ? 'reverse' : '')}>
          <Gallery key={project.title} project={project} />
          <div>
            <div key={project.title} className="project-copy">
              <h3 id={project.id}>{project.title}</h3><p>{project.description}</p>
              {!all &&
                <dl className="project-meta">
                  <div><dt>Project</dt><dd>{String(index+1).padStart(2,'0')} / {projects.length}</dd></div>
                  <div><dt>Service</dt><dd>{project.service}</dd></div>
                </dl>}
            </div>
            <div className="controls">
              {!all && <>
                <button aria-label="Previous project" onClick={()=>move(-1)}><FiArrowLeft /></button>
                <button aria-label="Next project" onClick={()=>move(1)}><FiArrowRight /></button>
              </>}
              <div className="project-links">
                {!all ? <Link href={'/work#'+project.id}><Roll>View Details</Roll><FiArrowUpRight/></Link> : project.links ? project.links.map(([url, label]) =>
                  <a key={url} href={url} target="_blank" rel="noopener noreferrer">
                    <Roll>{label}</Roll><FiArrowUpRight/>
                  </a>) :
                  <Link href="/contact"><Roll>Get in touch</Roll><FiArrowUpRight/></Link>}
              </div>
            </div>
          </div>
        </Reveal>)}
    </div>
  </section>
}
