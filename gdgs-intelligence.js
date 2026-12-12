(()=>{"use strict";
const topics=[
[1,'Addition','Add two numbers by combining their quantities.','3 + 2 = 5.'],
[2,'Subtraction','Subtract to find how many remain.','18 − 7 = 11.'],
[3,'Multiplication','Multiplication is repeated addition.','4 × 6 = 24.'],
[4,'Division','Division shares a quantity equally.','24 ÷ 6 = 4.'],
[5,'Fractions','A fraction is a part of a whole.','1/4 + 2/4 = 3/4.'],
[6,'Integers','Integers include positive and negative whole numbers and zero.','−5 + 8 = 3.'],
[7,'Percentage','Percent means per hundred.','20% of 50 = 10.'],
[8,'Linear Equations','Isolate the unknown using the same operation on both sides.','3x + 5 = 20 gives x = 5.'],
[9,'Polynomials','A polynomial is a finite sum of nonnegative integer powers of a variable.','For p(x)=2x²+3, p(2)=11.'],
[10,'Quadratic Equations','A quadratic equation has degree two.','x² − 9 = 0 gives x = ±3.'],
[11,'Arithmetic Progressions','An arithmetic progression has a constant difference between consecutive terms.','a=4, d=3: fifth term = 16.'],
[12,'Differentiation','The derivative measures instantaneous rate of change.','d(x³)/dx = 3x².']
];
const concepts=[
[3,'Science','Plants','Roots absorb water and minerals; leaves make food using light.','Which plant part usually absorbs water?','Roots','Flowers','Fruit','Seeds'],
[4,'Science','Water Cycle','Evaporation, condensation and precipitation circulate water.','What changes water vapour into liquid?','Condensation','Melting','Freezing','Evaporation'],
[5,'Science','Force','A force is a push or pull and can change motion.','Which is an example of force?','Pushing a door','A colour','A shadow','A temperature'],
[6,'Science','Separation','Filtration separates insoluble solids from liquids.','Which method removes sand from water?','Filtration','Melting','Evaporation only','Freezing'],
[7,'Science','Photosynthesis','Plants use light energy to make sugars from carbon dioxide and water.','Which gas is used in photosynthesis?','Carbon dioxide','Helium','Nitrogen only','Hydrogen'],
[8,'Science','Cells','Cells are the basic structural and functional units of life.','Which structure controls most activities in a typical animal cell?','Nucleus','Cell wall','Chloroplast','Vacuole'],
[8,'Science','Atmospheric Pressure','Air exerts pressure because it has mass and its molecules collide with surfaces.','Warm air generally becomes what compared with nearby cooler air?','Less dense','More dense','Solid','Always stationary'],
[8,'Science','Moon Phases','The visible sunlit portion of the Moon changes as it orbits Earth.','What causes the usual phases of the Moon?','Changing viewing geometry','Earth shadow every night','Moon changing shape','Clouds'],
[9,'Science','Atoms','Matter consists of atoms; elements contain one type of atom.','What identifies an element?','Number of protons','Number of molecules','Colour','Shape'],
[10,'Science','Electricity','Ohm’s law relates voltage, current and resistance: V=IR.','What is the SI unit of resistance?','Ohm','Watt','Volt','Ampere'],
[11,'Physics','Motion','Acceleration is the rate of change of velocity.','Which is the SI unit of acceleration?','m/s²','m/s','kg','N'],
[12,'Physics','Electric Field','Electric field is force per unit positive test charge.','Which is a unit of electric field?','N/C','J/s','kg/m','C/s'],
[8,'Social Science','Judiciary','Courts interpret laws, resolve disputes and protect rights.','Which institution interprets laws in disputes?','Judiciary','Weather office','Railway board','Library'],
[8,'Social Science','Independence','India became independent on 15 August 1947 after a long freedom struggle.','When did India become independent?','15 August 1947','26 January 1950','2 October 1869','15 August 1950'],
[9,'Social Science','Democracy','Democracy involves citizens participating in government, including elections.','What is a feature of representative democracy?','Choosing representatives','Hereditary rule only','No elections','No accountability'],
[10,'Social Science','Resources','Sustainable resource use considers future generations.','Which action conserves resources?','Repairing reusable items','Wasting water','Dumping waste','Unnecessary consumption'],
[6,'English','Nouns','A noun names a person, place, thing or idea.','Which word is a noun?','Library','Quickly','Beautiful','Run fast'],
[7,'English','Adverbs','Adverbs can modify verbs, adjectives or other adverbs.','Which word is an adverb?','Carefully','Careful','Care','Book'],
[8,'English','Tenses','Tenses indicate the time of an action or state.','Choose the past tense of go.','Went','Goes','Going','Gone alone'],
[9,'English','Voice','In passive voice, the subject receives the action.','Which sentence is passive?','The book was read.','She reads a book.','They read daily.','I read novels.'],
[10,'English','Reported Speech','Reported speech conveys what somebody said without necessarily using their exact words.','Which is indirect speech?','She said that she was ready.','She said, “I am ready.”','“I am ready.”','Ready?'],
[8,'Computer Science','Python','Variables store values; print displays output.','Which Python function displays output?','print()','input()','len()','type()'],
[9,'Computer Science','Algorithms','An algorithm is a sequence of steps for solving a problem.','What is an algorithm?','A sequence of problem-solving steps','A monitor','A file extension','A password'],
[10,'Computer Science','Data','A table can organize records into rows and columns.','What usually represents a single record?','A row','A screen','A keyboard','A font'],
[11,'Computer Science','Loops','Loops repeat a block of instructions.','Which Python keyword starts a condition-controlled loop?','while','def','import','return'],
[12,'Computer Science','Databases','A primary key uniquely identifies a record in a relational table.','What should a primary key identify?','A unique record','A background colour','A file size','A paragraph']
];
const science=[
["Exploring the Investigative World of Science","Science uses observations, testable questions and evidence. A fair comparison changes one factor while keeping others constant.","What makes a test fair?","Keep other relevant conditions the same and change only the factor being investigated."],
["The Invisible Living World: Beyond Our Naked Eye","Cells are the basic units of living organisms. Microscopes reveal structures too small to see unaided. Microorganisms can be useful or harmful.","How do plant and animal cells differ?","Plant cells usually have a cell wall, a large central vacuole and, in photosynthetic tissues, chloroplasts. Animal cells lack cell walls and chloroplasts."],
["Health: The Ultimate Treasure","Health includes physical, mental and social well-being. Hygiene, adequate sleep, balanced meals and physical activity support health.","How do communicable diseases differ from noncommunicable diseases?","Communicable diseases can spread between organisms; noncommunicable diseases do not spread by infection."],
["Electricity: Magnetic and Heating Effects","Current can produce heat and a magnetic field. Electrical energy can be transformed into other forms of energy.","Why does a compass near a current-carrying wire deflect?","The current produces a magnetic field which changes the direction of the compass needle."],
["Exploring Forces","A force is a push or pull. Forces can change motion or shape; contact and noncontact forces differ.","Why does a rolling ball eventually stop?","Friction and other resistive forces oppose its motion."],
["Pressure, Winds, Storms, and Cyclones","Pressure is force per unit area. Uneven heating produces differences in air pressure and drives wind.","Explain a daytime sea breeze.","Land warms faster than water, air above land rises, and cooler air from the sea moves inland."],
["Particulate Nature of Matter","Matter consists of tiny particles that move and interact. Heating usually increases particle motion.","Why does a scent spread through a room?","Particles move randomly and diffuse through air from higher to lower concentration."],
["Nature of Matter: Elements, Compounds, and Mixtures","Elements contain one type of atom; compounds contain chemically combined elements; mixtures contain physically combined substances.","Is salt water a compound or mixture?","It is a mixture because salt and water are combined physically in variable proportions."],
["The Amazing World of Solutes, Solvents, and Solutions","A solution is a homogeneous mixture. The solute dissolves in the solvent. Saturation depends on conditions.","What is a saturated solution?","A solution containing as much dissolved solute as it can hold at the specified conditions."],
["Light: Mirrors and Lenses","Mirrors reflect light; lenses refract it. A plane mirror produces a virtual upright image.","Why does a pencil look bent in water?","Refraction changes the direction of light as it passes between water and air."],
["Keeping Time with the Skies","Earth rotation gives the day; Earth revolution gives the year; lunar phases repeat about every 29.5 days. Solar and lunar cycles underpin calendars.","Why do lunar phases occur?","We see different fractions of the Moon's illuminated half as the Moon travels around Earth."],
["How Nature Works in Harmony","Organisms interact with one another and their surroundings. Food webs and nutrient cycles connect ecosystems.","Why are decomposers important?","They break down dead organic matter and return nutrients to ecosystems."],
["Our Home: Earth, a Unique Life Sustaining Planet","Earth supports known life through liquid water, an atmosphere, suitable temperatures and energy from the Sun.","Why is Earth's atmosphere important?","It supplies gases, helps regulate temperature and protects life from some harmful radiation."]
];

const teacher=!!document.querySelector('#sidebar')&&!document.getElementById('portal'), by=id=>document.getElementById(id);
const root=document.createElement('div');root.id='gdi-root';
const style=document.createElement('style');style.textContent=`
#gdi-root{font:14px/1.5 system-ui,sans-serif;color:#252821;position:fixed;bottom:16px;right:16px;z-index:1000;text-transform:none;letter-spacing:normal}
#gdi-root *{box-sizing:border-box;text-transform:none;letter-spacing:normal}
#gdi-root button,#gdi-root input{font:inherit;letter-spacing:normal;text-transform:none}
#gdi-root button{cursor:pointer;border:1px solid #ddd5c5;border-radius:10px;background:white;color:#382f20;padding:8px 12px;line-height:1.4}
#gdi-root button:hover{border-color:#a78344;background:#faf4e8}
#gdi-root button:focus-visible,#gdi-root input:focus-visible{outline:3px solid #bd9a50;outline-offset:2px}
#gdi-root [hidden]{display:none!important}
#gdi-root .gdi-launch{display:flex;gap:9px;align-items:center;background:#272e2a;color:#fff;border:1px solid #b59b62;border-radius:40px;padding:12px 18px;box-shadow:0 8px 25px #0002;font-weight:700}
#gdi-root .gdi-panel{width:min(400px,calc(100vw - 32px));height:min(620px,calc(100dvh - 32px));display:flex;flex-direction:column;background:#fff;border:1px solid #d9cdb5;border-radius:19px;overflow:hidden;box-shadow:0 18px 55px #0003}
#gdi-root .gdi-head{display:flex;align-items:center;gap:10px;padding:14px;background:#272e2a;color:#fff}
#gdi-root .gdi-head strong{display:block;font-size:16px;color:white}#gdi-root .gdi-head small{color:#e4d4ad}#gdi-root .gdi-head button{background:transparent;color:#fff;border-color:#747b72}
#gdi-root .gdi-mark{font-size:23px;color:#e9cf91}#gdi-root .gdi-grow{flex:1}
#gdi-root .gdi-log{flex:1;min-height:0;overflow:auto;overscroll-behavior:contain;padding:14px;display:flex;flex-direction:column;gap:10px;background:#faf8f3}
#gdi-root .gdi-msg{padding:11px 13px;border-radius:12px;max-width:94%;white-space:pre-wrap;overflow-wrap:anywhere;background:white;border:1px solid #e5dfd1;color:#252821}
#gdi-root .gdi-user{align-self:flex-end;background:#303c34;color:white;border-color:#303c34}
#gdi-root .gdi-msg button{display:block;margin-top:8px}#gdi-root .gdi-msg a{display:block;margin-top:8px;color:#785820;text-decoration:underline}
#gdi-root .gdi-quick{display:flex;gap:6px;padding:8px 10px;overflow:auto;border-top:1px solid #ece7db;flex-shrink:0}
#gdi-root .gdi-quick button{white-space:nowrap;font-size:12px;padding:6px 9px}
#gdi-root form{display:flex;gap:6px;padding:8px 10px}#gdi-root input{min-width:0;flex:1;padding:10px;border:1px solid #d8cfbd;border-radius:10px;background:white;color:#222}
#gdi-root .gdi-send{background:#272e2a;color:#fff;border-color:#272e2a}#gdi-root .gdi-foot{font-size:11px;color:#635c50;padding:0 11px 10px}
#gdi-root .gdi-premium{padding:12px;background:#fff6e0;border-bottom:1px solid #e2d2aa;color:#49391e}
#gdi-root .gdi-premium p{font-size:12px;margin:6px 0;color:#49391e}
@media(max-width:480px){#gdi-root{right:10px;bottom:10px}#gdi-root .gdi-panel{width:calc(100vw - 20px);height:min(650px,calc(100dvh - 20px))}}
@media print{#gdi-root{display:none!important}}
`;document.head.append(style);
root.innerHTML='<button type="button" class="gdi-launch" aria-expanded="false" aria-controls="gdi-panel"><span aria-hidden="true">✦</span> GDGS Intelligence</button><section id="gdi-panel" class="gdi-panel" aria-label="GDGS Intelligence study assistant" hidden><div class="gdi-head"><span class="gdi-mark" aria-hidden="true">✦</span><div class="gdi-grow"><strong>GDGS Intelligence</strong><small>Offline study &amp; website guide</small></div><button type="button" data-premium aria-expanded="false">Premium</button><button type="button" data-close aria-label="Close chatbot">×</button></div><div class="gdi-premium" hidden><strong>Premium · Proposed ₹49</strong><p>Planned: photo-based questions, broader explanations and extra study tools. Not available yet; no payment is collected. A secure backend, verified access and school/adult approval are required.</p><button type="button" disabled aria-disabled="true">Photo upload · not available</button></div><div class="gdi-log" role="log" aria-live="polite" aria-relevant="additions"></div><div class="gdi-quick"></div><form><input maxlength="400" autocomplete="off" aria-label="Ask GDGS Intelligence" placeholder="Ask about a topic or website section..." required><button class="gdi-send" type="submit">Send</button></form><div class="gdi-foot">Uses indexed notes, not a live generative AI. Do not share personal details.</div></section>';
document.body.append(root);
const $=s=>root.querySelector(s), panel=$('.gdi-panel'), launch=$('.gdi-launch'), log=$('.gdi-log'), input=$('input'), premium=$('.gdi-premium');
function message(text,user=false,action=null,link=null){const m=document.createElement('div');m.className='gdi-msg'+(user?' gdi-user':'');m.textContent=text;if(action){const b=document.createElement('button');b.type='button';b.textContent='Open '+action.label;b.addEventListener('click',()=>{if(action.go())close();else message('This section is not available in your current view. Sign in or open the relevant dashboard first.');});m.append(b)}if(link){const a=document.createElement('a');a.href=link;a.target='_blank';a.rel='noopener noreferrer';a.textContent='Open official ePathshala textbook catalogue';m.append(a)}log.append(m);log.scrollTop=log.scrollHeight;}
function close(){panel.hidden=true;launch.hidden=false;launch.setAttribute('aria-expanded','false');}
function open(){panel.hidden=false;launch.hidden=true;launch.setAttribute('aria-expanded','true');input.focus();}
launch.onclick=open;$('[data-close]').onclick=()=>{close();launch.focus()};$('[data-premium]').onclick=()=>{premium.hidden=!premium.hidden;$('[data-premium]').setAttribute('aria-expanded',String(!premium.hidden));};root.addEventListener('keydown',e=>{if(e.key==='Escape'){close();launch.focus()}});
const norm=s=>s.toLowerCase().normalize('NFKC').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const has=(q,x)=>(' '+q+' ').includes(' '+norm(x)+' ');
const dash=(label)=>()=>{const d=by('dash4');if(!d||d.classList.contains('hidden4'))return false;window.openPortal?.();const b=[...document.querySelectorAll('#side4 [data-tab]')].find(b=>b.dataset.tab===label);if(!b)return false;b.click();return true};
const teach=(page)=>()=>{const b=[...document.querySelectorAll('#nav [data-page]')].find(b=>b.dataset.page===page);if(!b)return false;b.click();return true};
const publicGo=id=>()=>{if(by('dash4')?.classList.contains('hidden4'))return false;window.closePortal?.();const el=by(id);if(!el)return false;el.scrollIntoView({behavior:'smooth'});return true};
const studentRoutes=[
['Learning Library','learning library',['library','ncert','textbook','chapter','practice questions','quiz','study materials'],'Find chapters, original revision notes, official textbook links and practice questions.'],
['Marks & Graphs','marks & graphs',['marks','grades','score','results','graphs'],'Record demo marks and view performance graphs.'],
['Study Timer','study timer',['timer','pomodoro','study time'],'Start or stop a focused study session.'],
['Study Planner','study planner',['planner','study plan','tasks','to do'],'Organize study tasks and track completion.'],
['Uniform Reminder','uniform reminder',['uniform','house dress'],'See the configured uniform reminder; confirm exceptions with school.'],
['School Calendar','school calendar',['calendar','holidays','school events'],'Browse the calendar; school events and holidays are not verified.'],
['Attendance','attendance',['attendance','present','absent'],'View and record local demo attendance.'],
['Personal Notes','personal notes',['personal notes','my notes','write notes'],'Save personal draft notes locally.'],
['Exam Countdown','exam countdown',['countdown','exam date','exam schedule'],'Enter upcoming exam dates and see days remaining.'],
['Homework','homework',['homework','assignment'],'Manage homework records in your browser.'],
['Timetable','timetable',['timetable','schedule','periods'],'Record your own timetable.'],
['Campus Gallery','campus gallery',['campus','gallery','school photo'],'View available campus photographs.'],
['Resources','resources',['resources','official links','exemplar'],'Find official education resources.'],
['Reports','reports',['reports','export','csv'],'View and export local demo records.'],
['Overview','overview',['dashboard','home','overview'],'Return to your student dashboard.'],
['Study Assistant','study assistant',['study assistant','old chatbot','notebook assistant'],'Find the existing offline study assistant.']
].map(([label,key,aliases,desc])=>({label,aliases,desc,go:dash(key)}));
const teacherRoutes=[
['Overview','overview',['dashboard','home','overview'],'Return to Teacher Studio overview.'],
['Lesson Planner','lessons',['lesson','lesson plan','planner'],'Prepare structured lesson drafts.'],
['Teaching Resources','notes',['notes','resources','teaching resources'],'Organize teaching notes and resource links.'],
['Assignments','assignments',['homework','assignments','assignment'],'Draft classroom assignments.'],
['Announcements','announcements',['notice','announcements','announcement'],'Prepare class notices for approved sharing channels.'],
['Rubric Builder','rubric',['rubric','grading criteria'],'Draft assessment criteria.'],
['Question Paper Builder','questions',['question paper','exam paper','quiz'],'Prepare editable assessment drafts.'],
['Feedback Drafts','feedback',['feedback','comments'],'Prepare editable feedback.'],
['All Saved Drafts','library',['drafts','saved drafts','library'],'Find locally saved teacher drafts.'],
['Settings & Integration','settings',['settings','integration','export'],'Find integration and local data settings.']
].map(([label,key,aliases,desc])=>({label,aliases,desc,go:teach(key)}));
const routes=teacher?teacherRoutes:studentRoutes;
const extras=[
[8,'Science','Sea Breeze','During the day, land heats faster than the sea. Warm air above land rises; cooler air from the sea moves inland to replace it.','Explain a daytime sea breeze.','Land heats faster than water, causing cooler sea air to move inland.'],
[8,'Science','Land Breeze','At night, land usually cools faster than water. Air above the warmer water rises, and cooler air moves from land toward the sea.','Explain a nighttime land breeze.','Land cools faster than water, causing cooler air to move seaward.'],
[8,'Science','Cyclones','Tropical cyclones can form over warm oceans when moist rising air, low pressure, condensation and Earth’s rotation organize a rotating storm.','What supports tropical cyclone formation?','Warm ocean water, moist rising air and suitable atmospheric conditions.'],
[8,'Science','Thunderstorms','Warm moist air rises, cools and condenses into clouds. Strong air currents and charge separation can produce lightning and thunder.','What causes thunder?','Rapid expansion of air heated by lightning.']
];
const kb=[...topics.map(x=>({grade:x[0],subject:'Mathematics',title:x[1],body:x[2],example:x[3],q:'',a:''})),...concepts.concat(extras).map(x=>({grade:x[0],subject:x[1],title:x[2],body:x[3],q:x[4],a:x[5]})),...science.map((x,i)=>({grade:8,subject:'Science',title:x[0],body:x[1],q:x[2],a:x[3],chapter:i+1}))];
const official='https://epathshala.ncert.gov.in/epathshala.php?id=students&ln=en&type=';
function reply(raw){const q=norm(raw);
if(!q){message('Please enter a question.');return}
if(/\b(premium|photo|image upload|payment|49|subscribe)\b/.test(q)){premium.hidden=false;$('[data-premium]').setAttribute('aria-expanded','true');message('Premium is a proposed ₹49 upgrade. Payments and photo analysis are not enabled. Free offline study and navigation help remain available.');return}
if(/^(hi|hello|hey|namaste|नमस्ते)$/.test(q)){message('Hello! Ask about an indexed study topic or where to find a website feature.');return}
if(/^(help|what can you do|website guide|navigation|features)$/.test(q)){message('I can guide you to these sections:\n'+routes.map(x=>x.label).join(' · ')+'\nAsk “Where is the library?” or a topic such as “Explain sea breeze”.');return}
const navIntent=/\b(where|open|find|navigate|go to|access|locate|show me|how to use|how do i|how can i|website|section)\b/.test(q)||/कहाँ|कहां|खोल|किधर/.test(raw);
const matchRoute=routes.map(r=>({r,score:r.aliases.reduce((best,x)=>has(q,x)?Math.max(best,norm(x).length):best,0)})).sort((a,b)=>b.score-a.score)[0];
if(matchRoute?.score&&(navIntent||matchRoute.r.aliases.some(x=>q===norm(x)))){message(matchRoute.r.label+' — '+matchRoute.r.desc,false,matchRoute.r);return}
const grade=Number(q.match(/\b(?:class|grade)\s+(1[0-2]|[1-9])\b/)?.[1]||0);
const stop=new Set('what is are a an the of in on to for how why does do explain tell me about class grade please and with define example meaning question answer solve difference between can you'.split(' '));
const tokens=q.split(' ').filter(x=>!stop.has(x)&&x.length>2&&!/^\d+$/.test(x));
const ranked=kb.filter(k=>!grade||k.grade===grade).map(k=>{const title=norm(k.title),question=norm(k.q);let score=0;for(const w of tokens){if(has(title,w))score+=4;if(has(question,w))score+=2;}if(has(q,title))score+=12;if(question&&q===question)score+=18;return {k,score};}).sort((a,b)=>b.score-a.score);
if(ranked[0]?.score>=4){const k=ranked[0].k;const wantsPractice=/\b(quiz|practice|test me)\b/.test(q);const body=wantsPractice&&k.q?k.q+'\nThink of your answer, then check the matching lesson in the library.':k.body+(k.q&&k.a&&!wantsPractice?'\n\nPractice: '+k.q+'\nAnswer: '+k.a:k.example?'\n\nExample: '+k.example:'');message(k.title+' · Class '+k.grade+' '+k.subject+'\n\n'+body+'\n\nSource: GDGS Notebook original revision material'+(k.chapter?' · Chapter '+k.chapter:'')+'. Check your textbook for the full explanation.',false,teacher?null:studentRoutes[0],official);return}
if(matchRoute?.score&&navIntent){message(matchRoute.r.desc,false,matchRoute.r);return}
message('I do not have a reliable indexed answer for that question yet. Try a specific chapter or topic, or consult your textbook or teacher. I cannot generate arbitrary answers or access private school records.',false,teacher?null:studentRoutes[0],official);}
const prompts=teacher?['Where is Lesson Planner?','Open Question Paper Builder','Website guide']:['Where is Learning Library?','Explain sea breeze','Where is Homework?','Website guide'];prompts.forEach(p=>{const b=document.createElement('button');b.type='button';b.textContent=p;b.onclick=()=>{message(p,true);reply(p)};$('.gdi-quick').append(b)});
$('form').addEventListener('submit',e=>{e.preventDefault();e.stopPropagation();const q=input.value.trim();if(!q)return;input.value='';message(q,true);reply(q);});
function sync(){const portal=by('portal'),d=by('dash4');const available=teacher||!portal||!portal.classList.contains('open')||(d&&!d.classList.contains('hidden4'));root.hidden=!available;if(!available){close();log.replaceChildren();message('Hello! I’m GDGS Intelligence. Ask about an indexed study topic or where to find a website feature.');}}
message('Hello! I’m GDGS Intelligence. Ask about an indexed study topic or where to find a website feature.');
if(by('portal')){const ob=new MutationObserver(sync);ob.observe(by('portal'),{attributes:true,attributeFilter:['class']});if(by('dash4'))ob.observe(by('dash4'),{attributes:true,attributeFilter:['class']});}sync();
window.openGDGSIntelligence=()=>{if(!root.hidden)open()};
})();