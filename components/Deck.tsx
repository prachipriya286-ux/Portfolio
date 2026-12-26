'use client';
import {useRef,useState} from 'react';
import {Bot,BriefcaseBusiness,Coffee,Download,Flame,Gamepad2,Mail,Shuffle,StickyNote,UserRoundPlus} from 'lucide-react';
import {cards,EMAIL,LINKEDIN,PHONE,suits,type Card,type Suit} from './data';

const icons:Record<Suit,typeof Mail>={work:BriefcaseBusiness,bold:Flame,wild:StickyNote,off:Coffee,ai:Bot,game:Gamepad2};
const Back=()=><span className="cardback"><b className="hand">PP</b></span>;

function shuffled(last?:number){const a=cards.map((_,i)=>i);for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}if(a[0]===last)a.push(a.shift()!);return a}
function save(blob:Blob,name:string){const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),2000)}
function saveContact(){save(new Blob([`BEGIN:VCARD\r\nVERSION:3.0\r\nN:Priya;Prachi;;;\r\nFN:Prachi Priya\r\nTITLE:Founder’s Office - Product, Growth and Strategy\r\nTEL;TYPE=CELL:+91${PHONE}\r\nEMAIL:${EMAIL}\r\nURL:${LINKEDIN}\r\nEND:VCARD\r\n`],{type:'text/vcard;charset=utf-8'}),'Prachi_Priya.vcf')}

async function downloadPostcard(){
  const W=1500,H=960,canvas=document.createElement('canvas');canvas.width=W;canvas.height=H;const c=canvas.getContext('2d');if(!c)return;
  await Promise.all([document.fonts.load('400 100px Caveat'),document.fonts.load('700 75px Manrope'),document.fonts.load('500 60px Manrope'),document.fonts.load('400 40px Manrope')]);
  c.fillStyle='#fff';c.fillRect(0,0,W,H);c.lineWidth=45;['#7a1f2e','#2b4c9b'].forEach((color,k)=>{c.strokeStyle=color;for(let x=-H+k*128;x<W+H;x+=256){c.beginPath();c.moveTo(x,H+40);c.lineTo(x+H+80,-40);c.stroke()}});
  c.fillStyle='#fff';c.fillRect(35,35,W-70,H-70);
  const text=(s:string,x:number,y:number,font:string,color='#1c1c1c')=>{c.font=font;c.fillStyle=color;c.fillText(s,x,y)};
  ['Thanks for','drawing a card!','Keep this one,','it’s mine.'].forEach((s,i)=>text(s,100,160+i*84,'500 60px Manrope'));
  text('— Prachi',100,800,'400 100px Caveat','#7a1f2e');
  c.fillStyle='#0003';c.fillRect(690,110,4,740);c.fillStyle='#7a1f2e';c.fillRect(1240,100,170,200);text('PP',1278,222,'700 64px Manrope','#fff');
  text('Prachi Priya',750,170,'700 70px Manrope');
  ['Founder’s Office',EMAIL,'+91 '+PHONE,'linkedin.com/in/prachi-priya-jha','Open to work'].forEach((s,i)=>{const y=350+i*110;text(s,750,y,'400 38px Manrope');c.fillStyle='#0002';c.fillRect(750,y+28,660,3)});
  canvas.toBlob(b=>{if(b)save(b,'Prachi_Priya_Card.png')},'image/png');
}

function Face({card,onNote}:{card:Card;onNote:()=>void}){
  const suit=suits[card.suit],Icon=icons[card.suit],[picked,setPicked]=useState<number|null>(null),right=card.game&&picked===card.game.answer;
  const corner=<><b>{card.rank}</b><Icon size={14}/></>;
  return <div className="cardface" style={{'--suit':suit.color,'--suit-tint':suit.tint} as React.CSSProperties}>
    <span className="corner">{corner}</span><span className="corner end" aria-hidden="true">{corner}</span>
    <p className="suitname">{suit.label}</p>
    <svg className="postmark" viewBox="0 0 84 46" aria-hidden="true"><defs><path id="ring" d="M23 23m-16 0a16 16 0 1 1 32 0a16 16 0 1 1-32 0"/></defs><g fill="none" stroke="currentColor" strokeWidth=".8"><circle cx="23" cy="23" r="21.500"/><circle cx="23" cy="23" r="12"/><path d="M46 14q5-4 10 0t10 0 10 0M47 21q5-4 10 0t10 0 10 0M47 28q5-4 10 0t10 0 10 0M46 35q5-4 10 0t10 0 10 0"/></g><text fontSize="6" letterSpacing="1.300" fill="currentColor"><textPath href="#ring">PRACHI’S POST · 2026 ·</textPath></text></svg>
    <span className="stamp"><Icon size={18}/></span>
    <p className="cardtitle">{card.title}</p>
    <div className="cardend">
      {card.note&&<p className="cardnote">{card.note}</p>}
      {card.game&&<><div className="options">{card.game.options.map((o,i)=><button key={o} onClick={()=>setPicked(i)} className={picked===i?(right?'yes':'no'):''} aria-pressed={picked===i}>{o}</button>)}</div><p className="reply" role="status">{picked===null?'Take a guess':right?card.game.reply:'Not quite. Try another.'}</p></>}
      {card.action==='email'&&<a className="cardaction" href={'mailto:'+EMAIL}><Mail size={13}/>Write to me</a>}
      {card.action==='note'&&<button className="cardaction" onClick={onNote}><StickyNote size={13}/>Leave a note</button>}
    </div>
  </div>;
}

export default function Deck({onNote}:{onNote:()=>void}){
  const [drawn,setDrawn]=useState<{card:number;turn:number}|null>(null),[busy,setBusy]=useState(false),pile=useRef<number[]>([]);
  function draw(){
    if(busy)return;setBusy(true);
    if(!pile.current.length)pile.current=shuffled(drawn?.card);
    const card=pile.current.shift()!;
    setTimeout(()=>{setDrawn(d=>({card,turn:(d?.turn??0)+1}));setBusy(false)},matchMedia('(prefers-reduced-motion: reduce)').matches?0:520);
  }
  return <div className={'deckarea'+(drawn?' open':'')}>
    <div className="deckcol"><p className="deckhint">{drawn?'\u00a0':'Go on, take one ↓'}</p>
      <button className={'deck'+(busy?' busy':'')} onClick={draw} aria-label={drawn?'Draw another card':'Shuffle and draw a card'}>{Array.from({length:5},(_,i)=><Back key={i}/>)}</button>
      <button className="shuffle" onClick={draw}><Shuffle size={14}/>{drawn?'draw another':'shuffle & draw'}</button></div>
    {drawn&&<div className="drawn" aria-live="polite"><div className="flip" key={drawn.turn}><Back/><Face card={cards[drawn.card]} onNote={onNote}/></div></div>}
    {drawn&&<div className="mailcol"><div className="postcard"><div className="postcardin"><div className="mailleft"><p>Thanks for drawing a card! Keep this one, it’s mine.</p><span className="hand">— Prachi</span></div><div className="mailright"><span className="mailstamp">PP</span><b>Prachi Priya</b><span>Founder’s Office</span><span>{EMAIL}</span><span>+91 {PHONE}</span><span>in/prachi-priya-jha</span><span><i className="dot"/>Open to work</span></div></div></div><div className="mailactions"><button className="dark" onClick={downloadPostcard}><Download size={15}/>Download card</button><button onClick={saveContact}><UserRoundPlus size={15}/>Save contact</button></div></div>}
  </div>;
}
