const {JSDOM}=require("jsdom");const fs=require("fs");const path=(require("path").join(__dirname,"..","public")+"/");
const html=fs.readFileSync(path+"index.html","utf8").replace(/<script src="(\w+\.js)"><\/script>/g,(m,f)=>"<script>"+fs.readFileSync(path+f,"utf8")+"</script>").replace(/<link[^>]+>/g,"");
const errs=[];const prompts=[];
const dom=new JSDOM(html,{runScripts:"dangerously",pretendToBeVisual:true,url:"https://example.test/",beforeParse(w){w.onerror=(m)=>errs.push(String(m));}});
const w=dom.window,doc=w.document;const E=w.__enquiry;
let tag=null,picks=[];
E.sample={json:async(p)=>{prompts.push(p);if(p.startsWith("You tag"))return tag;return picks.shift()||pk("NONE");}};
const pk=(id)=>({rapport_delta:0,set_id:id,adopted:null,flags:[],coach:"c"});
let ok=0,bad=0;const check=(n,c)=>{if(c){ok++;console.log(" ok  ",n)}else{bad++;console.log(" FAIL",n)}};
const people=()=>{const v=doc.createElement("div");E.viewPeople?E.viewPeople(v):null;return [...v.querySelectorAll("h3")].map(h=>h.firstChild.textContent)};
async function Q(k,q,t,ps){tag={tag:t,sure:true,reason:"t",caution:"none",caution_missing:[],explains_purpose:true,threat_or_promise:false,follows_point:null};picks=ps.slice();await E.ask(q);return E.S.P[k].hist.filter(h=>h.t==="a").pop();}
const render=f=>{const v=doc.createElement("div");f(v);return v};
const at=(min)=>{E.S.skip+=min-E.now();E.tick(true);};
(async()=>{
 E.openEnquiry();const S=E.S;
 let v=render(E.viewBoard),tx=v.textContent;
 check("whiteboard has operation name",/Operation Tannin/.test(tx));
 check("victim card",/Martin Kale, 58/.test(tx)&&/waiting on the post-mortem/.test(tx));
 console.log("  ppl:",[...v.querySelectorAll(".wb-people")].map(x=>x.textContent).join(""));check("people grouped",/Witnesses/.test(tx)&&/Persons of interest/.test(tx)&&/Suspects/.test(tx));
 check("teams listed",["Scene and forensic team","Area enquiry team","CCTV team","Phone and tech team","Financial team","Search team","Intel desk","Interview team"].every(n=>tx.includes(n)));
 check("post-mortem under scene team",/Post-mortem: working/.test(tx));
 // lines of enquiry
 doc.getElementById("view").replaceChildren(render(E.viewBoard));
 const inp=doc.getElementById("loeIn");inp.value="Martin's last movements";[...doc.querySelectorAll("#view button")].find(b=>b.textContent==="Add").click();
 check("line of enquiry added",S.loe.length===1&&S.loe[0].state==="open");
 // interview Jordy and Nadia without the key points
 E.startIV("jordy","");await Q("jordy","What's your job here?","OPEN_TEDS",[pk("J_JOB")]);
 E.startIV("nadia","");await Q("nadia","What's your role?","OPEN_TEDS",[pk("N_ROLE")]);
 console.log("  jordy:",S.P.jordy.hist.filter(h=>h.t==="a").map(h=>h.k).join(","),"nadia:",S.P.nadia.hist.filter(h=>h.t==="a").map(h=>h.k).join(","));
 at(1440+16*60);
 const ids=()=>S.intel.map(i=>i.id);
 check("tips arrive ("+ids()+")",ids().includes("CS_1")&&ids().includes("CS_2"));
 check("Hine rings when no door-knock",ids().includes("CB_HINE"));
 check("Hine now on the interview list",S.known.includes("hine"));
 check("Nadia rings back about the codes",ids().includes("CB_NADIA"));
 check("Owen doesn't ring if never interviewed",!S.intelDone.includes("CB_OWEN"));
 v=render(E.viewBoard);check("information received shown",/Information received/.test(v.textContent)&&/Crime Stoppers tip/.test(v.textContent));
 // Jordy said the peg -> no call
 S.P.jordy.played.push("PEG_YES");
 at(2*1440+17*60);
 check("Jordy doesn't ring when he already said it",!ids().includes("CB_JORDY"));
 check("Priya rings on Monday",ids().includes("CB_PRIYA")&&S.known.includes("priya"));
 check("nugget tip arrives",ids().includes("CS_4"));
 check("all intel processed",S.intelDone.length===11);
 // case file neutral
 S.pinned.push("STAFF");E.tick&&E.tick(true); // staff known once the staff list is in
 S.file.finding="";v=render(E.viewFile);let h3=[...v.querySelectorAll("h3")].map(h=>h.textContent);
 check("no Tess boxes before a finding ("+h3.join("|")+")",!h3.some(t=>/Tess/.test(t)));
 S.file.finding="";v=render(E.viewFile);check("no point cards before a finding",v.querySelectorAll(".card h3").length<=2&&!/panel|fan|alarm|ferment/i.test(v.textContent));
 S.file.finding="owen";v=render(E.viewFile);h3=[...v.querySelectorAll("h3")].map(h=>h.textContent);
 check("Owen finding: Owen boxes, rule-out picker ("+h3.join("|")+")",h3.includes("Owen had the opportunity")&&h3.includes("Anyone else you've ruled out")&&!h3.includes("Tess ruled out"));
 check("no case giveaways in the file text",!/panel|fan|alarm|ferment|gate|07:42/i.test(v.textContent.replace(/Martin Kale|Kale Estate/g,"")));
 S.file.rule=["tess"];v=render(E.viewFile);h3=[...v.querySelectorAll("h3")].map(h=>h.textContent);check("adding Tess shows her card",h3.includes("Tess ruled out")&&!h3.includes("Owen ruled out"));
 S.file.rule=[];S.file.finding="tess";v=render(E.viewFile);h3=[...v.querySelectorAll("h3")].map(h=>h.textContent);
 check("Tess finding has same shape",h3.includes("Tess had the opportunity")&&!h3.includes("Tess ruled out"));
 S.file.rule=["owen"];v=render(E.viewFile);h3=[...v.querySelectorAll("h3")].map(h=>h.textContent);check("Owen card when added",h3.includes("Owen ruled out"));
 const nTess=E.fileParts("tess").length,nOwen=E.fileParts("owen").length,nJ=E.fileParts("jordy").length;check("same number of boxes for every finding ("+nTess+","+nOwen+","+nJ+")",nTess===nOwen&&nOwen===nJ);
 check("finding list includes Leigh",[...v.querySelectorAll("option")].some(o=>o.value==="leigh"));
 // grading still works with call-back codes
 S.pinned.push("CB_NADIA");S.file.att={who:["PANEL","CB_NADIA"]};S.pinned.push("PANEL");
 const g=E.grade({finding:"tess",att:S.file.att,weak:"",summary:""});check("call-back counts as a source",g.st.who.full);
 console.log("ok",ok,"bad",bad,"errors",errs);process.exit(0);
})();
