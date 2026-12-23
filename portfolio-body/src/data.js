// Every fact and every shared word on the page, in one place.
//
// WHERE EACH FACT COMES FROM
//   site = the live page (../index.html), fde / ai = the two PDFs in ../resume, repo = the public README of Multi-Modal-RAG
//   UtilPulse    99.95% uptime, about 100 people, about 27,000 screenshots a day, 15 managers: site, fde, ai
//                tunnel test, time complaint, rules, script clicks, mouse movement off, levels of rules: site
//                v1 in June 2026: ai. Onboarding guides by role: fde
//   MeetingIQ    90+ meetings, about 450 emails, about 2 minutes after a 1-hour call, four layers in order, two email routes,
//                signed desktop app, unread Teams transcripts, admin view: site, fde, ai
//   CRM          two sessions before building, side by side test, cost sheet in pre-production, chose Frappe, handed over: site, fde
//   UtilDraw     three versions with a score, 4+ years of Lucidchart, heavy charts, redraw fix: site. 1,500+ charts: fde, ai
//   DevHack      500+ asked, 60+ signed and most of them by me, 3,500+ in 2025, about 95% from outside, two of three winners,
//                200+ on site, Red Bull and Monster: site, fde. 2,000+ in 2024, INR 50 lakh+ (10 lakh of it cash): fde
//   SIH 2024     500+ proposals, 5 teams for our problem, 36 hours, 22 categories, 10 policies, Coimbatore, the judge: site, fde, ai
//   Smart Agro   national win, 2023: fde, ai (nothing more is known, so nothing more is said)
//   Speaking     Microsoft Season of AI, twice: fde, ai
//   RAG          text, tables and figures, shows its sources, rules when the quota runs out: repo
//   L&T Finance  five developers, about five documents per application, a score per field, early stage: fde, ai
//   BRD pipeline about 60% built by me: fde, ai. Lead tool: ai
//   Study        B.Tech Computer Science (AI and ML), Dayananda Sagar University, 2026: fde, ai
//   Open to      forward deployed and applied AI roles: site
//   NOT in any source, so never used here: freelance, languages spoken, conferences, "about 50 closed by me".
//
// All text goes in with innerHTML or textContent as it is. There is no markup in it.

