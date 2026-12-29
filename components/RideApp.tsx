// An illustration of a ride-booking screen, drawn in CSS so it scales with its frame. Place names and fares are examples.
export type RideScreen='book'|'track'|'pin';
const Pin=({x,y,c}:{x:number;y:number;c:string})=><g transform={`translate(${x} ${y})`}><ellipse rx="7" ry="2.500" fill="#0003"/><path d="M0 0c-9-12-13-17-13-24a13 13 0 0 1 26 0c0 7-4 12-13 24Z" fill={c}/><circle cy="-24" r="5" fill="#fff"/></g>;
const Auto=({x=0,y=0,s=1}:{x?:number;y?:number;s?:number})=><g transform={`translate(${x} ${y}) scale(${s})`}><path d="M3 20V9c0-4 3-7 7-7h12c4 0 6 2 8 6l3 7c3 0 4 2 4 5v3H3Z" fill="#1d7a4b"/><path d="M4 9c0-4 3-7 6-7h12c4 0 6 2 8 6v1Z" fill="#f6c945"/><path d="M9 9h8v7H9ZM20 9h8l3 7H20Z" fill="#dff1f8"/><circle cx="10" cy="24" r="4" fill="#222"/><circle cx="29" cy="24" r="4" fill="#222"/><circle cx="10" cy="24" r="1.500" fill="#ccc"/><circle cx="29" cy="24" r="1.500" fill="#ccc"/></g>;
const Bike=()=><g><circle cx="9" cy="21" r="6" fill="none" stroke="#222" strokeWidth="2.500"/><circle cx="31" cy="21" r="6" fill="none" stroke="#222" strokeWidth="2.500"/><path d="m9 21 7-10h10l5 10M16 11l5 8h6M26 11l-1-5h4" fill="none" stroke="#dd7a3a" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round"/><path d="M11 9h8" stroke="#222" strokeWidth="3" strokeLinecap="round"/></g>;
const Cab=()=><g><path d="M2 21v-6l6-2 5-7h13l6 7 5 2v6Z" fill="#3b6fd1"/><path d="M12 12l3-4h4v4ZM21 8h4l4 4h-8Z" fill="#dff1f8"/><circle cx="10" cy="22" r="4" fill="#222"/><circle cx="29" cy="22" r="4" fill="#222"/></g>;
const rides=[['Auto','2 min away','₹84',<Auto key="a"/>],['Bike','3 min away','₹52',<Bike key="b"/>],['Cab','6 min away','₹146',<Cab key="c"/>]] as const;

function Map({screen}:{screen:RideScreen}){return <svg className="ridemap" viewBox="0 0 240 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <rect width="240" height="250" fill="#eef0ea"/><path d="M150 0h90v58l-66 20Z" fill="#cfe8c8"/><path d="M0 168 60 150l20 100H0Z" fill="#cfe8c8"/><path d="M196 250c-8-50 10-76 44-88v88Z" fill="#bfe0f2"/>
  <path d="M-5 70 245 30M-5 145 245 108M-5 222 245 190M42-5 66 255M112-5l22 260M186-5l22 260" stroke="#fff" strokeWidth="10"/><path d="M-5 108 245 70M76-5l24 260M150-5l22 260" stroke="#fff" strokeWidth="5"/>
  <path d="M46 212 128 200 122 163 196 152" fill="none" stroke="#1c1c1c" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round"/>
  {screen==='track'&&<path d="M46 212 128 200" stroke="#1d7a4b" strokeWidth="5" strokeLinecap="round"/>}
  <circle cx="46" cy="212" r="8" fill="#1d7a4b" stroke="#fff" strokeWidth="3"/><Pin x={196} y={152} c="#dd7a3a"/>
  {screen==='book'?<><Auto x={72} y={160} s={.8}/><Auto x={152} y={196} s={.8}/><Auto x={20} y={126} s={.7}/></>:<Auto x={screen==='track'?108:56} y={screen==='track'?176:184} s={.95}/>}
</svg>}

export default function RideApp({screen='book'}:{screen?:RideScreen}){
  const label={book:'Illustration of a ride-booking app: a route on a map with the fare for each ride shown before booking',track:'Illustration of a ride-booking app: live tracking of a ride on the map',pin:'Illustration of a ride-booking app: a PIN the rider shares to start the ride'}[screen];
  return <div className="rideapp" role="img" aria-label={label}><div aria-hidden="true" className="ridein">
    <Map screen={screen}/><div className="ridebar"><b>9:41</b><i/></div>
    {screen==='book'?<div className="ridewhere"><p><i className="from"/>Railway Station</p><p><i className="to"/>City Market</p></div>:<div className="ridewhere one"><p><b>{screen==='track'?'On the way to City Market':'Your driver has arrived'}</b></p></div>}
    <div className="ridesheet"><u/>
      {screen==='book'&&<><h4>Choose a ride</h4>{rides.map(([n,t,f,icon],i)=><div className={'riderow'+(i?'':' on')} key={n}><svg viewBox="0 0 40 30">{icon}</svg><span><b>{n}</b><small>{t}</small></span><strong>{f}</strong></div>)}<div className="ridecta">Book Auto · ₹84</div><small className="ridefine">This is the full fare. No surprises.</small></>}
      {screen==='track'&&<><h4>Arriving in 8 min</h4><div className="ridetrack"><i/></div><div className="riderow"><svg viewBox="0 0 40 30"><Auto/></svg><span><b>Verified driver</b><small>Auto · 3.2 km left</small></span><strong>₹84</strong></div><div className="ridepair"><span>Share trip</span><span>Get help</span></div></>}
      {screen==='pin'&&<><h4>Start with your PIN</h4><div className="ridepin">{[4,8,1,6].map(n=><b key={n}>{n}</b>)}</div><small className="ridefine">Tell your driver this PIN when you get in. The ride starts only after it matches.</small><div className="ridepair"><span>Call driver</span><span>Get help</span></div></>}
    </div></div></div>}
export const RidePhone=({screen}:{screen?:RideScreen})=><div className="phone ridephone"><i aria-hidden="true"/><RideApp screen={screen}/></div>;
