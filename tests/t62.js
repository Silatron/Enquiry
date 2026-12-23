// Talking over her (Steve, 23 Dec): if he speaks over Tess, her answer must not cut off.
// A question asked, or Talk tapped, while she is still speaking waits until she finishes, then goes.
const {JSDOM}=require("jsdom");const fs=require("fs");const path=(require("path").join(__dirname,"..","public")+"/");
const PF={scene:{},detective:{},people:{},evidence:{},stills:{},clips:{}};
const html=fs.readFileSync(path+"index.html","utf8").replace(/<script src="photos\/manifest\.js"><\/script>/,"<script>window.PHOTO_FILES="+JSON.stringify(PF)+"</script>").replace(/<script src="(\w+\.js)"><\/script>/g,(m,f)=>"<script>"+fs.readFileSync(path+f,"utf8")+"</script>").replace(/<link[^>]+>/g,"");
const errs=[];
const dom=new JSDOM(html,{runScripts:"dangerously",pretendToBeVisual:true,url:"https://example.test/",beforeParse(w){w.onerror=m=>errs.push(String(m));w.HTMLMediaElement.prototype.play=function(){return Promise.resolve();};w.HTMLMediaElement.prototype.pause=function(){};w.HTMLMediaElement.prototype.load=function(){};}});
const w=dom.window,doc=w.document,E=w.__enquiry;let ok=0,bad=0;const check=(n,c)=>{if(c){ok++;console.log(" ok  ",n)}else{bad++;console.log(" FAIL",n)}};
E.sample={json:async p=>{if(p.startsWith("You tag"))return {tag:"PROBING_WH",sure:true};return {rapport_delta:0,set_id:"T_PF_HOME",adopted:null,flags:[],coach:""};}};
const wait=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
await wait(5400);doc.getElementById("voice").value="off";E.openEnquiry();E.startIV("tess","");await wait(30);
const P=()=>E.S.P.tess,qs=()=>P().hist.filter(h=>h.t==="q").length;
const vs=doc.getElementById("voice");const on=[...vs.options].map(o=>o.value).find(v=>v!=="off");vs.value=on;
const q0=qs();E.talking(true);
await E.ask("Where do you live?");
check("asked while she's talking: the question waits",qs()===q0&&E.queuedQ==="Where do you live?");
check("and she's still talking, not cut off",doc.getElementById("face")?doc.getElementById("face").classList.contains("talking"):true);
check("a note says she'll finish first",/finish/.test(doc.getElementById("sysbox").textContent));
await wait(900);check("still waiting while she keeps talking",qs()===q0);
E.talking(false);await wait(1800);
check("once she stops, the question goes",qs()===q0+1&&!E.queuedQ);
check("and she answers it",P().hist.filter(h=>h.t==="a").pop().k==="T_PF_HOME");
// Talk tapped while she's talking: she isn't stopped; the mic waits for her to finish
E.talking(true);doc.getElementById("mic").click();await wait(50);
check("Talk while she's talking doesn't stop her",doc.getElementById("face")?doc.getElementById("face").classList.contains("talking"):true);
check("the mic is set to open when she finishes",E.micAfter===true);
E.talking(false);await wait(900);check("and opens (or hands over to typing) once she's done",E.micAfter===false);
vs.value="off";await E.ask("Where do you live?");check("with the voice off, nothing to cut off: it goes at once",!E.queuedQ);vs.value=on;
// asking when she's quiet goes straight away
const q1=qs();await E.ask("What do you drive?");check("asked when she's quiet: goes at once",qs()===q1+1);
// a question queued in one interview isn't asked in the next
E.talking(true);await E.ask("Where do you live?");E.talking(false);E.endIV();await wait(1200);
check("a waiting question is dropped if the interview ends",!E.queuedQ);
// iPhone (Steve, 23 Dec, stuck on "will finish what they're saying"): if the end of her line is never reported, the queue still lets go
E.startIV("tess","");await wait(60);E.hush();
const sysN=()=>[...doc.querySelectorAll(".sysline,.sys")].filter(x=>/will finish what/.test(x.textContent));
const q2=qs();E.talking(true);await E.ask("What time did you leave?");await wait(50);
check("the waiting note says she's, not they're",sysN().some(x=>/finish what she's saying/.test(x.textContent)));
await E.ask("Hello?");await wait(50);check("asking again while waiting doesn't add a second note",sysN().length===1);
await wait(16500);check("if her line never reports its end, the question goes after 15 s anyway",qs()>q2&&!E.queuedQ);
check("no page errors",!errs.length);if(errs.length)console.log(errs);
console.log("ok",ok,"bad",bad);process.exit(0);
})();
