'use client';
import Link from 'next/link';
import {useEffect,useRef,useState} from 'react';
import {ArrowRight,ArrowUp,ArrowUpRight,Check,Copy,Mail,MessageCircle,Phone as PhoneIcon,Plus,StickyNote,X} from 'lucide-react';
import Board,{Months} from '@/components/Board';
import Deck from '@/components/Deck';
import Numbers from '@/components/Numbers';
import Journey from '@/components/Journey';
import Reveal from '@/components/Reveal';
import Rich from '@/components/Rich';
import Experience from '@/components/Experience';
import {Laptop,Phone} from '@/components/Cover';
import {NoteForm,useNotes,WallView} from '@/components/Wall';
import {Book,Camera,Folder,Pencil,Plane,Shuttle} from '@/components/Art';
import {EMAIL,LINKEDIN,PHONE,photos,projects,questions,recognition,RESUME,tools,verticals} from '@/components/data';

type Modal={kind:'write'}|{kind:'wall'}|null;
const dock:[string,string,string,string][]=[['home','Home','#8fb8ef','#aecdf6'],['experience','Experience','#eda267','#f7c496'],['work','Work','#f3cf65','#f9e197'],['about','About','#fb8fc0','#fdb9d9']];
const hobbies:{id:keyof typeof photos;title:string;line:string;Art:typeof Camera}[]=[
  {id:'photography',title:'Photography',line:'Little details worth keeping',Art:Camera},
  {id:'badminton',title:'Badminton',line:'A good rally is a good reset',Art:Shuttle},
  {id:'travel',title:'Travelling',line:'New places, better questions',Art:Plane},
  {id:'design',title:'Creative Design',line:'Colours, layouts, one more try',Art:Pencil},
  {id:'stories',title:'Founder Stories',line:'How the hard calls got made',Art:Book},
];

function BeforeAfter({labels=['Before','After'],before,after}:{labels?:[string,string];before:string;after:string}){return <div className="ba"><span>{labels[0]}</span><p>{before}</p><span>{labels[1]}</span><p><Rich text={after}/></p></div>}
const Read=()=><span className="read"><b>Read</b><ArrowUpRight size={14}/></span>;

