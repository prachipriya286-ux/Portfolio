import type {Slug} from './cases';
import type {RideScreen} from './RideApp';
export const EMAIL='prachipriya286@gmail.com';
export const PHONE='8797441484';
export const LINKEDIN='https://www.linkedin.com/in/prachi-priya-jha';
export const RESUME='/resume/Prachi_Priya_Resume.pdf';

export type Project={id:'athena'|'kart'|'bloom';slug:Slug;name:string;tag:string;alt:string;before:string;after:string};
// **double asterisks** mark bold text. The full stories live in cases.ts.
export const projects:Record<Project['id'],Project>={
  athena:{id:'athena',slug:'athenaprep',name:'AthenaPrep',tag:'EdTech',alt:'AthenaPrep home page, a CAT self-preparation system',before:'Exam preparation meant scattered tools, resources and guidance.',after:'One affordable place to learn, practise and improve, with mentors from IIMs. **3,000+ registered users** and **100+ paying customers** in six months.'},
  kart:{id:'kart',slug:'kartcompare',name:'KartCompare',tag:'E-commerce SaaS',alt:'KartCompare electronics page with search, the stores it compares and top savings',before:'Comparing prices and stock meant switching between one shopping site after another.',after:'**One search** to compare options, then go to the store you choose. A beta, with sample prices.'},
  bloom:{id:'bloom',slug:'bloom',name:'Bloom',tag:'Productivity SaaS',alt:'Bloom on a phone, with its planner and focus timer',before:'Tasks, habits and focus lived in separate tools.',after:'**One calm planner** for routines, goals, money and memories. MVP in development.'},
};

export type Snap={caption:string}&({kind:'img';src:string;alt:string;face?:boolean}|{kind:'ride';screen:RideScreen}|{kind:'figure';value:string;note:string;tint:string});
type Job={slug:Slug;company:string;sector:string;role:string;date:string;points:string[];tags:string[];note:[string,string[]];snaps:Snap[]};
export const experience:Job[]=[
  {slug:'chalak-ride',company:'Chalak Ride',sector:'Mobility',role:'Founder’s Office — Product Strategy & Operations',date:'Jul 2026 – Present',points:['Turn founders’ priorities into **product requirements**, including PIN-based rides and live tracking','Did **competitor analysis** on Rapido, Ola and Uber, from city coverage to driver commission','Worked on **market entry**, from personas to campaigns at stations and bus stops','Built the **driver pipeline** with field executives: 2,200 applied, 1,800 onboarded','Designed a **commission model of about 11%**, against 20–24% on larger platforms','Support operations in **3 districts**, with expansion work towards Varanasi and Patna','Working on the **pitch deck and investor outreach** for the raise'],tags:['Full-time','Strategy','Competitor analysis','Operations','Go to market','Fundraising'],note:['On my list:',['One plan, every team','Fair pay for drivers','Call riders, then fix it','Next district, please']],snaps:[{kind:'ride',screen:'book',caption:'Fare first'},{kind:'ride',screen:'pin',caption:'PIN, then go'},{kind:'figure',value:'1,800',note:'drivers onboarded',tint:'yellow',caption:'Built on the ground ♡'},{kind:'figure',value:'160+',note:'ride requests a day',tint:'blue',caption:'Every single day'}]},
  {slug:'masters-union',company:'Masters’ Union',sector:'EdTech',role:'Consultant',date:'Nov 2025 – Dec 2025',points:['Worked on **eBAP**, its business acceleration program, understanding owners’ problems and KPIs','Generated **₹85 lakh in two months** through consultative sales','Did **competitor analysis** of similar programmes to find what set ours apart','Worked with owners of businesses at **₹50 crore to ₹200 crore or more** in turnover','Built a **funnel dashboard** and reviewed it with senior leaders to guide marketing spend'],tags:['Revenue','Pitching','Competitor analysis','Funnel analytics'],note:['Before a pitch:',['Know their business','Fit, then features','Why now?','Listen to the no']],snaps:[{kind:'figure',value:'₹85 lakh',note:'in two months',tint:'peach',caption:'Good conversations'},{kind:'img',src:'/photos/blazer.webp',alt:'Prachi smiling in a black blazer',face:true,caption:'Pitch ready ♡'},{kind:'figure',value:'Source',note:'then stage, then reason',tint:'pink',caption:'Find the leak'},{kind:'figure',value:'1',note:'funnel dashboard',tint:'blue',caption:'For the leaders'}]},
  {slug:'leverage-edu',company:'Leverage Edu',sector:'EdTech',role:'Consultant',date:'Feb 2025 – Jun 2025',points:['Helped lift Fly conversion **from 28% to 57%** through referrals and existing students','Audited lead sources and built **dashboards** across partners, referrals and internal leads'],tags:['Partnerships','Conversion','Analytics'],note:['What worked:',['Existing students first','Ask for referrals','Audit every source','Stay after the sale']],snaps:[{kind:'figure',value:'28%',note:'before',tint:'pink',caption:'Where we started'},{kind:'figure',value:'57%',note:'after',tint:'green',caption:'Where we got ♡'},{kind:'figure',value:'1st',note:'by revenue share',tint:'yellow',caption:'For one quarter'},{kind:'figure',value:'3',note:'lead sources compared',tint:'blue',caption:'One dashboard'}]},
];