window.WORK=[
 {id:'utilpulse',n:'UtilPulse',k:'Workforce platform',tag:'In daily use',sky:'day',cover:'utilpulse',
  one:'A live view of how the workday actually goes. Built from zero by a team of two.',
  f:[['99.95%','uptime'],['about 100','people use it every day'],['about 27,000','screenshots a day']],
  p:[['The problem','Managers wanted to see how the workday actually goes: a live screen on demand, screenshots at intervals they choose, and a real-time feed of the apps and sites in use.'],
     ['Before saying yes','Streaming live screens was the riskiest part, so we tested it first. No cloud, no rented servers, just a local tunnel streaming one laptop’s screen to another. Once that worked, we committed.'],
     ['What broke','The first complaint, from employees and managers alike, was that time was counted wrong. Productive and unproductive time didn’t match reality.'],
     ['The fix','Idle now means a real person stopped. Only real keyboard and mouse input counts, and scripts faking clicks are ignored. The most specific rule wins: app, then website, then keyword. So Chrome can be work while YouTube isn’t, but a YouTube video about Salesforce is.'],
     ['Today','In daily use at Utilitarian Labs, with daily reports going out to 15 managers. I also wrote the onboarding guides, a separate one for each kind of user.']]},
 {id:'meetingiq',n:'MeetingIQ',k:'Meeting intelligence',tag:'In use',sky:'white',cover:'meetingiq',
  one:'Everyone in the meeting gets their own summary and their own tasks, about two minutes after an hour-long call.',
  f:[['90+','meetings so far'],['about 450','personal emails sent'],['4','ways to transcribe, tried in order']],
  p:[['The problem','We already had good Teams transcripts for every meeting. Nobody used them. People paid for separate note-taking tools instead.'],
     ['What I built','A signed desktop app that turns every meeting into personal minutes for each attendee, with their own tasks, sent straight to their inbox.'],
     ['What broke','Minutes kept going missing. Each time one did, we found the cause and added a backup, until there were four layers.'],
     ['The fix','A Teams meeting uses the Teams transcript. Otherwise Parakeet runs on the person’s own laptop, so the audio never leaves it. If that fails, Deepgram takes over. The last resort is Whisper. Email has a backup route of its own.'],
     ['Today','Every backup exists because something once broke. That’s why the minutes arrive now.']]},
 {id:'crm',n:'Real estate CRM',k:'Client build, name withheld',tag:'Client project',sky:'gold',cover:'crm',
  one:'Could Frappe replace Salesforce for a real estate company? I built the answer side by side.',
  f:[['2','sessions with their team before building'],['1','side by side test against Salesforce'],['Frappe','is what the client chose']],
  p:[['The question','A real estate client was paying heavy Salesforce licence fees and wanted to know whether Frappe could do the same job.'],
     ['How I answered it','I sat with their team to understand how their consultants actually pitch homes to buyers, then rebuilt that screen in Frappe as a side by side test. Click a building, pick a floor, see every unit.'],
     ['The cost sheet','The base every price is built on: taxes, loan type, cash and digital payments, extra charges and fees, worked out per transaction.'],
     ['The result','It matched the Salesforce screens and went further, cleaner and more interactive. The cost sheet reached pre-production. The client went ahead with Frappe.'],
     ['Then','I handed the project over to a teammate as it moved forward.']]},
 {id:'utildraw',n:'UtilDraw',k:'AI diagramming',tag:'Solo build',sky:'dawn',cover:'utildraw',
  one:'Describe a flowchart by text, image or voice. Get three versions, each with a confidence score, and pick one.',
  f:[['3','versions for every prompt'],['1,500+','of our own past charts as reference'],['1','person building it']],
  p:[['The problem','The team had 4+ years of flowcharts in Lucidchart. Making new ones by hand was slow, and Lucid’s own AI produced shallow, generic charts.'],
     ['What I built','Describe a chart and get three versions, each with a confidence score. Hover to preview one, pick it, then ask the AI to change a single block or the whole chart. It works from 1,500+ of the team’s own charts.'],
     ['What broke','All the old Lucid data had to be cleaned before the AI could use it as a reference. Then big diagrams got slow, because I hadn’t planned for heavy charts from day one.'],
     ['The fix','Stop redrawing the whole canvas. Only the part of the diagram on screen stays active, and only the blocks someone is moving or editing get redrawn.'],
     ['Today','Dense charts feel as smooth as they did in Lucidchart. It was my first project at Utilitarian Labs.']]},
 {id:'devhack',n:'DevHack',k:'Co-founder, lead host of 2.0',tag:'2024 and 2025',sky:'dusk',cover:'devhack',
  one:'Our college had no real hackathon. So three of us built one: 36 hours, from zero.',
  f:[['500+','companies asked'],['60+','partners signed, most of them by me'],['3,500+','registrations in 2025']],
  p:[['The gap','Our college had ideathons and half-day events, but no real hackathon. So three of us built one: the college’s first 36-hour hackathon.'],
     ['Starting from zero','No templates, no contacts, no idea what a sponsor deck even looked like. We learned sponsor tiers from Major League Hacking’s public templates, then went hunting. Every email was written for that one company.'],
     ['What worked','Each yes became the pitch for the next. Edition 1 drew 2,000+ registrations, which brought Major League Hacking on board as a partner for 2.0. Their name brought in a title sponsor, and the title sponsor brought in the rest.'],
     ['What it added up to','60+ sponsors and partners across both editions, INR 50 lakh+ in prizes and credits, and 3,500+ registrations in 2025. I ran most of the outreach and closed most of the partners myself.'],
     ['Kept it fair','About 95% of teams came from outside our college, and so did two of our three winners.'],
     ['On the day','200+ people on site each edition, with Red Bull and Monster keeping the night running.']]},
 {id:'sih',n:'Smart India Hackathon',k:'Grand Finale winner, 2024',tag:'I led the AI work',sky:'night',cover:'sih',
  one:'Joined as a last-minute substitute, led the AI work, and won the Grand Finale out of 500+ proposals.',
  f:[['500+','proposals nationwide'],['5','finalists for our problem'],['36','hours of finale']],
  p:[['I wasn’t supposed to be there','A teammate fell ill and I got pulled in. Two months of late nights in the college labs later, we were one of 5 teams picked for our problem statement, headed to the national finale in Coimbatore.'],
     ['The brief','Hospitals counted diseases by hand, and the numbers crawled up from hospital to state to national level. Make it faster, and make it useful for policy.'],
     ['What we built','OCR that turns paper registers into data in one scan, disease tracking across 22 categories, and my part: a RAG model over government health policies. It found the gaps and proposed 10 new policies, each with a budget and an expected impact.'],
     ['The moment','A judge suggested a medical-specific model. I didn’t swap it in or argue. I said we’d check and come back. It turned out the model was trained for research, not disease classification, and we showed him the token costs to back that up.'],
     ['The ending','We won. Midway through judging, one judge joked that we could relax, because we’d already built everything.']]},
 {id:'rag',n:'Multi-modal RAG',k:'Open source',tag:'On GitHub',sky:'white',cover:'rag',link:'https://github.com/retvq/Multi-Modal-RAG',
  one:'Ask a question across text, tables and figures, and get an answer that shows where it came from.',
  f:[['3','kinds of content: text, tables, figures'],['Every answer','shows the passages it used'],['No quota?','Rules take over from the model']],
  p:[['The idea','Most document chat reads the paragraphs and ignores the rest. This one pulls the text, the tables and the figures out of a PDF and answers from all three.'],
     ['How it answers','It finds the closest passages, answers from them, and shows you what it used, so you can check.'],
     ['When the model is gone','If the language model runs out of quota, it falls back to rule-based answers instead of an error page.']]}
];

