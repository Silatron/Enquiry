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
const e=C.ENQ.find(x=>x.id==="TDL");check("seizing it and restoring the backup needs a search warrant from the duty boss",e.ap==="device"&&e.d>=24&&C.GROUNDS.device.tess.includes("TRESET"));
{const o1={id:"TDL",n:e.n,h:e.h,d:e.d,ap:"device",who:"tess",cited:[],decideAt:E.now(),status:"asking"};E.decide(o1);check("with no grounds the duty boss refuses",o1.status==="refused");
 S.logged.push({code:"TRESET",text:"wipe"});const o2={...o1,cited:["TRESET"],status:"asking"};E.decide(o2);check("the wipe on its own isn't enough for a warrant",o2.status==="refused");
 S.logged.push({code:"TNEWPH",text:"new phone"});const o3={...o1,cited:["TRESET","TNEWPH"],status:"asking"};E.decide(o3);check("nor is the wipe plus her new-phone story, with nothing tying her to that night",o3.status==="refused");
 S.pinned.push("GATE");const o4={...o1,cited:["TRESET","GATE"],status:"asking"};E.decide(o4);check("the wipe plus the gate log gets the warrant",o4.status==="running");S.pinned.pop();S.logged=S.logged.filter(l=>!["TRESET","TNEWPH"].includes(l.code));}
