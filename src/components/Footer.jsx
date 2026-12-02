import Logo from './Logo'
import Icon from './Icon'
import StoreBadges from './StoreBadges'
import { footerLinks } from '../data/content'
import { LINKS } from '../config'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <Logo height={38} />
          <StoreBadges />
        </div>
        <div className="footer-grid">
          <div>
            <p className="wait">What<br />are you<br />waiting for?</p>
            <a href={LINKS.book} className="btn btn-lime">Book Now <Icon name="arrowRight" size={16} /></a>
          </div>
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h2>{title}</h2>
              {links.map((l) => <a key={l} href="#">{l}</a>)}
            </div>
          ))}
        </div>
        <div className="footer-bottom">
          <span>Copyright © 2022 Snapzo.</span>
          <span className="socials">
            <a href="#" aria-label="Instagram"><Icon name="instagram" size={17} /></a>
            <a href="#" aria-label="Facebook"><Icon name="facebook" size={17} /></a>
            <a href="#" aria-label="LinkedIn"><Icon name="linkedin" size={17} /></a>
          </span>
        </div>
      </div>
    </footer>
  )
}
