import json,sys,os,re
sys.path.insert(0,'/home/claude/hist/tools')
import cuv
toc=json.load(open('/home/claude/spch321-sudo/bible/toc.json'))
EN_NAME={}
for (ab,code),t in zip(cuv.ABBR.items(),toc):EN_NAME[ab]=t['en']
_names=sorted(list(cuv.ABBR)+['羅馬書','創世記','詩篇'],key=len,reverse=True)
EN_NAME.update({'羅馬書':'Romans','創世記':'Genesis','詩篇':'Psalms'})
REF1=re.compile('('+'|'.join(_names)+r')\s?(\d{1,3}):(\d{1,3})(?:[-–](\d{1,3}))?')
def auto(s):
    t=s.strip()
    if t in('A','B','C'):return t
    m=REF1.fullmatch(t)
    if m:return '%s %s:%s%s'%(EN_NAME[m.group(1)],m.group(2),m.group(3),('–'+m.group(4)) if m.group(4) else '')
    return None
SRC='/home/claude/hist/src/all.json';EN='/home/claude/hist/src/en'
def leaves(o,p=()):
    if isinstance(o,dict):
        for k,v in o.items():
            if k in('n','part','k','g'):continue
            yield from leaves(v,p+(k,))
    elif isinstance(o,list):
        for i,v in enumerate(o):yield from leaves(v,p+(i,))
    elif isinstance(o,str) and o.strip():yield p,o
def get(L):return list(leaves(L))
def extract(n):
    L=json.load(open(SRC))[n-1]
    out=[]
    for i,(p,s) in enumerate(get(L)):
        if auto(s) is not None:continue
        out.append('%d\t%s'%(i,s.replace('\n','\\n')))
    return '\n'.join(out)
def setp(o,p,v):
    for k in p[:-1]:o=o[k]
    o[p[-1]]=v
def apply(n):
    L=json.load(open(SRC))[n-1];lv=get(L)
    tr={}
    f=EN+'/L%02d.txt'%n
    for line in open(f,encoding='utf-8'):
        line=line.rstrip('\n')
        if not line.strip():continue
        i,_,t=line.partition('\t');tr[int(i)]=t.replace('\\n','\n')
    for i,(p,s) in enumerate(lv):
        a=auto(s)
        if a is not None:tr[i]=a
    miss=[i for i in range(len(lv)) if i not in tr]
    for i,(p,s) in enumerate(lv):
        if i in tr:setp(L,p,tr[i])
    for q in L.get('quiz',[]):
        if isinstance(q,dict) and q.get('g')=='應用':q['g']='Application'
    json.dump(L,open(EN+'/L%02d.json'%n,'w',encoding='utf-8'),ensure_ascii=False)
    print('L%d leaves %d missing %d'%(n,len(lv),len(miss)),miss[:10])
if __name__=='__main__':
    {'extract':lambda:print(extract(int(sys.argv[2]))),'apply':lambda:apply(int(sys.argv[2]))}[sys.argv[1]]()
