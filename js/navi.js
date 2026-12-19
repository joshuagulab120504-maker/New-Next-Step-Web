/* Navi: search, stream browsing and career pathways.
   data/navi.js is the index (names, groups, streams); each career's details
   load from data/career-pages/<career>.json when it is opened. */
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
  {k:'cape',when:'Form 6, if you stay on',title:'Useful CAPE subjects',labels:['Form 6 — recommended CAPE','Form 6 or post-CSEC'],optional:true},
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
/* Short card name: the first part of a long name ("Data Scientist / Artificial-Intelligence ..." -> "Data Scientist") */
/* Short card name for long titles. When the first part is a field ("Biomedical-Equipment / ... Technician"),
   add the job word from the end so it still reads as a job: "Biomedical Equipment Technician". */
function short(n){
  if(n.length<=34)return n;
  var ps=n.split(' / '),o=ps[0];
  for(var i=1;i<ps.length&&o.length<12;i++)o+=' / '+ps[i];
  var job=n.split(' ').pop();
  if(o.indexOf(' ')<0&&!/(ist|er|or|ian|person)$/i.test(o)&&o!==job)o=o.replace(/-/g,' ')+' '+job;
  return o}
function streamLink(s){return '<button type="button" class="lnk" data-s="'+s.id+'">'+esc(s.name)+'</button>'}
/* Careers in the new format (v2): key facts, "Where are you now?", then a route of six stops.
   Each stop has a short line (shown closed) and the full paragraph (shown open). */
