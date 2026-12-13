/* Navi: search, stream browsing and career pathways. Data comes from data/navi.js. */
(function(){
var D=window.NAVI;
var P=D.profiles, S=D.streams, byId={}, sById={};
P.forEach(function(p){byId[p.id]=p}); S.forEach(function(s){sById[s.id]=s});

var STATUS={ok:['Confirmed route','A current official route was confirmed. Still check the entry rules for your intake.'],
  varies:['Route varies','The route exists but depends on the intake, employer or what is available locally.'],
  talent:['Talent matters most','Portfolio, talent or selection matters more than any single certificate.']};
var STAGES=[
  {k:'explore',when:'Forms 1 to 3',title:'Explore and build the base',labels:['Forms 1–3']},
  {k:'csec',when:'Forms 4 and 5',title:'CSEC subjects',labels:['Forms 4–5 — recommended CSEC','Forms 4–5','Forms 4–5/6','Helpful subjects']},
  {k:'cape',when:'Form 6',title:'CAPE subjects',labels:['Form 6 — recommended CAPE','Form 6 or post-CSEC']},
  {k:'after',when:'After secondary school',title:'Programmes and routes',labels:['Current routes','Current route','Routes','Route','Guyana pathway','Post-CSEC','Post-CSEC routes','Professional route','Alternative route','Specialisation','Current development'],notes:true,clamp:true},
  {k:'gate',when:'Before you can practise',title:'Licensing and registration',labels:['Professional gate'],clamp:true},
  {k:'jobs',when:'Your first job',title:'Where you start',labels:['First jobs','First roles','Employers'],goal:true}
];
var STREAM_SUBJECTS={
 'stream-science':['Biology','Chemistry','Physics','Additional Mathematics','Integrated Science','Geography','Information Technology','Agricultural Science'],
 'stream-business':['Principles of Business','Principles of Accounts','Economics','Office Administration','EDPM','Social Studies','Information Technology','One science, e.g. Integrated Science'],
 'stream-arts':['English B (Literature)','Caribbean History','Geography','Social Studies','Spanish or French','Visual Arts','Music','Theatre Arts'],
 'stream-tvet':['Technical Drawing','Building, Electrical or Mechanical Technology','Food, Nutrition and Health','Agricultural Science','CVQ/SCCP subjects','Integrated Science','Information Technology']
};
var ALIAS={'doctor':['Medical Doctor','Specialist Doctor'],'physician':['Medical Doctor'],'surgeon':['Specialist Doctor'],'eye doctor':['Optometrist'],'vet':['Veterinarian'],
 'paramedic':['Emergency Medical'],'ambulance':['Emergency Medical'],'x-ray':['Radiographer'],'xray':['Radiographer'],'lab tech':['Medical Laboratory','Laboratory Scientist'],
 'therapist':['Physiotherapist','Psychologist','Respiratory Therapist'],'counsellor':['Guidance Counsellor','Psychologist'],'nanny':['Early-Childhood','Caregiver'],'midwife':['Nurse'],
 'scientist':['Laboratory Scientist','Environmental Scientist','Agricultural Scientist','Data Scientist'],'programmer':['Software'],'coder':['Software'],'developer':['Software','Game'],
 'software engineer':['Software'],'hacker':['Cybersecurity'],'ai':['Data Scientist'],'computer':['Software','IT Support','Cloud','Cybersecurity'],'youtuber':['Content Creator'],
 'influencer':['Content Creator'],'designer':['Graphic Designer','Fashion Designer','Interior'],'singer':['Musician'],'actor':['Musician'],'artist':['Visual Artist','Musician'],
 'photographer':['Visual Artist'],'reporter':['Journalist'],'author':['Writer'],'attorney':['Lawyer'],'judge':['Magistrate'],'police':['Police Officer'],'cop':['Police Officer'],
 'army':['GDF'],'soldier':['GDF'],'military':['GDF'],'politician':['Elected Office'],'ambassador':['Diplomat'],'business':['Entrepreneur','Accountant','Banker','Marketing'],
 'economist':['Economics'],'finance':['Banker','Accountant','Actuary'],'hr':['Human Resources'],'farmer':['Crop / Livestock','Agricultural Scientist'],'fisherman':['Aquaculture','Fisheries'],
 'oil':['Petroleum'],'mining':['Geologist','Mining Engineer'],'mechanic':['Automotive Mechanic','Heavy-Equipment / Agricultural-Machinery','Small-Engine'],'builder':['Mason','Carpenter','Quantity Surveyor'],
 'ac':['Refrigeration'],'hairdresser':['Cosmetologist'],'barber':['Cosmetologist'],'makeup':['Cosmetologist'],'cook':['Chef','Cook / Baker'],'baker':['Cook / Baker'],'tailor':['Garment Maker'],
 'sailor':['Boat Master','Ocean-Going'],'captain':['Boat Master','Ocean-Going','Pilot'],'aviation':['Pilot','Aircraft Maintenance','Air-Traffic','Flight Dispatcher'],'professor':['Lecturer'],
 'athlete':['Track and Field','Cricketer','Footballer'],'pastor':['Religious Vocation'],'priest':['Religious Vocation'],'environment':['Environmental Scientist'],'solar':['Solar','Renewable-Energy'],'engineer':['Engineer']};

function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function cap(h){return h.replace(/^((?:<[^>]+>)*)([a-z])/,function(m,a,b){return a+b.toUpperCase()})}
function norm(s){return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9+]+/g,' ').trim()}
function andList(a){return a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1]}
P.forEach(function(p){p._n=norm(p.name);p._w=p._n.split(' ');p._a=[]});
Object.keys(ALIAS).forEach(function(k){ALIAS[k].forEach(function(f){P.forEach(function(p){if(p.name.toLowerCase().indexOf(f.toLowerCase())>-1&&p._a.indexOf(k)<0)p._a.push(k)})})});