// The four lessons as facts. Bodies use their own telling: COPY.<body>.how
window.LESSONS=[
 ['The requirement call is the first commit.','I’d rather spend an hour with the client than a week building the wrong thing. The real estate CRM took its shape from two sessions with the people who’d use it.'],
 ['Prove the hardest part before you promise anything.','Before committing to UtilPulse, we streamed one laptop’s screen to another over a local tunnel. No cloud, no servers. Once that worked, we said yes.'],
 ['Every backup exists because something once broke.','MeetingIQ has four transcription layers and two ways to send email. Each one is there so a meeting never loses its minutes.'],
 ['Ship small, ship often.','You see working software within days, not a slide deck after weeks.']
];

window.ME={n:'Ritvik Vasundh',mail:'ritvik2403@gmail.com',li:'https://linkedin.com/in/ritvikvasundh',gh:'https://github.com/retvq',
 base:'Bengaluru',open:'Open to forward deployed and applied AI roles',
 study:'B.Tech in Computer Science (AI and ML), Dayananda Sagar University, 2026',
 about:['I like starting where the problem is messy: sit with the people who’ll use the thing, find what’s actually slow or broken, then build the working version end to end.','At Utilitarian Labs I built UtilPulse and MeetingIQ from scratch as one of two core developers, and right now I’m working on-site at L&T Finance. I’ve won two national-level hackathons, including Smart India Hackathon 2024.'],
 can:['RAG and retrieval','Speech pipelines','Full-stack platforms','Fallback-first design','Client discovery','AI agents and tool calling'],
 cv:[['FDE version','https://retvq.github.io/Portfolio/resume/Ritvik_Vasundh_FDE.pdf'],['AI engineer version','https://retvq.github.io/Portfolio/resume/Ritvik_Vasundh_AI_Engineer.pdf']]};

// Present work
window.NOW={
 role:'AI developer',at:'Utilitarian Labs',since:'February 2026',fulltime:'April 2026',site:'L&T Finance',
 what:'AI-assisted checking of loan documents',
 mine:'The part that compares each field across the documents and gives it a confidence score',
 stage:'Early stage',
 f:[['5','developers on the team'],['about 5','documents compared per application']],
 also:[['Requirements writer','Drafts requirement documents, scopes of work and proposals from client conversations. I built about 60% of it before the team moved on to another project.'],
       ['Lead finder','Looks for signs that Indian manufacturers are ready to buy a CRM. If one model fails, a second one takes over.'],
       ['Onboarding guides','Written for UtilPulse, one each for admins, team leads, clients and employees.']]
};

// Hackathons and community. id is there when the project has a story of its own
window.HACKS=[
 {id:'sih',n:'Smart India Hackathon',y:'2024',r:'Grand Finale winner',nat:1,f:[['500+','proposals nationwide'],['5','finalists for our problem'],['36','hours of finale'],['22','disease categories'],['10','new policies proposed']]},
 {id:'',n:'Smart Agro Hackathon',y:'2023',r:'Winner, national level',nat:1,f:[]},
 {id:'devhack',n:'DSU DevHack',y:'2024 and 2025',r:'Co-founder, lead host of 2.0',f:[['500+','companies asked'],['60+','sponsors and partners signed'],['2,000+','registrations in 2024'],['3,500+','registrations in 2025'],['200+','people on site, each edition'],['INR 50 lakh+','in prizes and credits']]},
 {id:'',n:'Microsoft Season of AI',y:'',r:'Speaker, twice',f:[]}
];

// THE DECK: one set of words for each body, none of it shared.
//   h      a heading as [plain part, script part]. The script part gets class "sc"
//   p      running text. A string, or an array of paragraphs
//   more   the button that opens the story sheet
//   items  arrays of [heading, text]
//   {n} {f} {flat} {k} are filled in by the page
window.COPY={};

