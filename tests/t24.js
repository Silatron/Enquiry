// Gemini review 2 fixes
const {JSDOM}=require("jsdom");const fs=require("fs");const path=(require("path").join(__dirname,"..","public")+"/");
const html=fs.readFileSync(path+"index.html","utf8").replace(/<script src="(\w+\.js)"><\/script>/g,(m,f)=>"<script>"+fs.readFileSync(path+f,"utf8")+"</script>").replace(/<link[^>]+>/g,"");
const errs=[];let ok=0,bad=0;const check=(n,c)=>{if(c){ok++;console.log(" ok  ",n)}else{bad++;console.log(" FAIL",n)}};
const pk=(id)=>({rapport_delta:0,set_id:id,adopted:null,flags:[],coach:"c"});
function game(lock){
 const dom=new JSDOM(html,{runScripts:"dangerously",pretendToBeVisual:true,url:"https://example.test/",beforeParse(w){w.onerror=(m)=>errs.push(String(m));}});
 const w=dom.window,doc=w.document,E=w.__enquiry;let tag=null,picks=[];
 E.sample={json:async(p)=>{if(p.startsWith("You tag"))return tag;return picks.shift()||pk("NONE");}};
 const Q=async(k,q,t,ps)=>{tag={tag:t,sure:true,reason:"t",caution:"none",caution_missing:[],explains_purpose:true,threat_or_promise:false,follows_point:null};picks=ps.slice();await E.ask(q);return E.S.P[k].hist.filter(h=>h.t==="a").pop();};
 if(lock){E.S.scene.locked=1;E.S.scene.lockedAt=7*60;}
 E.openEnquiry();return {w,doc,E,S:E.S,Q};
}
const alerted=(S,re)=>S.alerts.some(a=>re.test(JSON.stringify(a)));
(async()=>{
 { const {E,S}=game(true);
   const o={id:"MPHONE",n:"Martin's phone download",h:4,d:54,ap:"warrant",cited:[],decideAt:E.now(),status:"asking"};S.orders.push(o);E.decide(o);
   check("warrant with no grounds refused even with the scene locked",o.status==="refused");
   S.pinned.push("OFFICE");const o2={...o,cited:["OFFICE"],status:"asking"};S.orders.push(o2);E.decide(o2);
   check("warrant with one ground approved",o2.status==="running");
   S.pinned.push("GATE","VCAM","MONEY","PRINT");
   const s1={id:"THOME",n:"Search of Tess's home",h:4,d:10,ap:"search",who:"tess",cited:["VCAM","HINE"],decideAt:E.now(),status:"asking"};
   S.pinned.push("HINE");S.orders.push(s1);E.decide(s1);
   check("search with grounds but no reason it's at the house refused",s1.status==="refused"&&alerted(S,/what you're after is at the house/));
   const s2={...s1,cited:["VCAM","HINE","PRINT"],status:"asking"};S.orders.push(s2);E.decide(s2);
   check("search with a nexus approved",s2.status==="running");
   check("Owen's home maps",JSON.stringify(E.localMatch("search","Search Owen's house for the boots"))==='{"ids":["OHOME"]}');
   check("Nadia's home maps",JSON.stringify(E.localMatch("search","Nadia Kerr's place"))==='{"ids":["NHOME"]}');
   E.land({id:"OHOME",n:"Search of Owen's home",status:"running",due:E.now()});
   check("status: pinning the gate log doesn't make anyone a person of interest",E.statusOf("tess")==="Witness"&&E.statusOf("owen")==="Witness"&&E.poiEv("tess"));
   S.poiMarks.push("nadia");check("player marks Nadia",E.statusOf("nadia")==="Person of interest");
   const v=S.P?null:null;
 }
 { const {E,S,doc}=game(false);
   S.pinned.push("PRINT");
   const it=E.boardItems().find(i=>i.code==="PRINT");check("unsecured scene: print chip says why",it&&/not secured/.test(it.taint||""));
   S.logged.push({id:"x",text:"Owen says he took the wine",code:"OTHEFT",k:"owen",taint:"no caution"});
   E.startIV("owen","");
   const chip=[...doc.querySelectorAll("#ivChips .chip")].find(c=>/no caution given/.test(c.textContent));
   check("interview chip shows the taint reason",!!chip);
   S.pinned.push("STAFF");const pv=doc.createElement("div");E.viewPeople(pv);check("people tab has a mark button",/Mark as person of interest/.test(pv.textContent));
 }
 { const {E,S,doc}=game(false);
   S.pinned.push("GATE","SERVO");S.clashes=[{a:"GATE",b:"SERVO",why:""}];
   E.startIV("tess","");const pc=[...doc.querySelectorAll("#ivChips .chip.pair")];
   check("pair chip from the player's own link",pc.length===1&&/vs/.test(pc[0].textContent));
   pc[0].click();check("pair puts both items",S.P.tess.pending.length===2);
   const bv=doc.createElement("div");S.scene.bagged=["mphone"];E.viewBoard(bv);check("board lists exhibits",/EX01: Martin's phone \(Faraday bag\)/.test(bv.textContent));
 }
 { const {E,S,Q}=game(false);
   S.pinned.push("GATE","SERVO","MONEY","PANEL");E.startIV("tess","");
   S.P.tess.dumpNC=true;S.P.tess.pending=["GATE"];
   const a=await Q("tess","What about the gate log?","EVIDENCE_PUT",[pk("T_L2")]);
   check("Tess stays no comment after the three-item dump, even when evidence is put",S.P.tess.lay.main===1&&a&&S.P.tess.hist.some(h=>/no comment for the rest/.test(h.c||"")));
 }
 { const {E,S}=game(false);
   const ph=E.photoHead();check("head close-up photo logged",ph&&ph.key==="head"&&S.scene.photos.length===1);

 }
 { const {E,S}=game(false); S.pinned.push("BARS","SERVO","NCAR","OAKSTAFF");
   check("Nadia ruled out by the bar staff plus the bar cameras",E.grade({finding:"tess",att:{nadia:["OAKSTAFF","BARS"]},weak:"",summary:""}).st.nadia.full);
   check("a clean ute alone no longer covers her courtyard gap",!E.grade({finding:"tess",att:{nadia:["BARS","NCAR"]},weak:"",summary:""}).st.nadia.full); }
 console.log("errors",errs);console.log("ok",ok,"bad",bad);process.exit(0);
})();
