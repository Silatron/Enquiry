// Tess's habits: she drifts off topic the first time she's asked about after she left; cutting in brings her back
// (+1 craft); left alone, she catches herself; a recorded "um" can fill the wait; her follow-on lines come when you wait.
const {JSDOM}=require("jsdom");const fs=require("fs");const path=(require("path").join(__dirname,"..","public")+"/");
const PF={scene:{},detective:{},people:{},evidence:{},stills:{tess:"clips/tess/still.jpg"},clips:{tess:{T_GREET:{v:"clips/tess/T_GREET.mp4"},T_UM_1:{v:"clips/tess/T_UM_1.mp4"},T_UM_2:{v:"clips/tess/T_UM_2.mp4"},T_UM_3:{v:"clips/tess/T_UM_3.mp4"},T_UM_4:{v:"clips/tess/T_UM_4.mp4"},T_TAN_WED:{v:"clips/tess/T_TAN_WED.mp4"},T_TAN_BACK_1:{v:"clips/tess/T_TAN_BACK_1.mp4"},T_IDLE_1:{v:"clips/tess/T_IDLE_1.mp4"},T_IDLE_2:{v:"clips/tess/T_IDLE_2.mp4"},T_MARTIN:{v:"clips/tess/T_MARTIN.mp4"},T_SIL_MARTIN:{v:"clips/tess/T_SIL_MARTIN.mp4"},T_YES:{v:"clips/tess/T_YES.mp4"}}}};
const html=fs.readFileSync(path+"index.html","utf8").replace(/<script src="photos\/manifest\.js"><\/script>/,"<script>window.PHOTO_FILES="+JSON.stringify(PF)+"</script>").replace(/<script src="(\w+\.js)"><\/script>/g,(m,f)=>"<script>"+fs.readFileSync(path+f,"utf8")+"</script>").replace(/<link[^>]+>/g,"");
const errs=[];
const dom=new JSDOM(html,{runScripts:"dangerously",pretendToBeVisual:true,url:"https://example.test/",beforeParse(w){w.onerror=(m)=>errs.push(String(m));w.HTMLMediaElement.prototype.play=function(){return Promise.resolve();};w.HTMLMediaElement.prototype.pause=function(){};w.HTMLMediaElement.prototype.load=function(){};w.Math.random=()=>0.01;}});
const w=dom.window,doc=w.document,E=w.__enquiry;let ok=0,bad=0;const check=(n,c)=>{if(c){ok++;console.log(" ok  ",n)}else{bad++;console.log(" FAIL",n)}};
let pick="T_AFTER",slow=0;
E.sample={json:async(p)=>{if(slow)await new Promise(r=>setTimeout(r,slow));if(p.startsWith("You tag"))return {tag:"OPEN_TEDS",sure:true};return {rapport_delta:0,set_id:pick,adopted:null,flags:[],coach:""};}};
const wait=ms=>new Promise(r=>setTimeout(r,ms));const lastA=()=>E.S.P.tess.hist.filter(h=>h.t==="a").pop();const vid=re=>[...doc.querySelectorAll("#faceBox video")].find(v=>re.test(v.src));
(async()=>{
await wait(5400);doc.getElementById("voice").value="clips";
E.openEnquiry();E.startIV("tess","");await wait(30);
E.hush();slow=900;const pa=E.ask("What did you do after you left the barbecue?");await wait(800);
check("while she thinks, a recorded 'um' can fill the wait",!!vid(/T_UM_\d\.mp4/));
await pa;slow=0;await wait(50);
check("the first time she's asked about after she left, she drifts off topic",lastA().k==="T_TAN_WED"&&!E.S.P.tess.played.includes("T_AFTER"));
const t=vid(/T_TAN_WED/);t.dispatchEvent(new w.Event("playing"));t.dispatchEvent(new w.Event("play"));await wait(30);
const craft=E.S.craft;doc.getElementById("faceBox").dispatchEvent(new w.Event("click",{bubbles:true}));await wait(30);
check("cutting in brings her back, for a craft point",lastA().k==="T_TAN_BACK_1"&&E.S.craft===craft+1&&!!vid(/T_TAN_BACK_1/));
E.hush();await E.ask("What did you do after you left?");await wait(50);
check("asked again, she answers the question",lastA().k==="T_AFTER");
const A=vid(/T_AFTER/)||vid(/T_TAN_BACK_1/);
E.hush();pick="T_MARTIN";await E.ask("Tell me about Martin");await wait(50);
const mv=vid(/T_MARTIN\.mp4/);mv.dispatchEvent(new w.Event("playing"));await wait(90);mv.dispatchEvent(new w.Event("ended"));await wait(30);
const idle=vid(/T_IDLE_\d\.mp4/);
check("after her line, a silent idle clip takes over so she keeps moving",!!idle&&idle.muted);
idle.dispatchEvent(new w.Event("playing"));await wait(90);idle.dispatchEvent(new w.Event("ended"));await wait(20);
check("when the idle clip ends, it loops so her face never freezes while you think (Steve, 23 Dec)",!idle.classList.contains("held")&&idle.classList.contains("shown")&&idle.currentTime===0);
E.S.P.tess.usedExt=[];E.startSilence("T_MARTIN","Short.",false);await wait(5600);
check("after a closed or poor question, waiting doesn't draw anything more",w.document.getElementById("silence").hidden);
E.startSilence("T_MARTIN","Short.",true);await wait(5600);
check("after a good open question, holding the silence draws out more",!w.document.getElementById("silence").hidden);
check("her follow-on lines are set up for when you wait",["T_MARTIN","T_BBQ","T_L1","T_CAMS","T_F_JOB_REL","T_ST_DAY"].every(id=>w.CASE_DATA.ext[id]));
check("no page errors",!errs.length);if(errs.length)console.log(errs);
console.log("ok",ok,"bad",bad);process.exit(0);
})();
