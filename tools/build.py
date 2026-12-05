import json,re,os,shutil,sys
# 路徑一律以本檔所在的 repo 為準（up1205 起不再寫死 /home/claude/hist）
TOOLS=os.path.dirname(os.path.abspath(__file__))
ROOT=os.path.dirname(TOOLS)
sys.path.insert(0,TOOLS)
import cuv
from PIL import Image,ImageDraw,ImageFont
SRC=ROOT+'/src/all.json'
OUT=os.environ.get('HIST_OUT','/tmp/hist321_dist')   # 輸出資料夾（預設不放進 repo）
APP=TOOLS                                             # 範本：tools/index.html（@@VER@@）、tools/sw.js（__VER__）、tools/manifest.json
import time
VER=os.environ.get('HIST_VER') or ('1.8.'+time.strftime('%Y%m%d%H%M'))
PARTS=[
 (1,'第一部','使徒時代','聖靈建立教會'),
 (2,'第二部','教父與信經','逼迫中的見證與真理的釐清'),
 (3,'第三部','中世紀','權力、分裂與暗夜中的星火'),
 (4,'第四部','宗教改革','回到聖經，回到恩典'),
 (5,'第五部','復興與差傳','敬虔、覺醒與走向萬國'),
 (6,'第六部','二十世紀','聖靈、福音派與兩次大戰'),
 (7,'第七部','中華教會','福音在華人中的足跡'),
 (8,'第八部','歷史的規律與你','驕傲與謙卑的循環，末後的位置')]
d=json.load(open(SRC,encoding='utf-8'))
if os.path.exists(OUT): shutil.rmtree(OUT)
os.makedirs(OUT)
db=cuv.load()
# strip spacing artifacts from \pn markers
def clean(t):
    t=re.sub(r'\s+',' ',t)
    t=re.sub(r'(?<=[　-鿿，。；：、！？「」『』）（]) (?=[　-鿿，。；：、！？「」『』）（])','',t)
    return t.strip()
names=sorted(set(list(cuv.ABBR)+['羅馬書','創世記','詩篇']),key=len,reverse=True)
FULL={'羅馬書':'羅','創世記':'創','詩篇':'詩'}
pat=re.compile('('+'|'.join(names)+r')\s?(\d{1,3}):(\d{1,3})(?:[-–](\d{1,3}))?')
s=json.dumps(d,ensure_ascii=False)
verses={};missing=[]
for m in pat.finditer(s):
    b=FULL.get(m.group(1),m.group(1));c=int(m.group(2));v=int(m.group(3));e=int(m.group(4) or v)
    for x in range(v,e+1):
        t=db.get(b,{}).get(c,{}).get(x)
        if t is None: missing.append('%s %d:%d'%(b,c,x));continue
        
        if t: verses['%s %d:%d'%(b,c,x)]=clean(t)
