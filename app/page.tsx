'use client';
import Link from 'next/link';
import {useEffect,useRef,useState} from 'react';
import {ArrowRight,ArrowUp,ArrowUpRight,CalendarDays,Check,Copy,ExternalLink,Mail,MessageCircle,Phone as PhoneIcon,StickyNote,X} from 'lucide-react';
import Board,{Months} from '@/components/Board';
import Deck from '@/components/Deck';
import Numbers from '@/components/Numbers';
import Rich from '@/components/Rich';
import {NoteForm,useNotes,WallView} from '@/components/Wall';
import {Book,Bow,Camera,Clip,Folder,Pencil,Plane,Shuttle,Star} from '@/components/Art';
import {EMAIL,experience,LINKEDIN,PHONE,photos,projects,RESUME,tools,verticals,type Project} from '@/components/data';

type Modal={kind:'project';project:Project}|{kind:'write'}|{kind:'wall'}|null;
const dock:[string,string,string,string][]=[['home','Home','#8fb8ef','#aecdf6'],['work','Work','#eda267','#f7c496'],['experience','Experience','#f3cf65','#f9e197'],['about','About','#fb8fc0','#fdb9d9']];
const hobbies:{id:keyof typeof photos;title:string;line:string;Art:typeof Camera}[]=[
  {id:'photography',title:'Photography',line:'Little details worth keeping',Art:Camera},
  {id:'badminton',title:'Badminton',line:'A good rally is a good reset',Art:Shuttle},
  {id:'travel',title:'Travelling',line:'New places, better questions',Art:Plane},
  {id:'design',title:'Creative Design',line:'Colours, layouts, one more try',Art:Pencil},
  {id:'stories',title:'Founder Stories',line:'How the hard calls got made',Art:Book},
];

function Laptop({src,alt}:{src:string;alt:string}){return <div className="laptop"><div className="lid"><img src={src} alt={alt} width={1400} height={875}/></div><div className="base" aria-hidden="true"/></div>}
function Phone({src,alt}:{src:string;alt:string}){return <div className="phone"><i aria-hidden="true"/><img src={src} alt={alt} width={520} height={1125}/></div>}
function BeforeAfter({labels=['Before','After'],before,after}:{labels?:[string,string];before:string;after:string}){return <div className="ba"><span>{labels[0]}</span><p>{before}</p><span>{labels[1]}</span><p><Rich text={after}/></p></div>}
const Read=()=><span className="read"><b>Read</b><ArrowUpRight size={14}/></span>;

