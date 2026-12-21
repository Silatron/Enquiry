// Hands-free: after their line the mic opens by itself, the question goes when the player stops talking,
// the mic is never open while they talk, tapping the face cuts in, and typing takes over from the mic.
const {JSDOM}=require("jsdom");const fs=require("fs");const path=(require("path").join(__dirname,"..","public")+"/");
const PF={scene:{},detective:{},people:{},evidence:{},stills:{tess:"clips/tess/still.jpg"},clips:{tess:{T_GREET:{v:"clips/tess/T_GREET.mp4"},T_BBQ:{v:"clips/tess/T_BBQ.mp4"}}}};
const html=fs.readFileSync(path+"index.html","utf8").replace(/<script src="photos\/manifest\.js"><\/script>/,"<script>window.PHOTO_FILES="+JSON.stringify(PF)+"</script>").replace(/<script src="(\w+\.js)"><\/script>/g,(m,f)=>"<script>"+fs.readFileSync(path+f,"utf8")+"</script>").replace(/<link[^>]+>/g,"");
const errs=[],recs=[];
const dom=new JSDOM(html,{runScripts:"dangerously",pretendToBeVisual:true,url:"https://example.test/",beforeParse(w){w.onerror=(m)=>errs.push(String(m));w.HTMLMediaElement.prototype.play=function(){return Promise.resolve();};w.HTMLMediaElement.prototype.pause=function(){};w.HTMLMediaElement.prototype.load=function(){};
  w.SpeechRecognition=function(){const r={start(){r.on=true;recs.push(r);},stop(){r.on=false;r.onend&&r.onend();},abort(){r.on=false;r.aborted=true;}};return r;};}});
const w=dom.window,doc=w.document,E=w.__enquiry;let ok=0,bad=0;const check=(n,c)=>{if(c){ok++;console.log(" ok  ",n)}else{bad++;console.log(" FAIL",n)}};
let asked=[];
E.sample={json:async(p)=>{if(p.startsWith("You tag"))return {tag:"OPEN_TEDS",sure:true};asked.push(p);return {rapport_delta:0,set_id:"T_BBQ",adopted:null,flags:[],coach:""};}};
const wait=ms=>new Promise(r=>setTimeout(r,ms));const live=()=>recs.filter(r=>r.on);
(async()=>{
await wait(5400);
doc.getElementById("voice").value="clips";
E.openEnquiry();E.startIV("tess","");await wait(30);
const g=[...doc.querySelectorAll("#faceBox video")].find(v=>/T_GREET/.test(v.src));
g.dispatchEvent(new w.Event("playing"));g.dispatchEvent(new w.Event("play"));await wait(700);
check("the mic stays shut while she talks",!live().length);
g.dispatchEvent(new w.Event("ended"));await wait(750);
check("when she finishes, the mic opens by itself",live().length===1);
const r=live()[0];r.onresult({results:[Object.assign([{transcript:"Tell me about the barbecue"}],{isFinal:true})]});r.on=false;r.onend();
await wait(50);
check("when the player stops talking, the question goes with no Ask tap",E.S.P.tess.hist.some(h=>h.t==="q"&&/barbecue/.test(h.x))&&asked.length>=1);
let n=null;for(let i=0;i<50&&!(n=[...doc.querySelectorAll("#faceBox video")].find(v=>/T_BBQ/.test(v.src)));i++)await wait(80);
n.dispatchEvent(new w.Event("play"));await wait(50);
check("her answer shuts the mic",!live().length);
doc.getElementById("faceBox").dispatchEvent(new w.Event("click",{bubbles:true}));await wait(30);
check("tapping her face cuts in: she stops and the mic opens",live().length===1&&E.S.P.tess.hist.some(h=>h.t==="s"&&/cut in/.test(h.x)));
doc.getElementById("q").dispatchEvent(new w.Event("focus"));await wait(20);
check("typing takes over from the mic",!live().length);
const nr=recs.length;const r2=recs[recs.length-1];
check("no page errors",!errs.length);if(errs.length)console.log(errs);
console.log("ok",ok,"bad",bad);process.exit(0);
})();
