# -*- coding: utf-8 -*-
# 用法：python3 tools/apply_names.py src/all.before-en.json src/all.json
import json,sys,os
sys.path.insert(0,os.path.dirname(__file__))
import names
src,dst=sys.argv[1],sys.argv[2]
d=json.load(open(src,encoding='utf8'))
def mapstr(x,fn):
    if isinstance(x,str): return fn(x)
    if isinstance(x,dict): return {k:mapstr(v,fn) for k,v in x.items()}
    if isinstance(x,list): return [mapstr(v,fn) for v in x]
    return x
ORD=['map','scene','story','outline','god','godv','man','mirror','apply','next']
out=[]
for l in d:
    l=mapstr(l,names.fix_aliases)
    seen=set();c=l['core'];nc={}
    for k in ORD+[k for k in c if k not in ORD]:
        if k in c: nc[k]=mapstr(c[k],lambda s:names.add_en(s,seen))
    l['core']=nc
    for g in ['live','full']:
        seen=set(); l[g]=mapstr(l[g],lambda s:names.add_en(s,seen))
    s=l['sermon'];full=s.pop('full',None);seen=set()
    l['sermon']=mapstr(s,lambda t:names.add_en(t,seen))
    if full is not None:
        seen=set();l['sermon']['full']=mapstr(full,lambda t:names.add_en(t,seen))
    for p in l['people']:
        n=p[0]
        e=names.EN.get(n) or names.CARD_ONLY.get(n)
        if e and '（' not in n: p[0]=n+'（'+e+'）'
    out.append(l)
json.dump(out,open(dst,'w',encoding='utf8'),ensure_ascii=False,indent=0)
