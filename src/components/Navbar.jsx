import {useEffect,useState} from 'react';import {Menu,X,Sun,Moon} from 'lucide-react';import site from '../config/siteConfig';
export default function Navbar({theme,toggle}){
  const [open,setOpen]=useState(false),[solid,setSolid]=useState(false);
  useEffect(()=>{const f=()=>setSolid(window.scrollY>40);f();window.addEventListener('scroll',f,{passive:true});return()=>window.removeEventListener('scroll',f)},[]);
  useEffect(()=>{const k=e=>e.key==='Escape'&&setOpen(false);window.addEventListener('keydown',k);return()=>window.removeEventListener('keydown',k)},[]);
  const go=()=>setOpen(false);
  return(<header className={'nav'+(solid?' solid':'')}>
    <a href="#home" className="logo">{site.logo?<img src={site.logo} alt={site.name}/>:site.name}</a>
    <nav className={'links'+(open?' open':'')} aria-label="Primary">{site.nav.map(n=><a key={n.href} href={n.href} onClick={go}>{n.label}</a>)}<a href="#contact" className="btn sm" onClick={go}>{site.cta}</a></nav>
    <div className="nav-actions"><button className="icon" onClick={toggle} aria-label="Toggle light or dark theme">{theme==='dark'?<Sun size={18}/>:<Moon size={18}/>}</button>
      <button className="icon burger" onClick={()=>setOpen(!open)} aria-expanded={open} aria-label="Menu">{open?<X size={20}/>:<Menu size={20}/>}</button></div>
  </header>);}