check("she can agree to it being taken, if you've built rapport, or say she needs it",C.PEOPLE.tess.need.T_PHONE_TAKE_YES.rap===2&&C.PEOPLE.tess.need.T_PHONE_TAKE_NO.rapMaxOr[0]===1&&C.PEOPLE.tess.need.T_PHONE_TAKE_YES.flagNot==="phone_withdrawn"&&C.POINTS.T_PHONE_TAKE_YES[0][2]==="TTAKE");
check("the restored phone comes from the forensics unit",/Digital forensics unit/.test(C.DOCS.TDL.src));
check("confronted with the IMEI after her new-phone story, she has a line that shuts it down",/nothing more to say about the phone/.test(D.clips.tess.find(c=>c.id==="T_PHONE_IMEI").line)&&C.PEOPLE.tess.need.T_PHONE_IMEI.shown==="TPHONE");
check("her deposit-book denial only comes once the book from her car is put to her, and goes on the board",C.PEOPLE.tess.need.T_BOOK_1.shown==="TCAR"&&C.POINTS.T_BOOK_1[0][2]==="TBOOK"&&!!C.STATE.TBOOK);
check("the offline copy knows how people answer her offer of tea",w.ASKS.tess.T_ST_TEA_YES.includes("yes please")&&w.ASKS.tess.T_ST_TEA_NO.includes("no thanks"));
check("the restored backup can break her money lie too",C.PEOPLE.tess.need.T_MONEY_2.shownAny.includes("TDL"));
// looking through her phone yourself
const doc=w.document;
check("the restored backup points you to the phone, not a summary",!/Bring the deposit book/.test(C.DOCS.TDL.text));
S.skip+=9*60-E.now();E.openPhone("tess_now");let sh=doc.getElementById("sheetHost");
check("at 9 in the morning her phone shows 09:00 and nothing that hasn't come in yet",/09:00/.test(sh.querySelector(".ph-bar").textContent)&&(()=>{[...sh.querySelectorAll("button")].find(x=>x.textContent.includes("Messages")).click();const t=sh.textContent;return /Nadia/.test(t)&&!/Callum|Sophie/.test(t);})());
S.skip+=20*60-E.now();E.openPhone("tess_now");sh=doc.getElementById("sheetHost");
check("her phone opens with its apps on the home screen",/Messages/.test(sh.textContent)&&/Settings/.test(sh.textContent)&&!/Harbour Bank/.test(sh.textContent));
const tap=t=>{const b=[...sh.querySelectorAll("button")].find(x=>x.textContent.includes(t));b&&b.click();return !!b;};
check("the home screen has everyday apps too, and a wallpaper of Biscuit",["Clock","Calculator","Weather","Camera","Maps"].every(t=>sh.textContent.includes(t))&&/biscuit/.test(sh.querySelector(".ph-home").style.backgroundImage));
tap("Calculator");check("an everyday app opens and has something in it",/Calculator/.test(sh.textContent)&&!!sh.querySelector(".ph-list .ph-row"));tap("Back");
tap("Settings");tap("About phone");const ab=sh.textContent;tap("Back");tap("Backup");check("settings show the cloud backup and the IMEI, and no notice about a reset (Steve, 23 Dec: like a real phone)",!/reset/i.test(ab)&&/Last backup: Saturday 28 March, 02:00/.test(sh.textContent)&&/35 209611 482713 4/.test(ab));tap("Back");
tap("Back");tap("Messages");check("messages are only from Saturday",/Nadia/.test(sh.textContent)&&!/Fri /.test(sh.textContent));
tap("Nadia");check("a thread opens with each message",/It's about Martin/.test(sh.textContent));
S.tphone=S.tphone||{};S.tphone.unlocked=1;E.openPhone("tess_restored");sh=doc.getElementById("sheetHost");tap("Messages");tap("Martin");
const card=sh.textContent;
check("the restored phone has Friday's texts with Martin",/Bring the deposit book Monday 8am/.test(card)&&/Please can we talk tonight/.test(card));
tap("Back");tap("Back");tap("Phone");check("and her unanswered 23:38 call to him",/Fri 23:38/.test(sh.textContent)&&/No answer/.test(sh.textContent));
tap("Back");tap("Notes");tap("To do");check("her notes show she knew the back camera was down",/back camera \(still down, two weeks now\)/.test(sh.textContent));
// looking through it in the interview, without leaving
doc.getElementById("sheetHost").replaceChildren();
check("before she hands it over there's no phone button in the interview",(E.startIV("tess",""),doc.getElementById("ivPhone").hidden));
S.intel=S.intel||[];S.intel.push({id:"TNOW",at:0,kind:"phone",who:"tess"});E.renderIV();
check("once she has, a button in the interview opens her phone",!doc.getElementById("ivPhone").hidden&&doc.getElementById("ivPhone2").hidden);
doc.getElementById("ivPhone").click();sh=doc.getElementById("sheetHost");
check("it opens her phone over the interview, which carries on",/Messages/.test(sh.textContent)&&!doc.getElementById("iv").hidden&&E.cur==="tess");
S.orders.push({id:"TDL",landedAt:1});E.renderIV();
check("once the backup is restored, that phone can be opened in the interview too",!doc.getElementById("ivPhone2").hidden);

S.logged.push({code:"TRESET",text:"Tess: phone factory reset Sat 06:52"});E.newRequest();sh=doc.getElementById("sheetHost");[...sh.querySelectorAll("button.chip")].find(b=>b.textContent==="Phone download").click();
check("the request form asks for grounds to seize her phone, and lists what's on your board",/you need a search warrant/.test(sh.textContent)&&!!sh.querySelector("input[data-g2=TRESET]"));
// consent route: no duty boss
S.orders=S.orders.filter(o=>o.id!=="TDL");S.P.tess.played.push("T_PHONE_TAKE_YES");E.submitRequest({id:"download",n:"Phone download"},"seize tess phone",{ids:["TDL"]},[],{auth:"",pin:""});
{const od=S.orders.filter(o=>o.id==="TDL").pop();check("once she's agreed, the phone goes to the forensics unit with no warrant",od&&!od.ap&&od.status==="running");}
// the transcript at the end of an interview
{const P=S.P.tess;P.hist.push({t:"s",x:"Session 9, test"});P.sessions=9;P.hist.push({t:"q",x:"Tell me about the barbecue"});P.hist.push({t:"a",x:"It was a nice night, mostly.",k:"T_BBQ"});
 doc.getElementById("sheetHost").replaceChildren();E.showTranscript("tess",9);const tsh=doc.getElementById("sheetHost");
 check("the transcript shows that interview's questions and answers",/Transcript: Tess Haddon, interview 9/.test(tsh.textContent)&&/You: Tell me about the barbecue/.test(tsh.textContent)&&/It was a nice night/.test(tsh.textContent)&&!/Sure. Have a look/.test(tsh.textContent));
 const nb=[...tsh.querySelectorAll("button.mk")].find(b=>/Note this answer/.test(b.textContent));const before=S.marked.length;nb&&nb.click();
 check("an answer missed in the room can be noted from the transcript",!!nb&&S.marked.length>before&&S.marked.some(m=>m.k==="tess"));}
check("no page errors",!errs.length);if(errs.length)console.log(errs.slice(0,3));
console.log("ok",ok,"bad",bad);process.exit(bad?1:0);
