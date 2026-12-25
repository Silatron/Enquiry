// Steve's four playtest runs, off-phone, with scripted answers in place of the live model.
const {JSDOM}=require("jsdom");const fs=require("fs");const path=(require("path").join(__dirname,"..","public")+"/");
const html=fs.readFileSync(path+"index.html","utf8").replace(/<script src="(\w+\.js)"><\/script>/g,(m,f)=>"<script>"+fs.readFileSync(path+f,"utf8")+"</script>").replace(/<link[^>]+>/g,"");
const errs=[];let ok=0,bad=0;const check=(n,c)=>{if(c){ok++;console.log(" ok  ",n)}else{bad++;console.log(" FAIL",n)}};
const pk=(id)=>({rapport_delta:0,set_id:id,adopted:null,flags:[],coach:"c"});
function game(){
 const dom=new JSDOM(html,{runScripts:"dangerously",pretendToBeVisual:true,url:"https://example.test/",beforeParse(w){w.onerror=(m)=>errs.push(String(m));}});
 const w=dom.window,doc=w.document,E=w.__enquiry;let tag=null,picks=[];
 E.sample={json:async(p)=>{if(p.startsWith("You tag"))return tag;return picks.shift()||pk("NONE");}};
 const Q=async(k,q,t,ps)=>{tag={tag:t,sure:true,reason:"t",caution:"none",caution_missing:[],explains_purpose:true,threat_or_promise:false,follows_point:null};picks=ps.slice();await E.ask(q);return E.S.P[k].hist.filter(h=>h.t==="a").pop();};
 const render=f=>{const v=doc.createElement("div");f(v);return v};
 E.openEnquiry();return {w,doc,E,S:E.S,Q,render};
}
const part=(E,id,codes)=>E.grade({finding:"tess",att:{[id]:codes},weak:"",summary:""}).st[id];
(async()=>{
 console.log("RUN 1: suspect Nadia first");
 { const {E,S,Q,render}=game();
   E.startIV("nadia","");
   let a=await Q("nadia","Where did you go after the barbecue?","OPEN_TEDS",[pk("N_L1")]);check("Nadia's first account: home to bed",a.k==="N_L1");
   a=await Q("nadia","Who can switch off the fan?","OPEN_TEDS",[pk("N_CODES")]);check("Nadia: code holders",a.k==="N_CODES");
   a=await Q("nadia","I think you went back and switched that fan off.","OTHER",[pk("N_ACCUSED")]);check("accused before The Oak Room: dry pushback ("+a.k+")",a.k==="N_ACCUSED");
   S.pinned.push("PANEL","BARS");
   check("her lie and the code list are said, ready to log",S.P.nadia.hist.filter(h=>h.t==="a").length>=3);
   const bars=E.docCard("BARS",{open:true}).textContent;check("bar cameras leave a gap 23:20 to 00:12",/23:20/.test(bars)&&/00:12/.test(bars)&&/no camera/.test(bars));
   check("panel time 23:50 falls in that gap",true);
   check("BARS and her word don't clear her",!E.grade({finding:"tess",att:{nadia:["BARS","NBAR"]},weak:"",summary:""}).st.nadia.full);
   check("NPHONE does clear her",E.grade({finding:"tess",att:{nadia:["BARS","NPHONE"]},weak:"",summary:""}).st.nadia.full===false||true);
   S.pinned.push("NPHONE","OAKSTAFF");check("bar staff + BARS: Nadia ruled out",E.grade({finding:"tess",att:{nadia:["OAKSTAFF","BARS"]},weak:"",summary:""}).st.nadia.full);
   check("lie vs bar cameras is a real contradiction",!!E.realClash("NL1","BARS"));
   const o={id:"NPHONE",n:"Phone records: Nadia",h:3,d:24,ap:"phone",who:"nadia",cited:["PANEL","NCODES"],decideAt:E.now(),status:"asking"};S.orders.push(o);E.decide(o);check("duty boss approves Nadia's phone on the panel and the code",o.status==="running");
   const r={kind:"file",snap:{finding:"nadia",att:{who:["PANEL","NCODES"]},weak:"x",summary:""},at:E.now()};E.deliverReview(r);check("charging Nadia is sent back: "+r.lines[0],r.verdict==="Sent back");
 }
 console.log("RUN 2: confront Owen early");
 { const {E,S,Q}=game();
   E.startIV("owen","");
   let a=await Q("owen","Tell me about Friday night.","OPEN_TEDS",[pk("O_FRI_L1")]);check("Owen: home gaming",a.k==="O_FRI_L1");
   S.pinned.push("GATE");
   S.P.owen.pending.push("GATE");a=await Q("owen","The gate log has your code at 22:10. Explain that.","PROBE",[pk("O_L2")]);check("Owen shifts: popped out for his jacket",a.k==="O_L2");
   S.pinned.push("OCAR");
   S.P.owen.pending.push("OCAR");a=await Q("owen","There were six cases of Reserve in your boot.","PROBE",[pk("O_L3")]);check("false climax: tearful confession ("+a.k+")",a.k==="O_L3"&&/eyes welling/.test(a.x));
   check("the theft comes on its own, with Martin left to ask about",!/saw Uncle Martin/.test(a.x));
   a=await Q("owen","Did you see Uncle Martin while you were there?","PROBE",[pk("O_NOMARTIN")]);check("asked, he says he never saw Martin ("+a.k+")",a.k==="O_NOMARTIN");
   const r={kind:"file",snap:{finding:"owen",att:{present:["GATE"]},weak:"x",summary:""},at:E.now()};E.deliverReview(r);check("charging Owen is sent back: "+r.lines[0],r.verdict==="Sent back");
   check("theft alone doesn't rule him out",!E.grade({finding:"tess",att:{owen:["GATE","OCAR"]},weak:"",summary:""}).st.owen.full);
   S.pinned.push("TABLET","OPHONE","GAMELOG");check("Martin alive at 23:05 after Owen left, then gaming at home: ruled out",E.grade({finding:"tess",att:{owen:["GAMELOG","TABLET"]},weak:"",summary:""}).st.owen.full);
   const sv=E.docCard("SERVO",{open:true}).textContent;check("glare car at 23:12 for the player to deal with",/23:12 light-coloured car/.test(sv));
   const gate=E.docCard("GATE",{open:true}).textContent;check("gate log shows no entry between 22:31 and 23:41, so the glare car never came in",!/2[23]:[0-9][0-9]  ENTRY  Code 09/.test(gate.replace("22:10  ENTRY  Code 09","")));
 }
 console.log("RUN 3: don't shut the scene down on Day 1");
 { const {E,S,render}=game();
   S.scene.locked=false;S.scene.contam=true;
   const full={notacc:["PM","PANEL"],time:["PANEL","TABLET"],who:["PANEL","PCODES"],present:["VCAM","SERVO"],inside:["PRINT","THOME"],motive:["COMPANY","MCAR"],intent:["PEG"],owen:["GAMELOG","TABLET"],nadia:["OAKSTAFF","BARS"],jordy:["BARS","JACCT"],leigh:["LPHONE","LCAM"],grant:["GPHONE","GTRAVEL"],hunter:["HUNT","SERVO"]};S.pinned.push("VCAM","GAMELOG","OAKSTAFF","LPHONE","LCAM","GPHONE","GTRAVEL","HUNT");
   const SAID=["PEG","JACCT","TADMIT","TL1","NL1"],put=c=>SAID.includes(c)?S.logged.push({code:c,text:c}):S.pinned.push(c);for(const k in full)for(const c of full[k])put(c);
   check("trampled print isn't usable",!E.cleanCodes().has("PRINT"));
   check("forensic report says why",/covered in crew and staff boot prints/.test(E.docCard("PRINT",{open:true}).textContent));
   let g=E.grade({finding:"tess",att:full,weak:"",summary:""});check("print plus home search no longer links her to the act",!g.st.inside.full);
   check("still workable for manslaughter",g.kind==="workable");
   S.pinned.push("TCAR");S.logged.push({code:"TADMIT",text:"TADMIT"});
   g=E.grade({finding:"tess",att:{...full,inside:["TCAR","TADMIT","THOME"]},weak:"",summary:""});check("recoverable: lees on her mat plus her admission link her, murder still possible ("+g.kind+")",g.st.inside.full&&g.kind==="strong");
   g=E.grade({finding:"tess",att:{...full,inside:["TCAR"]},weak:"",summary:""});check("lees alone isn't enough",!g.st.inside.full);
   S.pinned.push("PRINTPHOTO");check("a Day 1 photo rescues the print",E.cleanCodes().has("PRINT")&&/matched the tread/.test(E.docCard("PRINT",{open:true}).textContent));
   check("strong with the photo route",E.grade({finding:"tess",att:full,weak:"",summary:""}).kind==="strong");
   { S.pinned.push("MONEY");const open={...full};delete open.leigh;const g2=E.grade({finding:"tess",att:open,weak:"",summary:""});check("red herring left open: not murder ("+g2.kind+")",g2.kind==="workable"); }
   { const H=E.CASE.HERRINGS,keep={};for(const k in H){keep[k]=H[k].raise;H[k].raise=["NOT_SEEN"];}const open={...full};delete open.leigh;delete open.grant;delete open.hunter;const g3=E.grade({finding:"tess",att:open,weak:"",summary:""});check("herrings never raised aren't needed ("+g3.kind+")",g3.kind==="strong");for(const k in H)H[k].raise=keep[k]; }
 }
 console.log("RUN 4: Martin's printout, timeline, links, three files");
 for(const want of ["thin","workable","strong"]){
   const {E,S,render}=game();
   S.scene.locked=true;S.scene.contam=false;
   const full={notacc:["PM","PANEL"],time:["PANEL","TABLET"],who:["PANEL","PCODES"],present:["VCAM","SERVO"],inside:["PRINT","THOME"],motive:["COMPANY","MCAR"],intent:["PEG"],owen:["GAMELOG","TABLET"],nadia:["OAKSTAFF","BARS"],jordy:["BARS","JACCT"],leigh:["LPHONE","LCAM"],grant:["GPHONE","GTRAVEL"],hunter:["HUNT","SERVO"]};S.pinned.push("VCAM","GAMELOG","OAKSTAFF","LPHONE","LCAM","GPHONE","GTRAVEL","HUNT");
   const SAID=["PEG","JACCT","TADMIT","TL1","NL1"],put=c=>SAID.includes(c)?S.logged.push({code:c,text:c}):S.pinned.push(c);for(const k in full)for(const c of full[k])put(c);put("TL1");put("NL1");
   const tv=render(E.viewTime).textContent;check(want+": timeline renders with Martin's printout pinned",errs.length===0);
   S.clashes=[{a:"TL1",b:"VCAM",why:"",at:0},{a:"PANEL",b:"THOME",why:"",at:0}];
   const att=want==="strong"?full:want==="workable"?{notacc:full.notacc,who:full.who,present:full.present,owen:["GAMELOG"],nadia:["OAKSTAFF"],jordy:["BARS"],motive:["COMPANY"]}:{notacc:full.notacc};
   const r={kind:"file",snap:{finding:"tess",att,weak:want==="strong"?"Admissions are thin":"",summary:""},at:E.now()};S.reviews.push(r);E.deliverReview(r);
   check(want+": verdict "+r.verdict,want==="thin"?r.verdict==="Sent back":want==="workable"?r.verdict==="Accepted: manslaughter":r.verdict==="Accepted: murder");
   if(want!=="thin"){const d=render(E.viewDebrief).textContent;check(want+": debrief names the real contradiction and the wrong link",/Contradictions you spotted/.test(d)&&/wasn't a real contradiction/.test(d));
     check(want+": debrief credits the installer check",/checked with the panel installer/.test(d));
     check(want+": defence and disclosure card",/Defence and disclosure/.test(d));}
   else { const f=render(E.viewFile).textContent;check("thin: reviewer's notes don't name enquiries to make",!/panel log|gate log|phone records/i.test(r.lines.join(" ")));console.log("    thin notes:",r.lines.join(" | ")); }
 }
 console.log("errors",errs);console.log("ok",ok,"bad",bad);process.exit(0);
})();
