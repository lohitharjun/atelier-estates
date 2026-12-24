import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { img, money } from './data'

export const Photo = ({ id, alt, w, className = '' }) => {
  const [bad, setBad] = useState(false)
  return <div className={`photo ${className}`}>{bad ? <span>{alt}</span> : <img src={img(id,w)} alt={alt} loading="lazy" onError={() => setBad(true)}/>}</div>
}
export const Reveal = ({ children, className }) =>
  <motion.div className={className} initial={{clipPath:'inset(0 0 25% 0)',opacity:0}} whileInView={{clipPath:'inset(0 0 0% 0)',opacity:1}} viewport={{once:true,amount:.15}} transition={{duration:.9,ease:[.2,.7,.2,1]}}>{children}</motion.div>
export const Card = ({ p }) => <Link className="card" to={`/properties/${p.id}`}>
  <Photo id={p.gallery[0]} alt={p.name} w={1000}/>
  <div><h3>{p.name}</h3><p>{p.location}</p><p>{p.type}, {p.beds ? `${p.beds} bedrooms, ` : ''}{p.area} m²</p><p className="price">{money(p.price)}</p></div>
</Link>

export function Enquiry({ subject = '' }) {
  const [v, setV] = useState({name:'',email:'',phone:'',message:subject}), [err, setErr] = useState({}), [sent, setSent] = useState(false)
  const submit = e => {
    e.preventDefault()
    const x = {}
    if (v.name.trim().length < 2) x.name = 'Enter your name.'
    if (!/^\S+@\S+\.\S+$/.test(v.email)) x.email = 'Enter an email like name@example.com.'
    if (!/^\+?[\d\s-]{7,15}$/.test(v.phone)) x.phone = 'Enter 7 to 15 digits.'
    if (v.message.trim().length < 10) x.message = 'Write at least 10 characters.'
    setErr(x); setSent(!Object.keys(x).length)
  }
  if (sent) return <p role="status" className="sent">Thank you, {v.name}. This is a demo, so nothing was sent.</p>
  return <form onSubmit={submit} noValidate>{Object.keys(v).map(k => <label key={k}>{k[0].toUpperCase()+k.slice(1)}
    {k === 'message' ? <textarea rows="4" value={v[k]} onChange={e => setV({...v,[k]:e.target.value})}/> : <input type={k === 'email' ? 'email' : 'text'} value={v[k]} onChange={e => setV({...v,[k]:e.target.value})}/>}
    {err[k] && <em role="alert">{err[k]}</em>}</label>)}<button className="btn">Send enquiry</button></form>
}
export function Newsletter() {
  const [done, setDone] = useState(false)
  return done ? <p role="status">Demo only: no address was saved.</p> :
    <form className="news" onSubmit={e => { e.preventDefault(); setDone(true) }}><label>Newsletter<input type="email" required placeholder="Your email"/></label><button className="btn">Subscribe</button></form>
}