var NOW=[['f13','Forms 1–3'],['csec','Forms 4–5'],['cape','Form 6'],['train','After school'],['uni','At college or UG']];
var STOP2=[['f13','Forms 1–3'],['csec','Forms 4–5 · CSEC'],['cape','Form 6 · CAPE'],['train','After school · Training'],['uni','University'],['job','First job']];
var NEED={required:'needed for this career',stepup:'a step up, not needed to start',common:'common, not required',rare:'not the usual route'};
var here='csec';try{here=localStorage.getItem('ns-now')||'csec'}catch(e){}
function backLink(){return from&&sById[from]?'<button type="button" class="back" data-s="'+from+'">Back to '+esc(sById[from].name)+' stream</button>':'<a class="back" href="#find" data-find>Back to search</a>'}
function career2(p){
  var fits=S.filter(function(s){return p.streams[s.id].fit}),all=fits.length===S.length;
  var ask='<span class="cp-ask">Not confirmed yet. Know the answer? <a href="'+FORM+'" target="_blank" rel="noopener">Help us keep this updated</a></span>';
  function fact(x){return x?esc(x.v)+' <a class="cp-src" href="'+esc(x.src)+'" target="_blank" rel="noopener">Source</a>':ask}
  var other={};S.forEach(function(s){if(!p.streams[s.id].fit){var a=andList(p.streams[s.id].add);(other[a]=other[a]||[]).push(s.name)}});
  var keys=Object.keys(other);
  var alt=all?'Any stream works for this career, so choose the one with the subjects you enjoy most.':
    '<b>Best stream to choose in Form 3: '+esc(fits.map(function(s){return s.name}).join(' or '))+'.</b> '+
    (keys.length===1?'In any other stream? Add '+esc(keys[0])+'.':keys.map(function(a){var n=other[a];return 'In the '+esc(n.length>1?n.slice(0,-1).join(', ')+' or '+n[n.length-1]:n[0])+' stream? Add '+esc(a)+'.'}).join(' '));
  var rows=[['What they do',esc(p.what),'lead'],["Where you'd work",p.where],['Expected pay',fact(p.pay)],['Estimated years of study',fact(p.years)],
    ['Best CSEC stream',all?'Any stream works':fits.map(streamLink).join(' or ')]];
  var route=STOP2.map(function(t,i){var st=p.stops[t[0]],me=t[0]===here,opt=st.optional||st.need==='rare';
    return '<li class="cp-stop'+(opt?' opt':'')+(i===STOP2.length-1?' end':'')+(me?' here open':'')+'">'+
      '<button type="button" class="cp-h" aria-expanded="'+me+'"><span class="cp-lab">'+t[1]+(st.optional?' <em>· optional</em>':'')+(st.need?' <em>· '+NEED[st.need]+'</em>':'')+(me?' <span class="cp-you">You are here</span>':'')+'</span>'+
      '<span class="cp-short">'+st.short+'</span></button>'+
      '<div class="cp-d"><p>'+st.detail+'</p>'+(t[0]==='f13'?'<p class="cp-alt">'+alt+'</p>':'')+'</div></li>'}).join('');
  return '<article class="view cpage">'+
    '<header>'+backLink()+'<p class="cp-kick">'+esc(p.field)+'</p><h2 class="nv-title">'+esc(p.name)+'</h2></header>'+
    '<dl class="cp-facts">'+rows.map(function(r){return '<div><dt>'+r[0]+'</dt><dd'+(r[2]?' class="'+r[2]+'"':'')+'>'+r[1]+'</dd></div>'}).join('')+'</dl>'+
    '<div class="cp-now" role="group" aria-label="Where are you now?"><span>Where are you now?</span>'+
      NOW.map(function(n){return '<button type="button" data-now="'+n[0]+'" aria-pressed="'+(n[0]===here)+'">'+n[1]+'</button>'}).join('')+'</div>'+
    '<p class="cp-tools"><button type="button" data-all>Open all</button></p>'+
    '<ol class="cp-route">'+route+'</ol>'+
    '<section class="cp-end"><h2>Next steps</h2><p class="cp-cta"><a href="mentors.html">Talk to a mentor &rarr;</a><a href="opportunities.html">See open opportunities &rarr;</a></p></section>'+
    '<section class="cp-end"><h2>Spot a mistake or something missing?</h2><p>Requirements change, and you may know something we don\'t. <a href="'+FORM+'" target="_blank" rel="noopener">Send a correction or suggestion &rarr;</a></p></section>'+
    '<p class="source">Checked '+esc(p.checked||'')+'. Entry rules change each intake, so always confirm with the school, college or employer. Job descriptions are adapted from O*NET 30.3 by the U.S. Department of Labor, Employment and Training Administration (USDOL/ETA), used under the CC BY 4.0 licence.</p></article>';
}
function career(p){
  if(p.v===2)return career2(p);
  var st=STATUS[p.status]||STATUS.varies;
  var fits=S.filter(function(s){return p.streams[s.id].fit}),others=S.filter(function(s){return !p.streams[s.id].fit});
  /* First CSEC subject line that is a simple list (the recommended line, else "Helpful subjects") */
  var parts=null,partsFrom='';
  p.fields.forEach(function(f){if(!parts&&(f[0]==='Forms 4–5 — recommended CSEC'||f[0]==='Helpful subjects')){parts=subjParts(f[1]);if(parts)partsFrom=f[0]}});
  var facts='<aside class="facts" aria-label="Key facts"><h2>Key facts</h2><dl>'+
    '<dt>Best CSEC stream</dt><dd>'+(fits.length?fits.map(streamLink).join(', '):'Any stream, with the subjects listed')+'</dd></dl>'+
    (others.length&&fits.length?'<details class="others"><summary>Taking a different stream?</summary><ul>'+others.map(function(s){return '<li><b>'+esc(s.name)+'</b>: add '+esc(andList(p.streams[s.id].add))+'</li>'}).join('')+'</ul></details>':'')+
    '<div class="actions"><a class="nv-btn" href="mentors.html">Talk to a mentor</a>'+
    '<p class="quiet">Spot a mistake? <a href="'+FORM+'" target="_blank" rel="noopener">Send a correction</a></p></div></aside>';
  var steps=STAGES.map(function(G){
    var fs=p.fields.filter(function(f){return G.labels.indexOf(f[0])>-1}),ns=G.notes?p.notes:[];
    if(!fs.length&&!ns.length)return '';
    /* CSEC step: the subjects as a tick list, once (the "Most helpful" line repeats them) */
    var ticks='';
    if(G.k==='csec'&&parts){
      var rest=fs.filter(function(f){return f[0]!==partsFrom&&!(partsFrom==='Forms 4–5 — recommended CSEC'&&f[0]==='Helpful subjects')});
      /* Use the tick list when it is the main subject list; if a fuller sentence is also there, keep the text instead */
      if(partsFrom==='Forms 4–5 — recommended CSEC'||!rest.length){
        ticks='<ul class="ticks">'+parts.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul>';
        fs=rest;
      }
    }
    var body=ticks+fs.map(function(f){
      var lab={'Helpful subjects':'Most helpful','Current development':'Recent update','Alternative route':'Another way in','Specialisation':'Specialising','Professional route':'Professional route','Employers':'Employers'}[f[0]]||'';
      return '<p class="txt">'+(lab?'<span class="lab">'+esc(lab)+':</span> ':'')+(lab?f[1]:cap(f[1]))+'</p>'}).join('')
      +ns.map(function(t){return '<p class="txt">'+cap(t)+'</p>'}).join('');
    if(G.clamp&&body.replace(/<[^>]+>/g,'').length>260)body='<div class="more clamp"><div class="more-body">'+body+'</div><button type="button" class="more-btn">Show more</button></div>';
    /* Form 6 is a choice, not a requirement: say so, and say it plainly when the guide calls CAPE optional */
    var title=G.title;
    if(G.optional&&/CAPE is optional/i.test(fs.map(function(f){return f[1]}).join(' '))){
      title='CAPE is optional';
      body=body.replace(/>CAPE is optional (for )/i,'>For ');
    }
    return '<li class="nv-step'+(G.goal?' goal':'')+(G.optional?' optional':'')+'"><p class="when">'+G.when+'</p><h3>'+title+'</h3>'+body+'</li>'}).join('');
  var back=from&&sById[from]?'<button type="button" class="back" data-s="'+from+'">Back to '+esc(sById[from].name)+' stream</button>':'<a class="back" href="#find" data-find>Back to search</a>';
  return '<article class="view profile">'+
    '<header class="head">'+back+'<h2 class="nv-title">'+esc(p.name)+'</h2><p class="nv-summary"><span class="nv-status '+(p.status||'varies')+'">'+esc(st[0])+'.</span> '+esc(st[1])+'</p></header>'+
    '<section class="nv-steps"><h2>How to get there</h2><ol>'+steps+'</ol></section>'+
    facts+
    '<p class="source">From the Next Step Guyana Career Pathways Guide, last checked '+esc(D.meta['Last verified']||'')+'. Entry rules change, so always confirm with the school, college or university.</p></article>';
}
function stream(s){
  var good=P.filter(function(p){return p.streams[s.id].fit}),more=P.filter(function(p){return !p.streams[s.id].fit});
  function groups(list,add){
    var g={};list.forEach(function(p){(g[p.field]=g[p.field]||[]).push(p)});
    return Object.keys(g).sort(function(a,b){return g[b].length-g[a].length||a.localeCompare(b)}).map(function(k){
      var ps=g[k].sort(function(a,b){return a.name.localeCompare(b.name)});
      /* Two careers can shorten to the same name (e.g. two "Cosmetologist" roles): show those in full */
      var seen={};ps.forEach(function(p){var k2=short(p.name);seen[k2]=(seen[k2]||0)+1});
      return '<section class="cgroup"><h3>'+esc(k)+' <small>'+ps.length+'</small></h3><ul class="cgrid">'+ps.map(function(p){
        var nm=seen[short(p.name)]>1?p.name:short(p.name);
        return '<li><button type="button" class="ccard" data-id="'+p.id+'" title="'+esc(p.name)+'"><span class="n">'+esc(nm)+'</span>'+(add?'<small>Add '+esc(andList(p.streams[s.id].add))+'</small>':'')+'</button></li>'}).join('')+'</ul></section>'}).join('');
  }
  return '<article class="view sview">'+
    '<header class="shead"><a class="back" href="#find" data-find>Back to search</a><h2 class="nv-title">'+esc(s.name)+' stream</h2><p class="lead">'+esc(s.blurb)+'</p></header>'+
    '<section class="subjects"><h2>Subjects you usually take</h2><p class="subj-line">'+['English A','Mathematics'].concat(STREAM_SUBJECTS[s.id]).map(esc).join(', ')+'.</p><p class="quiet">Exact subjects depend on what your school offers.</p></section>'+
    '<h2 class="sect">Careers that fit <small>'+good.length+'</small></h2>'+groups(good,false)+
    '<section class="also"><button type="button" class="also-btn" aria-expanded="false"><span><b>More careers you can still reach</b>'+
      '<small>'+more.length+' careers that need one or two extra subjects</small></span><span class="chev" aria-hidden="true"></span></button>'+
      '<div class="also-body" hidden>'+groups(more,true)+'</div></section>'+
    '<p class="quiet stream-foot">Spot a mistake? <a href="'+FORM+'" target="_blank" rel="noopener">Send a correction</a>. Questions about a career? <a href="mentors.html">Talk to a mentor</a>.</p></article>';
}
/* Welcome box (no career picked) and the search screen (#find) */
var head=document.getElementById('navi-head'),wel=document.getElementById('nv-welcome'),find=document.getElementById('nv-find'),
    tools=document.querySelector('.nv-tools'),toolsWrap=tools.querySelector('.wrap'),streamsNav=document.querySelector('nav.streams'),
    findSlot=document.getElementById('find-slot'),findStreams=document.getElementById('find-streams');