function search(q){
  var n=norm(q); if(!n) return []; var ws=n.split(' '), r=[];
  P.forEach(function(p){var s=0;
    if(p._n.indexOf(n)===0)s=100; else if(p._w.some(function(w){return w.indexOf(n)===0}))s=85;
    else if(p._a.indexOf(n)>-1)s=80; else if(p._a.some(function(a){return a.indexOf(n)===0}))s=70; else if(p._n.indexOf(n)>-1)s=55;
    else if(ws.length>1&&ws.every(function(w){return p._w.some(function(x){return x.indexOf(w)===0})||p._a.some(function(a){return a.indexOf(w)>-1})}))s=50;
    if(s)r.push({p:p,s:s-p.name.length/200})});
  return r.sort(function(a,b){return b.s-a.s}).slice(0,7).map(function(x){return x.p});
}
function hl(name,q){var n=norm(q),i=name.toLowerCase().indexOf(n);if(!n||i<0)return esc(name);return esc(name.slice(0,i))+'<mark>'+esc(name.slice(i,i+n.length))+'</mark>'+esc(name.slice(i+n.length))}

/* search box */
var q=document.getElementById('q'),sug=document.getElementById('suggest'),combo=document.getElementById('combo'),items=[],act=-1;
function show(list){items=list;act=list.length?0:-1;
  if(!q.value.trim()){close();return}
  sug.innerHTML=list.length?list.map(function(p,i){return '<li role="option" id="o'+i+'" data-id="'+p.id+'" aria-selected="'+(i===0)+'">'+hl(p.name,q.value)+'</li>'}).join('')
    :'<li class="empty" role="option" aria-disabled="true">No career matches "'+esc(q.value)+'". Try a simpler word, or browse by stream below.</li>';
  sug.hidden=false;q.setAttribute('aria-expanded','true');q.setAttribute('aria-activedescendant',act>-1?'o0':'')}
function close(){sug.hidden=true;q.setAttribute('aria-expanded','false')}
function move(i){if(!items.length)return;act=(i+items.length)%items.length;
  [].forEach.call(sug.querySelectorAll('li[data-id]'),function(li,j){li.setAttribute('aria-selected',j===act)});
  q.setAttribute('aria-activedescendant','o'+act);var el=document.getElementById('o'+act);if(el)el.scrollIntoView({block:'nearest'})}
function pick(id){close();q.value='';q.blur();go(id)}
q.addEventListener('input',function(){show(search(q.value))});
q.addEventListener('keydown',function(e){
  if(e.key==='ArrowDown'){e.preventDefault();sug.hidden?show(search(q.value)):move(act+1)}
  else if(e.key==='ArrowUp'){e.preventDefault();move(act-1)}
  else if(e.key==='Enter'){e.preventDefault();if(items[act])pick(items[act].id)}
  else if(e.key==='Escape')close()});
