import Reveal from '@/components/Reveal'
import { FiMail, FiPhone } from 'react-icons/fi'
import Contact from '@/components/Contact'
import { email } from '@/components/profile'

export const metadata = { title: 'Contact' }

export default function ContactPage() {
  return <main className="contact-page wrap" id="contact">
    <Reveal className="contact-info">
      <h1>Get in Touch</h1>
      <p>Have a project in mind or an idea to explore? Tell me what you’re building and where you could use a hand.</p>
      <address>
        <a href="tel:+212719570602"><FiPhone /> 07 19 57 06 02</a>
        <a href={'mailto:' + email}><FiMail /> {email}</a>
      </address>
    </Reveal>
    <Reveal><Contact /></Reveal>
  </main>
}
