'use client';
import {useEffect,useRef,useState} from 'react';
import {ArrowLeft,Brush,PencilLine,StickyNote,Undo2} from 'lucide-react';

export type WallNote={id:string;name:string;text:string;date:string;color?:string;who?:string;doodle?:string};
const KEY='prachi-wall-v1',colors:[string,string][]=[['Yellow','#ffe680'],['Pink','#ffc2d9'],['Blue','#bfe3ff'],['Green','#c9efb8']],who=['hiring','a founder','just browsing'];
export function loadNotes():WallNote[]{try{const v:unknown=JSON.parse(localStorage.getItem(KEY)||'[]');return Array.isArray(v)?v.filter((n):n is WallNote=>n&&['id','name','text','date'].every(k=>typeof n[k]==='string')&&(n.doodle===undefined||(typeof n.doodle==='string'&&n.doodle.startsWith('data:image/png')))).slice(0,60):[]}catch{return []}}

function Doodle({onChange}:{onChange:(v:string)=>void}){
  const ref=useRef<HTMLCanvasElement>(null),last=useRef<[number,number]|null>(null);
  const at=(e:React.PointerEvent):[number,number]=>{const c=ref.current!,r=c.getBoundingClientRect();return [(e.clientX-r.left)*c.width/r.width,(e.clientY-r.top)*c.height/r.height]};
  function line(e:React.PointerEvent){if(!last.current)return;const c=ref.current!.getContext('2d')!,p=at(e);c.lineWidth=5;c.lineCap='round';c.strokeStyle='#3a2f16';c.beginPath();c.moveTo(...last.current);c.lineTo(p[0]+.1,p[1]);c.stroke();last.current=p}
  const stop=()=>{if(last.current){last.current=null;onChange(ref.current!.toDataURL('image/png'))}};
  return <div className="doodlebox"><canvas ref={ref} width={648} height={340} role="img" aria-label="Doodle area. Draw with a mouse or finger." onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);last.current=at(e);line(e)}} onPointerMove={line} onPointerUp={stop} onPointerCancel={stop}/><button type="button" onClick={()=>{const c=ref.current!;c.getContext('2d')!.clearRect(0,0,c.width,c.height);onChange('')}}><Undo2 size={13}/>Clear</button></div>;
}

export function NoteForm({notes,onSaved,onClose}:{notes:WallNote[];onSaved:(n:WallNote[])=>void;onClose:()=>void}){
  const [mode,setMode]=useState<'write'|'doodle'>('write'),[color,setColor]=useState(colors[0][1]),[text,setText]=useState(''),[doodle,setDoodle]=useState(''),[name,setName]=useState(''),[role,setRole]=useState(''),[error,setError]=useState('');
  const empty=mode==='write'?!text.trim():!doodle;
  function submit(e:React.FormEvent){e.preventDefault();if(empty)return;const next=[{id:crypto.randomUUID(),name:name.trim()||'A visitor',text:mode==='write'?text.trim():'',date:new Date().toISOString(),color,who:role||undefined,doodle:mode==='doodle'?doodle:undefined},...notes].slice(0,60);try{localStorage.setItem(KEY,JSON.stringify(next));onSaved(next)}catch{setError('This browser could not save the note.')}}
  return <form className="noteform" style={{background:color}} onSubmit={submit}><span className="tape" aria-hidden="true"/>
    <h2 id="dialog-title" className="sr">Leave a note</h2>
    <div className="notebar"><div className="pill"><button type="button" aria-pressed={mode==='write'} onClick={()=>setMode('write')}><PencilLine size={15}/>Write</button><button type="button" aria-pressed={mode==='doodle'} onClick={()=>{setMode('doodle');setDoodle('')}}><Brush size={15}/>Doodle</button></div><div className="swatches" role="group" aria-label="Note colour">{colors.map(([n,c])=><button type="button" key={c} style={{background:c}} aria-label={n} aria-pressed={color===c} onClick={()=>setColor(c)}/>)}</div></div>
    <b>Dear Prachi,</b>
    {mode==='write'?<textarea aria-label="Your note" value={text} onChange={e=>setText(e.target.value)} maxLength={300} placeholder="liked something, spotted a bug, got a tip?"/>:<Doodle onChange={setDoodle}/>}
    <div className="whorow"><b>I’m:</b>{who.map(w=><button type="button" key={w} aria-pressed={role===w} onClick={()=>setRole(role===w?'':w)}>{w}</button>)}</div>
    <label className="signoff">—<input aria-label="Your name" value={name} onChange={e=>setName(e.target.value)} maxLength={40} placeholder="your name" autoComplete="name"/></label>
    <small>Notes stay in this browser, on this device.</small>{error&&<p role="alert">{error}</p>}
    <div className="noteend"><button type="button" onClick={onClose}>put it back</button><button className="stick" disabled={empty}><StickyNote size={15}/>Stick it</button></div>
  </form>;
}

export function WallView({notes,onClose,onWrite}:{notes:WallNote[];onClose:()=>void;onWrite:()=>void}){
  return <div className="wall"><header><h2 id="dialog-title">notes on the wall <small>{notes.length} {notes.length===1?'note':'notes'} on this device</small></h2><button onClick={onClose}><ArrowLeft size={15}/>back to the page</button></header>
    {notes.length===0?<div className="emptywall"><p>Nothing here yet. Yours could be the first.</p><button className="yellownote" onClick={onWrite}><StickyNote size={16}/>Leave a note</button></div>:<div className="wallnotes">{notes.map((n,i)=><article key={n.id} style={{background:n.color??colors[0][1],rotate:[5,-3,2,-4][i%4]+'deg'}}><span className="tape" aria-hidden="true"/>{n.doodle?<img src={n.doodle} alt={'Doodle by '+n.name}/>:<p>{n.text}</p>}<footer>— {n.name}{n.who&&<span>{n.who}</span>}</footer></article>)}</div>}</div>;
}
export function useNotes(){const [notes,setNotes]=useState<WallNote[]>([]);useEffect(()=>setNotes(loadNotes()),[]);return [notes,setNotes] as const}
