// iPhone rules: a player only plays with sound if a tap once started it, starting a sound pauses any other
// sound, and opening the mic cuts sound off. Her lines must still play as moving video with her voice,
// and the mic must never open while a line is loading or playing.
const {JSDOM}=require("jsdom");const fs=require("fs");const path=(require("path").join(__dirname,"..","public")+"/");
const PF={scene:{},detective:{},people:{tess:"photos/people/tess.jpg"},evidence:{},stills:{tess:"clips/tess/still.jpg"},clips:{tess:{T_GREET:{v:"clips/tess/T_GREET.mp4"},T_BBQ:{v:"clips/tess/T_BBQ.mp4"},T_AFTER:{v:"clips/tess/T_AFTER.mp4"},T_IDLE_1:{v:"clips/tess/T_IDLE_1.mp4"}}}};
const html=fs.readFileSync(path+"index.html","utf8").replace(/<script src="photos\/manifest\.js"><\/script>/,"<script>window.PHOTO_FILES="+JSON.stringify(PF)+"</script>").replace(/<script src="(\w+\.js)"><\/script>/g,(m,f)=>"<script>"+fs.readFileSync(path+f,"utf8")+"</script>").replace(/<link[^>]+>/g,"");
const errs=[],recs=[],refused=[],cutOff=[],interrupted=[];let gesture=false;
const dom=new JSDOM(html,{runScripts:"dangerously",pretendToBeVisual:true,url:"https://example.test/?try=tess",beforeParse(w){
  w.onerror=(m)=>errs.push(String(m));
  const MP=w.HTMLMediaElement.prototype,playing=new Set();
  MP.play=function(){
    if(!this.muted&&!this._ios){ if(gesture) this._ios=true; else { refused.push(this.src); const e=new Error("refused");e.name="NotAllowedError";return Promise.reject(e);} }
    if(!this.muted) for(const o of playing) if(o!==this&&!o.muted){interrupted.push(o.src);o._p=false;playing.delete(o);}
    this._p=true;playing.add(this);return Promise.resolve();
  };
  MP.pause=function(){this._p=false;playing.delete(this);};MP.load=function(){};
  Object.defineProperty(MP,"paused",{get(){return !this._p;}});
  w.__soundOn=()=>[...playing].filter(m=>!m.muted&&m._p);
  w.SpeechRecognition=function(){const r={start(){if(w.__soundOn().length)cutOff.push(w.__soundOn().map(m=>m.src).join());r.on=true;recs.push(r);},stop(){r.on=false;r.onend&&r.onend();},abort(){r.on=false;}};return r;};
}});
let pick="T_AFTER";const w=dom.window,doc=w.document,E=w.__enquiry;let ok=0,bad=0;const check=(n,c)=>{if(c){ok++;console.log(" ok  ",n)}else{bad++;console.log(" FAIL",n)}};
E.sample={json:async(p)=>{if(p.startsWith("You tag"))return {tag:"OTHER",sure:true};return {rapport_delta:0,set_id:pick,adopted:null,flags:[],coach:""};}};
const wait=ms=>new Promise(r=>setTimeout(r,ms));const live=()=>recs.filter(r=>r.on);
const tap=el=>{gesture=true;el.dispatchEvent(new w.Event("pointerdown",{bubbles:true}));el.click();gesture=false;};
const vids=()=>[...doc.querySelectorAll("#faceBox video")];
(async()=>{
await wait(5400);doc.getElementById("voice").value="clips";
const sb=doc.querySelector(".startbtn");check("the test link waits for Start",!!sb);tap(sb);await wait(30);
check("the Start tap wakes both face players, so either can play her voice later",vids().every(v=>v._ios));
const g=vids().find(v=>/T_GREET/.test(v.src));
const voiceOf=re=>w.__soundOn().find(m=>re.test(m.src)&&!(m instanceof w.HTMLVideoElement));
check("her greeting plays: her face as a muted video, her voice on its own sound player (so scrolling her off screen can't stop it)",!!g&&g.muted&&g._p&&!!voiceOf(/T_GREET/));
g.dispatchEvent(new w.Event("play"));g.dispatchEvent(new w.Event("playing"));{const v0=voiceOf(/T_GREET/);v0&&v0.dispatchEvent(new w.Event("play"));}await wait(90);
check("her face moves while she greets you",g.classList.contains("shown"));
check("nothing else started a sound over her greeting",!interrupted.some(s=>/T_GREET/.test(s)));
await wait(800);check("the mic stays shut while she greets you",!live().length);
const gv=voiceOf(/T_GREET/);g._p=false;g.dispatchEvent(new w.Event("ended"));await wait(200);
check("the face video ending early (or being paused off screen) doesn't end her line",!live().length&&!!voiceOf(/T_GREET/));
gv._p=false;gv.dispatchEvent(new w.Event("ended"));await wait(750);
check("when she finishes, the mic opens",live().length===1);
const r=live()[0];r.onresult({results:[Object.assign([{transcript:"What did you do after the barbecue"}],{isFinal:true})]});r.on=false;r.onend();
await wait(1500);
const a=vids().find(v=>/T_AFTER/.test(v.src));
check("her answer plays in the other face player, with her voice, not refused",!!a&&a._p&&!!voiceOf(/T_AFTER/)&&!refused.some(s=>/T_AFTER/.test(s)));
a.dispatchEvent(new w.Event("play"));a.dispatchEvent(new w.Event("playing"));{const v1=voiceOf(/T_AFTER/);v1&&v1.dispatchEvent(new w.Event("play"));}await wait(90);
check("her face moves while she answers",a.classList.contains("shown"));
await wait(1600);check("the mic never opened over her answer",!live().length&&!cutOff.length);
// a player the phone won't allow sound on still shows her moving face, with her voice through the woken sound player
for(const v of vids())v._ios=false;pick="T_BBQ";
E.hush();E.ask("Tell me about the barbecue");await wait(1500);
const b=vids().find(v=>/T_AFTER|T_BBQ/.test(v.src)&&v._p);
check("if the phone refuses sound on a player, the face still plays (muted) instead of a still photo",!!b&&b.muted);
check("and her voice still plays alongside it",w.__soundOn().some(m=>!(m instanceof w.HTMLVideoElement)&&/T_BBQ/.test(m.src)));
check("the mic stayed shut the whole time she spoke",!cutOff.length);
check("no page errors",!errs.length);if(errs.length)console.log(errs.slice(0,3));
console.log("ok",ok,"bad",bad);process.exit(bad?1:0);
})();