// a: a walk past seven paintings. Voice: standing next to you, not talking too much.
COPY.a={
 open:{h:['Seven skies,','one window each'],p:'There’s something I built running in every window. Walk slowly. The clouds are in no rush either.'},
 more:'Read the story',
 projects:{
  utilpulse:{h:['A workday,','seen from above'],p:'UtilPulse shows a team how its day really went. Two of us built it from zero, and about 100 people have it open right through the working day.',
   hero:['99.95%','uptime'],small:[['about 27,000','screenshots a day'],['15','managers get a daily report']]},
  meetingiq:{h:['Everyone leaves with','their own minutes'],p:'MeetingIQ writes one summary per person, with that person’s tasks in it, and puts it in their inbox. No more scrolling through somebody else’s notes.',
   hero:['2 min','or so, after an hour-long call'],small:[['90+','meetings so far'],['about 450','personal emails']]},
  crm:{h:['A whole tower,','flat by flat'],p:'A property company asked if Frappe could do what they were paying Salesforce for. I rebuilt their sales screen so they could look at the two side by side.',
   hero:['2','sessions with their team before I built anything'],small:[['Frappe','is what they chose'],['Cost sheet','got as far as pre-production']]},
  utildraw:{h:['Say it once,','get three drawings'],p:'A sentence, a picture or a voice note goes in. UtilDraw gives you three flowcharts to choose between and admits how sure it is of each.',
   hero:['3','versions, every time'],small:[['1,500+','of our own old charts to learn the style from'],['1','developer, me']]},
  rag:{h:['A PDF that','answers back'],p:'Most document chat walks straight past the tables and figures. Mine reads them too, and shows you the passage behind every answer. The code is open.',
   hero:['3','kinds of content: text, tables, figures'],small:[['Sources','shown each time'],['No model?','Rules step in']]},
  devhack:{h:['A hackathon,','from a blank page'],p:'Our college had never held a 36-hour one. Three of us did something about that, and I spent most of it asking companies for help.',
   hero:['60+','of them said yes'],small:[['500+','companies asked'],['3,500+','registrations in 2025']]},
  sih:{h:['The night','we won'],p:'I joined because a teammate fell ill. Two months later I’d led the AI work and our team had won the Grand Finale of Smart India Hackathon 2024.',
   hero:['500+','proposals, one winner'],small:[['5','teams in the final for our problem'],['36','hours, start to finish']]}
 },
 who:{h:['The one','behind the windows'],p:'I’m Ritvik. I studied computer science at Dayananda Sagar University here in Bengaluru, and my favourite part of a project is the untidy beginning, when nobody has agreed yet on what’s actually wrong.'},
 now:{h:['What’s on the','easel today'],p:'Loan papers. I work at Utilitarian Labs, and they’ve placed me on-site at L&T Finance, where five of us are building a checker for loan documents. I wrote the part that compares each field across the papers and says how sure it is. It’s an early sketch.'},
 hacks:{h:['Then it','got dark'],p:'Two evenings worth hanging. One we organised, one we won.',
  items:[['Also won','Smart Agro Hackathon 2023, my first national win.'],['Also spoke','At Microsoft Season of AI, two times.']]},
 how:{h:['Four lines on','a big wall'],p:'All of them learned by getting it wrong first.',items:[
  ['Listen, then build.','Two sessions with a sales team gave that CRM its whole shape.'],
  ['Show it before you promise it.','Nobody was asked to leave Salesforce on my word. They saw both screens first.'],
  ['Keep a spare.','MeetingIQ can send its emails two ways. The second way has a history.'],
  ['Hang the small one first.','You get something to click within days. Slides can wait.']]},
 end:{h:['That was the','last painting'],p:'If one of them looked like your kind of problem, tell me which one.',mail:'Write to me',cv:['Resume for forward deployed roles','Resume for AI engineering roles']}
};

// b: one Monday, then the week. Voice: a day told in the present tense, by the clock.
COPY.b={
 open:{h:['It’s Monday,','6:55 am'],p:'Scroll, and the clock moves. I made up the hours. Everything that turns up in them is real, including the parts that broke.'},
 more:'How it got here',
 projects:{
  utilpulse:{day:'Monday',t:'9:00',ap:'am',h:['About a hundred','laptops open'],p:'UtilPulse starts its shift with them. We worried about the live screens. The complaints were about the clock.'},
  meetingiq:{day:'Monday',t:'11:30',ap:'am',h:['The long call','finally ends'],p:'By the time the kettle has boiled, everyone who was on it has their own summary and their own to-do list from MeetingIQ. Nobody had to take notes.'},
  crm:{day:'Monday',t:'2:15',ap:'pm',h:['A buyer asks about','flat 1402'],p:'Open the tower, tap floor 14. It’s free, and the price is worked out line by line before the buyer has finished asking. I rebuilt this in Frappe for a client on Salesforce. They moved to Frappe.'},
  utildraw:{day:'Monday',t:'4:45',ap:'pm',h:['“Can someone','draw that?”'],p:'Say it, type it, or hand over a picture. UtilDraw comes back with three flowcharts and a score for each, so the argument is over before five.'},
  rag:{day:'Monday',t:'8:30',ap:'pm',h:['Home, with','one more PDF'],p:'I’d rather ask it than read it. This is my open-source project: it goes through the text, the tables and the figures, and points at the bit it answered from.'},
  devhack:{day:'Saturday',t:'10:00',ap:'pm',h:['200 people and','a lot of Red Bull'],p:'This is DevHack. Our college had no 36-hour hackathon, so three of us started one. It took 500+ companies to get 60+ yeses, and I did most of the asking.'},
  sih:{day:'Sunday',t:'3:05',ap:'am',h:['Coimbatore,','wide awake'],p:'The finale of Smart India Hackathon 2024. I’m here because a teammate fell ill, and I’m running the AI side. When it’s over, one team out of 500+ proposals has won. It’s ours.'}
 },
 week:{h:['Now the','rest of the week'],p:'A demo only has to survive Monday.'},
 how:{h:['Four days,','four habits'],items:[
  ['Tuesday, I ask around','Before MeetingIQ, the company already had good Teams transcripts. They just sat there. More transcripts wouldn’t have helped anyone, and the only way to find that out was to ask.'],
  ['Wednesday, the scary part','UtilPulse needed live screens and we weren’t sure we could do them. So we sent one laptop’s screen to another through a local tunnel. It worked, and only then did we say yes.'],
  ['Thursday, something breaks','Some week it’s a transcript, some week it’s a model that has run out of quota. Whatever it was, it gets a stand-in, and the next time nobody notices.'],
  ['Friday, it goes out','It’s small and it works. People will find something wrong with it by next week, which is the point of sending it.']]},
 hacks:{h:['The weekend is for','staying up'],p:'Smart Agro Hackathon in 2023 was the first national one I won. The second one is a few hours further down.',talk:'On two calmer days I’ve been a speaker at Microsoft Season of AI.'},
 again:{day:'Monday',t:'7:00',ap:'am',h:['Monday again.','Still works.'],p:'The laptops open and the minutes go out. Nobody writes in to say so, which is how you know.'},
 who:{h:['Good morning,','I’m Ritvik'],p:'I build software for the days when nobody is watching it. It usually starts with me sitting beside someone while they do the job the slow way, and asking a lot of questions.'},
 now:{h:['Where I’ll be','by nine'],p:'On-site at L&T Finance, sent by Utilitarian Labs. We’re five developers working on loan papers. The same name or amount shows up in about five documents, and my code checks that they agree. It’s early, for the project as well.'},
 end:{h:['Before your','next meeting'],p:'Tell me what your Mondays keep tripping over. A few lines is plenty.',mail:'Send me an email',cv:['My resume, forward deployed','My resume, AI engineer']}
};

