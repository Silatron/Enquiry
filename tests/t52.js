// Phones: her voice plays through Web Audio (woken by the Start tap) while her face plays as muted video,
// so the mic and the video never fight over the sound. The mic opens only once her voice has finished.
const {JSDOM}=require("jsdom");const fs=require("fs");const path=(require("path").join(__dirname,"..","public")+"/");
const PF={scene:{},detective:{},people:{tess:"photos/people/tess.jpg"},evidence:{},stills:{tess:"clips/tess/still.jpg"},clips:{tess:{T_GREET:{v:"clips/tess/T_GREET.mp4"},T_AFTER:{v:"clips/tess/T_AFTER.mp4"},T_IDLE_1:{v:"clips/tess/T_IDLE_1.mp4"}}}};
const html=fs.readFileSync(path+"index.html","utf8").replace(/<script src="photos\/manifest\.js"><\/script>/,"<script>window.PHOTO_FILES="+JSON.stringify(PF)+"</script>").replace(/<script src="(\w+\.js)"><\/script>/g,(m,f)=>"<script>"+fs.readFileSync(path+f,"utf8")+"</script>").replace(/<link[^>]+>/g,"");
const errs=[],recs=[],srcs=[],cutOff=[];let pick="T_AFTER";
const dom=new JSDOM(html,{runScripts:"dangerously",pretendToBeVisual:true,url:"https://example.test/?try=tess&debug=1",beforeParse(w){
  w.onerror=(m)=>errs.push(String(m));
  const MP=w.HTMLMediaElement.prototype;MP.play=function(){this._p=true;return Promise.resolve();};MP.pause=function(){this._p=false;};MP.load=function(){};
  w.fetch=async()=>({ok:true,arrayBuffer:async()=>new ArrayBuffer(8)});
  w.AudioContext=function(){const c={state:"suspended",sampleRate:22050,destination:{},resume(){c.state="running";return Promise.resolve();},
    createBuffer(){return {getChannelData:()=>new Float32Array(1)};},
    createBufferSource(){const s={connect(){},start(){s.on=true;srcs.push(s);},stop(){s.on=false;}};return s;},
    decodeAudioData(b,ok){ok({duration:2});return Promise.resolve({duration:2});}};w.__ctx=c;return c;};
  w.SpeechRecognition=function(){const r={start(){if(srcs.some(s=>s.on&&s.buffer&&s.buffer.duration===2))cutOff.push(1);r.on=true;recs.push(r);},stop(){r.on=false;r.onend&&r.onend();},abort(){r.on=false;}};return r;};
}});
const w=dom.window,doc=w.document,E=w.__enquiry;let ok=0,bad=0;const check=(n,c)=>{if(c){ok++;console.log(" ok  ",n)}else{bad++;console.log(" FAIL",n)}};
E.sample={json:async(p)=>{if(p.startsWith("You tag"))return {tag:"OTHER",sure:true};return {rapport_delta:0,set_id:pick,adopted:null,flags:[],coach:""};}};
const wait=ms=>new Promise(r=>setTimeout(r,ms));const live=()=>recs.filter(r=>r.on);const vids=()=>[...doc.querySelectorAll("#faceBox video")];
const voice=()=>srcs.filter(s=>s.on&&s.buffer&&s.buffer.duration===2);
(async()=>{
await wait(5400);doc.getElementById("voice").value="clips";
doc.querySelector(".startbtn").click();await wait(40);
check("the Start tap wakes the phone's sound",w.__ctx&&w.__ctx.state==="running");
const g=vids().find(v=>/T_GREET/.test(v.src));
check("her face loads as muted video",!!g&&g.muted);
g.dispatchEvent(new w.Event("loadeddata"));await wait(60);
check("her voice plays through the woken sound, with her face moving",voice().length===1&&g._p);
g.dispatchEvent(new w.Event("playing"));await wait(90);
check("her face shows while she talks",g.classList.contains("shown"));
await wait(1200);check("the mic stays shut while her voice plays",!live().length);
const s=voice()[0];s.on=false;s.onended();await wait(750);
check("when her voice ends, the mic opens",live().length===1);
check("and she keeps moving quietly while she waits",vids().some(v=>/T_IDLE_1/.test(v.src)&&v._p&&v.muted));
const r=live()[0];r.onresult({results:[Object.assign([{transcript:"What did you do after the barbecue"}],{isFinal:true})]});r.on=false;r.onend();
let a=null;for(let i=0;i<60&&!(a=vids().find(v=>/T_AFTER/.test(v.src)));i++)await wait(80);a&&a.dispatchEvent(new w.Event("loadeddata"));await wait(300);
check("her answer plays the same way: muted face, voice through the woken sound",!!a&&a.muted&&a._p&&voice().length===1);
check("the mic never opened over her voice",!cutOff.length&&!live().length);
check("a fault log shows on the page with &debug=1",!!doc.getElementById("dbgBox")&&/line playing T_AFTER/.test(doc.getElementById("dbgText").textContent));
check("no page errors",!errs.length);if(errs.length)console.log(errs.slice(0,3));
console.log("ok",ok,"bad",bad);process.exit(bad?1:0);
})();