print('verses',len(verses),'missing',sorted(set(missing)))
json.dump(verses,open(OUT+'/verses.json','w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
idx={'v':VER,'parts':[{'p':p,'name':a,'t':b,'sub':c} for p,a,b,c in PARTS],'lessons':[]}
for L in d:
    idx['lessons'].append({k:L[k] for k in ('n','part','t','era','axis') }|({'draft':True} if L.get('draft') else {}))
    json.dump(L,open(OUT+'/L%02d.json'%L['n'],'w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
json.dump(idx,open(OUT+'/index.json','w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
open(OUT+'/index.html','w',encoding='utf-8').write(open(APP+'/index.html',encoding='utf-8').read().replace('@@VER@@',VER))
open(OUT+'/version.json','w').write('{"v":"%s"}'%VER)
sw=open(APP+'/sw.js',encoding='utf-8').read().replace('__VER__',VER)
open(OUT+'/sw.js','w',encoding='utf-8').write(sw)
shutil.copy(APP+'/manifest.json',OUT+'/manifest.json')
# ---- English
BIB=os.environ.get('HIST_BIBLE','/home/claude/spch321-sudo/bible/')
toc=json.load(open(BIB+'toc.json'))
codes=list(cuv.ABBR.keys())
abbr_to_id={a:t['id'] for a,t in zip(codes,toc)}
id_shard={t['id']:t['shard'] for t in toc}
shards={}
def enbook(bid):
    sh=id_shard[bid]
    if sh not in shards: shards[sh]=json.load(open(BIB+'bible.en.%s.json'%sh,encoding='utf-8'))
    return shards[sh][bid]
def en_chapter(bid,c):
    out={}
    ch=enbook(bid)[c-1]
    for blk in ch:
        v=None
        for el in blk:
            if isinstance(el,int): v=el
            elif isinstance(el,str) and v is not None and el not in ('p','q','q1','q2','m','b'):
                out[v]=(out.get(v,'')+' '+el).strip()
    return out
cache={}
ven={}
for k in verses:
    m=re.match(r'^(.+?) (\d+):(\d+)$',k)
    if not m: continue
    ab,c,v=m.group(1),int(m.group(2)),int(m.group(3))
    if ab not in abbr_to_id: continue
    key=(ab,c)
    if key not in cache:
        try: cache[key]=en_chapter(abbr_to_id[ab],c)
        except Exception as e: cache[key]={}
    t=cache[key].get(v)
    if t:
        t=re.sub(r'\[[^\]]*\]','',t); t=re.sub(r'\s+',' ',t).strip()
        ven[k]=t
json.dump(ven,open(OUT+'/verses-en.json','w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
print('verses-en',len(ven),'of',len(verses))
EN_PARTS={1:('Part 1','The Apostolic Age','The Spirit builds the church'),2:('Part 2','Fathers and Creeds','Witness under persecution; clarifying the truth'),3:('Part 3','The Middle Ages','Power, division, and sparks in the dark'),4:('Part 4','The Reformation','Back to Scripture, back to grace'),5:('Part 5','Revival and Mission','Piety, awakening, and going to the nations'),6:('Part 6','The Twentieth Century','The Spirit, evangelicals, and two world wars'),7:('Part 7','The Chinese Church','The gospel\'s footsteps among the Chinese'),8:('Part 8','Patterns of History and You','The cycle of pride and humility; our place in the last days')}
os.makedirs(OUT+'/en',exist_ok=True)
eidx={'v':VER,'parts':[{'p':p,'name':EN_PARTS[p][0],'t':EN_PARTS[p][1],'sub':EN_PARTS[p][2]} for p,a,b2,c2 in PARTS],'lessons':[]}
for L in d:
    f=ROOT+'/src/en/L%02d.json'%L['n']
    if os.path.exists(f):
        E=json.load(open(f,encoding='utf-8'))
        eidx['lessons'].append({'n':L['n'],'part':L['part'],'t':E['t'],'era':E['era'],'axis':E['axis'],'en':1}|({'draft':True} if L.get('draft') else {}))
        shutil.copy(f,OUT+'/en/L%02d.json'%L['n'])
    else:
        eidx['lessons'].append({k:L[k] for k in ('n','part','t','era','axis')}|{'en':0}|({'draft':True} if L.get('draft') else {}))
json.dump(eidx,open(OUT+'/en/index.json','w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
print('en lessons',sum(x['en'] for x in eidx['lessons']))
# up1205：功能模組（朗讀、小智、美圖、共讀、QR、peerjs、簡體對照）原樣複製；它們的原始檔就在 repo 根目錄
for f in ('t2s.json','peerjs.min.js','tts321.js','xz2.js','xzm.js','qrcode.js','studio.js','media.js'):
    shutil.copy(ROOT+'/'+f,OUT+'/'+f)
shutil.copytree(ROOT+'/img',OUT+'/img')
# icons
cv=Image.open(ROOT+'/img/cover-tc.jpg')
for sz in (192,512):
    cv.resize((sz,sz),Image.LANCZOS).save(OUT+'/icon-%d.png'%sz)
mk=Image.new('RGB',(512,512),(59,42,26));mk.paste(cv.resize((360,360),Image.LANCZOS),(76,76));mk.save(OUT+'/icon-maskable-512.png')
print('built',os.listdir(OUT)[:8],sum(os.path.getsize(OUT+'/'+f) for f in os.listdir(OUT)))
