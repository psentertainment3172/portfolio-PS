import {motion,AnimatePresence} from 'framer-motion';import site from '../config/siteConfig';import projects from '../data/projects';import ProjectCard from './ProjectCard';
export default function ProjectGallery({cat,setCat,onOpen}){
  const list=cat==='All'?projects:projects.filter(p=>p.category===cat),tabs=[{key:'All',title:'All Projects'},...site.categories.map(c=>({key:c.key,title:c.key}))];
  return(<section id="work" className="sec wrap"><h2 className="big">Selected work</h2>
    <div className="filters" role="group" aria-label="Filter projects">{tabs.map(t=><button key={t.key} aria-pressed={cat===t.key} className={cat===t.key?'on':''} onClick={()=>setCat(t.key)}>{t.title}</button>)}</div>
    <motion.div layout className="grid"><AnimatePresence mode="popLayout">{list.map(p=>
      <motion.div layout key={p.title} initial={{opacity:0,scale:.95}} animate={{opacity:1,scale:1}} exit={{opacity:0,scale:.95}} transition={{duration:.35}} className={'cell'+(p.wide?' wide':'')}><ProjectCard p={p} onOpen={onOpen}/></motion.div>)}</AnimatePresence></motion.div>
    {!list.length&&<p className="mut">No projects in this category yet. Add one in src/data/projects.js.</p>}
  </section>);}
