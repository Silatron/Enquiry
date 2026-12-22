// Tess's phone (Steve, 22 Dec): she lets you look, but it was factory reset on Saturday morning.
// Seize it and the digital forensics unit restores Friday from her cloud backup, after a delay.
const {JSDOM}=require("jsdom");const fs=require("fs");const path=(require("path").join(__dirname,"..","public")+"/");
const html=fs.readFileSync(path+"index.html","utf8").replace(/<script src="(\w+\.js)"><\/script>/g,(m,f)=>f==="offline.js"?"":"<script>"+fs.readFileSync(path+f,"utf8")+"</script>").replace(/<link[^>]+>/g,"");
const errs=[];const dom=new JSDOM(html,{runScripts:"dangerously",pretendToBeVisual:true,url:"https://example.test/",beforeParse(w){w.onerror=m=>errs.push(String(m));}});
const w=dom.window,E=w.__enquiry,D=w.CASE_DATA,C=E.CASE;let ok=0,bad=0;const check=(n,c)=>{if(c){ok++;console.log(" ok  ",n)}else{bad++;console.log(" FAIL",n)}};
E.openEnquiry();const S=E.S;
check("her brief says she hands it over, and it was reset Saturday morning",/you hand it over/.test(D.briefs.tess)&&/factory reset/.test(D.briefs.tess));
check("she has a line to hand it over and one to explain the reset",["T_PHONE_YES","T_PHONE_RESET"].every(i=>D.clips.tess.some(c=>c.id===i)));
check("asked about the reset she lies: a new phone, the old one lost",/new phone/.test(D.clips.tess.find(c=>c.id==="T_PHONE_RESET").line)&&C.POINTS.T_PHONE_RESET[0][2]==="TNEWPH");
check("phone records show the same handset by IMEI, and that clashes with her story",/IMEI 35 209611 482713 4/.test(C.DOCS.TPHONE.text)&&/Sat 08:31/.test(C.DOCS.TPHONE.text)&&!!E.realClash("TNEWPH","TPHONE"));
check("handing it over puts the Saturday reset on your record",C.POINTS.T_PHONE_YES&&C.POINTS.T_PHONE_YES[0][2]==="TRESET"&&/06:52/.test(C.STATE.TRESET.brief));
const r0=E.localMatch("download","Seize Tess's phone and recover what was wiped");
check("before she's let you look, the team says to ask her first",r0&&/Ask her in an interview/.test(r0.redirect||""));
S.P.tess.hist.push({t:"a",x:"Sure. Have a look.",k:"T_PHONE_YES"});
const r1=E.localMatch("download","Seize Tess's phone and recover what was wiped");
check("once she has, seizing it goes to the digital forensics unit",r1&&r1.ids&&r1.ids[0]==="TDL");
const e=C.ENQ.find(x=>x.id==="TDL");check("no warrant needed, and the result takes a while",!e.ap&&e.d>=24);
// looking through her phone yourself
const doc=w.document;
check("the restored backup points you to the phone, not a summary",!/Bring the deposit book/.test(C.DOCS.TDL.text));
E.openPhone("tess_now");let sh=doc.getElementById("sheetHost");
check("her phone opens with its apps on the home screen",/Messages/.test(sh.textContent)&&/Settings/.test(sh.textContent)&&!/Harbour Bank/.test(sh.textContent));
const tap=t=>{const b=[...sh.querySelectorAll("button")].find(x=>x.textContent.includes(t));b&&b.click();return !!b;};
check("the home screen has everyday apps too, and a wallpaper of Biscuit",["Clock","Calculator","Weather","Camera","Maps"].every(t=>sh.textContent.includes(t))&&/biscuit/.test(sh.querySelector(".ph-home").style.backgroundImage));
tap("Calculator");check("an everyday app opens and has something in it",/Calculator/.test(sh.textContent)&&!!sh.querySelector(".ph-list .ph-row"));tap("Back");
tap("Settings");check("settings show the date and time of the reset, the cloud backup and the IMEI",/Saturday 12 December, 06:52/.test(sh.textContent)&&/Last backup: Saturday 12 December, 02:00/.test(sh.textContent)&&/35 209611 482713 4/.test(sh.textContent));
tap("Back");tap("Messages");check("messages are only from Saturday",/Nadia/.test(sh.textContent)&&!/Fri /.test(sh.textContent));
tap("Nadia");check("a thread opens with each message",/It's about Martin/.test(sh.textContent));
E.openPhone("tess_restored");sh=doc.getElementById("sheetHost");tap("Messages");tap("Martin");
const card=sh.textContent;
check("the restored phone has Friday's texts with Martin",/Bring the deposit book Monday 8am/.test(card)&&/Please can we talk tonight/.test(card));
tap("Back");tap("Back");tap("Phone");check("and her unanswered 23:38 call to him",/Fri 23:38/.test(sh.textContent)&&/No answer/.test(sh.textContent));
tap("Back");tap("Notes");tap("To do");check("her notes show she knew the back camera was down",/back camera \(still down since March\)/.test(sh.textContent));
// looking through it in the interview, without leaving
doc.getElementById("sheetHost").replaceChildren();
check("before she hands it over there's no phone button in the interview",(E.startIV("tess",""),doc.getElementById("ivPhone").hidden));
S.intel=S.intel||[];S.intel.push({id:"TNOW",at:0,kind:"phone",who:"tess"});E.renderIV();
check("once she has, a button in the interview opens her phone",!doc.getElementById("ivPhone").hidden&&doc.getElementById("ivPhone2").hidden);
doc.getElementById("ivPhone").click();sh=doc.getElementById("sheetHost");
check("it opens her phone over the interview, which carries on",/Messages/.test(sh.textContent)&&!doc.getElementById("iv").hidden&&E.cur==="tess");
S.orders.push({id:"TDL",landedAt:1});E.renderIV();
check("once the backup is restored, that phone can be opened in the interview too",!doc.getElementById("ivPhone2").hidden);
check("no page errors",!errs.length);if(errs.length)console.log(errs.slice(0,3));
console.log("ok",ok,"bad",bad);process.exit(bad?1:0);