sug.addEventListener('mousedown',function(e){var li=e.target.closest('li[data-id]');if(li){e.preventDefault();pick(li.getAttribute('data-id'))}});
document.addEventListener('click',function(e){if(!combo.contains(e.target))close()});

/* streams */
var stabs=document.getElementById('stabs');
S.forEach(function(s){var b=document.createElement('button');b.type='button';b.className='stab';b.setAttribute('data-s',s.id);b.setAttribute('aria-pressed','false');b.textContent=s.name;b.addEventListener('click',function(){go(s.id)});stabs.appendChild(b)});

/* views */
var FORM='https://forms.gle/9TUT36DHD6t8ngKa7';
/* Split a simple subject list ("English A, Mathematics and Biology") into items; null if it is a sentence */
function subjParts(html){
  var plain=html.replace(/<[^>]+>/g,'').replace(/,? (as available|where offered)\.?$/i,'');
  if(plain.length>230||/[;:]|\b(if|when|for|which|depending|should|may|ordinarily|according|where)\b/i.test(plain))return null;
  var parts=plain.replace(/\.$/,'').split(/,\s*|\s+and\s+|\s+or\s+/).map(function(x){return x.trim()}).filter(Boolean);
  if(parts.length<2||parts.some(function(x){return x.split(' ').length>6||/^(the|a|an|any|other|available|relevant|most)\b|subjects?\b|\bschool\b/i.test(x)}))return null;
  return parts;
}
function streamLink(s){return '<button type="button" class="lnk" data-s="'+s.id+'">'+esc(s.name)+'</button>'}
function career(p){
  var st=STATUS[p.status]||STATUS.varies;
  var fits=S.filter(function(s){return p.streams[s.id].fit}),others=S.filter(function(s){return !p.streams[s.id].fit});
  /* First CSEC subject line that is a simple list (the recommended line, else "Helpful subjects") */
  var parts=null;
  p.fields.forEach(function(f){if(!parts&&(f[0]==='Forms 4–5 — recommended CSEC'||f[0]==='Helpful subjects'))parts=subjParts(f[1])});
  var facts='<aside class="facts" aria-label="Key facts"><h2>Key facts</h2><dl>'+
    '<dt>Best CSEC stream</dt><dd>'+(fits.length?fits.map(streamLink).join(', '):'Any stream, with the subjects listed')+'</dd>'+
    (others.length&&fits.length?'<dt>In another stream?</dt><dd><ul class="others">'+others.map(function(s){return '<li><b>'+esc(s.name)+'</b>: add '+esc(andList(p.streams[s.id].add))+'</li>'}).join('')+'</ul></dd>':'')+
    (parts?'<dt>CSEC subjects to take</dt><dd><ul class="ticks">'+parts.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul></dd>':'')+
    '</dl><div class="actions"><a class="nv-btn" href="mentors.html">Talk to a mentor</a>'+
    '<p class="quiet">Spot a mistake? <a href="'+FORM+'" target="_blank" rel="noopener">Send a correction</a></p></div></aside>';
  var steps=STAGES.map(function(G){
    var fs=p.fields.filter(function(f){return G.labels.indexOf(f[0])>-1}),ns=G.notes?p.notes:[];
    if(!fs.length&&!ns.length)return '';
    var body=fs.map(function(f){
      var lab={'Helpful subjects':'Most helpful','Current development':'Recent update','Alternative route':'Another way in','Specialisation':'Specialising','Professional route':'Professional route','Employers':'Employers'}[f[0]]||'';
      return '<p class="txt">'+(lab?'<span class="lab">'+esc(lab)+':</span> ':'')+(lab?f[1]:cap(f[1]))+'</p>'}).join('')
      +ns.map(function(t){return '<p class="txt">'+cap(t)+'</p>'}).join('');
    if(G.clamp&&body.replace(/<[^>]+>/g,'').length>260)body='<div class="more clamp"><div class="more-body">'+body+'</div><button type="button" class="more-btn">Show more</button></div>';
    return '<li class="nv-step'+(G.goal?' goal':'')+'"><p class="when">'+G.when+'</p><h3>'+G.title+'</h3>'+body+'</li>'}).join('');
  return '<article class="view profile">'+
    '<header class="head"><h2 class="nv-title">'+esc(p.name)+'</h2><p class="nv-summary"><span class="nv-status '+(p.status||'varies')+'">'+esc(st[0])+'.</span> '+esc(st[1])+'</p></header>'+
    facts+
    '<section class="nv-steps"><h2>How to get there</h2><ol>'+steps+'</ol></section>'+
    '<p class="source">From the Next Step Guyana Career Pathways Guide, last checked '+esc(D.meta['Last verified']||'')+'. Entry rules change, so always confirm with the school, college or university.</p></article>';
}
function stream(s){
  var good=P.filter(function(p){return p.streams[s.id].fit}),more=P.filter(function(p){return !p.streams[s.id].fit});
  function item(p,add){return '<li><button type="button" class="citem" data-id="'+p.id+'"><span class="n">'+esc(p.name)+'</span>'+(add?'<small>Add '+esc(andList(p.streams[s.id].add))+'</small>':'')+'</button></li>'}
  return '<article class="view">'+
    '<h2 class="nv-title">'+esc(s.name)+' stream</h2><p class="lead">'+esc(s.blurb)+'</p>'+
    '<section class="subjects"><h2>Usual subjects</h2><p>English A and Mathematics, plus '+esc(andList(STREAM_SUBJECTS[s.id]))+'. Exact subjects depend on what your school offers.</p></section>'+
    '<p class="note">A stream is not a final decision. Careers in the second list are still open to you if you add the subjects shown.</p>'+
    '<h2 class="group">Good fit <small>'+good.length+' careers</small></h2><ul class="clist">'+good.map(function(p){return item(p,false)}).join('')+'</ul>'+
    '<h2 class="group">Possible if you add subjects <small>'+more.length+' careers</small></h2><ul class="clist">'+more.map(function(p){return item(p,true)}).join('')+'</ul>'+
    '<p class="quiet stream-foot">Spot a mistake? <a href="'+FORM+'" target="_blank" rel="noopener">Send a correction</a>. Questions about a career? <a href="mentors.html">Talk to a mentor</a>.</p></article>';
}
/* Welcome: shown when someone opens Navi without picking a career */
var ROAD=[
  ['Choose your CSEC stream','Science, Business, Arts or Technical. See which one suits the career, and what to add if you are already in another.'],
  ['Pick your CSEC and CAPE subjects','The subjects to take in Forms 4 and 5, and in Form 6 if you go on to CAPE.'],
  ['University and training','The degrees, colleges, programmes and licences that lead into the career, in Guyana and abroad.'],
  ['Start your career','The first jobs and employers where people usually begin.']];
/* Short versions of three real Navi routes, for the example card in the banner */
var DEMO=[
  {t:'Doctor',id:'career-medical-doctor',r:['Science','English A, Maths, Biology, Chemistry, Physics. At CAPE: Biology and Chemistry.','MBBS at the University of Guyana, then registration with the Medical Council','Supervised internship in a hospital']},
  {t:'Accountant',id:'career-accountant-auditor',r:['Business','English A, Maths, Principles of Accounts, Principles of Business, Economics. At CAPE: Accounting and Economics.','BSc Accountancy, then ACCA or another professional qualification','Audit associate or accounts assistant']},
  {t:'Electrician',id:'career-electrician-electrical-installation-technician',r:['Technical / TVET','English A, Maths, Technical Drawing, Electrical Technology. CAPE is optional.','CVQ, a technical institute or an apprenticeship','Electrical-installation assistant or maintenance trainee']}];
var DLAB=['CSEC stream','Subjects','After school','First job'];
var head=document.getElementById('navi-head'),hTitle=head.querySelector('h1'),hLede=head.querySelector('.lede'),demo=document.getElementById('demo'),di=0,dTimer=null;
var still=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function demoShow(i,anim){di=i;var d=DEMO[i];
  [].forEach.call(demo.querySelectorAll('.demo-tab'),function(b,j){b.setAttribute('aria-selected',j===i)});
  demo.querySelector('.demo-road').innerHTML=d.r.map(function(v,j){return '<li'+(anim?' style="animation-delay:'+(j*110)+'ms"':'')+' class="'+(anim?'in':'')+(j===3?' goal':'')+'"><span>'+DLAB[j]+'</span><b>'+esc(v)+'</b></li>'}).join('');
  var a=demo.querySelector('.demo-link');a.href='#'+d.id;a.textContent='See the full route to '+(d.t==='Doctor'?'Medical Doctor':d.t)}
function demoBuild(){
  demo.innerHTML='<p class="demo-k">Here is what you get:</p><div class="demo-tabs" role="tablist" aria-label="Example careers">'+DEMO.map(function(d,i){return '<button type="button" role="tab" class="demo-tab" data-i="'+i+'">'+d.t+'</button>'}).join('')+'</div>'+
    '<ol class="demo-road"></ol><a class="demo-link" href="#"></a>';
  demo.addEventListener('click',function(e){var b=e.target.closest('.demo-tab');if(b){demoStop();demoShow(+b.getAttribute('data-i'),!still)}});
  demo.addEventListener('mouseenter',demoStop);demo.addEventListener('focusin',demoStop);
  demoShow(0,false)}
function demoStop(){if(dTimer){clearInterval(dTimer);dTimer=null}}
function demoStart(){demoStop();if(!still)dTimer=setInterval(function(){demoShow((di+1)%DEMO.length,true)},5000)}
function setHome(on){
  document.body.classList.toggle('nv-home',on);
  hTitle.textContent=on?'Welcome to Navi!':'Navi';
  hLede.innerHTML=on?'Your step-by-step roadmap to your dream career. Pick a career and Navi shows you the stream, subjects, training and first job that get you there.':'Your step-by-step roadmap to your dream career.';
  demo.hidden=!on; if(on){if(!demo.firstChild)demoBuild();demoStart()}else demoStop()}
function welcome(){
  return '<article class="view welcome">'+
    '<h2 class="nv-title">What\'s it about?</h2>'+
    '<p class="lead">Navi covers '+P.length+' careers. For each one it lays out the route, one stage at a time.</p>'+
    '<ol class="road">'+ROAD.map(function(r,i){return '<li><span class="road-n" aria-hidden="true">'+(i+1)+'</span><h3>'+r[0]+'</h3><p>'+r[1]+'</p></li>'}).join('')+'</ol>'+
    '<div class="start">'+
      '<div><h3>Know what you want to be?</h3><p>Type it in the search bar and pick your career.</p><button type="button" class="nv-btn" data-go-search>Search careers</button></div>'+
      '<div><h3>Not sure yet?</h3><p>Browse the careers that fit each CSEC stream.</p><div class="start-streams">'+S.map(streamLink).join('')+'</div></div>'+
    '</div></article>';
}
var view=document.getElementById('view');
view.addEventListener('click',function(e){
  var b=e.target.closest('.more-btn');if(b){b.parentNode.classList.remove('clamp');return}
  var c=e.target.closest('[data-id]');if(c){go(c.getAttribute('data-id'));return}
  var s=e.target.closest('[data-s]');if(s){go(s.getAttribute('data-s'));return}
  if(e.target.closest('[data-go-search]')){q.focus();var t=combo.getBoundingClientRect().top+window.scrollY-110;window.scrollTo({top:Math.max(0,t),behavior:'smooth'})}});
function go(id,first){
  if(!byId[id]&&!sById[id])id='';
  setHome(!id);
  view.innerHTML=byId[id]?career(byId[id]):sById[id]?stream(sById[id]):welcome();
  [].forEach.call(stabs.children,function(b){b.setAttribute('aria-pressed',b.getAttribute('data-s')===id)});
  try{history.replaceState(null,'',id?'#'+id:location.pathname+location.search)}catch(e){}
  if(!first){var top=view.getBoundingClientRect().top+window.scrollY-90;window.scrollTo({top:Math.max(0,top),behavior:'smooth'})}
}
document.addEventListener('click',function(e){if(e.target.closest('#navi-head [data-go-search]')){q.focus();var t=combo.getBoundingClientRect().top+window.scrollY-110;window.scrollTo({top:Math.max(0,t),behavior:'smooth'})}});
window.addEventListener('hashchange',function(){go(location.hash.slice(1))});
document.addEventListener('click',function(e){var a=e.target.closest('a[href^="#career-"]');if(a){e.preventDefault();go(a.getAttribute('href').slice(1))}});

go(location.hash.slice(1),true);
})();