// What a Founder's Office covers, each with the work that backs it up. Only add proof that is true.
export type Vertical={slug:Slug;title:string;figure:string;unit:string;text:string;where:string;tint:string};
export const verticals:Vertical[]=[
  {slug:'chalak-ride',title:'Business Strategy',figure:'2 markets',unit:'found and entered',text:'Found a gap in test prep and built AthenaPrep for it. Did competitor analysis at Chalak Ride and Masters’ Union.',where:'AthenaPrep, Chalak Ride, Masters’ Union',tint:'blue'},
  {slug:'chalak-ride',title:'Business Operations',figure:'1,800',unit:'drivers onboarded',text:'Hired field executives and built the path from a driver’s application to their first ride.',where:'Chalak Ride, AthenaPrep',tint:'yellow'},
  {slug:'athenaprep',title:'Product & Innovation',figure:'40+',unit:'features per product, on average',text:'I start by understanding who the user is, then plan the features around what they need.',where:'All four products',tint:'green'},
  {slug:'athenaprep',title:'Growth & Revenue',figure:'3,000+',unit:'users, with ₹0 on ads',text:'Organic growth at AthenaPrep, and ₹85 lakh generated in two months at Masters’ Union.',where:'AthenaPrep, Masters’ Union',tint:'peach'},
  {slug:'athenaprep',title:'Finance',figure:'Day 1',unit:'break-even',text:'Set prices and mentor commission, and tracked revenue and expenses at AthenaPrep. Worked on driver commission at Chalak Ride.',where:'AthenaPrep, Chalak Ride',tint:'yellow'},
  {slug:'chalak-ride',title:'Fundraising & Investor Relations',figure:'In progress',unit:'Chalak Ride’s raise',text:'Working on Chalak Ride’s pitch deck and investor outreach. Campus Fund reached out to us for AthenaPrep.',where:'Chalak Ride, AthenaPrep',tint:'lilac'},
  {slug:'chalak-ride',title:'Cross-functional Programs',figure:'1 plan',unit:'for every team',text:'Keep founders, product, development and field teams moving together, and led an intern team of my own.',where:'Chalak Ride, AthenaPrep',tint:'blue'},
  {slug:'athenaprep',title:'AI & Business Transformation',figure:'AI + bots',unit:'for checking leads',text:'Set up AI calls and WhatsApp bots, and built small tools, to verify leads that were checked by hand.',where:'AthenaPrep',tint:'pink'},
];

