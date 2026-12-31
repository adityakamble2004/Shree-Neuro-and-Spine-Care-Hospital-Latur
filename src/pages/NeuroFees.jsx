import { PageIntro, FeeTable, BulletGrid, Callout } from '../components/UI'
import { siteContent } from '../data/siteContent'

export default function NeuroFees({lang}) {
 const l=siteContent.labels[lang]
 const conditions=siteContent.neuro.conditions[lang]
 return <><PageIntro eyebrow={lang==='en'?'NEUROLOGY':'न्यूरोलॉजी'} title={l.neuroFees} description={lang==='en'?'Consultation fees and neuro-diagnostic test charges.':'सल्ला फी आणि न्यूरो तपासण्यांचे शुल्क.'}/><section className="section-pad"><div className="container-wide grid gap-10 lg:grid-cols-[1.1fr_.9fr]"><div><h2 className="content-title">{lang==='en'?'Consultation and test charges':'सल्ला व तपासणी शुल्क'}</h2><FeeTable items={siteContent.neuro.fees} lang={lang}/><p className="fee-note">{l.feeNote}</p><div className="portable-note">{lang==='en'?'Portable testing is available.':'पोर्टेबल तपासणीची सुविधा उपलब्ध आहे.'}</div></div><div><h2 className="content-title">{lang==='en'?'Conditions':'आजार व लक्षणे'}</h2><BulletGrid items={conditions}/></div></div></section><section className="pb-16"><div className="container-wide"><Callout lang={lang}/></div></section></>
}