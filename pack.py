# Builds one/ : the whole site as a single deployable folder. A product's extra photos travel in one file, p/<id>.json.
import os,re,json,base64,shutil,collections,sys
os.system('sh build.sh'); S='site'; O=sys.argv[1]; os.makedirs(O+'/p')  # always a new folder; stops if it exists
src=''.join(open('src/'+f).read() for f in os.listdir('src'))+open('site/index.html').read()
sets=collections.defaultdict(dict)
for d in 'dms':
    for f in os.listdir(f'{S}/{d}'):
        m=re.fullmatch(r'(.+)-(\d+)\.webp',f)
        if m: sets[d,m[1]][int(m[2])]=f'{S}/{d}/{f}'
dark=re.search(r'DARK = `(.*?)`',src,re.S)[1]; night=[r.split('|')[1] for r in dark.strip().split('\n')]
packed=set(); n=0
def pack(id,files):
    global n
    if not files: return
    json.dump({k:'data:image/webp;base64,'+base64.b64encode(open(p,'rb').read()).decode() for k,p in sorted(files.items())},open(f'{O}/p/{id}.json','w'),separators=(',',':')); packed.update(files.values()); n+=1
for (d,id),v in sets.items():
    if d=='d': pack(id,v)
    elif d=='m' and id!='hero': pack(id,{k:p for k,p in v.items() if k>1 and f'm/{id}-{k}.webp' not in src})
    elif d=='s' and id in night: pack(id,{k:p for k,p in v.items() if k>1})
os.makedirs(O+'/b')
for name,rx in {'doors':r'k-.+-[12]\.webp','letters':r'[lpd]-\d\.webp','icons':r'i-\d+\.svg'}.items():
    fs=[f for f in os.listdir(S+'/s') if re.fullmatch(rx,f)]
    json.dump({f.rsplit('.',1)[0]:('data:image/svg+xml' if f.endswith('svg') else 'data:image/webp')+';base64,'+base64.b64encode(open(f'{S}/s/{f}','rb').read()).decode() for f in fs},open(f'{O}/b/{name}.json','w'),separators=(',',':')); packed.update(f'{S}/s/{f}' for f in fs)
packed.update(f'{S}/s/{f}.webp' for f in [f'm-{i}' for i in range(2,13)]+'tear-h tear-look rip-h coat-w contact cut-1 help dot ring stitch thread success'.split())  # scraped, not shown
for r,_,fs in os.walk(S):
    for f in fs:
        p=os.path.join(r,f)
        if p in packed or f=='.DS_Store': continue
        q=os.path.relpath(p,S); 
        os.makedirs(os.path.dirname(f'{O}/{q}') or O,exist_ok=True); shutil.copyfile(p,f"{O}/{q}")
tot=sum(len(f) for _,_,f in os.walk(O)); print('packs',n,'files',tot,'MB',round(sum(os.path.getsize(os.path.join(r,f)) for r,_,fs in os.walk(O) for f in fs)/1e6,1))
print(collections.Counter(os.path.relpath(r,O) for r,_,fs in os.walk(O) for f in fs)); print('night',len(night))
big=sorted((os.path.getsize(f'{O}/p/{f}')//1024,f) for f in os.listdir(O+'/p')); print('pack KB median',big[len(big)//2],'max',big[-3:])
h=open(O+'/index.html').read(); a='<script src="site.js">'; assert a in h; open(O+'/index.html','w').write(h.replace(a,'<script>window.PACKED=1</script>\n'+a))
