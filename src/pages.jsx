import { useRef, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { ArrowDown, ChevronLeft, ChevronRight, LayoutGrid, List } from 'lucide-react'
import { properties, categories, money, photos } from './data'
import { Photo, Reveal, Card, Enquiry } from './ui'
import { Values, Articles, NotFound } from './more'

export function Home() {
  const ref = useRef(), still = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start','end start'] })
  const y = useTransform(scrollYProgress, [0,1], ['0%', still ? '0%' : '18%'])
  return <>
    <section className="hero" ref={ref}>
      <motion.div className="bg" style={{y}}><Photo id={photos[0]} alt="Contemporary villa" w={2200}/></motion.div>
      <h1>{['Spaces that','define living.'].map((l,i) => <motion.span key={l} initial={{opacity:0,y:40}} animate={{opacity:1,y:0}} transition={{delay:.2+i*.18,duration:1}}>{l}</motion.span>)}</h1>
      <div className="intro"><p>Architect-led homes and rare estates, chosen one at a time.</p><Link className="btn light" to="/properties">Explore properties</Link></div>
      <a className="cue" href="#featured" aria-label="Scroll to featured properties" onClick={e => { e.preventDefault(); document.getElementById('featured').scrollIntoView({behavior: still ? 'auto' : 'smooth'}) }}><ArrowDown/></a>
    </section>
    <section id="featured"><h2>Featured properties</h2>
      <div className="editorial">{properties.slice(0,4).map(p => <Reveal key={p.id}><Card p={p}/></Reveal>)}</div>
      <Link className="more" to="/properties">View all properties</Link></section>
    <section className="split"><Reveal><Photo id={photos[4]} alt="Sunlit interior" className="tall"/></Reveal>
      <div><h2>We look for houses with a point of view.</h2><p>Proportion, light and material matter as much as the address. We represent only places we would be glad to return to.</p><Link className="btn" to="/about">Discover our story</Link></div></section>
    <section className="dark"><h2>Find your kind of space</h2><div className="cats">{categories.map(([type,label,p]) =>
      <Link key={type} to={`/properties?type=${type}`}><Photo id={photos[p]} alt={label} w={800}/><h3>{label}</h3></Link>)}</div></section>
    <Values/>
    <section><h2>From the journal</h2><Articles/></section>
    <section className="cta"><h2>Tell us how you want to live.</h2><Link className="btn" to="/contact">Make an enquiry</Link></section>
  </>
}

export function Listing() {
  const [q] = useSearchParams()
  const blank = {place:'',type:'',max:'',beds:'',sort:'new'}
  const [f, setF] = useState({...blank, type:q.get('type') || ''}), [view, setView] = useState('grid')
  const list = properties.filter(p => p.location.toLowerCase().includes(f.place.trim().toLowerCase()) && (!f.type || p.type === f.type) && (!f.max || p.price <= +f.max) && (!f.beds || p.beds >= +f.beds))
    .sort((a,b) => f.sort === 'up' ? a.price-b.price : f.sort === 'down' ? b.price-a.price : b.listed.localeCompare(a.listed))
  const select = (k,label,opts) => <label>{label}<select value={f[k]} onChange={e => setF({...f,[k]:e.target.value})}>{opts.map(([v,t]) => <option key={v} value={v}>{t}</option>)}</select></label>
  return <section className="page"><h1>Properties</h1>
    <div className="filters">
      <label>Location<input value={f.place} placeholder="Try Portugal" onChange={e => setF({...f,place:e.target.value})}/></label>
      {select('type','Type',[['','Any'],...categories.map(c => [c[0],c[0]])])}
      {select('max','Price',[['','Any'],['1500000','Up to $1.5m'],['3500000','Up to $3.5m'],['6000000','Up to $6m']])}
      {select('beds','Bedrooms',[['','Any'],['2','2+'],['4','4+'],['6','6+']])}
      {select('sort','Sort by',[['new','Newest'],['up','Price: low to high'],['down','Price: high to low']])}
    </div>
    <div className="tools"><p aria-live="polite">{list.length} {list.length === 1 ? 'property' : 'properties'}</p>
      <button onClick={() => setF(blank)}>Clear filters</button>
      {[['grid',LayoutGrid],['list',List]].map(([v,Icon]) => <button key={v} aria-label={`${v} view`} aria-pressed={view === v} onClick={() => setView(v)}><Icon size={18}/></button>)}</div>
    {list.length ? <div className={view}>{list.map(p => <Card key={p.id} p={p}/>)}</div> : <p>No matches. Clear the filters or widen your price range.</p>}
  </section>
}

export function Details() {
  const { id } = useParams(), p = properties.find(x => x.id === id)
  const [i, setI] = useState(0)
  if (!p) return <NotFound/>
  const n = p.gallery.length
  const similar = properties.filter(x => x.id !== id).sort((a,b) => (b.type === p.type) - (a.type === p.type)).slice(0,3)
  return <section className="page">
    <div className="gallery"><Photo key={p.gallery[i]+i} id={p.gallery[i]} alt={`${p.name}, view ${i+1}`} w={2000}/>
      <button aria-label="Previous image" onClick={() => setI((i+n-1)%n)}><ChevronLeft/></button>
      <button aria-label="Next image" onClick={() => setI((i+1)%n)}><ChevronRight/></button></div>
    <div className="thumbs">{p.gallery.map((g,k) => <button key={k} aria-label={`Show image ${k+1}`} aria-pressed={i === k} onClick={() => setI(k)}><Photo id={g} alt="" w={300}/></button>)}</div>
    <div className="detail"><div>
      <h1>{p.name}</h1><p>{p.location}</p><p className="price">{money(p.price)}</p><p className="lead">{p.text}</p>
      <dl>{[['Type',p.type],['Bedrooms',p.beds || 'Not applicable'],['Bathrooms',p.baths],['Area',`${p.area} m²`]].map(([k,v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      <h2>Amenities</h2><p>{p.type === 'Commercial' ? 'Lift access, meeting rooms, bicycle storage, fibre internet.' : p.type === 'Apartment' ? 'Lift access, private terrace, concierge, secure storage.' : 'Pool, landscaped garden, guest quarters, covered parking.'}</p>
      <h2>Location</h2><p>{p.location}. The exact address is shared before a private viewing.</p>
    </div><aside><h2>Arrange a viewing</h2><p>Inês Duarte, senior adviser (fictional)<br/>ines@atelier.example</p><Enquiry subject={`I would like to view ${p.name}.`}/></aside></div>
    <h2>Similar properties</h2><div className="grid">{similar.map(x => <Card key={x.id} p={x}/>)}</div>
  </section>
}