findStreams.innerHTML=S.map(function(s){return '<button type="button" class="fs" data-s="'+s.id+'">'+esc(s.name)+'</button>'}).join('');
findStreams.addEventListener('click',function(e){var b=e.target.closest('[data-s]');if(b)go(b.getAttribute('data-s'))});
function setMode(m){/* m: 'home' | 'find' | 'page' */
  document.body.classList.toggle('nv-home',m!=='page');
  var ft=document.querySelector('.site-footer');if(ft)ft.hidden=m!=='page';
  wel.hidden=m!=='home';find.hidden=m!=='find';head.hidden=m!=='page';tools.hidden=m!=='page';streamsNav.hidden=m!=='page';
  if(m==='find'){if(combo.parentNode!==findSlot)findSlot.appendChild(combo)}else if(combo.parentNode!==toolsWrap)toolsWrap.appendChild(combo)}
function welcome(){return ''}
var view=document.getElementById('view'),from='';
view.addEventListener('click',function(e){
  var b=e.target.closest('.more-btn');if(b){b.parentNode.classList.remove('clamp');return}
  var rt=e.target.closest('[data-retry]');if(rt){go(rt.getAttribute('data-retry'));return}
  var nb=e.target.closest('[data-now]');if(nb){here=nb.getAttribute('data-now');try{localStorage.setItem('ns-now',here)}catch(x){}var y=window.scrollY;view.innerHTML=career(byId[want]);window.scrollTo(0,y);return}
  var hb=e.target.closest('.cp-h');if(hb){var li=hb.parentNode,o=!li.classList.contains('open');li.classList.toggle('open',o);hb.setAttribute('aria-expanded',o);return}
  var ob=e.target.closest('[data-all]');if(ob){var open=ob.textContent==='Open all';[].forEach.call(view.querySelectorAll('.cp-stop'),function(l){l.classList.toggle('open',open);l.querySelector('.cp-h').setAttribute('aria-expanded',open)});ob.textContent=open?'Close all':'Open all';return}
  var fb=e.target.closest('[data-find]');if(fb){e.preventDefault();try{history.pushState(null,'','#find')}catch(x){}go('find');return}
  var ab=e.target.closest('.also-btn');if(ab){var open=ab.getAttribute('aria-expanded')!=='true';ab.setAttribute('aria-expanded',open);ab.nextElementSibling.hidden=!open;return}
  var c=e.target.closest('[data-id]');if(c){go(c.getAttribute('data-id'));return}
  var s=e.target.closest('[data-s]');if(s){go(s.getAttribute('data-s'));return}
  if(e.target.closest('[data-go-search]')){q.focus();var t=combo.getBoundingClientRect().top+window.scrollY-110;window.scrollTo({top:Math.max(0,t),behavior:'smooth'})}});
