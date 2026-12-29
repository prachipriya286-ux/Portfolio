import {Fragment} from 'react';
const steps=[
  {from:'0',to:'1',name:'Builder',org:'AthenaPrep',text:'100+ paying customers',href:'/work/athenaprep',arrow:'M3 34c28-9 62-10 108-7m-13-10 14 10-15 9'},
  {from:'1',to:'100',name:'Scaler',org:'Chalak Ride',text:'3 districts, 2 more next',href:'/work/chalak-ride',arrow:'M3 42c40-1 78-9 108-34m-17 1 18-2-3 17'},
];
/** 0 to 1 to 100 as one handwritten line, with the numbers growing along it. */
export default function Journey(){return <div className="journey"><b className="hand n0" aria-hidden="true">0</b>{steps.map((s,i)=><Fragment key={s.name}>
  <a href={s.href} className={'j'+i}><span className="sr">{s.from} to {s.to} </span><em className="hand">{s.name}</em><svg viewBox="0 0 116 48" aria-hidden="true"><path pathLength={1} d={s.arrow}/></svg><small><strong>{s.org}</strong> {s.text}</small></a>
  <b className={'hand n'+s.to} aria-hidden="true">{s.to}</b></Fragment>)}</div>}
