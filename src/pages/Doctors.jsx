import { PageIntro, Callout } from '../components/UI'
import { siteContent } from '../data/siteContent'
import { GraduationCap, Stethoscope } from 'lucide-react'

export default function Doctors({lang}) {
  const l = siteContent.labels[lang]
  return <><PageIntro eyebrow={lang==='en'?'CLINICAL TEAM':'वैद्यकीय टीम'} title={l.doctors} description={lang==='en'?'Doctor details and qualifications provided by the center.':'केंद्राकडून उपलब्ध करून दिलेली डॉक्टरांची माहिती व पात्रता.'}/><section className="section-pad"><div className="container-wide grid gap-5 lg:grid-cols-2">{siteContent.doctors.map((d,i)=><article className="doctor-card" key={d.name}><div className="doctor-avatar"><Stethoscope size={34}/></div><div className="doctor-card-body"><span className="eyebrow">{lang==='en'?'DOCTOR 0'+(i+1):'डॉक्टर ०'+(i+1)}</span><h2>{lang==='en'?d.name:d.nameMr}</h2><div className="doctor-detail"><GraduationCap size={18}/><div><small>{l.qualification}</small><strong>{lang==='en'?d.qualification:d.qualificationMr}</strong></div></div><div className="doctor-role">{lang==='en'?d.role:d.roleMr}</div></div></article>)}</div></section><section className="pb-16"><div className="container-wide"><Callout lang={lang}/></div></section></>
}