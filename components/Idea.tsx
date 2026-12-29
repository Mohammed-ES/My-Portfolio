import Link from 'next/link'
import Reveal from './Reveal'
import Roll from './Roll'

export default function Idea() {
  return <section className="idea" aria-labelledby="idea-title">
    <Reveal className="wrap idea-content">
      <div>
        <h2 id="idea-title">Have an idea?<br/>Let’s get <em>in touch</em></h2>
        <p>Tell me who you’re building for and what you want them to do. I’ll help you plan the first version.</p>
      </div>
      <Link className="idea-button" href="/contact"><Roll>Get in Touch</Roll></Link>
    </Reveal>
  </section>
}
