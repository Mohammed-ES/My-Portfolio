'use client'

import Link from 'next/link'
import Roll from './Roll'
import { useState } from 'react'
import { FiArrowUpRight, FiMenu, FiX } from 'react-icons/fi'

export default function Header() {
  const [open, setOpen] = useState(false)
  return <header className="wrap" onKeyDown={e => { if (e.key === 'Escape') setOpen(false) }}>
    <Link className="brand" href="/#home" onClick={()=>setOpen(false)}><em>Mohammed<span aria-hidden="true">.</span></em></Link>
    <button aria-controls="nav" aria-expanded={open} aria-label="Toggle menu" onClick={()=>setOpen(!open)}>
      {open ? <FiX/> : <FiMenu/>}
    </button>
    <nav id="nav" className={open ? 'open' : ''}>
      {['Work','Services','About','Contact'].map(label =>
        <Link key={label} href={label === 'Work' ? '/work' : label === 'Contact' ? '/contact' : '/#'+label.toLowerCase()} onClick={()=>setOpen(false)}><Roll>{label}</Roll></Link>)}
    </nav>
    <Link className="pill hot" href="/contact" onClick={()=>setOpen(false)}><Roll>Let’s Talk</Roll> <FiArrowUpRight/></Link>
  </header>
}
