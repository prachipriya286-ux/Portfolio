const cells=Array.from({length:100},(_,i)=>i),START=44;
/** Ten by ten dots. "one" lights a single dot, "all" spreads from it to the whole grid. */
function Dots({mode}:{mode:'one'|'all'}){return <svg className={'jdots '+mode} viewBox="0 0 100 100" aria-hidden="true">{cells.map(i=>{const x=i%10,y=Math.floor(i/10),far=Math.hypot(x-START%10,y-Math.floor(START/10)),lit=mode==='all'||i===START;return <circle key={i} cx={x*10+5} cy={y*10+5} r={mode==='one'&&i===START?4.6:3.1} className={lit?'lit':undefined} style={lit?{animationDelay:`${(mode==='all'?.9:.45)+far*.09}s`}:undefined}/>})}</svg>}
const steps=[
  {mode:'one',from:'0',to:'1',name:'Builder',text:'AthenaPrep, from an idea to 100+ paying customers.',href:'/work/athenaprep'},
  {mode:'all',from:'1',to:'100',name:'Scaler',text:'Chalak Ride, live in 3 districts and growing to 5.',href:'/work/chalak-ride'},
] as const;
export default function Journey(){return <ul className="journey">{steps.map(s=><li key={s.name}><a href={s.href}><Dots mode={s.mode}/><span><b className="hand"><span className="sr">{s.from} to {s.to} </span><span aria-hidden="true">{s.from}<svg viewBox="0 0 34 14"><path d="M2 8c9-3 19-3 28-1m-6-5 7 5-7 5"/></svg>{s.to}</span><em>{s.name}</em></b><small>{s.text}</small></span></a></li>)}</ul>}