// Organisation awards and personal invitations stay separate.
export const recognition:{title:string;tint:string;items:[string,string][]}[]=[
  {title:'For Chalak Ride',tint:'yellow',items:[['District level','Recognised by the District Magistrate, within about six months of launch.'],['State level','Recognised at the state level in the same period.']]},
  {title:'Invited to speak',tint:'pink',items:[['MSME Ministry event','Delegate speaker on Women’s Entrepreneurship Day, New Delhi, November 2026.'],['University','Spoke to students about careers and entrepreneurship.'],['IAS and IRS officers','Exchanged ideas with senior officers serving in the Secretariat.']]},
  {title:'Leading people',tint:'blue',items:[['Interns','Recruited and trained college students, many in their first professional role.'],['Career portal','Built to run hiring. It has received 2,000+ applications.']]},
];

export type Metric={id:string;title:string;text:string;tags:string[];visual:{kind:'bars';rows:[string,number,string][];max:number}|{kind:'number';value:string;note:string;tint:string}|{kind:'dots';count:number;note:string}};
export const metrics:Metric[][]=[
  [
    {id:'fly',title:'More enquiries became students',text:'Fly conversion, helped by referrals and existing students.',tags:['Leverage Edu','Conversion'],visual:{kind:'bars',max:60,rows:[['Before',28,'28%'],['After',57,'57%']]}},
    {id:'users',title:'Students on AthenaPrep',text:'Registered on AthenaPrep within six months.',tags:['AthenaPrep','Growth'],visual:{kind:'number',value:'3,000+',note:'registered users',tint:'blue'}},
    {id:'requests',title:'Daily ride requests',text:'Requests on the platform I help run, across 3 districts.',tags:['Chalak Ride','Operations'],visual:{kind:'number',value:'160+',note:'ride requests a day',tint:'yellow'}},
  ],
  [
    {id:'sales',title:'Revenue in two months',text:'Generated by qualifying prospects and selling consultatively.',tags:['Masters’ Union','Sales'],visual:{kind:'number',value:'₹85 lakh',note:'in two months',tint:'peach'}},
    {id:'drivers',title:'Drivers on the platform',text:'Applications, and the drivers who were onboarded.',tags:['Chalak Ride','Operations'],visual:{kind:'bars',max:2300,rows:[['Applied',2200,'2,200'],['Onboarded',1800,'1,800']]}},
    {id:'revenue',title:'A product people pay for',text:'AthenaPrep crossed break-even on launch day.',tags:['AthenaPrep','Revenue'],visual:{kind:'number',value:'100+',note:'paying customers',tint:'pink'}},
  ],
  [
    {id:'features',title:'Features students can use',text:'From question banks and mocks to analysis and mentorship.',tags:['AthenaPrep','Product'],visual:{kind:'dots',count:40,note:'40+ features shipped'}},
    {id:'reach',title:'Reach without paid ads',text:'AthenaPrep has spent ₹0 on paid advertising.',tags:['AthenaPrep','GTM'],visual:{kind:'number',value:'25K',note:'LinkedIn impressions',tint:'green'}},
    {id:'commission',title:'A fairer cut for drivers',text:'The commission model I designed, next to larger platforms. Rates are approximate.',tags:['Chalak Ride','Pricing'],visual:{kind:'bars',max:26,rows:[['Larger apps',24,'20–24%'],['Chalak',11,'~11%']]}},
  ],
];

// Official logos, from the iconify "logos" and "vscode-icons" sets and simple-icons. SQL has no logo of its own, so it uses PostgreSQL’s, the database behind Supabase.
export const tools:[string,string][]=[['Excel','excel'],['SQL','sql'],['Zoho CRM','crm'],['Analytics','analytics'],['Claude','claude'],['ChatGPT','chatgpt'],['Notion','notion'],['Figma','figma'],['Brevo','brevo'],['Razorpay','razorpay'],['Supabase','supabase'],['Next.js','nextjs'],['TypeScript','typescript'],['CSS','css'],['Vercel','vercel']];

