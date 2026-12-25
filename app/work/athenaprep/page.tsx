import type {Metadata} from 'next';
import Link from 'next/link';
import {ArrowLeft,ExternalLink} from 'lucide-react';

export const metadata:Metadata={title:'AthenaPrep case study — Prachi Priya',description:'How I built and launched AthenaPrep, a connected test preparation platform, and automated its lead verification.'};

const loop=[['Learn','Study resources in one place'],['Practise','Practice on the same platform'],['Analyse','Analytics on your preparation'],['Improve','AI doubt-solving and mentors']];
const results=[['11,000','registered users'],['₹7.6 lakh','revenue'],['65%','lower cost of verifying leads'],['40 hours','of manual work saved every week'],['1 lakh','unique Instagram accounts reached organically'],['~25,000','LinkedIn impressions']];

export default function AthenaPrep(){return <main className="case">
 <Link className="back" href="/#work"><ArrowLeft size={16}/>Back to portfolio</Link>
 <p className="eyebrow">Case study · EdTech</p>
 <h1>One place to prepare, start to finish.</h1>
 <p>AthenaPrep is a test preparation platform that brings study, practice, analytics and mentorship together. I founded it and took it from problem discovery to launch.</p>
 <dl><div><dt>Role</dt><dd>Founder</dd></div><div><dt>Timeline</dt><dd>Apr 2026 — Present</dd></div><div><dt>Status</dt><dd>Live</dd></div></dl>
 <img className="caseshot" src="/work/athena.webp" alt="AthenaPrep home page, a CAT self-preparation system" width={1400} height={875}/>

 <h2>The problem</h2>
 <p>Exam preparation meant scattered tools, resources and guidance. Learners were spending energy on finding the next resource when they should have been preparing.</p>

 <h2>What I built</h2>
 <p>I used AI tools to build and launch the platform and website around one connected loop:</p>
 <ol className="loop">{loop.map(([t,d])=><li key={t}><b>{t}</b>{d}</li>)}</ol>
 <div className="caseshots"><figure><img src="/work/athena-practice.webp" alt="Practice screen with a quantitative question, bookmarks and error patterns" width={1400} height={715} loading="lazy"/><figcaption>Practice, with bookmarks and error patterns</figcaption></figure><figure><img src="/work/athena-maps.webp" alt="Concept map for profit, loss and discount" width={1400} height={715} loading="lazy"/><figcaption>Concept maps for revision</figcaption></figure></div>

 <h2>How I grew it</h2>
 <p>I used the AIDA framework (attention, interest, desire, action) across three channels, LinkedIn, Instagram and WhatsApp, to build awareness, generate leads and turn registered users into paying ones.</p>

 <h2>Automating lead verification</h2>
 <p>Verifying leads was manual, repetitive work, so I automated it with:</p>
 <ul><li>AI voice calls</li><li>WhatsApp bots</li><li>Small tools I built myself</li></ul>

 <h2>What changed</h2>
 <div className="results">{results.map(([v,l])=><div key={v}><strong>{v}</strong><p>{l}</p></div>)}</div>
 <p className="asof">User and revenue figures as of October 2026.</p>
 <a className="primary-button" href="https://www.athenaprep.in/" target="_blank" rel="noreferrer">Visit AthenaPrep <ExternalLink size={16}/></a>
</main>}
