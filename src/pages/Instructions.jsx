import { PageIntro, Callout } from '../components/UI'
import { siteContent } from '../data/siteContent'
export default function Instructions({lang}) {
 const items=siteContent.instructions[lang]
 return <><PageIntro eyebrow={lang==='en'?'BEFORE YOUR VISIT':'भेटीपूर्वी'} title={siteContent.labels[lang].instructions} description={lang==='en'?'Please follow these instructions during your visit.':'केंद्रात भेट देताना कृपया खालील सूचनांचे पालन करा.'}/><section className="section-pad"><div className="container-wide max-w-3xl"><ol className="instruction-list">{items.map((item,i)=><li key={i}><span className="instruction-number">{String(i+1).padStart(2,'0')}</span><p>{item}</p></li>)}</ol></div></section><section className="pb-16"><div className="container-wide"><Callout lang={lang}/></div></section></>
}