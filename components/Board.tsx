'use client';
import Link from 'next/link';
import {ArrowUpRight} from 'lucide-react';
import {RidePhone} from './RideApp';
import {projects,type Project} from './data';
import {Arrow,Book,Bulb,Pencil,Plane,Shuttle} from './Art';

const months=['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
export function Months(){return <div className="months" aria-hidden="true">{months.map(m=><span key={m}>{m}</span>)}</div>}
const Tape=()=><span className="tape" aria-hidden="true"/>;
export function Polaroid({caption,src='/assets/portrait.webp',alt='Prachi Priya'}:{caption?:string;src?:string;alt?:string}){return <figure className="polaroid"><img src={src} alt={alt} width={640} height={680}/><figcaption>{caption??'♡'}</figcaption></figure>}

function Page({title,cells,children}:{title:string;cells:string[];children:React.ReactNode}){return <><div className="pagehead" aria-hidden="true"><b>••• {title}</b><i/></div><div className="cells" aria-hidden="true">{cells.map((c,i)=><span key={i}>{c}</span>)}</div><div className="graph" aria-hidden="true"/><Months/><span className="pagefoot" aria-hidden="true">PRACHI’S PLANNER</span>{children}</>}
function ProjectNote({p}:{p:Project}){return <Link className={'pin pin-'+p.id} href={'/work/'+p.slug}><span className="pinhead"><span className="hand">{p.name}<ArrowUpRight/></span><small>{p.tag}</small></span><span className={'pinview tint-'+p.id}><img src={`/work/${p.id}.webp`} alt="" width={1400} height={875}/></span></Link>}

export default function Board({life}:{life:boolean}){
  return <div className="boardwrap"><div className="board" key={life?'life':'work'}>{!life?
    <Page title="THINGS IN PROGRESS" cells={['','MONDAY','TUESDAY','WEDNESDAY','THURSDAY','FRIDAY']}>
      <ProjectNote p={projects.athena}/>
      <ProjectNote p={projects.bloom}/>
      <ProjectNote p={projects.kart}/>
      <div className="usp"><Tape/><span>✿ Where I fit best</span><strong>The Founder’s Office</strong></div>
      <div className="stickers">{[['sql','SQL'],['claude','Claude'],['excel','Excel'],['analytics','Google Analytics']].map(([f,n])=><img key={n} src={`/assets/tool-${f}.svg`} alt={n} width={64} height={64}/>)}</div>
      <div className="stat stat-a"><Tape/><strong>3,000+</strong><span>REGISTERED<br/>USERS</span></div>
      <div className="stat stat-b"><Tape/><strong>100+</strong><span>PAYING<br/>CUSTOMERS</span></div>
      <img className="flower" src="/stickers/lily.webp" alt="" width={515} height={464}/>
      <div className="me"><Polaroid/></div>
      <Link className="ridecard" href="/work/chalak-ride"><span className="pinhead"><span className="hand">Chalak Ride<ArrowUpRight/></span><small>Mobility</small></span><span className="rideview"><RidePhone screen="book"/><RidePhone screen="track"/></span><small>160+ ride requests a day</small></Link>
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
      <div className="me life-me"><Polaroid caption="Off duty" src="/photos/jaipur.webp" alt="Prachi in jeans in front of a painted palace gate in Jaipur"/></div>
      <div className="me life-cocoa"><Polaroid caption="Hot chocolate first" src="/photos/hot-chocolate.webp" alt="Hot chocolate with a toasted marshmallow in a red cup"/></div>
      <div className="me life-out"><Polaroid caption="Dessert counts" src="/photos/dessert.webp" alt="A slice of chocolate cake covered in sauce"/></div>
      <div className="speech"><span>Best ideas</span><b>show up</b><span>off the clock</span></div>
      <img className="flower life-flower" src="/stickers/blue-flower.webp" alt="" width={317} height={340}/>
      <img className="d d-racket" src="/stickers/main-character.webp" alt="" width={513} height={497}/>
      <div className="reminder"><b className="hand">Reminder</b><p className="hand">There’s more to life<br/>than the to-do list.</p></div>
      <img className="player" src="/stickers/player.webp" alt="" width={835} height={515}/>
    </Page>}
  </div></div>;
}
