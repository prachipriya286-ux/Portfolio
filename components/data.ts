export const EMAIL='prachipriya286@gmail.com';
export const PHONE='8797441484';
export const LINKEDIN='https://www.linkedin.com/in/prachi-priya-jha';
export const RESUME='/resume/Prachi_Priya_Resume.pdf';

export type Project={id:'athena'|'kart'|'bloom';name:string;tags:string[];stage:string;url:string;alt:string;before:string;after:string;detail:string;features:string[];impact:string};
// **double asterisks** mark bold text.
export const projects:Record<Project['id'],Project>={
  athena:{id:'athena',name:'AthenaPrep',tags:['EdTech','Founder'],stage:'Live',url:'https://www.athenaprep.in/',alt:'AthenaPrep home page, a CAT self-preparation system',before:'Exam preparation meant scattered tools, resources and guidance.',after:'One connected place to learn, practise and improve, now with **11,000 registered users** and **₹7.6 lakh** in revenue.',detail:'I built AthenaPrep around a simple idea: learners should spend their energy preparing, not finding the next resource. The product brings learning, practice, analytics, AI-assisted doubt-solving and real mentors into one experience.',features:['Unified preparation journey','Organic acquisition and growth','AI support and human mentorship','Remote team coordination'],impact:'11,000 registered users · 800 MAU · ₹7.6 lakh revenue (October 2026)'},
  kart:{id:'kart',name:'KartCompare',tags:['Commerce','Product strategy'],stage:'MVP / beta',url:'https://kartcompare.in/',alt:'KartCompare electronics page with search, the stores it compares and top savings',before:'Comparing prices and stock meant switching between one shopping site after another.',after:'**One search across 9 categories** compares offers and points to the lowest-priced option in stock.',detail:'KartCompare addresses the effort of manually comparing prices, stock and offers across retailers. The core product prioritises reliable product matching and useful comparisons. The planned commercial model is affiliate revenue.',features:['Price, rating and stock comparison','A clear route to retailer checkout','Reliable data before savings claims','Purchase-intent validation'],impact:'9 categories · Free for shoppers · Affiliate-led model'},
  bloom:{id:'bloom',name:'Bloom',tags:['Productivity','Product'],stage:'MVP',url:'https://getbloom.space/',alt:'Bloom on a phone, with its planner and focus timer',before:'Tasks, habits and focus lived in separate tools.',after:'**One calm planner** for priorities, focus sessions and reflection.',detail:'Bloom is a productivity product designed to make planning feel calm, personal and doable. The focus is a useful daily loop: choose priorities, make time, reflect and begin again.',features:['Daily, weekly and monthly plans','Focus timers and habit tracking','Journaling and reflection','A simple core experience before expansion'],impact:'Daily, weekly and monthly planning · Focus · Habits'},
};

export const experience=[
  {company:'Chalak Ride',role:'Founder’s Office, Product, Strategy & Operations',date:'Jul 2026 – Present',points:['Align **founders, design and engineering** on priorities, timelines and delivery','Designed a **commission model averaging 11%**, against a competitor average of 24%','Support hiring, branding and operations in **3 of 5 target districts**, with 160+ daily ride requests','Turn fare transparency, live tracking and PIN verification into **product requirements**'],tags:['Strategy','Operations','Program management']},
  {company:'AthenaPrep',role:'Founder',date:'Apr 2026 – Present',points:['Took a test preparation platform from **problem discovery to launch**, using AI tools to build it','Reached **1 lakh unique Instagram accounts** organically','Automated lead verification, **cutting its cost by 65%** and saving 40 hours a week'],tags:['0 → 1','GTM','AI automation']},
  {company:'Masters’ Union',role:'Consultant',date:'Nov 2025 – Dec 2025',points:['Generated **₹85 lakh in two months** through consultative sales','Pitched owners of **₹50–200 crore ventures** around their growth and cost priorities','Built a **funnel dashboard** and reviewed it with senior leaders to guide marketing spend'],tags:['Revenue','Pitching','Funnel analytics']},
  {company:'Leverage Edu',role:'Consultant',date:'Feb 2025 – Jun 2025',points:['Helped lift Fly conversion **from 28% to 57%** through referrals and existing students','Audited lead sources and built **dashboards** across partners, referrals and internal leads'],tags:['Partnerships','Conversion','Analytics']},
];

