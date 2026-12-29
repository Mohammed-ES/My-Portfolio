import Reveal from './Reveal'
import Link from 'next/link'
import Roll from './Roll'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { FiArrowRight } from 'react-icons/fi'
import Contact from './Contact'
import { email } from './profile'

const links = [
  ['Home', '/#home'], ['About', '/#about'], ['Services', '/#services'],
  ['Projects', '/work'], ['Contact', '/contact#contact'],
]

export default function Footer() {
  return <footer>
    <div className="ticker" aria-hidden="true">
      {[0,1,2].map(i => <span key={i}>Let’s build <em>together</em> <sup>®</sup></span>)}
    </div>
    <div className="wrap">
      <Reveal className="footer-grid">
        <div>
          <Link className="brand" href="/#home"><em>Mohammed<span aria-hidden="true">.</span></em></Link>
          <h2>Let’s work <em>together!</em></h2>
          <a className="email" href={'mailto:'+email}>{email}</a>
          <Contact compact />
        </div>
        <nav aria-label="Footer">
          {links.map(([label, href], index) =>
            <Link key={label} href={href}><FiArrowRight /><Roll>{label}</Roll><span>0{index+1}</span></Link>)}
        </nav>
      </Reveal>
      <div className="bottom">
        <span>Developed by Mohammed El Ouazzani</span>
        <a href="https://github.com/Mohammed-ES" aria-label="GitHub"><FaGithub /></a>
        <a href="https://www.linkedin.com/in/elouazzani-mohammed-556b03343" aria-label="LinkedIn"><FaLinkedin /></a>
      </div>
    </div>
  </footer>
}
