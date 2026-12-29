import type {Metadata} from 'next';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {ArrowLeft,ArrowRight,Check,ExternalLink,Mail,TriangleAlert} from 'lucide-react';
import {caseHref,cases,type Block,type Case} from '@/components/cases';
import {EMAIL} from '@/components/data';
import {Cover} from '@/components/Cover';
import Reveal from '@/components/Reveal';
import Rich from '@/components/Rich';
import {RidePhone} from '@/components/RideApp';

type Props={params:Promise<{slug:string}>};
export const dynamicParams=false;
export const generateStaticParams=()=>cases.map(({slug})=>({slug}));
export async function generateMetadata({params}:Props):Promise<Metadata>{const {slug}=await params,c=cases.find(c=>c.slug===slug);return c?{title:`${c.name} case study — Prachi Priya`,description:c.intro}:{}}

const Title=({text}:{text:string})=><>{text.split('*').map((s,i)=>i%2?<em key={i}>{s}</em>:s)}</>;
function View({b}:{b:Block}){switch(b.t){
  case 'p':return <p><Rich text={b.text}/></p>;
  case 'list':return <ul className="cbul">{b.items.map(x=><li key={x}><Rich text={x}/></li>)}</ul>;
  case 'callout':return <div className="ccall">{b.title&&<b>{b.title}</b>}<p><Rich text={b.text}/></p></div>;
  case 'stats':return <div className="cstats">{b.items.map(([v,l,d])=><div key={l}><strong>{v}</strong><b>{l}</b><p>{d}</p></div>)}</div>;
  case 'steps':return <ol className="csteps">{b.items.map(([h,d])=><li key={h}><b>{h}</b>{d}</li>)}</ol>;
  case 'shots':return <div className="cshots">{b.items.map(s=><figure key={s.src}><div><img src={s.src} alt={s.alt} width={s.w} height={s.h} loading="lazy"/></div><figcaption>{s.caption}</figcaption></figure>)}</div>;
  case 'ride':return <div className="cride">{b.items.map(([s,h,d])=><figure key={s}><RidePhone screen={s}/><figcaption><b>{h}</b>{d}</figcaption></figure>)}</div>;
  case 'compare':return <div className="ccompare">{[b.left,b.right].map(([h,items],i)=><div key={h} className={i?'after':''}><b>{h}</b><ul>{items.map(x=><li key={x}>{x}</li>)}</ul></div>)}</div>;
  case 'checks':return <ul className="cchecks">{b.good.map(x=><li key={x}><Check size={18}/>{x}</li>)}{b.watch?.map(x=><li key={x} className="watch"><TriangleAlert size={18}/>{x}</li>)}</ul>;
  case 'bars':return <figure className="cbars">{b.rows.map(([l,n,v],i)=><div key={l}><span>{l}</span><i><u className={i?'now':''} style={{width:`${n/b.max*100}%`}}/></i><b>{v}</b></div>)}<figcaption>{b.note}</figcaption></figure>;
  case 'owned':return <dl className="cowned">{b.items.map(([h,d])=><div key={h}><dt>{h}</dt><dd>{d}</dd></div>)}</dl>;
  case 'flow':return <figure className="cflow"><ol>{b.items.map(([h,d])=><li key={h}><b>{h}</b>{d}</li>)}</ol>{b.note&&<figcaption>{b.note}</figcaption>}</figure>;
  case 'districts':return <figure className="cdist"><div aria-hidden="true">{Array.from({length:b.total},(_,i)=><i key={i} className={i<b.live?'on':''}><svg viewBox="0 0 26 38"><path d="M13 37C4 25 1 20 1 13a12 12 0 0 1 24 0c0 7-3 12-12 24Z"/><circle cx="13" cy="13" r="5"/></svg>{i<b.live?'Running':'Planned'}</i>)}</div><figcaption>{b.live} of {b.total} target districts</figcaption></figure>;
}}
const More=({c}:{c:Case})=><Link className="morecard" href={caseHref(c.slug)}><Cover cover={c.cover} tint={c.tint} small/><small>{c.name}</small><p>{c.title.replaceAll('*','')}</p></Link>;

export default async function CasePage({params}:Props){
  const {slug}=await params,at=cases.findIndex(c=>c.slug===slug),c=cases[at];if(!c)notFound();
  const more=[1,2,3].map(n=>cases[(at+n)%cases.length]);
  return <main className="casepage"><div className="caseshell">
    <Link className="back" href="/#work"><ArrowLeft size={16}/>Back to work</Link>
    <div className="casegrid">
      <aside className="caseside"><div className="casetags">{c.tags.map(t=><span key={t}>{t}</span>)}</div>
        <dl className="caseinfo"><div><dt>Duration</dt><dd>{c.duration}</dd></div><div><dt>Status</dt><dd><i className={'dot'+(c.live?'':' idle')}/>{c.status}</dd></div><div><dt>Impact</dt><dd><ul className="gains">{c.impact.map(([l,v])=><li key={l}>{l}<b>{v}</b></li>)}</ul></dd></div><div><dt>My role</dt><dd>{c.role}</dd></div></dl></aside>
      <article className="casebody">
        <header className="ccard"><p className="eyebrow">{c.name} · {c.year}</p><h1><Title text={c.title}/></h1><p>{c.intro}</p><Cover cover={c.cover} tint={c.tint}/></header>
        {c.sections.map(s=><section className="ccard" key={s.eyebrow}><p className="eyebrow">{s.eyebrow}</p><h2>{s.title}</h2>{s.blocks.map((b,i)=><View b={b} key={i}/>)}</section>)}
        {c.asof&&<p className="asof">{c.asof}</p>}
        <div className="caselinks">{c.link&&<a className="darkpill" href={c.link.href} target="_blank" rel="noreferrer">{c.link.label}<ExternalLink size={15}/></a>}<a className={c.link?'lightpill':'darkpill'} href={'mailto:'+EMAIL}><Mail size={15}/>Talk to me about this</a></div>
      </article></div>
    <section className="morecases"><p className="eyebrow">More case studies</p><div>{more.map(m=><More c={m} key={m.slug}/>)}</div><Link className="back" href="/#experience">See all my experience<ArrowRight size={16}/></Link></section>
  </div><Reveal/></main>}
