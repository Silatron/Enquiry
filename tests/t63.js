// Evidence put with a question (Steve, 23 Dec, Gemini round 4): the lines that answer that evidence must be offered on the same turn.
// They need the evidence "shown", which only happened after the answer was picked.
const {JSDOM}=require("jsdom");const fs=require("fs");const path=(require("path").join(__dirname,"..","public")+"/");
const PF={scene:{},detective:{},people:{},evidence:{},stills:{},clips:{}};
const html=fs.readFileSync(path+"index.html","utf8").replace(/<script src="photos\/manifest\.js"><\/script>/,"<script>window.PHOTO_FILES="+JSON.stringify(PF)+"</script>").replace(/<script src="(\w+\.js)"><\/script>/g,(m,f)=>"<script>"+fs.readFileSync(path+f,"utf8")+"</script>").replace(/<link[^>]+>/g,"");
const errs=[];
const dom=new JSDOM(html,{runScripts:"dangerously",pretendToBeVisual:true,url:"https://example.test/",beforeParse(w){w.onerror=m=>errs.push(String(m));w.HTMLMediaElement.prototype.play=function(){return Promise.resolve();};w.HTMLMediaElement.prototype.pause=function(){};w.HTMLMediaElement.prototype.load=function(){};}});
const w=dom.window,doc=w.document,E=w.__enquiry;let ok=0,bad=0;const check=(n,c)=>{if(c){ok++;console.log(" ok  ",n)}else{bad++;console.log(" FAIL",n)}};
let seen="";E.sample={json:async p=>{if(p.startsWith("You tag"))return {tag:"EVIDENCE_PUT",sure:true};seen=p;return {rapport_delta:0,set_id:"T_DUNNO_1",adopted:null,flags:[],coach:""};}};
const wait=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
await wait(5400);doc.getElementById("voice").value="off";E.openEnquiry();E.startIV("tess","");await wait(30);
check("before it's put, her answer to the evidence isn't offered",!E.pickerPrompt("tess","x",null,[],null).includes("T_PHONE_IMEI ["));
E.S.P.tess.played.push("T_PHONE_YES","T_PHONE_RESET");
E.S.P.tess.pending.push("TPHONE");await E.ask("These phone records show the same handset all weekend. Explain that.");
check("put with the question, her answer to it is offered on that turn",/T_PHONE_IMEI \[/.test(seen));
check("and the evidence then counts as shown",E.S.P.tess.shown.includes("TPHONE"));
check("building the list doesn't mark evidence as shown by itself",(()=>{const P=E.S.P.tess,n=P.shown.length;E.pickerPrompt("tess","x",null,["SERVO"],null);return P.shown.length===n&&!P.shown.includes("SERVO");})());
check("no page errors",!errs.length);if(errs.length)console.log(errs);
console.log("ok",ok,"bad",bad);process.exit(0);
})();
