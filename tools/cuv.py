import re,glob,os
BOOKS=[('創','GEN'),('出','EXO'),('利','LEV'),('民','NUM'),('申','DEU'),('書','JOS'),('士','JDG'),('得','RUT'),('撒上','1SA'),('撒下','2SA'),('王上','1KI'),('王下','2KI'),('代上','1CH'),('代下','2CH'),('拉','EZR'),('尼','NEH'),('斯','EST'),('伯','JOB'),('詩','PSA'),('箴','PRO'),('傳','ECC'),('歌','SNG'),('賽','ISA'),('耶','JER'),('哀','LAM'),('結','EZK'),('但','DAN'),('何','HOS'),('珥','JOL'),('摩','AMO'),('俄','OBA'),('拿','JON'),('彌','MIC'),('鴻','NAM'),('哈','HAB'),('番','ZEP'),('該','HAG'),('亞','ZEC'),('瑪','MAL'),('太','MAT'),('可','MRK'),('路','LUK'),('約','JHN'),('徒','ACT'),('羅','ROM'),('林前','1CO'),('林後','2CO'),('加','GAL'),('弗','EPH'),('腓','PHP'),('西','COL'),('帖前','1TH'),('帖後','2TH'),('提前','1TI'),('提後','2TI'),('多','TIT'),('門','PHM'),('來','HEB'),('雅','JAS'),('彼前','1PE'),('彼後','2PE'),('約壹','1JN'),('約貳','2JN'),('約參','3JN'),('猶','JUD'),('啟','REV')]
ABBR=dict(BOOKS)
def load(d='/home/claude/usfm'):
    db={}
    for ab,code in BOOKS:
        fs=glob.glob(os.path.join(d,'*-'+code+'cmn-cu89t.usfm'))
        if not fs: continue
        ch=0; bk={}; cur=0
        for ln in open(fs[0],encoding='utf-8'):
            ln=ln.rstrip('\n')
            m=re.match(r'\\c (\d+)',ln)
            if m: ch=int(m.group(1)); cur=0; continue
            m=re.match(r'\\v (\d+)(?:-(\d+))? (.*)',ln)
            if m:
                t=m.group(3)
                t=re.sub(r'\\f .*?\\f\*','',t)
                t=re.sub(r'\\(?:pn|add|nd|wj|qt|k|tl|sc)\*?','',t)
                t=re.sub(r'\\[a-z0-9]+\*?','',t)
                t=t.replace('上帝','神').replace('着','著').strip() if False else t.replace('上帝','神').strip()
                bk.setdefault(ch,{})[int(m.group(1))]=t;cur=int(m.group(1))
                if m.group(2):
                    for _x in range(int(m.group(1))+1,int(m.group(2))+1): bk[ch][_x]=''
            else:
                m2=re.match(r'\\(q[0-9]?|p|m)\s+(.+)',ln)
                if m2 and ch and bk.get(ch) and cur:
                    t=m2.group(2)
                    t=re.sub(r'\\f .*?\\f\*','',t)
                    t=re.sub(r'\\(?:pn|add|nd|wj|qt|k|tl|sc)\*?','',t)
                    t=re.sub(r'\\[a-z0-9]+\*?','',t)
                    t=t.replace('上帝','神').strip()
                    if t: bk[ch][cur]=(bk[ch].get(cur,'')+t)
        db[ab]=bk
    return db
