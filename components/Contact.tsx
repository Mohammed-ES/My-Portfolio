'use client'

import { FiChevronDown } from 'react-icons/fi'
import Roll from './Roll'
import { useState, type FormEvent } from 'react'
import { email } from './profile'

const projectGroups = [
  { label: 'Apps & websites', types: ['Mobile app', 'Website', 'Web application', 'E-learning platform'] },
  { label: 'Business software', types: ['SaaS platform', 'CRM system', 'Inventory system', 'Backend & APIs'] },
  { label: 'Specialized projects', types: ['AI & data', '3D game', 'IT & networking', 'Testing & support'] },
]

// Accept local and international notation, then use one format in the email.
function moroccanPhone(value: string) {
  const digits = value.replace(/[\s.-]/g, '')
  if (!value.trim()) return ''
  const match = /^(?:0|\+212|00212)([14567]\d{8})$/.exec(digits)
  return match ? '+212' + match[1] : null
}

export default function Contact({ compact = false }: { compact?: boolean }) {
  const [opened, setOpened] = useState(false)

  const [phoneError, setPhoneError] = useState(false)

  function compose(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const subject = String(data.get('project') || 'Portfolio inquiry')
    const body = [
      compact ? 'Please get in touch with me.' : data.get('details'),
      '',
      data.get('name'),
      data.get('email'),
      moroccanPhone(String(data.get('phone') || '')),
    ].filter(value => value != null).join('\r\n')
    setOpened(true)
    window.location.href = 'mailto:' + email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body)
  }

  return <div>
    <form className={compact ? 'quick-mail' : 'contact-card'} onSubmit={compose} method="post">
      {compact ? <input type="email" aria-label="Your email" name="email" autoComplete="email" placeholder="Enter Email" required /> :
        <>
          <label>Name<input name="name" placeholder="Full Name" autoComplete="name" required maxLength={80} /></label>
          <label>Email<input type="email" name="email" placeholder="Email Address" autoComplete="email" required /></label>
          <label>Phone <span className="optional">(optional)</span>
            <input type="tel" name="phone" placeholder="06 12 34 56 78" autoComplete="tel"
              aria-describedby="phone-help" aria-invalid={phoneError} maxLength={24}
              onInput={event => {
                const field = event.currentTarget
                const valid = moroccanPhone(field.value) !== null
                field.setCustomValidity(valid ? '' : 'Use a Moroccan number, e.g. 06 12 34 56 78 or +212 6 12 34 56 78.')
                if (valid) setPhoneError(false)
              }}
              onBlur={event => setPhoneError(!event.currentTarget.validity.valid)}
              onInvalid={() => setPhoneError(true)}
            />
            <span id="phone-help" className="phone-help" aria-live="polite">
              {phoneError ? 'Enter a Moroccan number, e.g. 06 12 34 56 78.' : 'Morocco · Local or +212'}
            </span>
          </label>
          <label>Project type <span className="optional">(optional)</span>
            <span className="project-select">
              <select name="project" defaultValue="">
                <option value="">Choose a project</option>
                {projectGroups.map(group => <optgroup key={group.label} label={group.label}>
                  {group.types.map(type => <option key={type}>{type}</option>)}
                </optgroup>)}
                <option>Other</option>
              </select>
              <FiChevronDown aria-hidden="true" />
            </span>
          </label>
          <label className="brief">Project Details
            <textarea name="details" placeholder="Project Details" rows={5} required maxLength={1200} />
          </label>
        </>}
      <button type="submit"><Roll>{compact ? 'Email me' : 'Open email draft'}</Roll></button>
    </form>
    {opened && <p className="draft-note" role="status">Send the draft in your email app. If it didn’t open, write to {email}.</p>}
  </div>
}
