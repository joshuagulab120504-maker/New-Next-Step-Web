"""Rebuild data/navi.js from the Career Pathways Guide.
The guide lives in data/careers/: README.md holds the intro, rules and
checklist, and each career has its own file (data/careers/<career>.md).
Usage:  python3 tools/build-navi.py
        python3 tools/build-navi.py --guide out.md   (also write the whole guide as one file)
"""
import re, json, sys, html, os, glob
HERE=os.path.dirname(os.path.abspath(__file__))
DIR=os.path.join(HERE,'..','data','careers')

def read_career(path):
    t=open(path,encoding='utf-8').read()
    m=re.match(r'---\n(.*?)\n---\n',t,re.S)
    if not m: sys.exit('No front matter in '+path)
    meta=dict(re.findall(r'^(\w+):\s*(.*)$',m.group(1),re.M))
    if 'id' not in meta: sys.exit('No id in '+path)
    body=t[m.end():].strip('\n').split('\n')
    name=next((l[3:] for l in body if l.startswith('## ')),'')
    return meta['id'],name,body,meta

V2={}  # careers in the new format (format: 2), parsed separately below
def assemble(full=False):
    readme=open(os.path.join(DIR,'README.md'),encoding='utf-8').read().split('\n')
    mark=[i for i,l in enumerate(readme) if l.startswith('<!-- CAREER PROFILES')][0]
    careers=[read_career(f) for f in glob.glob(os.path.join(DIR,'*.md')) if not f.endswith('README.md')]
    ids=[c[0] for c in careers]
    dup={i for i in ids if ids.count(i)>1}
    if dup: sys.exit('Duplicate career ids: '+', '.join(sorted(dup)))
    careers.sort(key=lambda c:re.sub('[\u2705\U0001F7E1\u26a0\ufe0f]','',c[1]).strip().casefold())  # A to Z by career name
    out=readme[:mark]
    for cid,name,body,meta in careers:
        if meta.get('format')=='2' and not full:
            V2[cid]=(body,meta)
            # The old parser only needs the name, groups and CSEC line (for streams)
            keep=[l for l in body if l.startswith('## ') or l.startswith('**Buckets:**')]
            body=keep+['**Forms 4–5 — recommended CSEC:** '+meta.get('csec','')]
        out+=['<a id="%s"></a>'%cid,'']+body+['','---','']
    return out+readme[mark+1:]

src=assemble()
if '--guide' in sys.argv:
    open(sys.argv[sys.argv.index('--guide')+1],'w',encoding='utf-8').write('\n'.join(assemble(True)))

def inline(t):
    t=html.escape(t.strip(), quote=False)
    def link(m):
        txt,url=m.group(1),m.group(2)
        if url.startswith('#career-'): return '<a href="#%s" class="xref">%s</a>'%(url[1:],txt)
        if url.startswith('#bucket-'): return '<a href="#%s" class="xref">%s</a>'%(url[1:],txt)
        return '<a href="%s" target="_blank" rel="noopener">%s</a>'%(html.escape(url,quote=True),txt)
    t=re.sub(r'\[([^\]]+)\]\(([^)\s]+)\)',link,t)
    t=re.sub(r'\*\*([^*]+)\*\*',r'<b>\1</b>',t)
    t=re.sub(r'(?<![\w*])\*([^*]+)\*(?!\w)',r'<i>\1</i>',t)
    return t

# ---- buckets (Part 2 matrix) ----
start=src.index('## Eleven-bucket subject-planning matrix'); end=[i for i,l in enumerate(src) if l.startswith('# PART 3')][0]
buckets=[]; cur=None
for l in src[start:end]:
    m=re.match(r'<a id="(bucket-[^"]+)"></a>',l)
    if m: cur={'id':m.group(1),'fields':[]}; buckets.append(cur); continue
    if cur and l.startswith('## '): cur['name']=l[3:].strip(); continue
    m=re.match(r'\*\*([^*]+?):\*\*\s*(.*)',l)
    if cur and m: cur['fields'].append([m.group(1),inline(m.group(2))])

