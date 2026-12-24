import { Link } from 'react-router-dom'
import { articles, photos } from './data'
import { Photo, Reveal, Enquiry } from './ui'

export const Values = () => <section className="values"><h2>Why work with us</h2><dl>{[
  ['Curated properties','A short list, each visited by our own advisers.'],['Personal guidance','One adviser from first call to keys.'],
  ['Market expertise','Plain advice on price, timing and local rules.'],['Attentive service','Viewings, surveys and introductions arranged for you.']]
  .map(([t,d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl></section>
export const Articles = () => <div className="articles">{articles.map(([cat,date,title,p,body]) => <article key={title}>
  <Photo id={photos[p]} alt={title} w={900}/><p>{cat}, {date}</p><h3>{title}</h3><details><summary>Read article</summary><p>{body}</p></details></article>)}</div>
export const Services = () => <div className="page"><section><h1>Services</h1><p className="lead">Buying, selling and advisory for homes and commercial space.</p><Link className="btn" to="/contact">Discuss your brief</Link></section><Values/></div>
export const Journal = () => <section className="page"><h1>Journal</h1><Articles/></section>
export const About = () => <div className="page">
  <section><h1>A studio’s eye for property.</h1><p className="lead">We began with a simple belief: a home should be judged as architecture, not as floor area.</p></section>
  <Reveal><Photo id={photos[5]} alt="Modern house with pool" className="wide" w={2000}/></Reveal>
  <section className="split"><div><h2>Our mission</h2><p>To match people with places of lasting quality.</p></div><div><h2>Our values</h2><p>Candour before commission. Care for the building. Discretion always.</p></div></section>
  <section><h2>Our history</h2><ol className="time">{[['2014','Founded in a two-room Lisbon studio.'],['2018','First estate sales beyond Portugal.'],['2022','Commercial advisory opens.'],['2026','A collection spanning six countries.']].map(([y,t]) => <li key={y}><b>{y}</b><p>{t}</p></li>)}</ol></section>
  <section className="team"><h2>The team (fictional)</h2>{[['Inês Duarte','Senior adviser'],['Matteo Ricci','Architecture lead'],['Freya Lund','Client director']].map(([n,r]) => <p key={n}><span>{n}</span>{r}</p>)}</section>
</div>
export const Contact = () => <section className="page detail"><div><h1>Start a conversation.</h1><p>Atelier Estates<br/>14 Calder Row, Lisbon (fictional)<br/>hello@atelier.example<br/>+351 000 000 000</p><Photo id={photos[7]} alt="Our studio" w={900}/></div><Enquiry/></section>
export const NotFound = () => <section className="page"><h1>This page isn’t here.</h1><Link className="btn" to="/properties">Browse properties</Link></section>
