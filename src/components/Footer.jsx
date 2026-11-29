import {ArrowUp} from 'lucide-react';import site from '../config/siteConfig';
export default function Footer(){return(<footer><div className="wrap">
  <div className="fgrid"><strong>{site.name}</strong><nav aria-label="Footer">{site.nav.map(n=><a key={n.href} href={n.href}>{n.label}</a>)}</nav>
    <nav aria-label="Social links">{site.socials.map(s=><a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a>)}</nav>
    <button className="icon" onClick={()=>window.scrollTo({top:0,behavior:'smooth'})} aria-label="Back to top"><ArrowUp size={18}/></button></div>
  <p className="close">Every frame, a decision.</p>
  <p className="copy">© {new Date().getFullYear()} {site.name}. All rights reserved.</p></div></footer>)}