# ---- profiles (Part 5) ----
pstart=[i for i,l in enumerate(src) if l.startswith('# PART 5')][0]; pend=[i for i,l in enumerate(src) if l.startswith('# PART 6')][0]
profiles=[]; cur=None
for l in src[pstart:pend]:
    m=re.match(r'<a id="(career-[^"]+)"></a>',l)
    if m: cur={'id':m.group(1),'fields':[],'notes':[]}; profiles.append(cur); continue
    if not cur: continue
    if l.startswith('## '):
        t=l[3:].strip(); st=''
        for e,k in [('✅','ok'),('🟡','varies'),('⚠️','talent')]:
            if e in t: st=k; t=t.replace(e,'').strip()
        cur['name']=t; cur['status']=st; continue
    if l.strip() in ('','---'): continue
    m=re.match(r'\*\*([^*]+?):\*\*\s*(.*)',l)
    if m:
        lab,val=m.group(1).strip(),m.group(2)
        if lab=='Buckets':
            cur['buckets']=re.findall(r'\]\(#(bucket-[^)]+)\)',val); continue
        cur['fields'].append([lab,inline(val)]); continue
    t=l.strip()
    if t.startswith('- '): t=t[2:]
    if cur['fields'] and not l.startswith(('-','**')) and cur['fields'][-1] and False: pass
    cur['notes'].append(inline(t))
meta={}
for l in src[:12]:
    m=re.match(r'\*\*(Edition|Last verified|Coverage):\*\*\s*(.*)',l)
    if m: meta[m.group(1)]=m.group(2).strip()
out={'meta':meta,'buckets':buckets,'profiles':profiles}
d=out

# ---- streams ----
import collections
SUBJ=[ # canonical, regex (order matters for overlaps)
 ('Human & Social Biology',r'human and social biology|human & social biology|social biology|biology/human'),
 ('Biology',r'(?<!social )\bbiology\b'),
 ('Chemistry',r'\bchemistry\b'),('Physics',r'\bphysics\b'),
 ('Integrated Science',r'integrated science'),
 ('Additional Mathematics',r'additional mathematics|additional maths'),
 ('Agricultural Science',r'agricultural science|cvq agro'),
 ('Information Technology',r'information technology|\bIT\b|computer science'),
 ('EDPM',r'\bEDPM\b'),
 ('Principles of Business',r'principles of business|principles of accounts/business|business subjects|business administration'),
 ('Principles of Accounts',r'principles of accounts|\baccounts\b'),
 ('Economics',r'\beconomics\b'),('Office Administration',r'office administration'),
 ('Social Studies',r'social studies'),('Geography',r'\bgeography\b'),
 ('Caribbean History',r'caribbean history|\bhistory\b'),
 ('English B',r'english b\b|literature'),('Modern language',r'modern language|spanish|french'),
 ('Music',r'\bmusic\b'),('Theatre Arts',r'theatre arts'),('Visual Arts',r'visual arts'),
 ('Physical Education',r'physical education'),
 ('Technical Drawing',r'technical drawing'),
 ('Industrial Technology',r'industrial technology|building technology|mechanical(?:/metalwork)? technology|mechanical engineering technology|electrical(?:/| and | & )?(?:electronic )?technology|electronics|technical subjects|the most relevant technical'),
 ('CVQ/SCCP',r'\bcvq\b|\bsccp\b'),
 ('Food & Nutrition',r'food(?:,| and)? nutrition|family and resource|clothing|commercial food'),
 ('A science',r'accepted science|\bthe sciences\b|\bscience\b(?! and)'),
]
STREAMS=[
 {'id':'stream-science','name':'Science','blurb':'For health, engineering, technology, lab and environmental careers.',
  'subjects':['Biology','Chemistry','Physics','Integrated Science','Human & Social Biology','Additional Mathematics','Agricultural Science','Geography','Information Technology','Physical Education','A science']},
 {'id':'stream-business','name':'Business','blurb':'For accounting, banking, management, marketing and running a business.',
  'subjects':['Principles of Business','Principles of Accounts','Economics','Office Administration','EDPM','Information Technology','Social Studies','Geography','Integrated Science','Human & Social Biology','Physical Education','A science']},
 {'id':'stream-arts','name':'Arts / Humanities','blurb':'For law, media, teaching, languages, public service and the creative arts.',
  'subjects':['English B','Caribbean History','Geography','Social Studies','Modern language','Music','Theatre Arts','Visual Arts','Information Technology','Integrated Science','Human & Social Biology','Physical Education','A science']},
 {'id':'stream-tvet','name':'Technical / TVET','blurb':'For trades, construction, energy, mechanics and other hands-on technical careers.',
  'subjects':['Technical Drawing','Industrial Technology','CVQ/SCCP','Food & Nutrition','Agricultural Science','Information Technology','Integrated Science','Physical Education','A science']},
]
def subjects(text):
    t=re.sub('<[^>]+>','',text); found=[]
    for name,rx in SUBJ:
        for m in re.finditer(rx,t,re.I): found.append((m.start(),name))
    found.sort(); out=[]
    for _,n in found:
        if n not in out: out.append(n)
    # generic 'A science' is redundant if a named science is present
    if 'A science' in out and any(s in out for s in ['Biology','Chemistry','Physics','Integrated Science','Human & Social Biology']): out.remove('A science')
    return out
