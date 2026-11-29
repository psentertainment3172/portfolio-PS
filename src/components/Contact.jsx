import {useEffect,useState} from 'react';import site from '../config/siteConfig';
export default function Contact({preset}){
  const blank={name:'',email:'',type:site.categories[0].key,budget:'',message:''};
  const [f,setF]=useState(blank),[err,setErr]=useState({}),[st,setSt]=useState('idle');
  useEffect(()=>{if(preset)setF(x=>({...x,type:preset}))},[preset]);
  const set=k=>e=>setF({...f,[k]:e.target.value});
  const submit=async e=>{e.preventDefault();const x={};
    if(f.name.trim().length<2)x.name='Enter your name.';
    if(!/^\S+@\S+\.\S+$/.test(f.email))x.email='Enter a valid email address.';
    if(f.message.trim().length<10)x.message='Write at least 10 characters about your project.';
    setErr(x);if(Object.keys(x).length)return;
    if(!site.formEndpoint){ // No backend configured: open the visitor's email app instead of pretending to send.
      const s=encodeURIComponent(`Inquiry: ${f.type} from ${f.name}`),b=encodeURIComponent(`${f.message}\n\nBudget: ${f.budget||'not given'}\nReply to: ${f.email}`);
      window.location.href=`mailto:${site.email}?subject=${s}&body=${b}`;setSt('mailto');return}
    setSt('sending');try{const r=await fetch(site.formEndpoint,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(f)});if(!r.ok)throw new Error();setSt('ok');setF(blank)}catch{setSt('fail')}};
  const Err=({k})=>err[k]?<span className="er" role="alert">{err[k]}</span>:null;
  return(<section id="contact" className="sec wrap"><div className="contact">
    <div><h2 className="huge">Let's make something</h2><p className="mut">Tell me about your project, timeline and budget.</p><a className="mail" href={`mailto:${site.email}`}>{site.email}</a>
      <div className="soc">{site.socials.map(s=><a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a>)}</div></div>
    <form onSubmit={submit} noValidate>
      <label>Name<input value={f.name} onChange={set('name')} autoComplete="name" aria-invalid={!!err.name}/><Err k="name"/></label>
      <label>Email<input type="email" value={f.email} onChange={set('email')} autoComplete="email" aria-invalid={!!err.email}/><Err k="email"/></label>
      <label>Project type<select value={f.type} onChange={set('type')}>{site.categories.map(c=><option key={c.key} value={c.key}>{c.title}</option>)}</select></label>
      <label>Budget (optional)<input value={f.budget} onChange={set('budget')}/></label>
      <label>Message<textarea rows="5" value={f.message} onChange={set('message')} aria-invalid={!!err.message}/><Err k="message"/></label>
      <button className="btn" type="submit" disabled={st==='sending'}>{st==='sending'?'Sending…':'Send inquiry'}</button>
      <div aria-live="polite">
        {st==='ok'&&<p className="msg">Message sent. I will reply to your email soon.</p>}
        {st==='mailto'&&<p className="msg">Your email app should open with this message ready to send. If it did not, write to {site.email}.</p>}
        {st==='fail'&&<p className="msg bad">The message could not be sent. Try again or email {site.email}.</p>}</div>
    </form></div></section>);}
