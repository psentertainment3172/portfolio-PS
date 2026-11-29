import services from '../data/services';
export default function Services({onInquire}){return(<section id="services" className="sec wrap"><h2 className="big">Services</h2><div style={{marginTop:'2.5rem'}}>
  {services.map(s=><div className="svc" key={s.title}><h3>{s.title}</h3><p>{s.text}</p><button className="btn ghost sm" onClick={()=>onInquire(s.type)}>Inquire about this</button></div>)}</div></section>)}
