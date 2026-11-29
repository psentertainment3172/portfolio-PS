import {useEffect,useState} from 'react';import {motion,useScroll,useTransform} from 'framer-motion';import {ArrowDown} from 'lucide-react';import site from '../config/siteConfig';
// Running timecode: the hero's one signature detail, like an editor's timeline.
function Timecode(){
  const [t,setT]=useState(0);
  useEffect(()=>{if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;const s=performance.now();const id=setInterval(()=>setT(Math.floor((performance.now()-s)/40)),40);return()=>clearInterval(id)},[]);
  const p=n=>String(n).padStart(2,'0');return <span className="tc" aria-hidden="true">{`00:${p(Math.floor(t/1500)%60)}:${p(Math.floor(t/25)%60)}:${p(t%25)}`}</span>}
export default function Hero(){
  const h=site.hero,[m,setM]=useState({x:50,y:50}),{scrollY}=useScroll(),y=useTransform(scrollY,[0,600],[0,100]);
  return(<section id="home" className="hero" onMouseMove={e=>setM({x:e.clientX/window.innerWidth*100,y:e.clientY/window.innerHeight*100})}>
    {h.video?<video className="bg" src={h.video} poster={h.poster} autoPlay muted loop playsInline/>:<img className="bg" src={h.poster} alt=""/>}
    <div className="glow" style={{background:`radial-gradient(480px circle at ${m.x}% ${m.y}%,color-mix(in srgb,var(--accent) 16%,transparent),transparent 65%)`}}/>
    <motion.div className="wrap hero-in" style={{y}}>
      <div className="topline"><p className="status"><i/>{h.availability}</p><Timecode/></div>
      <h1>{[h.line1,h.line2].map((l,i)=><span className="line" key={i}><motion.span className={i?'acc':''} initial={{y:'105%'}} animate={{y:0}} transition={{delay:1+i*.15,duration:.8,ease:[.2,.7,.2,1]}}>{l}</motion.span></span>)}</h1>
      <p className="sub">{h.subtitle}</p>
      <div className="ctas"><a className="btn" href="#work">Explore My Work</a><a className="btn ghost" href="#contact">Let's Collaborate</a></div>
    </motion.div>
    <a href="#work" className="scroll" aria-label="Scroll to work"><ArrowDown/></a>
  </section>);}
