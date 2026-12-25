'use client';
import {ArrowUpRight} from 'lucide-react';
import {projects,type Project} from './data';
import {Arrow,Book,Bulb,Pencil,Plane,Shuttle} from './Art';

const months=['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
export function Months(){return <div className="months" aria-hidden="true">{months.map(m=><span key={m}>{m}</span>)}</div>}
const Tape=()=><span className="tape" aria-hidden="true"/>;
export function Polaroid({caption,src='/assets/portrait.webp',alt='Prachi Priya'}:{caption?:string;src?:string;alt?:string}){return <figure className="polaroid"><img src={src} alt={alt} width={640} height={680}/><figcaption>{caption??'♡'}</figcaption></figure>}

function Page({title,cells,children}:{title:string;cells:string[];children:React.ReactNode}){return <><div className="pagehead" aria-hidden="true"><b>••• {title}</b><i/></div><div className="cells" aria-hidden="true">{cells.map((c,i)=><span key={i}>{c}</span>)}</div><div className="graph" aria-hidden="true"/><Months/><span className="pagefoot" aria-hidden="true">PRACHI’S PLANNER</span>{children}</>}
function ProjectNote({p,onOpen,wide=true}:{p:Project;onOpen:(p:Project)=>void;wide?:boolean}){return <button className={'pin pin-'+p.id} onClick={()=>onOpen(p)}><span className="pinhead"><span className="hand">{p.name}<ArrowUpRight/></span><small>{p.tags[0]}</small></span><span className={'pinview tint-'+p.id}><img src={`/work/${p.id}.webp`} alt="" width={1400} height={875} className={wide?'':'tall'}/></span></button>}

export default function Board({life,onOpen}:{life:boolean;onOpen:(p:Project)=>void}){
  return <div className="boardwrap"><div className="board" key={life?'life':'work'}>{!life?
    <Page title="THINGS IN PROGRESS" cells={['','MONDAY','TUESDAY','WEDNESDAY','THURSDAY','FRIDAY']}>
      <ProjectNote p={projects.athena} onOpen={onOpen}/>
      <ProjectNote p={projects.bloom} onOpen={onOpen}/>
      <ProjectNote p={projects.kart} onOpen={onOpen}/>
      <div className="usp"><Tape/><span>✿ Where I fit best</span><strong>The Founder’s Office</strong></div>
      <div className="stickers">{[['lovable.svg','Lovable'],['claude.png','Claude'],['gpt.png','ChatGPT'],['figma.svg','Figma']].map(([f,n])=><img key={n} src={'/assets/'+f} alt={n} width={64} height={64}/>)}</div>
      <div className="stat stat-a"><Tape/><strong>11,000</strong><span>REGISTERED<br/>USERS</span></div>
      <div className="stat stat-b"><Tape/><strong>65%</strong><span>CHEAPER<br/>LEAD CHECKS</span></div>
      <img className="flower" src="/stickers/lily.webp" alt="" width={515} height={464}/>
      <div className="me"><Polaroid/></div>
      <a className="ridecard" href="#experience"><span className="hand">Chalak Ride<ArrowUpRight/></span><svg viewBox="0 0 200 150" aria-hidden="true"><path d="M0 36h200M0 92h200M52 0v150M128 0v150M0 134 200 8" stroke="#fff" strokeWidth="9"/><path d="M28 122C60 122 40 72 92 74s36-44 76-46" fill="none" stroke="#1c1c1c" strokeWidth="3" strokeDasharray="1 7" strokeLinecap="round"/><circle cx="28" cy="122" r="8" fill="#1c1c1c"/><circle cx="28" cy="122" r="3" fill="#fff"/><path d="M168 32c-9-12-13-17-13-23a13 13 0 0 1 26 0c0 6-4 11-13 23Z" fill="#dd7a3a"/><circle cx="168" cy="9" r="4.500" fill="#fff"/></svg><small>160+ ride requests a day</small></a>
      <a className="stack" href="#numbers"><i/><i/><span className="stackview"><b>28%</b><em>→</em><b>57%</b></span><span className="hand">+ What changed</span></a>
      <p className="tapmore hand">Tap to<br/>see more<Arrow/></p>
    </Page>:
    <Page title="A WEEK OF LITTLE THINGS" cells={['','MONDAY','TUESDAY','WEDNESDAY','THURSDAY','FRIDAY','SATURDAY','SUNDAY']}>
      <div className="calendar" aria-hidden="true">{['M','T','W','T','F','S','S'].map((d,i)=><b key={i}>{d}</b>)}{Array.from({length:35},(_,i)=><span key={i} className={i>13&&i<21?'on':i>29?'dim':''}>{i<30?i+1:i-29}</span>)}</div>
      <p className="l l-mon hand">New week,<br/>new ideas.</p><Bulb className="d d-bulb"/>
      <p className="l l-tue hand">Window seat,<br/>please.</p><Plane className="d d-phones"/>
      <p className="l l-wed hand">Collecting moments,<br/>not deadlines.</p><img className="d d-camera" src="/stickers/camera.webp" alt="" width={585} height={369}/>
      <p className="l l-thu hand">One more rally?<br/>Always.</p><Shuttle className="d d-shuttle"/>
      <p className="l l-fri hand">Just one more<br/>layout.</p><Pencil className="d d-pencil"/>
      <p className="l l-sat hand">How did they<br/>start up?</p><Book className="d d-book"/>
      <p className="l l-sun hand">Brain off.</p><img className="d d-heart" src="/stickers/evil-eye.webp" alt="" width={435} height={437}/>
      <div className="me life-me"><Polaroid caption="Off duty" src="/photos/festive.webp" alt="Prachi smiling under festive drapes and lanterns"/></div>
      <div className="me life-out"><Polaroid caption="Evenings out" src="/photos/evening-out.webp" alt="Prachi in a denim jacket at an outdoor venue at night"/></div>
      <div className="speech"><span>Best ideas</span><b>show up</b><span>off the clock</span></div>
      <img className="flower life-flower" src="/stickers/blue-flower.webp" alt="" width={317} height={340}/>
      <img className="d d-racket" src="/stickers/main-character.webp" alt="" width={513} height={497}/>
      <div className="reminder"><b className="hand">Reminder</b><p className="hand">There’s more to life<br/>than the to-do list.</p></div>
      <img className="player" src="/stickers/player.webp" alt="" width={835} height={515}/>
    </Page>}
  </div></div>;
}
