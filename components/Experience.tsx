'use client';
import Link from 'next/link';
import {useState} from 'react';
import {ArrowRight,CalendarDays,Plus} from 'lucide-react';
import {Bow,Clip,Star} from './Art';
import {experience,type Snap} from './data';
import Rich from './Rich';
import RideApp from './RideApp';

function SnapView({s,n}:{s:Snap;n:number}){return <figure className={`polaroid snap s${n}`}>{s.kind==='img'?<img src={s.src} alt={s.alt} width={600} height={470} className={s.face?'face':undefined}/>:s.kind==='ride'?<div className="snapride"><RideApp screen={s.screen}/></div>:<div className={'snapfig n-'+s.tint}><b>{s.value}</b><span>{s.note}</span></div>}<figcaption>{s.caption}</figcaption></figure>}

/** One role open at a time. The clipboard shows what goes with it. */
export default function Experience(){
  const [on,setOn]=useState(0),job=experience[on];
  return <div className="explayout"><div className="roles">
      {experience.map((e,i)=><article key={e.company} className={i===on?'on':''}>
        <h3><button aria-expanded={i===on} aria-controls={'role-'+i} onClick={()=>setOn(i)}><span><b>{e.company}<i className="sector">{e.sector}</i></b><small>{e.role}</small></span><time>{e.date}</time><Plus size={20}/></button></h3>
        <div className="rolebody" id={'role-'+i} inert={i!==on}><div><p className="date"><CalendarDays size={18}/>{e.date}</p><ul>{e.points.map(p=><li key={p}><Rich text={p}/></li>)}</ul><div className="tags">{e.tags.map(t=><span key={t}>{t}</span>)}</div><Link className="darkpill" href={'/work/'+e.slug}>Read the full story<ArrowRight size={15}/></Link></div></div>
      </article>)}
      <div className="nextup"><p className="washi">NEXT CHAPTER</p><p><b>Open to work.</b> A Founder’s Office role with real ownership, close to the founders and across every team.</p></div>
    </div>
    <aside className="clipcol" aria-label={'From my desk at '+job.company}><div className="clipboard"><Clip className="clip top"/><Clip className="clip bottom"/><Star className="star"/><Bow className="bow"/>
      <div className="desk" key={job.slug}>{job.snaps.map((s,i)=><SnapView s={s} n={i+1} key={i}/>)}<div className="learnings hand"><span className="tape" aria-hidden="true"/><b>{job.note[0]}</b><ul>{job.note[1].map(x=><li key={x}>{x}</li>)}</ul></div></div>
    </div></aside></div>;
}
