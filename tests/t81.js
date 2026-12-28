// The start: meeting at the tape, short alert card, Leigh arriving, Martin's card, radio glossary.
const {JSDOM}=require("jsdom");const fs=require("fs");const path=(require("path").join(__dirname,"..","public")+"/");
const html=fs.readFileSync(path+"index.html","utf8").replace(/<script src="(\w+\.js)"><\/script>/g,(m,f)=>"<script>"+fs.readFileSync(path+f,"utf8")+"</script>").replace(/<link[^>]+>/g,"");
const errs=[];
const dom=new JSDOM(html,{runScripts:"dangerously",pretendToBeVisual:true,url:"https://example.test/",beforeParse(w){w.onerror=(m)=>errs.push(String(m));}});
const w=dom.window,doc=w.document;const E=w.__enquiry;
let ok=0,bad=0;const check=(n,c)=>{if(c){ok++;console.log(" ok  ",n)}else{bad++;console.log(" FAIL",n)}};
const render=f=>{const v=doc.createElement("div");f(v);return v};
const at=(min)=>{E.S.skip+=min-E.now();E.tick(true);};
const S=E.S;S.me={first:"Sam",last:"Reid",look:"a"};
const rv=render(E.viewIntro);check("radio glossary: HBI01 is the patrol car",/HBI01The call sign of the patrol car sent to the job/.test(rv.textContent));
S.radio=1;
let v=render(E.viewIntro);
check("supervisor rings with the job",/Detective Sergeant Megan Rowe/.test(v.textContent)&&/Morning, Sam/.test(v.textContent)&&/1184 Ashby Valley Road/.test(v.textContent)&&/write it off as an accident, or open an enquiry/.test(v.textContent));
check("supervisor gives nothing away",!/Tess|Nadia|Owen|peg|fan|alarm|panel|murder|homicide|23:|money/i.test(v.querySelector(".sup-call").textContent));
check("alert card no longer lists the rules",!/Skip buttons/.test(v.textContent)&&!/For testing/.test(v.textContent));
check("rules behind a button",[...v.querySelectorAll("button")].some(b=>b.textContent==="How the case works"));
E.howItWorks();check("how it works sheet",/42 team hours/.test(doc.getElementById("sheetHost").textContent));
// meeting at the tape
w.PHOTO_FILES=w.PHOTO_FILES||{};w.PHOTO_FILES.people=Object.assign({},w.PHOTO_FILES.people,{constable:"photos/people/constable.jpg"});
S.scene.walking=true;S.scene.walks=1;E.openScene();
check("constable shows his photo",!!doc.querySelector(".sv-meet-face img[src$='constable.jpg']"));
const card=doc.querySelector(".sv-meet");check("constable meets you at the tape",!!card&&/Jordy Mason/.test(card.textContent)&&/blanket/.test(card.textContent));
check("handover gives no clue away",!/peg|door was|fan|23:|alarm/i.test(card.textContent));
[...card.querySelectorAll("button")].find(b=>b.textContent==="Thanks").click();
check("card closes and is remembered",!doc.querySelector(".sv-meet")&&S.scene.met===1);
check("Jordy is on the People list",S.known.includes("jordy"));
E.openScene();check("card only shows once",!doc.querySelector(".sv-meet"));
// with a talking clip, the face is a video with a Hear him button
w.PHOTO_FILES.clips=Object.assign({},w.PHOTO_FILES.clips,{constable:{C_HANDOVER:{v:"clips/constable/C_HANDOVER.mp4"}}});
S.scene.met=0;w.HTMLMediaElement.prototype.play=function(){return Promise.resolve()};w.HTMLMediaElement.prototype.pause=function(){};
E.openScene();const vc=doc.querySelector(".sv-meet-face video[src$='C_HANDOVER.mp4']");
check("talking clip shows when there is one",!!vc&&/constable\.jpg/.test(vc.getAttribute("poster")||""));
const hb=doc.querySelector(".sv-meet button[data-handover]");check("Hear him button",!!hb);
[...doc.querySelectorAll(".sv-meet button")].find(b=>b.textContent==="Thanks").click();check("closes again",!doc.querySelector(".sv-meet")&&S.scene.met===1);
// Martin's card fills in
S.scene.seen.push("cellar","house");E.openEnquiry();v=render(E.viewBoard);
check("Martin's card: first vintage",/first vintage in March 2011/.test(v.textContent));
check("Martin's card: bed not slept in",/bed hadn't been slept in/.test(v.textContent));
// Leigh arrives at 10:00
at(10*60+1);w.__enquiry.S&&null;
setTimeout(()=>{check("Leigh's arrival is an alert",S.alerts.some(a=>/Leigh Morgan, Martin's partner, has driven down/.test(a.text)));
check("no page errors",!errs.length);
console.log("ok",ok,"bad",bad,"errors",errs);process.exit(0);},50);
