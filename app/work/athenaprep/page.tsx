import type {Metadata} from 'next';
import Link from 'next/link';
import {ArrowLeft,ExternalLink} from 'lucide-react';

export const metadata:Metadata={title:'AthenaPrep case study — Prachi Priya',description:'How I built and launched AthenaPrep, a connected test preparation platform, and automated its lead verification.'};

const loop=[['Learn','Study resources in one place'],['Practise','Practice on the same platform'],['Analyse','Analytics on your preparation'],['Improve','AI doubt-solving and mentors']];
const results=[['11,000','registered users'],['₹7.6 lakh','revenue'],['65%','lower cost of verifying leads'],['40 hours','of manual work saved every week'],['1 lakh','unique Instagram accounts reached organically'],['~25,000','LinkedIn impressions']];

export default function AthenaPrep(){return <main className="casepage"><div className="caseshell">
  <Link className="back" href="/#work"><ArrowLeft size={16}/>Back to work</Link>
  <div className="casegrid">
    <aside className="caseside"><div className="casetags"><span>AthenaPrep</span><span>EdTech</span><span>0 → 1</span></div>
      <dl className="caseinfo"><div><dt>Duration</dt><dd>Apr 2026 – Present</dd></div><div><dt>Status</dt><dd><i className="dot"/>Live</dd></div><div><dt>Impact</dt><dd><ul className="gains"><li>Registered users<b>11,000</b></li><li>Revenue<b>₹7.6 lakh</b></li><li>Cost of verifying leads<b>↓ 65%</b></li></ul></dd></div><div><dt>My role</dt><dd>Founder · Product · Growth · Operations</dd></div></dl></aside>
    <article className="casebody"><p className="eyebrow">AthenaPrep · 2026</p>
      <h1>From scattered resources to <em>one place to prepare</em>, start to finish.</h1>
      <p>AthenaPrep is a test preparation platform that brings study, practice, analytics and mentorship together. I founded it and took it from problem discovery to launch.</p>
      <div className="shotframe"><img src="/work/athena.webp" alt="AthenaPrep home page, a CAT self-preparation system" width={1400} height={875}/></div>
      <h2>The problem</h2>
      <p>Exam preparation meant scattered tools, resources and guidance. Learners were spending energy on finding the next resource when they should have been preparing.</p>
      <h2>What I built</h2>
      <p>I used AI tools to build and launch the platform and website around one connected loop:</p>
      <ol>{loop.map(([t,d])=><li key={t}><b>{t}</b>{d}</li>)}</ol>
      <div className="shotpair"><figure><div className="shotframe"><img src="/work/athena-practice.webp" alt="Practice screen with VARC, Quant and DILR sets, bookmarks and an error logbook, sample data" width={1400} height={769} loading="lazy"/></div><figcaption>Practice by section, with bookmarks and an error logbook</figcaption></figure><figure><div className="shotframe"><img src="/work/athena-mocks.webp" alt="Mock analysis page with a topic by topic breakdown, sample data" width={1400} height={769} loading="lazy"/></div><figcaption>Mock analysis, topic by topic</figcaption></figure></div>
      <h2>How I grew it</h2>
      <p>I used the AIDA framework (attention, interest, desire, action) across three channels, LinkedIn, Instagram and WhatsApp, to build awareness, generate leads and turn registered users into paying ones.</p>
      <h2>Automating lead verification</h2>
      <p>Verifying leads was manual, repetitive work, so I automated it with:</p>
      <ul><li>AI voice calls</li><li>WhatsApp bots</li><li>Small tools I built myself</li></ul>
      <h2>What changed</h2>
      <div className="results">{results.map(([v,l])=><div key={v}><strong>{v}</strong><p>{l}</p></div>)}</div>
      <p className="asof">User and revenue figures as of October 2026.</p>
      <a className="darkpill" href="https://www.athenaprep.in/" target="_blank" rel="noreferrer">Visit AthenaPrep<ExternalLink size={16}/></a>
    </article></div></div></main>}
