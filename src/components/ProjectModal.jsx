import {useEffect,useRef} from 'react';import {motion} from 'framer-motion';import {X,Maximize2} from 'lucide-react';
export default function ProjectModal({p,onClose}){
  const media=useRef(),btn=useRef();
  useEffect(()=>{const k=e=>e.key==='Escape'&&onClose();window.addEventListener('keydown',k);document.body.style.overflow='hidden';btn.current?.focus();return()=>{window.removeEventListener('keydown',k);document.body.style.overflow=''}},[onClose]);
  const fs=()=>media.current?.requestFullscreen?.().catch(()=>{});
  return(<motion.div className="modal" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={onClose}>
    <motion.div role="dialog" aria-modal="true" aria-label={p.title} className="panel" initial={{y:40}} animate={{y:0}} exit={{y:40}} onClick={e=>e.stopPropagation()}>
      <div className="mtop"><button className="icon" onClick={fs} aria-label="View fullscreen"><Maximize2 size={18}/></button><button ref={btn} className="icon" onClick={onClose} aria-label="Close project"><X size={18}/></button></div>
      <div ref={media} className="mmedia">{p.video?<video src={p.video} poster={p.thumbnail} controls playsInline/>:<img src={p.thumbnail} alt={p.title}/>}</div>
      <div className="mbody"><small>{p.category}, {p.year}</small><h3>{p.title}</h3><p>{p.description}</p><ul className="tags">{p.software.map(s=><li key={s}>{s}</li>)}</ul></div>
    </motion.div></motion.div>);}
