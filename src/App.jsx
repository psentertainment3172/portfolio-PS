import {useEffect,useState,useCallback} from 'react';
import {MotionConfig,AnimatePresence,motion} from 'framer-motion';
import site from './config/siteConfig';
import Navbar from './components/Navbar';import Hero from './components/Hero';import ProjectGallery from './components/ProjectGallery';
import ProjectModal from './components/ProjectModal';import CategoryShowcase from './components/CategoryShowcase';import About from './components/About';
import Skills from './components/Skills';import Services from './components/Services';import Contact from './components/Contact';import Footer from './components/Footer';
export default function App(){
  const [theme,setTheme]=useState(()=>{try{return localStorage.getItem('theme')||'dark'}catch{return'dark'}});
  const [cat,setCat]=useState('All'),[open,setOpen]=useState(null),[ready,setReady]=useState(false),[preset,setPreset]=useState('');
  useEffect(()=>{const s=document.documentElement.style;s.setProperty('--accent',site.theme.accent);s.setProperty('--bg',site.theme.background);s.setProperty('--font',site.theme.font);
    document.title=`${site.name} | Video Editor & Digital Artist`;document.querySelector('meta[name=description]')?.setAttribute('content',site.seoDescription);
    const t=setTimeout(()=>setReady(true),1000);return()=>clearTimeout(t)},[]);
  useEffect(()=>{document.documentElement.dataset.theme=theme;try{localStorage.setItem('theme',theme)}catch{}},[theme]);
  const close=useCallback(()=>setOpen(null),[]);
  const explore=k=>{setCat(k);document.getElementById('work')?.scrollIntoView({behavior:'smooth'})};
  const inquire=t=>{setPreset(t);document.getElementById('contact')?.scrollIntoView({behavior:'smooth'})};
  return(<MotionConfig reducedMotion="user">
    <AnimatePresence>{!ready&&<motion.div className="loader" exit={{opacity:0}} transition={{duration:.5}} aria-label="Loading"><div>{site.name}<i/></div></motion.div>}</AnimatePresence>
    <a href="#work" className="skip">Skip to work</a>
    <Navbar theme={theme} toggle={()=>setTheme(theme==='dark'?'light':'dark')}/>
    <main><Hero/><ProjectGallery cat={cat} setCat={setCat} onOpen={setOpen}/><CategoryShowcase onExplore={explore} onOpen={setOpen}/>
      <About/><Skills/><Services onInquire={inquire}/><Contact preset={preset}/></main>
    <Footer/>
    <AnimatePresence>{open&&<ProjectModal p={open} onClose={close}/>}</AnimatePresence>
  </MotionConfig>);}