export default function Home(){
  const [life,setLife]=useState(false),[active,setActive]=useState('home'),[atEnd,setAtEnd]=useState(false),[covered,setCovered]=useState(false),[scrolled,setScrolled]=useState(false),[modal,setModal]=useState<Modal>(null),[copied,setCopied]=useState(false),[toast,setToast]=useState(''),[notes,setNotes]=useNotes();
  const dialog=useRef<HTMLDialogElement>(null);
  useEffect(()=>{
    const sections=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)setActive(({projects:'work',office:'work',numbers:'work',recognition:'about',questions:'about'} as Record<string,string>)[e.target.id]??e.target.id)}),{rootMargin:'-15% 0px -70% 0px'});
    document.querySelectorAll('section[id]').forEach(s=>sections.observe(s));
    const end=new IntersectionObserver(([e])=>setAtEnd(e.isIntersecting),{rootMargin:'0px 0px -25% 0px'});end.observe(document.querySelector('footer.sitefooter')!);
    const bar=document.querySelector<HTMLElement>('.dock')!,side=matchMedia('(min-width:1400px)');
    // On wide screens the folders sit in the side margin. Step aside whenever part of the page is under them.
    const isCovered=()=>{if(!side.matches)return false;const w=bar.offsetWidth,h=bar.offsetHeight,l=bar.offsetLeft,t=bar.offsetTop-h/2;return [...document.querySelectorAll('main img,main svg,main a,main button,main li,main article,main p,main h2,.boardwrap')].some(el=>{const r=el.getBoundingClientRect();return r.width>0&&r.left<l+w+4&&r.right>l&&r.top<t+h&&r.bottom>t&&!el.closest('.reel,.toolreel')})};
    const onScroll=()=>{setScrolled(scrollY>8);setCovered(isCovered())};onScroll();addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);
    return()=>{sections.disconnect();end.disconnect();removeEventListener('scroll',onScroll);removeEventListener('resize',onScroll)};
  },[]);
  useEffect(()=>{const d=dialog.current;if(!d)return;if(modal&&!d.open)d.showModal();if(!modal&&d.open)d.close()},[modal]);
  useEffect(()=>{if(!toast)return;const t=setTimeout(()=>setToast(''),3200);return()=>clearTimeout(t)},[toast]);
  const close=()=>setModal(null);
  async function copyEmail(){try{await navigator.clipboard.writeText(EMAIL);setCopied(true);setTimeout(()=>setCopied(false),2000)}catch{setToast('Email: '+EMAIL)}}
  const cardClass=(id:string,wide=false)=>`workcard tint-${id}${wide?' wide':''}`;
  const {athena,kart,bloom}=projects;

  return <>
  <header className={'siteheader'+(scrolled?' scrolled':'')}><div><div className="identity"><a className="hand" href="#home">Prachi Priya</a><p><span className="role">Founder’s Office · Product, Strategy &amp; Growth</span><span className="open"><i className="dot"/>Open to work</span></p></div>
    <div role="navigation" className={'dock'+(atEnd||covered?' away':'')} aria-label="Sections">{dock.map(([id,label,back,front])=><a href={'#'+id} key={id} aria-current={active===id?'location':undefined}><Folder back={back} front={front}/><span>{label}</span></a>)}</div>
    <nav aria-label="Contact links"><a className="offlink" href="#home" onClick={()=>setLife(true)}>Off work</a><a href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn</a><button onClick={copyEmail}>Email<span className="tip" role="status">{copied?'Copied':'Copy email'}</span></button><a href={RESUME} download="Prachi_Priya_Resume.pdf"><span className="long">Download </span>résumé</a></nav></div></header>

  <main>
  <section id="home" className="hero">
    <h1>The <em>Business Generalist</em></h1>
    <p className="tagline hand">Strategy to execution. Ideas to outcomes.</p>
    <p>A cross-functional operator with experience building ventures, executing founder-led initiatives, developing digital products and driving business growth.</p>
    <Journey/>
    <div className="switchrow"><div className="pill" role="group" aria-label="Scrapbook page"><button aria-pressed={!life} onClick={()=>setLife(false)}><img src="/assets/laptop.svg" alt=""/>At work</button><button aria-pressed={life} onClick={()=>setLife(true)}><img src="/assets/cup.svg" alt=""/>Off work</button></div><span className="hand fliphint">← {life?'Flip back to work':'Flip to see my off-hours'}</span></div>
    <Board life={life}/>
  </section>

  <section id="experience" className="experience"><p className="eyebrow">Professional experience</p><h2>Where Ideas Met Execution</h2>
    <Experience/>
  </section>

  <section id="work" className="wrap work"><p className="eyebrow">Entrepreneurial venture</p><h2>AthenaPrep, built from zero</h2>
    <div className="workgrid venture">
      <Link className={cardClass('athena',true)} href="/work/athenaprep"><span className="chip">AthenaPrep • EdTech • Founder & Business Builder</span><Read/><Laptop src="/work/athena.webp" alt={athena.alt}/><BeforeAfter before={athena.before} after={athena.after}/></Link>
      <ul className="vstats">{([['100+','paying customers in six months','blue'],['₹0','spent on paid ads','peach'],['Day 1','break-even, on launch day','green'],['40+','features shipped','pink']] as const).map(([v,l,t])=><li key={l} className={'v-'+t}><strong className="hand">{v}</strong><span>{l}</span></li>)}</ul>
    </div>
  </section>

  <section id="projects" className="wrap work"><p className="eyebrow">Independent product projects</p><h2>Everyday problems, made simpler</h2>
    <div className="workgrid">
      <Link className={cardClass('kart',true)} href="/work/kartcompare"><span className="chip">KartCompare • E-commerce SaaS</span><Read/><Laptop src="/work/kart.webp" alt={kart.alt}/><BeforeAfter labels={['Problem','Idea']} before={kart.before} after={kart.after}/></Link>
      <Link className={cardClass('bloom')} href="/work/bloom"><span className="chip">Bloom • Productivity SaaS</span><Read/><Phone src="/work/bloom-phone.webp" alt={bloom.alt}/><BeforeAfter labels={['Problem','Idea']} before={bloom.before} after={bloom.after}/></Link>
    </div>
  </section>

  <section id="office" className="wrap office"><p className="eyebrow">Core capabilities</p><h2>One role, every part of the business</h2>
    <ul className="officegrid">{verticals.map(v=><li key={v.title} className={'vcard v-'+v.tint}><span className="tape" aria-hidden="true"/><h3><Link href={'/work/'+v.slug}>{v.title}<ArrowUpRight size={16}/></Link></h3><p className="vfig"><strong className="hand">{v.figure}</strong><span>{v.unit}</span></p><p>{v.text}</p><small>{v.where}</small></li>)}</ul>
    <img className="officelily" src="/stickers/cream-lily.webp" alt="" width={521} height={497}/>
  </section>

  <section id="numbers" className="wrap numbers"><img className="recap" src="/stickers/recap.webp" alt="Recap" width={849} height={246}/><h2>What changed along the way</h2><Numbers/></section>

  <section id="recognition" className="wrap recognition"><p className="eyebrow">Recognition &amp; leadership</p><h2>Beyond the job description</h2>
    <div className="recgrid"><figure className="polaroid"><img src="/photos/delegate.webp" alt="Prachi at the Women Entrepreneurs conference in New Delhi, wearing a delegate lanyard" width={600} height={600} loading="lazy"/><figcaption>Delegate day ♡</figcaption></figure>
      {recognition.map(g=><article key={g.title} className={'v-'+g.tint}><span className="tape" aria-hidden="true"/><h3 className="hand">{g.title}</h3><dl>{g.items.map(([h,d])=><div key={h}><dt>{h}</dt><dd>{d}</dd></div>)}</dl></article>)}</div>
  </section>

  <section id="about" className="about"><p className="eyebrow">Beyond the work</p><h2>A little about me</h2>
    <div className="aboutcopy"><p>I like finding out why something isn’t working and fixing it. While building AthenaPrep, I did a bit of everything: product, pricing, growth, hiring and a lot of small daily work. That’s why I enjoy the Founder’s Office. There’s a new problem every week, and I get to work on all of it.</p><p>Away from the screen, I’m taking photos, playing badminton or planning the next trip. I also like design, and reading how founders made their hardest decisions.</p></div>
    <div className="bento">{hobbies.map(({id,title,line,Art})=><article key={id} className={'tile t-'+id}><h3>{title}</h3>{photos[id]?<><img className="tilephoto" src={photos[id]} alt="" width={660} height={666}/></>:<div className="tileart">{id==='photography'?<img src="/stickers/camera.webp" alt="" width={585} height={369}/>:<Art/>}<span className="hand">{line}</span></div>}</article>)}
      <a className="tile t-resume" href={RESUME} target="_blank" rel="noreferrer"><h3>Check Out My Résumé</h3><img src="/resume/preview.webp" alt="Prachi’s one-page résumé" width={1100} height={1424} loading="lazy"/></a>
      <article className="tile t-tools"><h3>Some tools I work with</h3><div className="toolreel"><ul>{[0,1].flatMap(k=>tools.map(([name,file])=><li key={name+k} aria-hidden={k===1||undefined}><img src={`/assets/tool-${file}.svg`} alt="" width={40} height={40}/><span>{name}</span></li>))}</ul></div></article>
      </div><img className="lotus" src="/stickers/lotus.webp" alt="" width={373} height={1368}/>
  </section>

  <section id="questions" className="questions"><p className="eyebrow">Before you ask</p><h2>Questions, answered</h2>
    <div>{questions.map(([q,a],i)=><details key={q} open={i===0}><summary><h3>{q}</h3><Plus size={22} aria-hidden="true"/></summary><p><Rich text={a}/></p></details>)}</div>
  </section>
  <Reveal/>
  </main>

  <footer className="sitefooter"><div className="footseam" aria-hidden="true"/><div className="footgraph" aria-hidden="true"/><Months/>
    <div className="footgrid"><div className="contact"><img className="theend" src="/stickers/the-end.webp" alt="The end" width={834} height={206}/><img className="envelope" src="/stickers/envelope.webp" alt="" width={585} height={540}/><h2>Something to build?<br/><em>Let’s get it moving.</em></h2><p>I’m open to Founder’s Office, Chief of Staff, product, strategy, growth and operations roles. Tell me what you’re building, or just say hi.</p>
      <div className="pill email"><a href={'mailto:'+EMAIL}><Mail size={16}/>{EMAIL}</a><button onClick={copyEmail}>{copied?<Check size={16}/>:<Copy size={16}/>}<span>{copied?'Copied':'Copy'}</span></button></div>
      <div className="pill email phoneline"><a href={'tel:+91'+PHONE} aria-label={`Call +91 ${PHONE}`}><PhoneIcon size={16}/>+91 {PHONE}</a><a className="wa" href={'https://wa.me/91'+PHONE} target="_blank" rel="noreferrer"><MessageCircle size={16}/>WhatsApp</a></div>
      <div className="footlinks"><a href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn<ArrowUpRight size={12}/></a><a href={RESUME} download="Prachi_Priya_Resume.pdf">Résumé<ArrowUpRight size={12}/></a></div>
      <div className="wallrow"><button className="yellownote" onClick={()=>setModal({kind:'write'})}><StickyNote size={16}/>Leave a note on my wall</button><button className="seewall" onClick={()=>setModal({kind:'wall'})}>see the wall{notes.length?` (${notes.length})`:''}<ArrowRight size={14}/></button></div></div>
      <Deck onNote={()=>setModal({kind:'write'})}/></div>
    <div className="colophon"><p>Built with Next.js, sticky notes and plenty of curiosity</p><div><p>© 2026 Prachi Priya</p><p className="sign">Powered by small steps and “just one more idea.”</p><a className="again" href="#home"><span>Once More <ArrowUp size={14}/></span></a></div></div>
  </footer>

  <dialog ref={dialog} className={modal?'d-'+modal.kind:''} onClose={close} onClick={e=>{if(e.target===e.currentTarget)close()}} aria-labelledby="dialog-title">
    {modal?.kind==='write'&&<NoteForm notes={notes} onClose={close} onSaved={n=>{setNotes(n);setModal({kind:'wall'})}}/>}
    {modal?.kind==='wall'&&<WallView notes={notes} onClose={close} onWrite={()=>setModal({kind:'write'})}/>}
  </dialog>
  <div className={'toast'+(toast?' visible':'')} role="status">{toast}</div>
  </>;
}