// What a Founder's Office covers, each with the work that backs it up. Only add proof that is true.
export type Vertical={title:string;figure:string;unit:string;text:string;where:string;tint:string};
export const verticals:Vertical[]=[
  {title:'Business Strategy',figure:'11%',unit:'average commission',text:'Designed a pricing model for drivers that sits well below the 24% competitor average.',where:'Chalak Ride',tint:'blue'},
  {title:'Business Operations',figure:'3 of 5',unit:'target districts',text:'Support hiring, branding and daily operations, with 400 verified drivers on the platform.',where:'Chalak Ride',tint:'yellow'},
  {title:'Program Management',figure:'3 teams',unit:'one plan',text:'Keep founders, design and engineering aligned on priorities, timelines and delivery.',where:'Chalak Ride',tint:'lilac'},
  {title:'Growth & Revenue',figure:'₹85 lakh',unit:'in two months',text:'Consultative sales at Masters’ Union, after helping lift Fly conversion from 28% to 57%.',where:'Masters’ Union, Leverage Edu',tint:'peach'},
  {title:'Product & Innovation',figure:'0 → 11,000',unit:'registered users',text:'Found the gap, built the platform with AI tools and took it to market as the founder.',where:'AthenaPrep',tint:'green'},
  {title:'AI & Automation',figure:'65%',unit:'lower cost',text:'AI calls, WhatsApp bots and small tools now verify leads, saving 40 hours every week.',where:'AthenaPrep',tint:'pink'},
  {title:'Finance & Business Admin',figure:'2',unit:'dashboards built',text:'One tracks revenue by lead source. The other shows where the funnel leaks, to guide marketing spend.',where:'Leverage Edu, Masters’ Union',tint:'yellow'},
  {title:'Pitching & Stakeholders',figure:'₹50–200 cr',unit:'ventures pitched to',text:'Tailored pitches for business owners, and joined MSME Ministry discussions as an invited delegate.',where:'Masters’ Union, MSME Ministry',tint:'blue'},
];

export type Metric={id:string;title:string;text:string;tags:string[];visual:{kind:'bars';rows:[string,number,string][];max:number}|{kind:'number';value:string;note:string;tint:string}|{kind:'dots';count:number;note:string}};
export const metrics:Metric[][]=[
  [
    {id:'fly',title:'More enquiries became students',text:'Fly conversion, helped by referrals and existing students.',tags:['Leverage Edu','Conversion'],visual:{kind:'bars',max:60,rows:[['Before',28,'28%'],['After',57,'57%']]}},
    {id:'users',title:'From zero to first users',text:'Registered on AthenaPrep, as of October 2026.',tags:['AthenaPrep','Growth'],visual:{kind:'number',value:'11,000',note:'registered users',tint:'blue'}},
    {id:'requests',title:'Rides people ask for daily',text:'Requests on the platform I help run, across 3 districts.',tags:['Chalak Ride','Operations'],visual:{kind:'number',value:'160+',note:'ride requests a day',tint:'yellow'}},
  ],
  [
    {id:'sales',title:'Two months of good conversations',text:'Generated by qualifying prospects and selling consultatively.',tags:['Masters’ Union','Sales'],visual:{kind:'number',value:'₹85 lakh',note:'in two months',tint:'peach'}},
    {id:'cost',title:'Checking a lead got cheaper',text:'AI voice calls, WhatsApp bots and small tools I built.',tags:['AthenaPrep','AI automation'],visual:{kind:'bars',max:100,rows:[['Manual',100,'100%'],['Automated',35,'35%']]}},
    {id:'revenue',title:'A product people pay for',text:'AthenaPrep revenue, as of October 2026.',tags:['AthenaPrep','Revenue'],visual:{kind:'number',value:'₹7.6 lakh',note:'in revenue',tint:'pink'}},
  ],
  [
    {id:'hours',title:'A whole work week back, weekly',text:'Manual hours saved by automating lead verification.',tags:['AthenaPrep','Operations'],visual:{kind:'dots',count:40,note:'40 hours, every week'}},
    {id:'reach',title:'Reach without an ad budget',text:'Unique Instagram accounts reached organically.',tags:['AthenaPrep','GTM'],visual:{kind:'number',value:'1 lakh',note:'accounts reached',tint:'green'}},
    {id:'commission',title:'A fairer cut for drivers',text:'The commission model I designed, next to the competitor average.',tags:['Chalak Ride','Pricing'],visual:{kind:'bars',max:26,rows:[['Average',24,'24%'],['Chalak',11,'11%']]}},
  ],
];

