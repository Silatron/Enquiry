const {JSDOM}=require("jsdom");const fs=require("fs"),os=require("os"),path=require("path"),cp=require("child_process");
const WHO=process.argv[4]||"tess",PRE=new RegExp("^"+WHO[0].toUpperCase()+"_");
const out=path.join(os.tmpdir(),"enquiry-zz-"+process.pid+".html");
cp.execFileSync(process.execPath,[path.join(__dirname,"build-single.js"),out]);
const html=fs.readFileSync(out,"utf8").replace(/<link[^>]+>/g,"");
const dom=new JSDOM(html,{runScripts:"dangerously",pretendToBeVisual:true,url:"https://example.test/"});
const w=dom.window;const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
  for(let i=0;i<40&&!(w.__enquiry&&w.claude);i++)await sleep(100);await sleep(600);
  const E=w.__enquiry;E.openEnquiry();
  const txt=fs.readFileSync(path.resolve(process.argv[2]),"utf8");
  const ONLY=+process.argv[3]||0;let ivn=0,skip=false;const P=()=>E.S.P[WHO];let lockN=0,n=0,right=0,stock=0,iv=0;const STOCK=/^[A-Z]_(DUNNO|NOTSURE|NOREM|WHAT|DIDNT|ALL|TOLD)_\d+$|^NOD$|_CURT$|^(DUNNO|NOTSURE|NOREMEMBER|TOLD|WHATMEAN|CURT)$/;
  const c0=w.CASE.PEOPLE[WHO];const fresh=()=>{const P0=E.S.P[WHO];Object.assign(P0,{rap:c0.start,pre:0,lay:Object.fromEntries(Object.keys(c0.lay).map(n=>[n,1])),shown:[],pending:[],hist:[],closedRun:0,flags:[],adopted:[],recentStock:[],usedExt:[],played:[],probed:[],set:[],lawyer:false,dumpNC:false,unavail:0,over:false});E.S.logged=[];E.S.pinned=[];E.startIV(WHO,"");};
  for(const raw of txt.split("\n")){const line=raw.trim();if(!line)continue;
    if(line.startsWith("#")){ if(/INTERVIEW/.test(line)){ ivn++; skip=ONLY&&ivn!==ONLY; if(!skip){fresh(); console.log(line);} } continue;} if(skip)continue;
    if(line.startsWith("!put ")){const c=line.slice(5).trim();const st=(w.CASE.STATE||{})[c];if(st){if(!E.S.logged.some(l=>l.code===c))E.S.logged.push({id:"dev_"+c,text:st.n,code:c,k:"other"});}else if(!E.S.pinned.includes(c))E.S.pinned.push(c);if(!P().pending.includes(c))P().pending.push(c);continue;}
    const [q,exp]=line.split("|").map(x=>x.trim());const ok=exp.split(/\s+/);const said=new Set(P().hist.filter(h=>h.t==="a").map(h=>h.k));const fol=id=>{for(const tp of (w.FOLLOW||{})[WHO]||[])for(const pt of tp.pts)if(pt.q.some(x=>x[0]===id))return pt.from.some(f=>said.has(f));return true;};const avail=ok.filter(id=>(PRE.test(id)||(WHO==="jordy"&&/^[A-Z][A-Z0-9_]+$/.test(id)&&!/^(STOCK|GAP|NOD)$/.test(id)))&&E.needMet(WHO,id)&&fol(id));const before=P().hist.length;await E.ask(q);await sleep(+process.env.WAIT||1100);
    const tg=((w.CASE.PEOPLE[WHO]||{}).habits||{}).tangent||{};
    const got=P().hist.slice(before).filter(h=>h.t==="a").map(h=>h.k===tg.line?tg.on:h.k);
    const hit=got.some(k=>ok.includes(k)||((ok.includes("STOCK")||ok.includes("GAP"))&&STOCK.test(k)))||(ok.includes("NOD")&&!got.length);
    const st=!hit&&got.length&&got.every(k=>STOCK.test(k));n++;if(hit)right++;if(st)stock++;
    const locked=!hit&&!avail.length&&!ok.some(x=>/^(STOCK|GAP|NOD)$/.test(x));if(locked)lockN++;console.log((hit?"ok   ":locked?"LOCK ":st?"STOCK":"MISS ")+q+" -> "+(got.join(",")||"nothing")+(hit?"":" (wanted "+ok.join("/")+") ["+(w.ENQ_LASTPICK||"")+"]"));w.ENQ_LASTPICK="";
  }
  console.log("score "+right+"/"+n+", honest stock "+stock+", wrong "+(n-right-stock)+", of which locked "+lockN);try{fs.unlinkSync(out)}catch(e){};process.exit(0);
})();