stats=collections.Counter()
for p in d['profiles']:
    src=[v for l,v in p['fields'] if l=='Forms 4–5 — recommended CSEC'] or [v for l,v in p['fields'] if l.startswith('Forms 4–5')] or [v for l,v in p['fields'] if l=='Helpful subjects']
    key=subjects(' '.join(src))[:3]
    p['key']=key; p['streams']={}
    for s in STREAMS:
        miss=[k for k in key if k not in s['subjects']]
        fit = not miss or (len(key)==3 and miss==[key[2]])
        p['streams'][s['id']]={'fit':fit,'add':[] if fit else miss[:2]}
        stats[(s['name'],fit)]+=1
d['streams']=STREAMS

bname={b['id']:b.get('name','') for b in d['buckets']}
# Each career keeps its first (main) field, used to group the stream pages.
# FIELD_FIX moves careers whose first listed field is not where a student would look for them.
FIELD_FIX={
 'Technology':['Data Analyst','Data Scientist','ICT / Data-Processing'],
 'Business & Entrepreneurship':['Actuary','Economics and Supply Chain','Office Administration','Office Clerk','Customer-Service','Project / Operations','Real-Estate','Logistics, Port'],
 'Law & Humanities':['Lawyer','Magistrate','Paralegal','Librarian','Religious Vocation'],
 'Public Service & Government':['Customs Officer','NGO','Policy Analyst','Firefighter','Other Protective','Disaster-Risk'],
 'Agriculture':['Agricultural Scientist','Agroprocessor','Agroprocessing','Aquaculture','Fisheries','Forester','Crop / Livestock','Agricultural Engineer'],
 'Engineering':['Chemical / Process','Mining Engineer','Petroleum Engineer','Renewable-Energy','Aircraft Maintenance','Ocean-Going'],
 'Education':['Lecturer','Special Education','Guidance Counsellor','Early-Childhood / Childcare'],
 'Sports':['Coach, Official'],
}
for x in d['profiles']:
    x['field']=bname.get((x.get('buckets') or [''])[0],'Other')
    for f,names in FIELD_FIX.items():
        if any(x['name'].startswith(n) for n in names): x['field']=f