// c: the newspaper. Voice: a small paper that takes itself seriously. "He" in the news, "I" only in the opinion column.
COPY.c={
 mast:{name:'The Monday Paper',left:['Weather','Clear skies, as you’ll have noticed on the way down.'],right:['Price','Four minutes of your morning.'],
  strip:['Bengaluru edition','Everything in here happened. Sample data is marked.','Written by Ritvik Vasundh']},
 open:{h:['The Monday','Paper'],p:'All the software that’s fit to run.'},
 more:'The full story',
 projects:{
  utilpulse:{sec:'Front page',h:['Built by two,','running for a hundred'],deck:'UtilPulse shows a company how its workday goes. The first complaint was about the clock.',
   cap:'The team view. Names and numbers in the picture are samples.',
   p:['Managers at Utilitarian Labs wanted a live screen when they asked for one, and a record of the apps and sites in use. Two developers said they’d look into it, and tested the risky bit on two laptops first.',
      'The platform now takes about 27,000 screenshots a day and has held 99.95% uptime. Fifteen managers get a report from it every day.',
      'Staff and managers soon agreed on one thing: the hours were wrong. The paper explains below.']},
  meetingiq:{sec:'Office life',h:['Note-taker','no longer needed'],deck:'An hour of talking, two minutes of waiting.',cap:'MeetingIQ at work. The names are samples.',
   p:['MeetingIQ sends each person at a meeting their own minutes and their own tasks. It has covered 90+ meetings and sent about 450 emails, none of them headed “as discussed”.']},
  crm:{sec:'Property',h:['Client tries Frappe next to Salesforce,','goes with Frappe'],deck:'Licence fees were blamed.',cap:'Pick a floor, see every flat. Sample data.',
   p:['A real estate company, which this paper has agreed not to name, asked whether a cheaper system could do the same job. The two were set up side by side.','The developer met the sales team twice before writing anything. A colleague has since taken the project on.']},
  utildraw:{sec:'Technology',h:['Man describes flowchart,','receives three'],deck:'Each arrives with a confidence score.',cap:'One sentence in, three versions out. Sample data.',
   p:['UtilDraw accepts speech, typing or a picture. It works from 1,500+ charts drawn by the team over four years, once somebody had cleaned them up.','That somebody was also the entire development team.']},
  rag:{sec:'Books',h:['Software reads','the tables as well'],deck:'And shows its sources, unlike some.',cap:'The passage and the chart it answered from. Sample data.',link:'Get the code',
   p:['Multi-modal RAG answers questions about a PDF from its text, its tables and its figures. When the language model runs out of quota, a set of rules takes the desk. It is free to a good home on GitHub.']},
  devhack:{sec:'Home news',h:['College without a hackathon','starts one'],deck:'500 companies receive a polite email.',cap:'500+ asked, 60+ said yes.',
   p:['Three students set up DevHack, the college’s first 36-hour hackathon, with no templates and no contacts. Every email was written for the one company it went to.','Registrations went from 2,000+ in 2024 to 3,500+ the year after, and prizes and credits passed INR 50 lakh. About 95% of teams came from other colleges, as did two of the three winners.']},
  sih:{sec:'Sport',h:['Late substitute','helps win national final'],deck:'Smart India Hackathon 2024, Grand Finale, Coimbatore.',cap:'How 500 becomes one.',
   p:['He was called up when a teammate fell ill, and was given the AI. Two months of late nights later the side was one of five left standing for its problem.','Their entry turned paper hospital registers into data and proposed 10 new health policies. With judging still under way, one judge joked that they could relax.'],
   table:{cap:'Final table',rows:[['Proposals, nationwide','500+'],['Finalists for the problem','5'],['Hours played','36'],['Winner','1']]}}
 },
 // pre + wrong (struck out) + right + post
 corrections:{h:['Corrections','and clarifications'],p:'The paper regrets the following and has fixed it.',items:[
  {at:'UtilPulse',pre:'The hours in early versions were ',wrong:'correct',right:'wrong',post:', as employees and managers both wrote in to say. Idle now means that a real person stopped.'},
  {at:'Overtime',pre:'A script that clicks all night is ',wrong:'a very hard worker',right:'a script',post:'. Its clicks are no longer counted.'},
  {at:'YouTube',pre:'Watching YouTube is ',wrong:'time off',right:'time off, unless the video is about Salesforce',post:'. The most specific rule wins.'},
  {at:'MeetingIQ',pre:'There is ',wrong:'one way',right:'a choice of four ways',post:' to transcribe a meeting. The other three were added each time some minutes failed to turn up.'},
  {at:'UtilDraw',pre:'The author ',wrong:'had planned',right:'had not planned',post:' for very large diagrams. Only the blocks being moved are redrawn now, and the paper has stopped waiting.'},
  {at:'Health desk',pre:'The medical model a judge suggested was trained for ',wrong:'this',right:'research',post:'. The team checked, and brought back the costs as well.'}]},
 who:{sec:'Profile',h:['Developer asks to','see the mess first'],by:'From our own correspondent, who is also the subject',
  p:['Ritvik Vasundh, 2026 graduate in computer science from Dayananda Sagar University, has an unusual first request. He would like to sit next to the person whose job is slow and watch.','He joined Utilitarian Labs as an intern in February 2026 and was full-time by April. Colleagues got UtilPulse and MeetingIQ out of it.']},
 now:{h:['Five developers,','one pile of loan papers'],p:'He currently works on-site at L&T Finance. The team is teaching software to check loan documents, and his part compares every field across about five of them, with a confidence score for each. The work is at an early stage.'},
 hacks:{h:['In','brief'],items:[
  ['Farming.','Smart Agro Hackathon 2023 was also won by this paper’s author, which makes two national titles.'],
  ['Public speaking.','He has appeared at Microsoft Season of AI, and was asked back.'],
  ['Paperwork.','A tool that drafts requirement documents from client conversations is about 60% his work.']]},
 how:{sec:'Opinion',h:['In praise of','the backup plan'],by:'By Ritvik Vasundh, who has needed one',items:[
  ['The cheapest hour in software','I would sooner lose an hour to a phone call than a week to the wrong screen. The property story in this edition began with two conversations and no code at all.'],
  ['Never say yes in the room','A judge once recommended a model to us in the middle of a national final. The polite answer was yes and the proud answer was no. I said we’d check. It turned out to be built for something else.'],
  ['Every spare is a scar','Show me a system with four ways to transcribe a meeting and I’ll show you the mornings when the minutes didn’t come.'],
  ['Against the slide deck','A small thing that runs will teach everybody more than a deck about a big one. Decks never crash, which is how you can tell they aren’t doing any work.']]},
 ads:{h:['Classi','fieds'],items:[
  ['RAG and retrieval','Answers with their sources attached. Reads tables.'],
  ['Speech pipelines','Four layers deep. One careful owner.'],
  ['Full-stack platforms','Desktop agent to dashboard. In daily use, viewings welcome.'],
  ['Fallback-first design','For anyone who has ever said “it worked in the demo”.'],
  ['Client discovery','Will visit your office and ask where it hurts.'],
  ['AI agents','House-trained. Use only the tools they are given.'],
  ['Lost','One set of meeting minutes. Last seen before the second backup.']]},
 end:{h:['Situation','wanted'],p:'AI developer, Bengaluru. Forward deployed or applied AI work. Own laptop, early riser on Mondays, references inside this paper.',mail:'Reply to the advertiser',cv:['Particulars, forward deployed edition','Particulars, AI engineer edition']}
};

