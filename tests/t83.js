// The radio call plays every line through Web Audio once the Listen tap wakes it (it went quiet after "10-2" on iPhone).
const {JSDOM}=require("jsdom");const fs=require("fs");const path=(require("path").join(__dirname,"..","public")+"/");
const html=fs.readFileSync(path+"index.html","utf8").replace(/<script src="(\w+\.js)"><\/script>/g,(m,f)=>"<script>"+fs.readFileSync(path+f,"utf8")+"</script>").replace(/<link[^>]+>/g,"");
const errs=[];let started=[],decoded=0;
const dom=new JSDOM(html,{runScripts:"dangerously",pretendToBeVisual:true,url:"https://example.test/",beforeParse(w){w.onerror=(m)=>errs.push(String(m));
  class Src{constructor(){this.onended=null}connect(){}start(){if(this.buffer&&!this.buffer.getChannelData)started.push(this);setTimeout(()=>this.onended&&this.onended(),5)}stop(){}}
  class AC{constructor(){this.state="running";this.sampleRate=22050;this.destination={};this.currentTime=0}resume(){return Promise.resolve()}createBuffer(){return{getChannelData:()=>new Float32Array(10)}}createBufferSource(){return new Src()}createBiquadFilter(){return{connect(){},frequency:{},Q:{}}}createGain(){return{connect(){},gain:{}}}decodeAudioData(b,ok){decoded++;setTimeout(()=>ok({}),1);}}
  w.AudioContext=AC;w.fetch=()=>Promise.resolve({ok:true,arrayBuffer:()=>Promise.resolve(new ArrayBuffer(4))});
  w.HTMLMediaElement.prototype.play=function(){return Promise.reject(new Error("refused"))};}});
const w=dom.window,doc=w.document,E=w.__enquiry,S=E.S;let ok=0,bad=0;const check=(n,c)=>{if(c){ok++;console.log(" ok  ",n)}else{bad++;console.log(" FAIL",n)}};
w.PHOTO_FILES=w.PHOTO_FILES||{};w.PHOTO_FILES.clips=Object.assign({},w.PHOTO_FILES.clips,{radio:Object.fromEntries(Array.from({length:10},(_,i)=>["RADIO_"+String(i+1).padStart(2,"0"),{a:"clips/radio/RADIO_"+String(i+1).padStart(2,"0")+".mp3"}]))});
S.me={first:"Sam",last:"Reid",look:"a"};E.renderAll&&E.renderAll();
const app=doc.createElement("div");doc.body.append(app);
const v=doc.createElement("div");(E.viewIntro||(()=>{}))(v);doc.body.append(v);
const listen=[...v.querySelectorAll("button")].find(b=>b.textContent==="Listen");check("Listen button",!!listen);
listen.click();
const t0=Date.now();const wait=()=>{if(started.length>=10||Date.now()-t0>60000){check("all ten radio lines play as sound, not just the first four ("+started.length+")",started.length>=10);check("no page errors",!errs.length);console.log("ok",ok,"bad",bad);process.exit(0);}setTimeout(wait,200);};wait();
