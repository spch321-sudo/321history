import json,re,os,shutil,sys
sys.path.insert(0,'/home/claude/hist/tools')
import cuv
from PIL import Image,ImageDraw,ImageFont
SRC='/home/claude/hist/src/all.json'
OUT='/home/claude/hist/dist'
APP='/home/claude/hist/app'
import time
VER='1.7.'+time.strftime('%Y%m%d%H%M')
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
for f in ('t2s.json','peerjs.min.js'):
    shutil.copy(APP+'/'+f,OUT+'/'+f)
shutil.copytree(APP+'/img',OUT+'/img')
# icons
cv=Image.open(APP+'/img/cover-tc.jpg')
for sz in (192,512):
    cv.resize((sz,sz),Image.LANCZOS).save(OUT+'/icon-%d.png'%sz)
print('built',os.listdir(OUT)[:8],sum(os.path.getsize(OUT+'/'+f) for f in os.listdir(OUT)))
