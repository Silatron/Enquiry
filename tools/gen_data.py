import re,json
D='/home/user/doc/'
t=open(D+'clips.txt').read()
def rows(body,ncols):
    cells=[c.strip() for c in re.split(r'\s*\|\s*\n',body)]
    out=[];row=[]
    for c in cells:
        if re.fullmatch(r'[A-Z][A-Z0-9_]+',c) and c!='ID':
            if row: out.append(row)
            row=[c]
        elif row: row.append(c)
    if row: out.append(row)
    return [r for r in out if len(r)>=ncols]
pre={'T':'tess','N':'nadia','O':'owen','J':'jordy','C':'callum','H':'hine','P':'priya'}
secmap={'Tess':'tess','Nadia':'nadia','Owen':'owen','Jordy':'jordy','Callum':'callum','Hine':'hine','Priya':'priya'}
CL={k:[] for k in pre.values()};EXT={}
cur=None
for b in re.split(r'\n(?=#+ )',t):
    m=re.match(r'(#+) (.*)',b)
    if not m: continue
    lvl,title=len(m.group(1)),m.group(2)
    body=b[m.end():]
    if lvl==2:
        cur=next((v for k,v in secmap.items() if title.startswith(k)),'extra' if title.startswith('Extra') else None)
        continue
    if cur in pre.values():
        for r in rows(body,4): CL[cur].append(dict(id=r[0],mood=r[1],line=r[2],when=r[3]))
    elif cur=='extra':
        if title.startswith('Silence'):
            cells=[x.strip() for x in re.split(r'\s*\|\s*\n',body) if x.strip()]
            i=cells.index('Check')+1;rr=[]
            while i+4<len(cells) and re.fullmatch(r'[A-Z][A-Z0-9_]+',cells[i]): rr.append(cells[i:i+5]);i+=5
            for r in rr:
                ch=pre[r[0][0]];CL[ch].append(dict(id=r[0],mood=r[1],line=r[3],when='Silence extension after '+r[2]+' (played by the game, never pick)'))
                for a in re.split(r'\s+or\s+',r[2]): EXT[a.strip()]=r[0]
        elif title.startswith('Caution') or title.startswith('Driving') or title.startswith('Follow'):
            for r in rows(body,4):
                ch=pre[r[0][0]];w=r[2] if not title.startswith('Driving') else 'Driving arrest pretext: '+r[2]
                CL[ch].append(dict(id=r[0],mood=r[1],line=r[3],when=w))
        elif title.startswith('Deflection'):
            for r in rows(body,3):
                ch=pre[r[0][0]];CL[ch].append(dict(id=r[0],mood=r[1],line=r[2],when='Stock'))
# demo-added deflections for the other four (flagged for the production pack)
add={'nadia':[('N_NOREM_3','plain',"Couldn't tell you. Wasn't paying attention to that."),('N_DIDNT_1','dry',"Didn't notice, sorry.")],
     'callum':[('C_NOREM_3','plain',"I honestly can't recall that."),('C_DIDNT_1','plain',"I didn't notice, sorry.")],
     'hine':[('H_NOREM_3','rueful',"Oh, it's gone, love. I can't recall."),('H_DIDNT_1','warm',"I didn't notice that, sorry.")],
     'priya':[('P_NOREM_3','plain',"I can't recall that detail."),('P_DIDNT_1','plain',"I didn't notice that, I'm afraid.")]}
for ch,l in add.items():
    for i,m,x in l: CL[ch].append(dict(id=i,mood=m,line=x,when='Stock (added in the demo)',added=1))
# fix a parse quirk: clean "when" of trailing table text
for ch in CL:
    for c in CL[ch]:
        c['line']=c['line'].replace('’',"'").replace('“','"').replace('”','"')
        c['when']=c['when'].replace('’',"'").replace('“','"').replace('”','"')
c=open(D+'chars.txt').read()
B={}
for b in re.split(r'\n(?=## )',c):
    m=re.match(r'## (\w+)',b)
    if m and m.group(1) in secmap:
        B[secmap[m.group(1)]]=re.sub(r'\n+','\n',b.split('\n',1)[1]).strip().replace('’',"'").replace('“','"').replace('”','"')
    if m and m.group(1)=='Duty': B['boss']=re.sub(r'\n+','\n',b.split('\n',1)[1]).strip()
j=open('/mnt/project-files/enquiry/jordy-test/index.html').read()
RULES=re.search(r'const RULES=`(.*?)`;',j,re.S).group(1)
out='/* Generated from the Case 1 Doc tabs (Character prompts, Clip scripts). */\nwindow.CASE_DATA='+json.dumps(dict(clips=CL,ext=EXT,briefs=B,rules=RULES),ensure_ascii=False,indent=0)+';\n'
open('/home/user/build/data.js','w').write(out)
print({k:len(v) for k,v in CL.items()},len(out),EXT)
