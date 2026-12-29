'use client';
import {useEffect} from 'react';
// Blocks that fade up once, the first time they scroll into view. Without JavaScript or with reduced motion they simply show.
const targets='.explayout,.workcard,.vstats li,.vcard,.reel,.recgrid>*,.tile,.questions details,.ccard:not(:first-child),.morecard';
export default function Reveal(){
  useEffect(()=>{
    if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
    const seen=new IntersectionObserver(es=>es.filter(e=>e.isIntersecting).forEach((e,i)=>{const el=e.target as HTMLElement;el.style.animationDelay=`${Math.min(i,5)*70}ms`;el.dataset.reveal='in';seen.unobserve(el)}),{rootMargin:'0px 0px -8% 0px'});
    // Only hide what is still below the screen, so nothing visible blinks. Cards off to the side of a swipe row stay as they are.
    document.querySelectorAll<HTMLElement>(targets).forEach(el=>{const r=el.getBoundingClientRect();if(r.top>innerHeight&&r.left<innerWidth){el.dataset.reveal='wait';seen.observe(el)}});
    return()=>{seen.disconnect();document.querySelectorAll<HTMLElement>('[data-reveal]').forEach(el=>{delete el.dataset.reveal;el.style.animationDelay=''})};
  },[]);
  return null;
}