d.pop('buckets',None)
for x in d['profiles']: x.pop('buckets',None); x.pop('key',None)
# ---- careers in the new format: key facts + six stops ----
STOPS=[('Forms 1–3','f13'),('Forms 4–5','csec'),('Form 6','cape'),('After school','train'),('University','uni'),('First job','job')]
NEED={'needed':'required','step up':'stepup','common':'common','not usual':'rare'}
def fact(t):
    t=t.strip()
    if not t or t.lower().startswith('not confirmed'): return None
    m=re.match(r'(.*?)\s*Source:\s*\[[^\]]*\]\((https://[^)\s]+)\)\s*$',t)
    if not m: sys.exit('A pay or years line needs "Source: [label](https://...)" at the end: '+t)
    return {'v':m.group(1).rstrip(' .'),'src':m.group(2)}
def parse_v2(cid,body,meta):
    f={};stops={};cur=None
    for l in body:
        m=re.match(r'### (.+?)(?: \((optional|needed|step up|common|not usual)\))?\s*$',l)
        if m:
            key=next((k for t,k in STOPS if m.group(1).startswith(t)),None)
            if not key: sys.exit('%s: unknown stop "%s"'%(cid,m.group(1)))
            cur=stops[key]={'short':'','detail':[]}
            if m.group(2)=='optional': cur['optional']=True
            elif m.group(2): cur['need']=NEED[m.group(2)]
            continue
        if cur is not None:
            if not l.strip(): continue
            if not cur['short'] and re.match(r'\*\*.+\*\*\s*$',l): cur['short']=inline(l.strip()[2:-2]); continue
            cur['detail'].append(inline(l)); continue
        m=re.match(r'\*\*([^*]+?):\*\*\s*(.*)',l)
        if m: f[m.group(1)]=m.group(2).strip()
    missing=[k for t,k in STOPS if k not in stops]+[k for k in ('What they do',"Where you'd work",'Expected pay','Years of study') if k not in f]
    if missing: sys.exit('%s: missing %s'%(cid,', '.join(missing)))
    for k in stops: stops[k]['detail']=' '.join(stops[k]['detail'])
    return {'v':2,'what':f['What they do'],'where':inline(f["Where you'd work"]),'pay':fact(f['Expected pay']),
            'years':fact(f['Years of study']),'checked':meta.get('checked',''),'stops':stops}

# ---- write: a small index for lists and search, plus one detail file per career ----
import hashlib
OUT=os.path.join(HERE,'..','data','career-pages')
os.makedirs(OUT,exist_ok=True)
DETAIL=('fields','notes')
pages={}
for x in d['profiles']:
    pages[x['id']]={k:x.pop(k) for k in DETAIL if k in x}
    if x['id'] in V2:
        pages[x['id']]=parse_v2(x['id'],*V2[x['id']]); x['v']=2
d['meta']['v']=hashlib.sha1(json.dumps(pages,sort_keys=True,ensure_ascii=False).encode()).hexdigest()[:10]
keep=set()
for cid,body in pages.items():
    name=cid[len('career-'):]+'.json'; keep.add(name)
    with open(os.path.join(OUT,name),'w',encoding='utf-8') as f:
        f.write(json.dumps(body,ensure_ascii=False,separators=(',',':')))
for old in os.listdir(OUT):
    if old.endswith('.json') and old not in keep: os.remove(os.path.join(OUT,old))
with open(os.path.join(HERE,'..','data','navi.js'),'w',encoding='utf-8') as f:
    f.write("""/* =====================================================================
   NAVI DATA: generated from the Next Step Guyana Career Pathways Guide.
   Don't edit this file (or data/career-pages/) by hand. To update a career,
   edit its file in data/careers/ and rebuild:
     python3 tools/build-navi.py
   This file is the small index (names, groups, streams). Each career's
   details are in data/career-pages/<career>.json, loaded when opened.
   ===================================================================== */
window.NAVI = """+json.dumps(d,ensure_ascii=False,separators=(',',':'))+';\n')
print(len(d['profiles']),'careers: index in data/navi.js, details in data/career-pages/')
