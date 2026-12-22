// iPhone mic stuck (Steve, 22 Dec): the mic says it's listening but hears nothing after a line has played.
// If nothing comes back for 9 seconds, it starts afresh; tapping Done still sends what was heard.
const {JSDOM}=require("jsdom");const fs=require("fs");const path=(require("path").join(__dirname,"..","public")+"/");
const html=fs.readFileSync(path+"index.html","utf8").replace(/<script src="(\w+\.js)"><\/script>/g,(m,f)=>f==="offline.js"?"":"<script>"+fs.readFileSync(path+f,"utf8")+"</script>").replace(/<link[^>]+>/g,"");
const errs=[],recs=[];
const dom=new JSDOM(html,{runScripts:"dangerously",pretendToBeVisual:true,url:"https://example.test/",beforeParse(w){w.onerror=m=>errs.push(String(m));w.HTMLMediaElement.prototype.play=function(){return Promise.resolve();};w.HTMLMediaElement.prototype.pause=function(){};w.HTMLMediaElement.prototype.load=function(){};
  // a mic that opens and then never says anything, like the stuck iPhone one
  w.SpeechRecognition=function(){const r={start(){r.on=true;recs.push(r);},stop(){r.on=false;},abort(){r.on=false;}};return r;};}});
const w=dom.window,doc=w.document,E=w.__enquiry;let ok=0,bad=0;const check=(n,c)=>{if(c){ok++;console.log(" ok  ",n)}else{bad++;console.log(" FAIL",n)}};
const wait=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
await wait(5400);E.openEnquiry();E.startIV("tess","");await wait(200);
doc.getElementById("mic").click();await wait(100);
check("tapping Talk opens the mic",recs.length===1&&recs[0].on);
await wait(9500);
check("a mic that hears nothing for 9 seconds is started afresh",recs.length===2&&!recs[0].on&&recs[1].on);
check("and it still shows as listening",/Listening/.test(doc.getElementById("hint").textContent));
let asked=null;E.sample={json:async p=>{if(p.startsWith("You tag"))return {tag:"PROBING_WH",sure:true};asked=p;return {rapport_delta:0,set_id:"T_PF_CAR",also:[],adopted:null,flags:[],coach:""};}};
doc.getElementById("q").value="What car do you drive";doc.getElementById("mic").click();await wait(2500);
check("tapping Done sends what was heard even when the phone's mic never says it has finished",!!asked);
check("no page errors",!errs.length);if(errs.length)console.log(errs.slice(0,3));
console.log("ok",ok,"bad",bad);process.exit(bad?1:0);
})();
