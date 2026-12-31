'use client'

import Link from 'next/link'
import { useEffect, useRef } from 'react'
import { FiArrowUpRight, FiMenu, FiX } from 'react-icons/fi'
import Roll from './Roll'
import { email } from './profile'

const links = [
  ['Home', '/#home'], ['Work', '/work'], ['Services', '/#services'],
  ['About', '/#about'], ['Contact', '/contact'],
]

export default function Header() {
  const menu = useRef<HTMLDialogElement>(null)
  const close = () => menu.current?.close()

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1025px)')
    const reset = () => menu.current?.close()
    desktop.addEventListener('change', reset)
    window.addEventListener('popstate', reset)
    return () => {
      desktop.removeEventListener('change', reset)
      window.removeEventListener('popstate', reset)
    }
  }, [])

  return <>
    <header className="wrap">
      <Link className="brand" href="/#home"><em>Mohammed<span>-ES</span></em></Link>
      <nav aria-label="Main">
        {links.slice(1).map(([label,href]) =>
          <Link key={label} href={href}><Roll>{label}</Roll></Link>)}
      </nav>
      <Link className="pill hot" href="/contact"><Roll>Let’s Talk</Roll> <FiArrowUpRight aria-hidden="true"/></Link>
      <button className="menu-toggle" aria-controls="mobile-menu" aria-haspopup="dialog"
        aria-label="Open menu" onClick={()=>menu.current?.showModal()}><FiMenu/></button>
    </header>
    <dialog id="mobile-menu" ref={menu} aria-label="Site navigation" data-native-scroll
      onClick={event=>{ if (event.target === event.currentTarget) close() }}>
      <div className="menu-panel">
        <div className="menu-top">
          <Link className="brand" href="/#home" onClick={close}><em>Mohammed<span>-ES</span></em></Link>
          <button className="menu-toggle" aria-label="Close menu" onClick={close}><FiX/></button>
        </div>
        <nav aria-label="Mobile">
          {links.filter(([, href]) => href !== '/contact').map(([label,href],i)=>
            <Link key={href} href={href} onClick={close} style={{animationDelay:i*45+'ms'}}>
              <small aria-hidden="true">0{i+1}</small>{label}<FiArrowUpRight aria-hidden="true"/>
            </Link>)}
        </nav>
        <Link className="pill hot" href="/contact" onClick={close}>
          <Roll>Let’s Talk</Roll> <FiArrowUpRight aria-hidden="true"/>
        </Link>
        <a className="menu-email" href={'mailto:'+email} onClick={close}>{email}<FiArrowUpRight aria-hidden="true"/></a>
      </div>
    </dialog>
  </>
}