export default function Home(){
  const [life,setLife]=useState(false),[active,setActive]=useState('home'),[atEnd,setAtEnd]=useState(false),[scrolled,setScrolled]=useState(false),[modal,setModal]=useState<Modal>(null),[copied,setCopied]=useState(false),[toast,setToast]=useState(''),[notes,setNotes]=useNotes();
  const dialog=useRef<HTMLDialogElement>(null);
  useEffect(()=>{
    const sections=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)setActive(e.target.id==='numbers'?'experience':e.target.id==='office'?'home':e.target.id)}),{rootMargin:'-15% 0px -70% 0px'});
    document.querySelectorAll('section[id]').forEach(s=>sections.observe(s));
    const end=new IntersectionObserver(([e])=>setAtEnd(e.isIntersecting),{rootMargin:'0px 0px -25% 0px'});end.observe(document.querySelector('footer.sitefooter')!);
    const onScroll=()=>setScrolled(scrollY>8);onScroll();addEventListener('scroll',onScroll,{passive:true});
    return()=>{sections.disconnect();end.disconnect();removeEventListener('scroll',onScroll)};
  },[]);
  useEffect(()=>{const d=dialog.current;if(!d)return;if(modal&&!d.open)d.showModal();if(!modal&&d.open)d.close()},[modal]);
  useEffect(()=>{if(!toast)return;const t=setTimeout(()=>setToast(''),3200);return()=>clearTimeout(t)},[toast]);
  const close=()=>setModal(null);
  const open=(project:Project)=>setModal({kind:'project',project});
  async function copyEmail(){try{await navigator.clipboard.writeText(EMAIL);setCopied(true);setTimeout(()=>setCopied(false),2000)}catch{setToast('Email: '+EMAIL)}}
  const cardClass=(id:string,wide=false)=>`workcard tint-${id}${wide?' wide':''}`;
  const {athena,kart,bloom}=projects;

  return <>
  <header className={'siteheader'+(scrolled?' scrolled':'')}><div><div className="identity"><a className="hand" href="#home">Prachi Priya</a><p><span className="role">Founder’s Office</span><span className="open"><i className="dot"/>Open to work</span></p></div>
    <nav aria-label="Contact links"><a className="offlink" href="#home" onClick={()=>setLife(true)}>Off work</a><a href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn</a><button onClick={copyEmail}>Email<span className="tip" role="status">{copied?'Copied':'Copy email'}</span></button><a href={RESUME} download="Prachi_Priya_Resume.pdf"><span className="long">Download </span>résumé</a></nav></div></header>

  <main>
  <section id="home" className="hero">
    <h1>I take a <em>founder’s priorities</em>{' '}<br/>and turn them into results.</h1>
    <p>A Founder’s Office operator across <strong>strategy, operations, growth, product and AI automation.</strong> I’ve been the founder too, so I own the problem until it’s done.</p>
    <div className="switchrow"><div className="pill" role="group" aria-label="Scrapbook page"><button aria-pressed={!life} onClick={()=>setLife(false)}><img src="/assets/laptop.svg" alt=""/>At work</button><button aria-pressed={life} onClick={()=>setLife(true)}><img src="/assets/cup.svg" alt=""/>Off work</button></div><span className="hand fliphint">← {life?'Flip back to work':'Flip to see my off-hours'}</span></div>
    <Board life={life} onOpen={open}/>
  </section>

  <section id="office" className="wrap office"><p className="eyebrow">Founder’s Office</p><h2>One role, every part of the business.</h2>
    <ul className="officegrid">{verticals.map(v=><li key={v.title} className={'vcard v-'+v.tint}><span className="tape" aria-hidden="true"/><h3>{v.title}</h3><p className="vfig"><strong className="hand">{v.figure}</strong><span>{v.unit}</span></p><p>{v.text}</p><small>{v.where}</small></li>)}</ul>
    <img className="officelily" src="/stickers/cream-lily.webp" alt="" width={521} height={497}/>
  </section>

  <section id="work" className="wrap work"><p className="eyebrow">Things I’ve built</p><h2>Everyday problems, made simpler.</h2>
    <div className="workgrid">
      <Link className={cardClass('athena',true)} href="/work/athenaprep"><span className="chip">AthenaPrep • EdTech • Founder</span><Read/><Laptop src="/work/athena.webp" alt={athena.alt}/><BeforeAfter before={athena.before} after={athena.after}/></Link>
      <button className={cardClass('bloom')} onClick={()=>open(bloom)}><span className="chip">Bloom • Productivity</span><Read/><Phone src="/work/bloom-phone.webp" alt={bloom.alt}/><BeforeAfter before={bloom.before} after={bloom.after}/></button>
      <a className={cardClass('ride')} href="#experience"><span className="chip">Chalak Ride • Mobility</span><Read/><div className="routeart" aria-hidden="true"><svg viewBox="0 0 396 330"><path d="M-10 70h420M-10 190h420M-10 300h420M90-10v350M300-10v350M-20 330 410 20" stroke="#fff" strokeWidth="17" fill="none"/><path d="M70 262C140 262 100 190 180 190s36-86 134-96" stroke="#1c1c1c" strokeWidth="4" strokeDasharray="1 11" strokeLinecap="round" fill="none"/>{[[70,262,'#8fb8ef'],[180,190,'#f3cf65'],[314,94,'#dd7a3a']].map(([x,y,c])=><g key={String(c)} transform={`translate(${x} ${y})`}><ellipse rx="13" ry="4" fill="#0002"/><path d="M0 0c-16-22-23-31-23-43a23 23 0 0 1 46 0C23-31 16-22 0 0Z" fill={c as string} stroke="#1c1c1c" strokeWidth="2.500"/><circle cy="-43" r="8" fill="#fff" stroke="#1c1c1c" strokeWidth="2.500"/></g>)}</svg><span className="hand">3 districts, one app</span></div><BeforeAfter labels={['Role','Scale']} before="Product delivery and early operations, alongside the founders." after="**160+ daily ride requests** and 400 verified drivers."/></a>
      <button className={cardClass('kart',true)} onClick={()=>open(kart)}><span className="chip">KartCompare • Commerce • Product Strategy</span><Read/><Laptop src="/work/kart.webp" alt={kart.alt}/><BeforeAfter before={kart.before} after={kart.after}/></button>
    </div>
    <p className="asof">AthenaPrep figures are from October 2026.</p>
  </section>

  <section id="experience" className="experience"><p className="eyebrow">Experience</p><h2>Where Ideas Met Execution</h2>
    <div className="explayout"><div className="timeline">{experience.map(e=><article key={e.company}><h3><span>{e.company}</span></h3><p className="hand">{e.role}</p><p className="date"><CalendarDays size={20}/>{e.date}</p><ul>{e.points.map(p=><li key={p}><Rich text={p}/></li>)}</ul><div className="tags">{e.tags.map(t=><span key={t}>{t}</span>)}</div></article>)}
      <article className="next"><p className="washi">NEXT CHAPTER</p><h3><span>Open to work.</span></h3><p>A Founder’s Office role with real ownership, close to the founders and across every team.</p></article></div>
      <aside className="clipcol" aria-label="Notes from my desk"><div className="clipboard"><Clip className="clip top"/><Clip className="clip bottom"/><Star className="star"/><Bow className="bow"/>
        <figure className="polaroid snap s1"><img src="/work/athena-practice.webp" alt="AthenaPrep practice screen" width={1400} height={715}/><figcaption>Learn. Ship. Repeat.</figcaption></figure>
        <figure className="polaroid snap s2"><img src="/photos/delegate.webp" alt="Prachi at the Women Entrepreneurs conference in New Delhi, wearing a delegate lanyard" width={600} height={780}/><figcaption>Delegate day ♡</figcaption></figure>
        <figure className="polaroid snap s3"><img src="/work/kart.webp" alt="KartCompare results page" width={1400} height={875}/><figcaption>Compare everything!</figcaption></figure>
        <figure className="polaroid snap s4"><img src="/work/bloom.webp" alt="Bloom home page" width={1400} height={875}/><figcaption>Make space ♡</figcaption></figure>
        <div className="learnings hand"><span className="tape" aria-hidden="true"/><b>How I work:</b><ul><li>Problem before features</li><li>Ask better questions</li><li>Measure what matters</li><li>Keep shipping</li></ul></div>
      </div></aside></div>
  </section>

  <section id="numbers" className="wrap numbers"><img className="recap" src="/stickers/recap.webp" alt="Recap" width={849} height={246}/><h2>What changed along the way</h2><Numbers/></section>

  <section id="about" className="about"><p className="eyebrow">Beyond the work</p><h2>From agriculture to the Founder’s Office</h2>
    <div className="aboutcopy"><p>I studied agriculture, then got curious about how businesses and products work. Building AthenaPrep taught me to do a bit of everything: product, sales, operations and the unglamorous parts in between. That’s what I like about a Founder’s Office. The problem changes every week, and someone has to own it.</p><p>Away from the screen, I’m taking photos, playing badminton or planning the next trip. I also like design, and reading how founders made their hardest decisions.</p></div>
    <div className="bento">{hobbies.map(({id,title,line,Art})=><article key={id} className={'tile t-'+id}><h3>{title}</h3>{photos[id]?<><img className="tilephoto" src={photos[id]} alt="" width={660} height={666}/></>:<div className="tileart">{id==='photography'?<img src="/stickers/camera.webp" alt="" width={585} height={369}/>:<Art/>}<span className="hand">{line}</span></div>}</article>)}
      <a className="tile t-resume" href={RESUME} download="Prachi_Priya_Resume.pdf"><h3>Check Out My Résumé</h3><img src="/resume/preview.webp" alt="First page of Prachi’s résumé" width={700} height={990} loading="lazy"/></a>
      <article className="tile t-tools"><h3>Some tools I work with</h3><div className="toolreel"><ul>{[0,1].flatMap(k=>tools.map(([name,file])=><li key={name+k} aria-hidden={k===1||undefined}><img src={'/assets/'+file} alt={k?'':name} width={40} height={40}/><span className="tip">{name}</span></li>))}</ul></div></article>
      </div><img className="lotus" src="/stickers/lotus.webp" alt="" width={373} height={1368}/>
  </section>
  </main>

  <footer className="sitefooter"><div className="footseam" aria-hidden="true"/><div className="footgraph" aria-hidden="true"/><Months/>
    <div className="footgrid"><div className="contact"><img className="theend" src="/stickers/the-end.webp" alt="The end" width={834} height={206}/><img className="envelope" src="/stickers/envelope.webp" alt="" width={585} height={540}/><h2>Something to build?<br/><em>Let’s get it moving.</em></h2><p>I’m open to Founder’s Office roles. Tell me what you’re building, or just say hi.</p>
      <div className="pill email"><a href={'mailto:'+EMAIL}><Mail size={16}/>{EMAIL}</a><button onClick={copyEmail}>{copied?<Check size={16}/>:<Copy size={16}/>}<span>{copied?'Copied':'Copy'}</span></button></div>
      <div className="pill email phoneline"><a href={'tel:+91'+PHONE} aria-label={`Call +91 ${PHONE}`}><PhoneIcon size={16}/>+91 {PHONE}</a><a className="wa" href={'https://wa.me/91'+PHONE} target="_blank" rel="noreferrer"><MessageCircle size={16}/>WhatsApp</a></div>
      <div className="footlinks"><a href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn<ArrowUpRight size={12}/></a><a href={RESUME} download="Prachi_Priya_Resume.pdf">Résumé<ArrowUpRight size={12}/></a></div>
      <div className="wallrow"><button className="yellownote" onClick={()=>setModal({kind:'write'})}><StickyNote size={16}/>Leave a note on my wall</button><button className="seewall" onClick={()=>setModal({kind:'wall'})}>see the wall{notes.length?` (${notes.length})`:''}<ArrowRight size={14}/></button></div></div>
      <Deck onNote={()=>setModal({kind:'write'})}/></div>
    <div className="colophon"><p>Built with Next.js, sticky notes and plenty of curiosity</p><div><p>© 2026 Prachi Priya</p><p className="sign">Powered by small steps and “just one more idea.”</p><a className="again" href="#home"><span>Once More <ArrowUp size={14}/></span></a></div></div>
  </footer>

  <nav className={'dock'+(atEnd?' away':'')} aria-label="Sections">{dock.map(([id,label,back,front])=><a href={'#'+id} key={id} aria-current={active===id?'location':undefined}><Folder back={back} front={front}/><span>{label}</span></a>)}</nav>

  <dialog ref={dialog} className={modal?'d-'+modal.kind:''} onClose={close} onClick={e=>{if(e.target===e.currentTarget)close()}} aria-labelledby="dialog-title">
    {modal?.kind==='project'&&<div className="projectsheet"><button className="closex" aria-label="Close" onClick={close}><X size={18}/></button><p className="eyebrow">{modal.project.tags.join(' · ')} · {modal.project.stage}</p><h2 id="dialog-title">{modal.project.name}</h2><img src={`/work/${modal.project.id}.webp`} alt="" width={1400} height={875}/><BeforeAfter before={modal.project.before} after={modal.project.after}/><p>{modal.project.detail}</p><ul>{modal.project.features.map(f=><li key={f}>{f}</li>)}</ul><p className="impactline">{modal.project.impact}</p><div className="sheetlinks">{modal.project.id==='athena'&&<Link className="darkpill" href="/work/athenaprep">Read the case study<ArrowRight size={15}/></Link>}<a className={modal.project.id==='athena'?'lightpill':'darkpill'} href={modal.project.url} target="_blank" rel="noreferrer">Visit {modal.project.name}<ExternalLink size={15}/></a></div></div>}
    {modal?.kind==='write'&&<NoteForm notes={notes} onClose={close} onSaved={n=>{setNotes(n);setModal({kind:'wall'})}}/>}
    {modal?.kind==='wall'&&<WallView notes={notes} onClose={close} onWrite={()=>setModal({kind:'write'})}/>}
  </dialog>
  <div className={'toast'+(toast?' visible':'')} role="status">{toast}</div>
  </>;
}
