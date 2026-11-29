import skills from '../data/skills';
export default function Skills(){return(<section id="skills" className="sec wrap"><h2 className="big">Software</h2><ul className="skills">{skills.map(s=><li key={s}>{s}</li>)}</ul></section>)}
