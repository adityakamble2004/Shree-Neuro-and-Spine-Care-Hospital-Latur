import { ArrowUpRight, Phone, MapPin } from 'lucide-react'
import { siteContent } from '../data/siteContent'

export function PageIntro({ eyebrow, title, description }) {
  return <section className="page-intro"><div className="container-wide"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1>{description && <p className="page-description">{description}</p>}</div></section>
}
export function SectionHeading({ eyebrow, title, description }) {
  return <div className="section-heading"><p className="eyebrow">{eyebrow}</p><h2>{title}</h2>{description && <p>{description}</p>}</div>
}
export function Callout({ lang, compact = false }) {
  const l = siteContent.labels[lang]
  return <div className={`contact-callout ${compact ? 'contact-callout-compact' : ''}`}><div><p className="eyebrow">{l.contact}</p><h3>{lang === 'en' ? 'Need more information?' : 'अधिक माहिती हवी आहे?'}</h3><p>{l.noForm}</p></div><a href={`tel:${siteContent.hospital.phone}`} className="button button-light"><Phone size={17}/>{siteContent.hospital.phoneDisplay}</a></div>
}
export function FeeTable({ items, lang }) {
  const l = siteContent.labels[lang]
  return <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"><table className="fee-table"><thead><tr><th>{l.service}</th><th className="text-right">{l.amount}</th></tr></thead><tbody>{items.map((item, i) => <tr key={i}><td>{item[lang]}</td><td className="text-right font-semibold tabular-nums">₹{item.fee.toLocaleString('en-IN')}</td></tr>)}</tbody></table></div>
}
export function BulletGrid({ items }) {
  return <div className="grid gap-3 sm:grid-cols-2">{items.map((item, i) => <div className="bullet-card" key={i}><span className="bullet-dot"/><span>{item}</span></div>)}</div>
}
export function ContactStrip({ phone, name, lang }) {
  return <div className="contact-strip"><div><span className="text-sm text-slate-500">{lang === 'en' ? 'Contact person' : 'संपर्क व्यक्ती'}</span><strong>{name}</strong></div><a href={`tel:${phone}`} className="text-teal-700"><Phone size={17}/>{phone}</a></div>
}
export function MapButton({ lang }) {
  return <a className="button button-outline" href={siteContent.hospital.mapUrl} target="_blank" rel="noreferrer"><MapPin size={17}/>{siteContent.labels[lang].directions}<ArrowUpRight size={16}/></a>
}