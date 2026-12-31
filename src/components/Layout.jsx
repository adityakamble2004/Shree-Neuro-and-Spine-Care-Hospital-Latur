import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, Phone, MapPin, Brain } from 'lucide-react'
import { siteContent } from '../data/siteContent'

export default function Layout({ lang, setLang, children }) {
  const [open, setOpen] = useState(false)
  const labels = siteContent.labels[lang]
  const nav = siteContent.nav
  const linkClass = ({ isActive }) => `nav-link ${isActive ? 'nav-link-active' : ''}`
  return (
    <div className="min-h-screen bg-sand text-ink">
      <div className="topline">
        <div className="container-wide flex items-center justify-between gap-3 py-2 text-xs sm:text-sm">
          <span>{siteContent.hospital.address}</span>
          <a className="top-phone" href={`tel:${siteContent.hospital.phone}`}><Phone size={14}/> {siteContent.hospital.phoneDisplay}</a>
        </div>
      </div>
      <header className="site-header">
        <div className="container-wide flex h-[76px] items-center justify-between gap-4">
          <Link to="/" className="brand" onClick={() => setOpen(false)} aria-label="Shree Neurocare Center home">
            <span className="brand-mark"><Brain size={25}/></span>
            <span><strong>{lang === 'en' ? siteContent.hospital.name.en : siteContent.hospital.name.mr}</strong><small>LATUR · MAHARASHTRA</small></span>
          </Link>
          <nav className="hidden items-center gap-1 xl:flex" aria-label="Main navigation">
            {nav.map(item => <NavLink key={item.path} to={item.path} end={item.path === '/'} className={linkClass}>{labels[item.key]}</NavLink>)}
          </nav>
          <div className="flex items-center gap-2">
            <button className="language-button" onClick={() => setLang(lang === 'en' ? 'mr' : 'en')} aria-label="Switch language">{labels.language}</button>
            <a className="header-call hidden sm:inline-flex" href={`tel:${siteContent.hospital.phone}`}><Phone size={16}/> {labels.call}</a>
            <button className="mobile-menu xl:hidden" onClick={() => setOpen(!open)} aria-label={open ? labels.close : labels.menu} aria-expanded={open}>{open ? <X/> : <Menu/>}</button>
          </div>
        </div>
        {open && <nav className="mobile-nav xl:hidden" aria-label="Mobile navigation">
          {nav.map(item => <NavLink key={item.path} to={item.path} end={item.path === '/'} className={linkClass} onClick={() => setOpen(false)}>{labels[item.key]}</NavLink>)}
          <a className="header-call mt-2 justify-center" href={`tel:${siteContent.hospital.phone}`}><Phone size={16}/> {labels.call}</a>
        </nav>}
      </header>
      <main>{children}</main>
      <footer className="footer">
        <div className="container-wide grid gap-8 py-10 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <div className="brand brand-footer"><span className="brand-mark"><Brain size={24}/></span><span><strong>{lang === 'en' ? siteContent.hospital.name.en : siteContent.hospital.name.mr}</strong><small>LATUR · MAHARASHTRA</small></span></div>
            <p className="mt-4 max-w-sm text-sm leading-6 text-white/70">{labels.tagline}</p>
          </div>
          <div><h3 className="footer-heading">{labels.services}</h3><div className="footer-links">{nav.slice(1, 6).map(item => <Link key={item.path} to={item.path}>{labels[item.key]}</Link>)}</div></div>
          <div><h3 className="footer-heading">{labels.contact}</h3><p className="footer-contact"><MapPin size={16}/>{lang === 'en' ? siteContent.hospital.address : siteContent.hospital.addressMr}</p><a className="footer-contact" href={`tel:${siteContent.hospital.phone}`}><Phone size={16}/>{siteContent.hospital.phoneDisplay}</a></div>
        </div>
        <div className="footer-bottom"><div className="container-wide flex flex-col gap-2 py-4 text-xs text-white/60 sm:flex-row sm:justify-between"><span>© {new Date().getFullYear()} Shree Neurocare Center</span><span>{labels.feeNote}</span></div></div>
      </footer>
      <div className="mobile-quick xl:hidden"><a href={`tel:${siteContent.hospital.phone}`}><Phone size={18}/>{labels.call}</a><a href={siteContent.hospital.mapUrl} target="_blank" rel="noreferrer"><MapPin size={18}/>{labels.directions}</a></div>
    </div>
  )
}