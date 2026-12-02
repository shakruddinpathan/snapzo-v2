import { useState } from 'react'
import Logo from './Logo'
import Icon from './Icon'
import { useScrolled } from '../hooks/useScrolled'
import { LINKS } from '../config'
import './Header.css'

// Sticky top bar: links on the left, logo in the centre, login on the right.
export default function Header() {
  const [open, setOpen] = useState(false)
  const scrolled = useScrolled()

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-inner">
        <button className="hamburger" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
          <Icon name={open ? 'close' : 'menu'} size={22} />
        </button>
        <nav className={`nav-links ${open ? 'open' : ''}`} onClick={() => setOpen(false)}>
          <a href="#home" className="active">Home</a>
          <a href="#gallery">Gallery</a>
        </nav>
        <a href="#home" className="nav-logo" aria-label="snapzo home"><Logo height={38} /></a>
        <div className="nav-right">
          <a href={LINKS.login} className="nav-login">Login</a>
        </div>
      </div>
    </header>
  )
}