// d: go on, break it. Voice: the person at the stall, daring you.
COPY.d={
 open:{h:['Go on,','break it'],p:'Small working models of things I’ve built. Real people broke a few of them first. Your turn.'},
 more:'How it really broke',
 projects:{
  meetingiq:{h:['Cut a wire.','Cut three.'],p:'Every meeting should end with minutes in your inbox. There are four ways to get them there. Tap a plug to pull it out.',win:'An hour-long call, on repeat',
   start:'Meeting<br>ends',lanes:['Teams transcript','Parakeet, on the laptop','Deepgram','Whisper'],sent:['set of minutes sent','sets of minutes sent']},
  utilpulse:{h:['Try to','look busy'],p:'Wiggle the mouse, switch on a fake clicker, do your worst. Only a real person gets counted.',win:'What counts as work',
   pad:['Move your mouse around in here','Drag a finger around in here'],fake:'Fake clicker',total:'Counted as work',sec:['second','seconds']},
  crm:{h:['Buy a flat','that’s been sold'],p:'Pick a floor, then a flat. The screen I rebuilt in Frappe, next to the client’s Salesforce. They went with Frappe.',win:'Inventory, one tower'},
  rag:{h:['Take away','its AI'],p:'Ask it something, then switch the language model off and ask again. It has read the table and the chart, so it has other ways of knowing.',win:'Ask the document',sw:'Language model',by:['Answered by the model','Answered by rules'],
   // question, answer with the model, answer by rules, table rows used
   qa:[['Which quarter brought the most leads?','Q3 did, with 78 leads. The table and the chart agree.','Leads: Q1 41, Q2 52, Q3 78. Highest: Q3.','1'],
       ['How many did we close in Q2?','You closed 12, three more than the quarter before.','Closed, Q2: 12.','2'],
       ['Is it getting better?','Yes. Leads and closed deals both went up every quarter, and Q3 was the biggest jump.','Leads: 41, 52, 78. Closed: 9, 12, 21. Both rows go up.','12']]},
  utildraw:{h:['Change','your mind'],p:'You say it once and it draws three. Pick your favourite, go off it, pick another.',win:'UtilDraw',
   prompts:['Lead to opportunity, with an approval','A new hire’s first week','A refund, but only under 30 days'],back:'See the other two',sure:'sure'},
  devhack:{h:['It already','happened'],p:'Three of us started DevHack because the college didn’t have a 36-hour hackathon. 3,500+ people registered in 2025. You’d need a time machine.'},
  sih:{h:['The judges','had a go'],p:'I came in for a teammate who was ill, led the AI work, and we won Smart India Hackathon 2024. There’s no undo on that.'}
 },
 fixed:{h:['Two you','can’t break'],p:'Believe me, 36 hours each. They had every chance.'},
 // what each model says. Lists go in order, the last one stays
 say:{
  meetingiq:{start:'Go on, the first one’s free.',cut:['It didn’t even notice.','Two down. The minutes took the long way round.','One wire left. That’s all it needs.'],dark:'All four at once. Fair enough, that would do it.',back:'And we’re back.',plug:'Plugged in again.',
   lane:['No Teams transcript? Then the laptop does it, and the audio never leaves it.','Parakeet’s out. Deepgram has it.','Deepgram’s gone. Whisper has been waiting for this.','You went for the last resort first. Interesting.']},
  utilpulse:{start:'Nothing counted so far.',move:['Nice wiggle. Managers can switch mouse movement off. This one did.','Still wiggling. Still nothing.','Your wrist is working harder than you are.'],
   key:['That was a person. It counts.','Another one. Look at you, employed.'],fakeOn:'A script is clicking for you now. Watch the counter not move.',fakeOff:['{n} click. No time earned.','{n} clicks. No time earned.'],fakeLong:'It’ll happily do this all night. So will the zero.',idle:'You stopped, so the clock did too.',
   log:{idle:'Nobody here yet',move:'Mouse moved',key:'Pressed {k}',fake:['Script clicked {n} time','Script clicked {n} times']}},
  crm:{start:'Start with a sold one.',floor:'Floor {f}. Now pick a flat.',free:'{flat} is free. There’s the price, line by line.',sold:['Sold. It won’t let you, however nicely you ask.','Also sold.','You have a real gift for finding these.'],held:'Held by management. That’s a no as well.'},
  rag:{start:'Ask it something first.',ask:'It lights up where it looked.',off:'No model. The rules took over, and they’re not chatty.',askOff:'Shorter answer. Same number.',back:'The model’s back, and so are the full sentences.',offAgain:'You can keep doing that. It’ll keep answering.'},
  utildraw:{start:'Pick a prompt, or pick a chart.',prompt:'Here are three. Pick one.',high:'Good eye. It was {n}% sure of that one.',low:'Bold. It was only {n}% sure of that one.',back:'Gone off it already? It won’t sulk.',all:'That’s all three. It has been turned down before.'},
  devhack:{touch:'Nothing to pull. It’s in the past.'},
  sih:{touch:'A judge did try, once. We went away and checked, and came back with numbers.'}
 },
 // the report adds up what this visitor did. n = 1 uses the first form, anything else the second
 report:{h:['Damage','report'],p:'Everything you’ve done since you got here.',
  rows:{
   cut:{w:['wire cut','wires cut'],fate:'The minutes still went out.'},
   move:{w:['second of wiggling','seconds of wiggling'],fate:'Counted as no work at all.'},
   fake:{w:['fake click','fake clicks'],fate:'Not one got through.'},
   key:{w:['honest key press','honest key presses'],fate:'Counted. Well done.'},
   sold:{w:['go at a sold flat','goes at a sold flat'],fate:'Someone else still lives there.'},
   off:{w:['AI switched off','times you switched the AI off'],fate:'It answered anyway.'},
   pick:{w:['flowchart picked','flowcharts picked'],fate:'No hard feelings.'}},
  // the same thing as one sentence: "You cut 3 wires and faked 41 clicks."
  line:{lead:'You ',and:' and ',cut:['cut {n} wire','cut {n} wires'],move:['wiggled for {n} second','wiggled for {n} seconds'],fake:['faked {n} click','faked {n} clicks'],key:['pressed {n} key like an honest person','pressed {n} keys like an honest person'],sold:['tried to buy {n} sold flat','tried to buy {n} sold flats'],off:['switched off an AI','switched off an AI {n} times'],pick:['picked {n} flowchart','picked {n} flowcharts']},
  verdict:{light:['Barely','a scratch'],medium:['All of it','still running'],heavy:['You’d make a','good tester']},
  dark:'All four wires are still out, so the minutes really have stopped. One plug will do it.',
  none:{h:['No damage','to report'],p:'You didn’t touch anything, which is how most demos survive. The wires are just up there.',b:'Take me back'},
  reset:'Put it all back'},
 how:{h:['What the breakages','taught me'],items:[
  ['Ask what counts','The first complaint about UtilPulse was that the hours didn’t match real life. What counts as work turned out to be a question for people. These days I ask it before I start counting.'],
  ['Try the heavy one first','UtilDraw went slow on big diagrams because I hadn’t planned for them. Now I pick the case most likely to fall over and start there.'],
  ['Each plug has a story','Nobody sat down and designed four ways to write up a meeting. Minutes went missing, we found out why, and another plug went in. It happened more than once.'],
  ['Hand it over early','It took you about a minute to find the weak spots. Real users are just as quick, so I’d rather they met a small version this week.']]},
 who:{h:['And I’m the one','who fixes it'],p:'I’m Ritvik. When one of these goes wrong I’m usually the person who hears about it, which has done more for my engineering than my degree did. (Computer science, Dayananda Sagar University, 2026. It was a good degree.)'},
 now:{h:['Please don’t','break this one'],p:'It’s too young. I’m on-site at L&T Finance for Utilitarian Labs, one of five people building a checker for loan documents. Mine is the bit that puts the same field from about five papers next to each other and says how sure it is that they match.'},
 hacks:{h:['Also','unbreakable'],items:[['Smart Agro Hackathon 2023','The other national win.'],['Microsoft Season of AI','Two talks, both given.']]},
 end:{h:['Got something','that keeps breaking?'],p:'I’d like to see it. Bring the error message.',mail:'Email me about it',cv:['Resume, for client-facing work','Resume, for AI engineering']}
};

