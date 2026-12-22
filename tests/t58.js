// Tess's phone (Steve, 22 Dec): she lets you look, but it was factory reset on Saturday morning.
// Seize it and the digital forensics unit restores Friday from her cloud backup, after a delay.
const {JSDOM}=require("jsdom");const fs=require("fs");const path=(require("path").join(__dirname,"..","public")+"/");
const html=fs.readFileSync(path+"index.html","utf8").replace(/<script src="(\w+\.js)"><\/script>/g,(m,f)=>f==="offline.js"?"":"<script>"+fs.readFileSync(path+f,"utf8")+"</script>").replace(/<link[^>]+>/g,"");
const errs=[];const dom=new JSDOM(html,{runScripts:"dangerously",pretendToBeVisual:true,url:"https://example.test/",beforeParse(w){w.onerror=m=>errs.push(String(m));}});
const w=dom.window,E=w.__enquiry,D=w.CASE_DATA,C=E.CASE;let ok=0,bad=0;const check=(n,c)=>{if(c){ok++;console.log(" ok  ",n)}else{bad++;console.log(" FAIL",n)}};
E.openEnquiry();const S=E.S;
check("her brief says she hands it over, and it was reset Saturday morning",/you hand it over/.test(D.briefs.tess)&&/factory reset/.test(D.briefs.tess));
check("she has a line to hand it over and one to explain the reset",["T_PHONE_YES","T_PHONE_RESET"].every(i=>D.clips.tess.some(c=>c.id===i)));
check("handing it over puts the Saturday reset on your record",C.POINTS.T_PHONE_YES&&C.POINTS.T_PHONE_YES[0][2]==="TRESET"&&/06:52/.test(C.STATE.TRESET.brief));
const r0=E.localMatch("download","Seize Tess's phone and recover what was wiped");
check("before she's let you look, the team says to ask her first",r0&&/Ask her in an interview/.test(r0.redirect||""));
S.P.tess.hist.push({t:"a",x:"Sure. Have a look.",k:"T_PHONE_YES"});
const r1=E.localMatch("download","Seize Tess's phone and recover what was wiped");
check("once she has, seizing it goes to the digital forensics unit",r1&&r1.ids&&r1.ids[0]==="TDL");
const e=C.ENQ.find(x=>x.id==="TDL");check("no warrant needed, and the result takes a while",!e.ap&&e.d>=24);
const card=E.docCard("TDL",{open:true}).textContent;
check("the restored backup shows Friday's texts and her 23:38 call",/restored/.test(card)&&/Bring the deposit book Monday 8am/.test(card)&&/Please can we talk tonight/.test(card)&&/23:38/.test(card));
check("no page errors",!errs.length);if(errs.length)console.log(errs.slice(0,3));
console.log("ok",ok,"bad",bad);process.exit(bad?1:0);
