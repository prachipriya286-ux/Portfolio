'use client';
import {useState} from 'react';
import {Pause,Play} from 'lucide-react';
import {metrics,type Metric} from './data';

function Visual({v}:{v:Metric['visual']}){
  if(v.kind==='bars')return <div className="viz bars" role="img" aria-label={v.rows.map(([l,,t])=>`${l} ${t}`).join(', ')}>{v.rows.map(([label,value,text],i)=><div key={label} title={`${label}: ${text}`}><b>{text}</b><i className={i?'now':''} style={{height:value/v.max*128}}/><span>{label}</span></div>)}</div>;
  if(v.kind==='dots')return <div className="viz dots" role="img" aria-label={v.note}><div>{Array.from({length:v.count},(_,i)=><i key={i}/>)}</div><span>{v.note}</span></div>;
  return <div className={'viz number n-'+v.tint}><strong className="hand">{v.value}</strong><span>{v.note}</span></div>;
}
function MetricCard({m}:{m:Metric}){return <article className="metric"><Visual v={m.visual}/><div className="metrictext"><h3>{m.title}</h3><p>{m.text}</p><ul>{m.tags.map(t=><li key={t}>{t}</li>)}</ul></div></article>}

export default function Numbers(){
  const [paused,setPaused]=useState(false);
  return <><div className={'reel'+(paused?' paused':'')} tabIndex={0} role="group" aria-label="Results, in nine cards">{metrics.map((col,i)=><div className="reelcol" key={i}><div className="reeltrack">{col.map(m=><MetricCard m={m} key={m.id}/>)}<div className="echo" aria-hidden="true">{col.map(m=><MetricCard m={m} key={m.id}/>)}</div></div></div>)}</div>
  <button className="reelpause" onClick={()=>setPaused(!paused)}>{paused?<Play size={13}/>:<Pause size={13}/>}{paused?'Play':'Pause'}</button></>;
}
