import {ArrowUpRight} from 'lucide-react';import site from '../config/siteConfig';import projects from '../data/projects';import Reveal from './Reveal';
export default function CategoryShowcase({onExplore,onOpen}){
  return(<section id="categories">{site.categories.map((c,i)=>{const f=projects.find(p=>p.category===c.key&&p.featured)||projects.find(p=>p.category===c.key);
    return(<Reveal key={c.key}><article className={'cat wrap'+(i%2?' flip':'')}>
      <div><h2 className="huge">{c.title}</h2><p>{c.blurb}</p><button className="btn" onClick={()=>onExplore(c.key)}>Explore category <ArrowUpRight size={18}/></button></div>
      {f&&<button className="feat" onClick={()=>onOpen(f)} aria-label={`Open featured project: ${f.title}`}><img src={f.thumbnail} alt={f.title} loading="lazy"/><span>Featured: {f.title}</span></button>}
    </article></Reveal>)})}</section>);}
