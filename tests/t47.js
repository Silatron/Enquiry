// Tess's habits: she drifts off topic the first time she's asked about after she left; cutting in brings her back
// (+1 craft); left alone, she catches herself; a recorded "um" can fill the wait; her follow-on lines come when you wait.
const {JSDOM}=require("jsdom");const fs=require("fs");const path=(require("path").join(__dirname,"..","public")+"/");
const PF={scene:{},detective:{},people:{},evidence:{},stills:{tess:"clips/tess/still.jpg"},clips:{tess:{T_GREET:{v:"clips/tess/T_GREET.mp4"},T_UM_1:{v:"clips/tess/T_UM_1.mp4"},T_UM_2:{v:"clips/tess/T_UM_2.mp4"},T_UM_3:{v:"clips/tess/T_UM_3.mp4"},T_UM_4:{v:"clips/tess/T_UM_4.mp4"},T_TAN_WED:{v:"clips/tess/T_TAN_WED.mp4"},T_TAN_BACK_1:{v:"clips/tess/T_TAN_BACK_1.mp4"}}}};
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
slow=900;const pa=E.ask("What did you do after you left the barbecue?");await wait(800);
check("while she thinks, a recorded 'um' can fill the wait",!!vid(/T_UM_\d\.mp4/));
await pa;slow=0;await wait(50);
check("the first time she's asked about after she left, she drifts off topic",lastA().k==="T_TAN_WED"&&!E.S.P.tess.played.includes("T_AFTER"));
const t=vid(/T_TAN_WED/);t.dispatchEvent(new w.Event("playing"));t.dispatchEvent(new w.Event("play"));await wait(30);
const craft=E.S.craft;doc.getElementById("faceBox").dispatchEvent(new w.Event("click",{bubbles:true}));await wait(30);
check("cutting in brings her back, for a craft point",lastA().k==="T_TAN_BACK_1"&&E.S.craft===craft+1&&!!vid(/T_TAN_BACK_1/));
await E.ask("What did you do after you left?");await wait(50);
check("asked again, she answers the question",lastA().k==="T_AFTER");
check("her follow-on lines are set up for when you wait",["T_MARTIN","T_BBQ","T_L1","T_CAMS","T_F_JOB_REL","T_ST_DAY"].every(id=>w.CASE_DATA.ext[id]));
check("no page errors",!errs.length);if(errs.length)console.log(errs);
console.log("ok",ok,"bad",bad);process.exit(0);
})();
