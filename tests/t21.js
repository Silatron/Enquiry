const {JSDOM}=require("jsdom");const fs=require("fs");const path=(require("path").join(__dirname,"..","public")+"/");
const html=fs.readFileSync(path+"index.html","utf8").replace(/<script src="(\w+\.js)"><\/script>/g,(m,f)=>"<script>"+fs.readFileSync(path+f,"utf8")+"</script>").replace(/<link[^>]+>/g,"");
const errs=[];
const mk=()=>{const dom=new JSDOM(html,{runScripts:"dangerously",pretendToBeVisual:true,url:"https://example.test/",beforeParse(w){w.onerror=(m)=>errs.push(String(m));w.__spoke=0;w.speechSynthesis={speak:()=>{w.__spoke++},cancel:()=>{},getVoices:()=>[],addEventListener:()=>{}};w.SpeechSynthesisUtterance=function(t){this.text=t};w.localStorage.clear&&w.localStorage.clear();}});return dom;};
let ok=0,bad=0;const check=(n,c)=>{if(c){ok++;console.log(" ok  ",n)}else{bad++;console.log(" FAIL",n)}};
const pk=(id)=>({rapport_delta:0,set_id:id,adopted:null,flags:[],coach:"c"});
(async()=>{
 let dom=mk(),w=dom.window,doc=w.document,E=w.__enquiry,C=w.CASE_DATA||null;
 const render=f=>{const v=doc.createElement("div");f(v);return v};
 let tag=null,picks=[];E.sample={json:async(p)=>{if(p.startsWith("You tag"))return tag;return picks.shift()||pk("NONE");}};
 const Q=async(k,q,t,ps,caut="none")=>{tag={tag:t,sure:true,reason:"t",caution:caut,caution_missing:[],explains_purpose:true,threat_or_promise:false,follows_point:null};picks=ps.slice();await E.ask(q);return E.S.P[k].hist.filter(h=>h.t==="a").pop();};
 E.openEnquiry();const S=E.S;
 // ---- new request: panel installer's code records
 const lm=x=>JSON.stringify(E.localMatch("logs",x));
 check("installer code records -> PCODES "+lm("Records from the gas panel installer of who holds the manager codes"),/PCODES/.test(lm("Records from the gas panel installer of who holds the manager codes"))&&!/GATE/.test(lm("Records from the gas panel installer of who holds the manager codes")));
 check("gas panel log -> PANEL only",lm("the gas panel log for Friday night")==='{"ids":["PANEL"]}');
 check("gate log -> GATE",lm("gate keypad entry log")==='{"ids":["GATE"]}');
 check("gate codes -> GATE",/GATE/.test(lm("who used which gate codes"))&&!/PCODES/.test(lm("who used which gate codes")));
 check("panel log and code holders -> both",/PANEL/.test(lm("download the panel event log and the installer's list of manager codes"))&&/PCODES/.test(lm("download the panel event log and the installer's list of manager codes")));
 E.submitRequest({id:"logs",n:"System or device logs",h:1},"installer code records",{ids:["PCODES"]},[],{});
 const po=S.orders.find(o=>o.id==="PCODES");check("PCODES ordered",po&&po.status==="running");
 E.skip(po.due-E.now()+1);E.tick(true);
 check("PCODES landed",po.status==="landed");
 S.pinned.push("PCODES");
 let tv=render(E.viewTime);check("timeline fine with PCODES",errs.length===0);
 // ---- duty boss: tips only, nothing cited
 S.intel=S.intel||[];S.pinned.push("CS_4");
 const o1={id:"TPHONE",n:"Phone records: Tess",h:3,d:24,ap:"phone",who:"tess",cited:["CS_4"],decideAt:E.now(),status:"asking"};S.orders.push(o1);E.decide(o1);
 check("boss: tip alone isn't grounds",o1.status==="refused"&&S.alerts.some(a=>/anonymous tip on its own/i.test(a.x||a.text||JSON.stringify(a))));
 const o2={id:"OPHONE",n:"Phone records: Owen",h:3,d:24,ap:"phone",who:"owen",cited:[],decideAt:E.now(),status:"asking"};S.orders.push(o2);E.decide(o2);
 check("boss: nothing cited",o2.status==="refused"&&S.alerts.some(a=>/haven't given me any grounds/i.test(JSON.stringify(a))));
 // ---- tip triage
 let card=E.docCard("CS_4");const tb=[...card.querySelectorAll("button")].find(b=>b.textContent==="Noise");check("tip has triage buttons",!!tb);tb.click();check("triage saved",S.triage.CS_4==="noise");
 check("non-tip has no triage",![...E.docCard("PANEL").querySelectorAll("button")].some(b=>b.textContent==="Noise"));
 // ---- scene photo count
 S.scene.photos=[{key:"a",id:null,name:"x",n:1},{key:"b",id:null,name:"y",n:2}];check("photo count on scene tab",/2 scene photos taken/.test(render(E.viewScene).textContent));
 // ---- case data
 check("bar cameras show the courtyard gap",/smoking courtyard, which has no camera/.test(fs.readFileSync(path+"case.js","utf8")));
 check("servo glare car 23:12 and 23:29",/Fri 23:12 light-coloured car/.test(fs.readFileSync(path+"case.js","utf8"))&&/Fri 23:29 light-coloured car/.test(fs.readFileSync(path+"case.js","utf8")));
 check("Nadia accused line exists",/"N_ACCUSED"/.test(fs.readFileSync(path+"data.js","utf8")));
 check("installer code follow-up exists",/N_F_CODES_TECH/.test(fs.readFileSync(path+"followups.js","utf8")));
 // ---- replay button
 E.startIV("nadia","");
 check("replay shown after the first line",!doc.getElementById("replayBtn").hidden);
 await new Promise(r=>setTimeout(r,6000));
 const vs=doc.getElementById("voice");const hasPhone=[...vs.options].some(o=>o.value==="phone");
 if(hasPhone){vs.value="phone";const s0=w.__spoke;doc.getElementById("replayBtn").click();await new Promise(r=>setTimeout(r,50));check("replay speaks the last line",w.__spoke===s0+1);}else check("voice options exist ("+[...vs.options].map(o=>o.value)+")",false);
 vs.value="off";const before=S.P.nadia.hist.length;doc.getElementById("replayBtn").click();check("replay with voice off adds nothing to the interview",S.P.nadia.hist.length===before);
 // ---- chips: shown items last
 S.pinned.push("PANEL","BARS");E.renderIV();
 S.P.nadia.shown.push("PANEL");E.renderIV();const chs=[...doc.getElementById("ivChips").querySelectorAll("button")].map(b=>b.textContent);
 check("shown evidence sorted last",chs[chs.length-1]==="Gas panel log");
 console.log("errors",errs);
 console.log("ok",ok,"bad",bad);process.exit(0);
})();
