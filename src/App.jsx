import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Doctors from './pages/Doctors'
import NeuroFees from './pages/NeuroFees'
import Gynaecology from './pages/Gynaecology'
import Physiotherapy from './pages/Physiotherapy'
import CareerGuidance from './pages/CareerGuidance'
import Instructions from './pages/Instructions'
import Contact from './pages/Contact'

export default function App() {
  const [lang, setLang] = useState('en')
  return <Layout lang={lang} setLang={setLang}>
    <Routes>
      <Route path="/" element={<Home lang={lang}/>}/>
      <Route path="/doctors" element={<Doctors lang={lang}/>}/>
      <Route path="/neuro-tests-fees" element={<NeuroFees lang={lang}/>}/>
      <Route path="/gynaecology" element={<Gynaecology lang={lang}/>}/>
      <Route path="/physiotherapy" element={<Physiotherapy lang={lang}/>}/>
      <Route path="/career-guidance" element={<CareerGuidance lang={lang}/>}/>
      <Route path="/patient-instructions" element={<Instructions lang={lang}/>}/>
      <Route path="/contact" element={<Contact lang={lang}/>}/>
      <Route path="*" element={<Home lang={lang}/>}/>
    </Routes>
  </Layout>
}