export const questions:[string,string][]=[
  ['Where are you based, and are you open to relocating?','I’m based in Gurugram, and **yes, I’m ready to relocate anywhere**. I’m fine with both **hybrid and on-site** work.'],
  ['What kind of work do you want to do next?','A **Founder’s Office role**, or a Chief of Staff, product, strategy, growth or operations role close to the founders. I want to own a problem from start to finish. I like it when my week has a bit of everything: product, strategy, growth and operations.'],
  ['How do you work, and what tools do you use?','I first try to understand the problem and what we want to improve. Then I build a small version, see how people use it and keep fixing it. I use **Claude and ChatGPT** to move faster, **Notion and Excel** to plan and track, **SQL and Google Analytics** to check what’s working, and **Figma, Next.js, Supabase and Vercel** to build. If a task keeps repeating, I automate it.'],
];

// Add a photo by putting it in public/photos and setting its path here, e.g. photography:'/photos/sky.webp'
export const photos:Record<'photography'|'badminton'|'travel'|'design'|'stories',string|undefined>={photography:'/photos/fort.webp',badminton:'/photos/badminton.webp',travel:'/photos/window-seat.webp',design:undefined,stories:undefined};

export type Suit='work'|'bold'|'wild'|'off'|'ai'|'game';
export type Card={rank:string;suit:Suit;title:string;note?:string;action?:'email'|'note';game?:{options:string[];answer:number;reply:string}};
export const suits:Record<Suit,{label:string;color:string;tint:string}>={
  work:{label:'Work',color:'#2b4c9b',tint:'#e8eefa'},bold:{label:'Bold take',color:'#c8372d',tint:'#fbeae8'},wild:{label:'Wild',color:'#1c1c1c',tint:'#f2f2f0'},off:{label:'Off work',color:'#237a51',tint:'#e6f4ec'},ai:{label:'AI',color:'#b83d69',tint:'#fbe9f0'},game:{label:'Game',color:'#8a6a00',tint:'#fff6d6'},
};
export const cards:Card[]=[
  {rank:'A',suit:'work',title:'Preparing should be the hard part. Finding resources shouldn’t.',note:'AthenaPrep · 3,000+ registered users'},
  {rank:'K',suit:'work',title:'The best price should take one search.',note:'KartCompare · an independent project, in beta'},
  {rank:'Q',suit:'work',title:'A planner should calm you down.',note:'Bloom · routines, goals and memories together'},
  {rank:'J',suit:'work',title:'Know the fare before the ride.',note:'Chalak Ride · clear fares, live tracking and PIN verification'},
  {rank:'4',suit:'bold',title:'Launching is easy. The first real users are the hard part.'},
  {rank:'6',suit:'bold',title:'If nobody owns the problem, it isn’t a priority yet.'},
  {rank:'3',suit:'off',title:'Off the clock: photos, badminton and the next trip.',note:'Switch to “Off work” up top to see that side.'},
  {rank:'5',suit:'off',title:'You found a quiet corner of the internet.',note:'Stay a minute. The to-do list can wait.'},
  {rank:'10',suit:'ai',title:'If I do it twice, I try to automate it.',note:'At AthenaPrep, AI calls and WhatsApp bots check our leads.'},
  {rank:'7',suit:'game',title:'Where did AthenaPrep find its first users?',game:{options:['Paid ads','Communities','Cold calls'],answer:1,reply:'Yes. Reddit, Discord, WhatsApp and Telegram.'}},
  {rank:'8',suit:'game',title:'Fly conversion went from 28% to…',game:{options:['41%','57%','72%'],answer:1,reply:'57%. Referrals did a lot of the work.'}},
  {rank:'★',suit:'wild',title:'What’s the one problem your team keeps postponing?',note:'Tell me about it. I like those.',action:'email'},
  {rank:'★',suit:'wild',title:'Got a thought about this page?',note:'Good, bad or funny.',action:'note'},
];
