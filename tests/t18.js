const {JSDOM}=require("jsdom");const fs=require("fs");const path=(require("path").join(__dirname,"..","public")+"/");
const html=fs.readFileSync(path+"index.html","utf8").replace(/<script src="(\w+\.js)"><\/script>/g,(m,f)=>"<script>"+fs.readFileSync(path+f,"utf8")+"</script>").replace(/<link[^>]+>/g,"");
const errs=[];const prompts=[];
const dom=new JSDOM(html,{runScripts:"dangerously",pretendToBeVisual:true,url:"https://example.test/",beforeParse(w){w.onerror=(m)=>errs.push(String(m));}});
const w=dom.window,doc=w.document;const E=w.__enquiry;
let tag=null,picks=[];
E.sample={json:async(p)=>{prompts.push(p);if(p.startsWith("You tag"))return tag;return picks.shift()||pk("NONE");}};
const pk=(id)=>({rapport_delta:0,set_id:id,adopted:null,flags:[],coach:"c"});
let ok=0,bad=0;const check=(n,c)=>{if(c){ok++;console.log(" ok  ",n)}else{bad++;console.log(" FAIL",n)}};
async function Q(k,q,t,ps,sure=true){tag={tag:t,sure,reason:"t",caution:"none",caution_missing:[],explains_purpose:true,threat_or_promise:false,follows_point:null};picks=ps.slice();prompts.length=0;await E.ask(q);return E.S.P[k].hist.filter(h=>h.t==="a").pop();}
const render=f=>{const v=doc.createElement("div");f(v);return v};
const at=(min)=>{E.S.skip+=min-E.now();E.tick(true);};
(async()=>{
 E.openEnquiry();const S=E.S;
 // ---- Owen
 E.startIV("owen","");
 let a=await Q("owen","How do you communicate with Martin?","OPEN_TEDS",[pk("O_CONTACT")]);check("Owen: contact answered",a.k==="O_CONTACT");
 {const pp=prompts.find(x=>!x.startsWith("You tag"))||"";check("picker sees new clips",/O_SHOES/.test(pp)&&/O_PRINT/.test(pp)&&/O_ROSTER/.test(pp));}
 check("tagger told requests are not closed",/request to see, photograph or take something/.test(prompts.find(x=>x.startsWith("You tag"))||""));
 a=await Q("owen","Do you text?","CLOSED_YN",[pk("O_YES")]);
 a=await Q("owen","Did you see him?","CLOSED_YN",[pk("O_NOMARTIN")]);
 a=await Q("owen","Can I see your shoes","CLOSED_YN",[pk("O_SHOES")]);check("request doesn't trigger curt ("+a.k+")",a.k==="O_SHOES");
 check("request doesn't count toward run",S.P.owen.closedRun===0);
 a=await Q("owen","Did you go out?","CLOSED_YN",[pk("O_NO")]);a=await Q("owen","Were you home?","CLOSED_YN",[pk("O_YES")]);
 a=await Q("owen","Did you touch him?","CLOSED_YN",[pk("O_NOMARTIN")]);check("specific answer survives 3rd closed ("+a.k+")",a.k==="O_NOMARTIN");
 a=await Q("owen","Do you have a key?","CLOSED_YN",[pk("O_YES")]);
 a=await Q("owen","Did you drive?","CLOSED_YN",[pk("O_DUNNO_1")]);
 a=await Q("owen","Do you game?","CLOSED_YN",[pk("O_YES")]);
 a=await Q("owen","Anything else you want to tell me?","CLOSED_YN",[pk("O_WHAT_2")]);check("anything else gets that's all ("+a.k+")",a.k==="O_ALL_1");
 a=await Q("owen","Tell me about the plunge roster","OPEN_TEDS",[pk("O_WHAT_1")]);check("clear question never gets Huh ("+a.k+")",!/WHAT/.test(a.k));
 a=await Q("owen","Did you touch you?","CLOSED_YN",[pk("O_WHAT_2")],false);check("garbled question can still get Huh ("+a.k+")",/WHAT/.test(a.k));
 a=await Q("owen","When did you last hear from Martin?","PROBING_WH",[pk("O_LAST_L1")]);check("last contact lie at layer 1",a.k==="O_LAST_L1");
 S.P.owen.lay.main=3;a=await Q("owen","When did you last hear from him?","PROBING_WH",[pk("O_LAST_L1")]);check("layer 3 can't use the lie ("+a.k+")",a.k!=="O_LAST_L1");
 // ---- briefings
 at(1440+8*60+5);
 check("Sunday briefing alert",S.alerts.some(x=>/Morning briefing, Sun 08:00/.test(x.text)));
 check("job is service station CCTV",S.job&&S.job.id==="CCTV_SERVO");
 let v=render(E.viewBoard);check("job card on whiteboard",/Your job: Review the valley service station camera/.test(v.textContent)&&/Case officer/.test(v.textContent));
 check("own jobs row",/Your own jobs/.test(v.textContent));
 // review, missing the key frames
 const fr=w.eval("1")&&null;
 const C=w.CASE||null;
 const t0=E.now();E.finishCCTV("CCTV_SERVO",[0,5,6]);
 check("missed key frames: not pinned",!S.pinned.includes("SERVO"));
 check("review took two hours",Math.round(E.now()-t0)>=119);
 v=render(E.viewBoard);check("footage log shown",/Your footage log: service station/.test(v.textContent)&&/16:52/.test(v.textContent));
 check("victim card shows ute",/His ute: camera shows it heading home at 16:52/.test(v.textContent));
 // can still ask the CCTV team
 check("SERVO still orderable",!S.pinned.includes("SERVO"));
 // Monday: Martin's ute
 at(2*1440+8*60+5);
 check("Monday job is Martin's ute ("+(S.job&&S.job.id)+")",S.job&&S.job.id==="VEH_MARTIN");
 E.startJob();let sh=doc.getElementById("sheetHost");
 const btn=t=>[...sh.querySelectorAll("button")].filter(b=>b.textContent===t);
 const click=t=>{const b=[...sh.querySelectorAll("button")].find(b=>b.textContent===t);if(!b)throw new Error("no button "+t);b.click();};
 click("Continue");click("Glovebox");click("Folded bank printout");click("Photograph it where it lies");click("Seize it");check("bank printout pinned",S.pinned.includes("MCAR"));
 check("glovebox looked",S.jobs.VEH_MARTIN.checked.includes("glovebox"));
 click("Back to the car");click("Finish the search");check("vehicle job done",S.jobs.VEH_MARTIN.done);
 // grading: MCAR counts for motive's second group
 const g=E.grade({finding:"tess",att:{motive:["MONEY","MCAR"]},weak:"",summary:""});
 S.pinned.push("MONEY","COMPANY");const g2=E.grade({finding:"tess",att:{motive:["COMPANY","MCAR"]},weak:"",summary:""});check("MCAR completes motive",g2.st.motive.full);
 // a fresh game: catching the key frames pins SERVO, flagging everything doesn't
 S.jobs={};S.pinned=S.pinned.filter(c=>c!=="SERVO");{const fr=E.C?null:null;}{const fr=w.CASE.JOBS.CCTV_SERVO.frames;E.finishCCTV("CCTV_SERVO",[...fr.map((f,i)=>f[2]==="must"?i:-1).filter(i=>i>=0),fr.findIndex(f=>f[2]==="key")]);}check("key frames pin SERVO",S.pinned.includes("SERVO"));
 S.jobs={};S.pinned=S.pinned.filter(c=>c!=="SERVO");E.finishCCTV("CCTV_SERVO",[...Array(17).keys()]);check("flag everything doesn't pin",!S.pinned.includes("SERVO")&&S.jobs.CCTV_SERVO.tooMany);
 console.log("ok",ok,"bad",bad,"errors",errs);process.exit(0);
})();