/* Career details load on demand. Once loaded they stay in memory. */
function load(p,cb){
  if(p._ok){cb();return}
  var x=new XMLHttpRequest();
  x.open('GET','data/career-pages/'+p.id.slice(7)+'.json?v='+(D.meta.v||''));
  x.onload=function(){
    if(x.status>=200&&x.status<300){try{var d=JSON.parse(x.responseText);for(var k in d)p[k]=d[k];p._ok=true;cb();return}catch(e){}}
    cb(true)};
  x.onerror=function(){cb(true)};
  x.send();
}
function loading(){return '<article class="view profile"><p class="nv-wait" role="status">Loading the career guide…</p></article>'}
function failed(id){return '<article class="view profile"><p class="nv-wait" role="alert">We couldn\'t load this career. Check your connection and try again.</p><p><button type="button" class="nv-btn" data-retry="'+id+'">Try again</button></p></article>'}
var want='';
function go(id,first){
  if(id!=='find'&&!byId[id]&&!sById[id])id='';
  if(sById[id]||id==='find'||!id)from=sById[id]?id:'';
  setMode(!id?'home':id==='find'?'find':'page');
  want=id;
  if(byId[id]&&!byId[id]._ok){
    view.innerHTML=loading();
    load(byId[id],function(err){if(want!==id)return;view.innerHTML=err?failed(id):career(byId[id])});
  } else view.innerHTML=byId[id]?career(byId[id]):sById[id]?stream(sById[id]):'';
  if(id==='find'){try{history.replaceState(null,'','#find')}catch(e){}setTimeout(function(){q.focus()},50);window.scrollTo(0,0);return}
  [].forEach.call(stabs.children,function(b){b.setAttribute('aria-pressed',b.getAttribute('data-s')===id)});
  try{history.replaceState(null,'',id?'#'+id:location.pathname+location.search)}catch(e){}
  if(!first){var top=view.getBoundingClientRect().top+window.scrollY-90;window.scrollTo({top:Math.max(0,top),behavior:'smooth'})}
}
document.addEventListener('click',function(e){if(e.target.closest('#nv-welcome [data-go-search]')){try{history.pushState(null,'','#find')}catch(x){}go('find')}});
/* "Back to Navi" on the search screen returns to the welcome card */
document.addEventListener('click',function(e){if(e.target.closest('[data-home]')){try{history.pushState(null,'',location.pathname+location.search)}catch(x){}go('');window.scrollTo(0,0)}});
window.addEventListener('hashchange',function(){go(location.hash.slice(1))});
document.addEventListener('click',function(e){var a=e.target.closest('a[href^="#career-"]');if(a){e.preventDefault();go(a.getAttribute('href').slice(1))}});

go(location.hash.slice(1),true);
})();
