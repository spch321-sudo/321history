import ctypes,json,glob,sys
lib=ctypes.CDLL('libicuuc.so.74');lt=ctypes.CDLL('libicui18n.so.74')
id_=u'Traditional-Simplified'
err=ctypes.c_int(0)
op=lt.utrans_openU_74;op.restype=ctypes.c_void_p
idb=ctypes.create_string_buffer(id_.encode('utf-16-le')+b'\0\0')
t=op(idb,len(id_),0,None,0,None,ctypes.byref(err))
assert err.value<=0,err.value
tr=lt.utrans_transUChars_74
def conv(s):
    u=s.encode('utf-16-le');b=ctypes.create_string_buffer(u+b'\0'*200);n=ctypes.c_int32(len(u)//2);lim=ctypes.c_int32(len(u)//2);e=ctypes.c_int(0)
    tr(ctypes.c_void_p(t),b,ctypes.byref(n),100,0,ctypes.byref(lim),ctypes.byref(e))
    return b.raw[:n.value*2].decode('utf-16-le')
chars=set()
for f in glob.glob('/home/claude/hist/dist/*.json')+['/home/claude/hist/app/index.html']:
    chars|=set(open(f,encoding='utf-8').read())
m={}
for c in chars:
    if '㐀'<=c<='鿿':
        r=conv(c)
        if r and r!=c and len(r)==1:m[c]=r
extra={'著':'着'}
json.dump(m,open('/home/claude/hist/app/t2s.json','w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
print(len(m),conv('教會歷史聖經與神的國度'))
