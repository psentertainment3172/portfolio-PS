import {useRef} from 'react';
export default function ProjectCard({p,onOpen}){
  const v=useRef(),play=()=>v.current?.play().catch(()=>{}),stop=()=>{if(v.current){v.current.pause();v.current.currentTime=0}};
  return(<button className="card" onClick={()=>onOpen(p)} onMouseEnter={play} onMouseLeave={stop} onFocus={play} onBlur={stop} aria-label={`Open project: ${p.title}`}>
    <img src={p.thumbnail} alt={`${p.title} thumbnail`} loading="lazy"/>
    {p.video&&<video ref={v} src={p.video} muted loop playsInline preload="none"/>}
    <span className="meta"><b>{p.title}</b><small><span>{p.category}</span><span>{p.year}</span></small></span>
  </button>);}