export const tools:[string,string][]=[['SQL','sql.png'],['Advanced Excel','excel.png'],['ChatGPT','gpt.png'],['Lovable','lovable.svg'],['Figma','figma.svg'],['Claude','claude.png'],['Notion','notion.png']];

// Add a photo by putting it in public/photos and setting its path here, e.g. photography:'/photos/sky.webp'
export const photos:Record<'photography'|'badminton'|'travel'|'design'|'stories',string|undefined>={photography:undefined,badminton:'/photos/badminton.webp',travel:undefined,design:undefined,stories:undefined};

export type Suit='work'|'bold'|'wild'|'off'|'ai'|'game';
export type Card={rank:string;suit:Suit;title:string;note?:string;action?:'email'|'note';game?:{options:string[];answer:number;reply:string}};
export const suits:Record<Suit,{label:string;color:string;tint:string}>={
  work:{label:'Work',color:'#2b4c9b',tint:'#e8eefa'},bold:{label:'Bold take',color:'#c8372d',tint:'#fbeae8'},wild:{label:'Wild',color:'#1c1c1c',tint:'#f2f2f0'},off:{label:'Off work',color:'#237a51',tint:'#e6f4ec'},ai:{label:'AI',color:'#b83d69',tint:'#fbe9f0'},game:{label:'Game',color:'#8a6a00',tint:'#fff6d6'},
};
export const cards:Card[]=[
  {rank:'A',suit:'work',title:'Preparing should be the hard part. Finding resources shouldn’t.',note:'AthenaPrep · 11,000 registered users'},
  {rank:'K',suit:'work',title:'The best price should take one search.',note:'KartCompare · offers and stock across 9 categories'},
  {rank:'Q',suit:'work',title:'A planner should calm you down.',note:'Bloom · priorities, focus and reflection together'},
  {rank:'J',suit:'work',title:'Know the fare before the ride.',note:'Chalak Ride · clear fares, live tracking and PIN verification'},
  {rank:'4',suit:'bold',title:'Launching is easy. The first real users are the hard part.'},
  {rank:'6',suit:'bold',title:'If nobody owns the problem, it isn’t a priority yet.'},
  {rank:'3',suit:'off',title:'Off the clock: photos, badminton and the next trip.',note:'Switch to “Off work” up top to see that side.'},
  {rank:'5',suit:'off',title:'You found a quiet corner of the internet.',note:'Stay a minute. The to-do list can wait.'},
  {rank:'10',suit:'ai',title:'AI does the repeating. I do the deciding.',note:'Voice calls, WhatsApp bots and small tools cut lead verification cost by 65%.'},
  {rank:'7',suit:'game',title:'What did I study?',game:{options:['Design','Farming','Finance'],answer:1,reply:'Yes, agriculture. Then I built products.'}},
  {rank:'8',suit:'game',title:'Fly conversion went from 28% to…',game:{options:['41%','57%','72%'],answer:1,reply:'57%. Referrals did a lot of the work.'}},
  {rank:'★',suit:'wild',title:'What’s the one problem your team keeps postponing?',note:'Tell me about it. I like those.',action:'email'},
  {rank:'★',suit:'wild',title:'Got a thought about this page?',note:'Good, bad or funny.',action:'note'},
];
