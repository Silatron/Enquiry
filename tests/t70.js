// Searching a car by hand: the car comes to the vehicle bay, the player opens places, photographs and seizes.
const {JSDOM}=require("jsdom");const fs=require("fs");const path=(require("path").join(__dirname,"..","public")+"/");
const html=fs.readFileSync(path+"index.html","utf8").replace(/<script src="(\w+\.js)"><\/script>/g,(m,f)=>"<script>"+fs.readFileSync(path+f,"utf8")+"</script>").replace(/<link[^>]+>/g,"");
const errs=[];
const dom=new JSDOM(html,{runScripts:"dangerously",pretendToBeVisual:true,url:"https://example.test/",beforeParse(w){w.onerror=(m)=>errs.push(String(m));}});
const w=dom.window,doc=w.document;const E=w.__enquiry;
let ok=0,bad=0;const check=(n,c)=>{if(c){ok++;console.log(" ok  ",n)}else{bad++;console.log(" FAIL",n)}};
const render=f=>{const v=doc.createElement("div");f(v);return v};
const at=(min)=>{E.S.skip+=min-E.now();E.tick(true);};
const sh=()=>doc.getElementById("sheetHost");
const click=t=>{const b=[...sh().querySelectorAll("button")].find(b=>b.textContent===t);if(!b)throw new Error("no button "+t);b.click();};
E.openEnquiry();const S=E.S;
S.orders.push({id:"TCAR",n:"Vehicle exam: Tess's hatchback",h:2,status:"running",due:9*60,who:"tess"});
at(9*60+1);
const o=S.orders.find(o=>o.id==="TCAR");
check("car lands as a search, not a text result",o.status==="landed"&&o.search&&!S.pinned.includes("TCAR"));
let v=render(E.viewBoard);check("board shows the vehicle bay",/Searches to do/.test(v.textContent)&&/Search it/.test(v.textContent));
check("no TCAR text card in new results",!/Red hatchback: left headlight bulb blown/.test(v.textContent));
E.openCarSearch("TCAR");
check("cut scene plays first",/patrol car pulls Tess Haddon's red hatchback/.test(sh().textContent));click("Continue");
check("cut scene seen once",S.search.TCAR.cut===1);
check("car diagram shows places",/Glove box/.test(sh().textContent)&&/Boot/.test(sh().textContent));
check("spare wheel well not listed until you lift the floor",!/Spare wheel well/.test(sh().textContent));
click("Boot");click("Lift the boot floor");check("spare wheel well opens",/Spare wheel well/.test(sh().textContent));
click("Book in a supermarket bag");
const seize=[...sh().querySelectorAll("button")].find(b=>b.textContent==="Seize it");check("can't seize before photographing",seize&&seize.disabled);
click("Photograph it where it lies");click("Seize it");check("ledger on the board",S.pinned.includes("TLEDGER"));
check("TCAR not yet: lees still missing",!S.pinned.includes("TCAR"));
click("Read it");check("ledger can be read",/EVENTS DEPOSITS/.test(sh().textContent)&&/Tamati & Rose/.test(sh().textContent));
click("Back to the car");click("Front seats");click("Look in the driver's footwell");click("Mat under the pedals");click("Photograph it where it lies");click("Seize it");
check("lees on the board",S.pinned.includes("TLEES"));check("exam record TCAR pinned once both found",S.pinned.includes("TCAR"));
click("Back to front seats");click("Check the door pockets");click("Mints and a pen");click("Photograph it where it lies");click("Seize it");
click("Back to the car");const t0=E.now();click("Finish the search");
check("finishing takes an hour",E.now()-t0>=59);
const dl=E.viewDebrief?null:null;
// debrief line
S.outcome={kind:"thin",at:E.now()};v=render(E.viewDebrief);
check("debrief: missed headlight named",/You missed left headlight \(headlights, switched on\)/.test(v.textContent));
check("debrief: noise counted",/1 thing you seized had nothing to do with the case/.test(v.textContent));
// Nadia's ute: clean record pinned on finish
S.outcome=null;E.openCarSearch("NCAR");click("Continue");click("Glove box");click("Back to the car");click("Finish the search");check("clean record for Nadia's ute",S.pinned.includes("NCAR"));
// exhibits list
v=render(E.viewBoard);check("exhibits list the ledger",/Book in a supermarket bag, seized from Tess's hatchback/.test(v.textContent));
// a recorded cut scene plays in place of the still
w.PHOTO_FILES=w.PHOTO_FILES||{};w.PHOTO_FILES.clips=w.PHOTO_FILES.clips||{};w.PHOTO_FILES.clips.cutscene={OCAR:{v:"clips/cutscene/OCAR.mp4"}};
E.openCarSearch("OCAR");{const vd=sh().querySelector("video");check("Owen's cut scene plays the clip",!!vd&&/OCAR\.mp4$/.test(vd.getAttribute("src")||vd.src)&&/takes his silver sedan away/.test(sh().textContent));}
click("Skip");check("skip goes into Owen's car search",/Glove box/.test(sh().textContent));
check("no page errors",!errs.length);
console.log("ok",ok,"bad",bad,"errors",errs);process.exit(0);