// e: the quiet list. Voice: one line at a time, no jokes that need a second line.
COPY.e={
 open:{h:['I like the room where the work is slow. Someone in it','always knows why.'],p:'Seven things I’ve made, a sentence each. Touch one and it opens.'},
 more:'The long version',
 // s is the line in the list. It reads on from the thing itself, so all seven start with a verb. p is shown when the row is open
 projects:{
  utilpulse:{s:'Shows a company where its working hours go.',p:'About 100 people use it every day. Two of us made it.'},
  meetingiq:{s:'Writes up the meeting and emails everyone their own tasks.',p:'It takes about two minutes, and there are three more ways if the first one fails.'},
  crm:{s:'Tells a property sales team which flats are free, and what each one costs.',p:'Made in Frappe to see if a client could leave Salesforce. They could.'},
  utildraw:{s:'Draws three flowcharts from one spoken sentence.',p:'Typing works too, and so does a picture. You pick, then change any block.'},
  rag:{s:'Answers questions about a PDF, including its tables and charts.',p:'It shows the passage it used. The code is on GitHub.'},
  devhack:{s:'Kept 200 people awake for 36 hours, on purpose.',p:'Our college’s first proper hackathon, started by three of us and paid for by 60+ partners.'},
  sih:{s:'Turned paper hospital registers into data, and won a national final.',p:'I was a late substitute, and led the AI work.'}
 },
 how:{h:['How I work,','quietly'],items:[
  ['I ask how you do it today.','The CRM began with two sessions and an empty screen.'],
  ['I start with the part most likely to fail.','UtilPulse was two laptops and a tunnel before it was a yes.'],
  ['When something breaks, it gets a second way.','That’s where MeetingIQ’s other three came from.'],
  ['I show you a small thing that works, then the next one.','Usually within days.']]},
 who:{h:['The rest,','plainly'],p:''},
 // the colophon: who, work now and hackathons as facts
 facts:[
  ['Name','Ritvik Vasundh'],
  ['Studied','Computer science, AI and ML, at Dayananda Sagar University, 2026'],
  ['Works at','Utilitarian Labs, as an AI developer, since February 2026'],
  ['These days','On-site at L&T Finance with four other developers, on software that compares loan documents field by field'],
  ['Won','Smart India Hackathon 2024 and Smart Agro Hackathon 2023, both national'],
  ['Started','DevHack, with two others, in 2024'],
  ['Has spoken at','Microsoft Season of AI, twice'],
  ['Lives in','Bengaluru']],
 now:{h:['At the','moment'],p:'Loan documents, at L&T Finance.'},
 hacks:{h:['Two wins,','one of our own'],p:'Smart India Hackathon 2024, Smart Agro Hackathon 2023, and DevHack.'},
 // two or three more rows of the same list, about me this time
 end:{h:['And','me'],p:'',rows:[['Reads every email.','ritvik2403@gmail.com'],['Has a resume for forward deployed roles.','PDF'],['Has another one for AI engineering roles.','PDF']],mail:'Reads every email.',cv:['Has a resume for forward deployed roles.','Has another one for AI engineering roles.']}
};
