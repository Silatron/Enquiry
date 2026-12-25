const {JSDOM}=require("jsdom");const fs=require("fs");const path=(require("path").join(__dirname,"..","public")+"/");
const html=fs.readFileSync(path+"index.html","utf8").replace(/<script src="(\w+\.js)"><\/script>/g,(m,f)=>"<script>"+fs.readFileSync(path+f,"utf8")+"</script>").replace(/<link[^>]+>/g,"");
const errs=[];
const dom=new JSDOM(html,{runScripts:"dangerously",pretendToBeVisual:true,url:"https://example.test/",beforeParse(w){w.onerror=(m)=>errs.push(String(m));}});
const w=dom.window,doc=w.document;const E=w.__enquiry;
let tag=null,picks=[];
E.sample={json:async(p)=>{if(p.startsWith("You tag"))return tag;return picks.shift()||pk("NONE");}};
const pk=(id)=>({rapport_delta:0,set_id:id,adopted:null,flags:[],coach:"c"});
let ok=0,bad=0;const check=(n,c)=>{if(c){ok++;console.log(" ok  ",n)}else{bad++;console.log(" FAIL",n)}};
async function Q(k,q,t,ps,caut="none",miss=[]){tag={tag:t,sure:true,reason:"t",caution:caut,caution_missing:miss,explains_purpose:true,threat_or_promise:false,follows_point:null};picks=ps.slice();await E.ask(q);return E.S.P[k].hist.filter(h=>h.t==="a").pop();}
const render=f=>{const v=doc.createElement("div");f(v);return v};
const at=(min)=>{E.S.skip+=min-E.now();E.tick(true);};
(async()=>{
 E.openEnquiry();const S=E.S;
 // caution in two parts
 E.startIV("owen","");
 let a=await Q("owen","You don't have to say anything and it's recorded","OPEN_TEDS",[pk("O_JOB")],"partial",[3]);
 check("partial flagged with missing lawyer part",/so far it leaves out the right to speak to a lawyer/.test(a.c)&&!S.P.owen.cautionGiven);
 a=await Q("owen","You can also talk to a lawyer without delay, in private and free","OTHER",[],"partial",[1,2]);
 check("top-up completes the caution ("+a.p+")",S.P.owen.cautionGiven&&/completed/.test(a.p));
 // a fresh session forgets old parts
 E.startIV("nadia","");
 a=await Q("nadia","You can talk to a lawyer","OPEN_TEDS",[pk("N_L1")],"partial",[1,2]);
 check("one part alone isn't a caution",!S.P.nadia.cautionGiven);
 // phone: no made-up power, and a lawful re-examination
 const sel=E.S;S.scene.bagged=["mphone"];
 S.orders.push({id:"MPHONE",n:"Phone download",h:3,status:"landed",due:E.now(),landedAt:E.now(),auth:"power"});
 S.pinned.push("MPHONE");
 const brd=render(E.viewBoard).textContent;
 E.submitRequest({id:"download",n:"Phone download",h:3},"Re-examine Martin's phone with consent",{ids:["MPHONE"]},[],{auth:"consent",pin:""});
 const re=S.orders.find(o=>o.id==="MPHONE_RE");check("re-examination ordered",re&&re.status==="running");
 E.submitRequest({id:"download",n:"Phone download",h:3},"again",{ids:["MPHONE"]},[],{auth:"consent",pin:""});
 check("no double re-exam",S.orders.filter(o=>o.id==="MPHONE_RE").length===1);
 check("defence note before re-exam",E.defenceNotes().some(l=>/searched with no consent or warrant/.test(l)));
 at(re.due+1);
 const po=S.orders.find(o=>o.id==="MPHONE");check("phone now consent, re-examined",po.auth==="consent"&&po.reAuth);
 check("defence note after re-exam",E.defenceNotes().some(l=>/re-examined lawfully/.test(l)));
 check("no made-up power anywhere",!/Sudden Death/.test(fs.readFileSync(path+"app.js","utf8")));
 // pretext answers go in the defence note
 E.startIV("tess","pretext");
 await Q("tess","Tell me about Friday night with Martin","OPEN_TEDS",[pk("T_L1")]);
 check("pretext turn in defence note",E.defenceNotes().some(l=>/arrested only for driving/.test(l)));
 // contradictions: player-made, checked only at the debrief
 S.pinned.push("GATE","VCAM");S.logged.push({id:"t_v1",text:"Tess: drove home and went to bed",code:"TL1",k:"tess",taint:""});
 const b2=render(E.viewBoard).textContent;check("board has the Doesn't add up card",/Doesn't add up/.test(b2)&&/Nothing linked yet/.test(b2));
 E.clashSheet();const host=doc.getElementById("sheetHost");const ss=host.querySelectorAll("select");
 ss[0].value="TL1";ss[1].value="VCAM";host.querySelector("textarea").value="Her car on the verge at 23:41";
 [...host.querySelectorAll("button")].find(b=>b.textContent==="Save link").click();
 check("link saved",S.clashes.length===1&&S.clashes[0].why==="Her car on the verge at 23:41");
 S.clashes.push({a:"GATE",b:"MPHONE",why:""});
 check("real clash found",!!E.realClash("VCAM","TL1")&&!E.realClash("GATE","MPHONE"));
 const b3=render(E.viewBoard).textContent;check("board shows no verdict on links",!/real contradiction|correct|wrong/i.test(b3.split("Doesn't add up")[1].slice(0,400)));
 S.outcome={kind:"strong",at:E.now(),first:true};S.reviews.push({kind:"file",done:true,verdict:"Accepted: murder",lines:[],defence:E.defenceNotes(),snap:{att:{},finding:"tess"}});
 S.tab="file";const f=render(E.viewFile).textContent;
 check("debrief credits the real link",/Contradictions you spotted: Tess said she drove home/.test(f));
 check("debrief notes the non-clash",/1 of your links wasn't a real contradiction/.test(f));
 check("defence card shown",/Defence and disclosure/.test(f));
 console.log("ok",ok,"bad",bad,"errors",errs);process.exit(0);
})();
