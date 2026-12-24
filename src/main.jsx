import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, NavLink, Link, useLocation } from 'react-router-dom'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { Home, Listing, Details } from './pages'
import { About, Services, Journal, Contact, NotFound } from './more'
import { Newsletter } from './ui'
import './styles.css'

const nav = [['/properties','Properties'],['/about','Our story'],['/services','Services'],['/journal','Journal'],['/contact','Contact']]
function App() {
  const loc = useLocation(), { pathname } = loc
  const [solid, setSolid] = useState(false), [open, setOpen] = useState(false)
  useEffect(() => { const f = () => setSolid(scrollY > 40); f(); addEventListener('scroll', f); return () => removeEventListener('scroll', f) }, [])
  useEffect(() => setOpen(false), [pathname])
  const links = nav.map(([to,t]) => <NavLink key={to} to={to}>{t}</NavLink>)
  return <>
    <header className={`bar ${solid || open || pathname !== '/' ? 'solid' : ''}`}>
      <Link to="/" className="logo">Atelier Estates</Link>
      <nav className={open ? 'open' : ''} aria-label="Main">{links}<Link className="enquire" to="/contact">Enquire</Link></nav>
      <button className="burger" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">{open ? <X/> : <Menu/>}</button>
    </header>
    <AnimatePresence mode="wait" onExitComplete={() => scrollTo({top:0,behavior:'instant'})}>
      <motion.main key={pathname} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:.35}}>
        <Routes location={loc}>
          <Route path="/" element={<Home/>}/><Route path="/properties" element={<Listing/>}/>
          <Route path="/properties/:id" element={<Details/>}/><Route path="/about" element={<About/>}/>
          <Route path="/services" element={<Services/>}/><Route path="/journal" element={<Journal/>}/>
          <Route path="/contact" element={<Contact/>}/><Route path="*" element={<NotFound/>}/>
        </Routes>
      </motion.main>
    </AnimatePresence>
    <footer>
      <div><p className="logo">Atelier Estates</p><p>14 Calder Row, Lisbon (fictional)<br/>hello@atelier.example<br/>+351 000 000 000</p></div>
      <div className="col">{links}</div>
      <div className="col"><a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a><a href="https://linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a></div>
      <Newsletter/>
      <small>© 2026 Atelier Estates. A demonstration project.</small>
    </footer>
  </>
}
createRoot(document.getElementById('root')).render(<BrowserRouter><MotionConfig reducedMotion="user"><App/></MotionConfig></BrowserRouter>)
