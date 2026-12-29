import type {Cover as CoverData} from './cases';
import {RidePhone} from './RideApp';

export function Laptop({src,alt}:{src:string;alt:string}){return <div className="laptop"><div className="lid"><img src={src} alt={alt} width={1400} height={875}/></div><div className="base" aria-hidden="true"/></div>}
export function Phone({src,alt}:{src:string;alt:string}){return <div className="phone"><i aria-hidden="true"/><img src={src} alt={alt} width={520} height={1125}/></div>}
/** The picture at the top of a case study, reused small in "More case studies". */
export function Cover({cover,tint,small=false}:{cover:CoverData;tint:string;small?:boolean}){return <div className={`cover tint-${tint} cover-${cover.kind}${small?' small':''}`} aria-hidden={small||undefined}>
  {cover.kind==='laptop'&&<Laptop src={cover.src} alt={small?'':cover.alt}/>}
  {cover.kind==='bloom'&&<><Laptop src="/work/bloom.webp" alt={small?'':'Bloom home page on a laptop'}/><Phone src="/work/bloom-phone.webp" alt={small?'':'Bloom on a phone'}/></>}
  {cover.kind==='ride'&&<>{small||<RidePhone screen="track"/>}<RidePhone screen="book"/>{small||<RidePhone screen="pin"/>}</>}
  {cover.kind==='figure'&&<p className="hand">{cover.from&&<><s>{cover.from}</s><i>→</i></>}<b>{cover.to}</b><small>{cover.note}</small></p>}
</div>}
