// Fuller answers: the picker can add up to two lines that carry on from her answer, or answer the
// other part of a two-part question. They play one after another with a short pause, the mic stays
// shut until she's finished, cutting in stops the rest, and lines that don't follow are refused.
const {JSDOM}=require("jsdom");const fs=require("fs");const path=(require("path").join(__dirname,"..","public")+"/");
const ids=["T_GREET","T_MARTIN","T_F_JOB_REL","T_F_JOB_WHAT","T_F_JOB_TOURS","T_F_LASTWORK_WHAT","T_SIL_REL","T_BBQ","T_F_SHOUT_WHAT","T_F_JORDY_TIME","T_ST_TEA_NO","T_ST_DAY","T_PF_CAR","T_F_SHOUT_ABOUT"];
const PF={scene:{},detective:{},people:{},evidence:{},stills:{tess:"clips/tess/still.jpg"},clips:{tess:Object.fromEntries(ids.map(i=>[i,{v:"clips/tess/"+i+".mp4"}]))}};
const html=fs.readFileSync(path+"index.html","utf8").replace(/<script src="photos\/manifest\.js"><\/script>/,"<script>window.PHOTO_FILES="+JSON.stringify(PF)+"</script>").replace(/<script src="(\w+\.js)"><\/script>/g,(m,f)=>"<script>"+fs.readFileSync(path+f,"utf8")+"</script>").replace(/<link[^>]+>/g,"");
const errs=[],recs=[];
const dom=new JSDOM(html,{runScripts:"dangerously",pretendToBeVisual:true,url:"https://example.test/",beforeParse(w){w.onerror=m=>errs.push(String(m));w.HTMLMediaElement.prototype.play=function(){return Promise.resolve();};w.HTMLMediaElement.prototype.pause=function(){};w.HTMLMediaElement.prototype.load=function(){};
  w.SpeechRecognition=function(){const r={start(){r.on=true;recs.push(r);},stop(){r.on=false;r.onend&&r.onend();},abort(){r.on=false;}};return r;};}});
const w=dom.window,doc=w.document,E=w.__enquiry;let ok=0,bad=0;const check=(n,c)=>{if(c){ok++;console.log(" ok  ",n)}else{bad++;console.log(" FAIL",n)}};
let tag="OPEN_TEDS",pick="T_MARTIN",also=[],lastPrompt="";
E.sample={json:async p=>{if(p.startsWith("You tag"))return {tag,sure:true};lastPrompt=p;return {rapport_delta:0,set_id:pick,also,adopted:null,flags:[],coach:""};}};
const wait=ms=>new Promise(r=>setTimeout(r,ms));const said=id=>E.S.P.tess.hist.some(h=>h.t==="a"&&h.k===id);
const vid=re=>[...doc.querySelectorAll("#faceBox video")].reverse().find(v=>re.test(v.src));
const finish=async re=>{let v=null;for(let i=0;i<25&&!(v=vid(re));i++)await wait(60);if(!v)return false;v.dispatchEvent(new w.Event("play"));v.dispatchEvent(new w.Event("playing"));await wait(80);v.dispatchEvent(new w.Event("ended"));return true;};
const micOpen=()=>recs.some(x=>x.on);
(async()=>{
await wait(5400);doc.getElementById("voice").value="clips";E.openEnquiry();E.startIV("tess","");await wait(30);await finish(/T_GREET/);
w.Math.random=()=>0.9;
// an open question about Martin gets her answer plus two lines that carry on from it
pick="T_MARTIN";also=["T_F_JOB_REL","T_F_JOB_WHAT"];await E.ask("Tell me about Martin and what he was like to work for");
check("the picker is told it can add lines, and which ones follow which",/"also"/.test(lastPrompt)&&/OPENS AFTER/.test(lastPrompt)&&/after T_MARTIN:[\s\S]*T_F_JOB_REL/.test(lastPrompt));
check("all three lines are logged in order",E.S.P.tess.hist.filter(h=>h.t==="a").slice(-3).map(h=>h.k).join()==="T_MARTIN,T_F_JOB_REL,T_F_JOB_WHAT");
check("the extra lines count as played",["T_F_JOB_REL","T_F_JOB_WHAT"].every(x=>E.S.P.tess.played.includes(x)));
await finish(/T_MARTIN\.mp4/);await wait(150);
check("the mic stays shut while more is coming",!micOpen());
check("the next line follows after a short natural pause",await finish(/T_F_JOB_REL/));
await wait(100);check("the mic is still shut before the last line",!micOpen());
check("then the last line",await finish(/T_F_JOB_WHAT/));
await wait(5000);check("after the whole answer the silence is held as usual",!doc.getElementById("silence").hidden);
await wait(12000);check("hold it, and the follow-on of the line that has one comes",said("T_SIL_REL"));
await finish(/T_SIL_REL/);
// lines that can't follow are refused
pick="T_BBQ";also=["T_F_LASTWORK_WHAT","T_NOTSURE_1","T_YES_1","T_F_SHOUT_WHAT","T_F_JORDY_TIME","T_F_JOB_TOURS"];await E.ask("Tell me about the barbecue");
check("a line that follows something she hasn't said is refused",!said("T_F_LASTWORK_WHAT"));
check("after a long, full answer, follow-ups that only carry it on aren't tacked on",E.S.P.tess.hist.filter(h=>h.t==="a").pop().k==="T_BBQ"&&!said("T_F_SHOUT_WHAT")&&!said("T_F_JORDY_TIME")&&!said("T_F_JOB_TOURS"));
await finish(/T_BBQ\.mp4/);await wait(300);
// a long answer to a two-part question still answers the other part
E.S.P.tess.played=E.S.P.tess.played.filter(x=>x!=="T_BBQ");
pick="T_BBQ";also=["T_F_SHOUT_WHAT","T_PF_CAR"];await E.ask("Tell me about the barbecue, and what do you drive?");
check("the other part of a two-part question still gets its line",E.S.P.tess.hist.filter(h=>h.t==="a").slice(-2).map(h=>h.k).join()==="T_BBQ,T_PF_CAR");
// cutting in stops the rest
const v=vid(/T_BBQ\.mp4/);if(v){v.dispatchEvent(new w.Event("play"));v.dispatchEvent(new w.Event("playing"));}await wait(50);
doc.getElementById("faceBox").dispatchEvent(new w.Event("click",{bubbles:true}));await wait(2500);
check("cutting in stops the lines still to come",!vid(/T_PF_CAR/));
// she finishes what she was saying before the next question goes (talking over her no longer cuts her off)
E.hush();await wait(700);
// a two-part message: turning down tea and saying how sorry you are
pick="T_ST_TEA_NO";also=["T_ST_DAY"];tag="OTHER";await E.ask("No thanks, I'm fine. I'm sorry for your loss, how are you holding up?");
check("both parts of a two-part message get an answer",E.S.P.tess.hist.filter(h=>h.t==="a").slice(-2).map(h=>h.k).join()==="T_ST_TEA_NO,T_ST_DAY");
// a yes/no or stock answer never gets extra lines
E.hush();await wait(700);pick="T_F_JOB_TOURS";also=[];await E.ask("Do you do tours?");
check("no extra lines when the picker adds none",E.S.P.tess.hist.filter(h=>h.t==="a").pop().k==="T_F_JOB_TOURS");
check("no page errors",!errs.length);if(errs.length)console.log(errs.slice(0,3));
console.log("ok",ok,"bad",bad);process.exit(bad?1:0);
})();
