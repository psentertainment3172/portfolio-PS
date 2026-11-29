import site from '../config/siteConfig';import Reveal from './Reveal';
export default function About(){const a=site.about;
  return(<section id="about" className="sec wrap"><Reveal><div className="about"><img src={site.profileImage} alt={`Portrait of ${site.name}`} loading="lazy"/>
    <div><h2 className="big">About me</h2><p className="lead">{a.intro}</p><h3>Creative philosophy</h3><p>{a.philosophy}</p><h3>Approach to visual storytelling</h3><p>{a.approach}</p>
      <h3>Experience and achievements</h3><ul className="exp">{a.experience.map(e=><li key={e.year+e.text}><b>{e.year}</b><span>{e.text}</span></li>)}</ul></div></div></Reveal></section>);}
