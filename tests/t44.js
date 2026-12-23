// Small talk gets a real small-talk line, and off-topic questions get a polite brush-off, never "I don't know".
const {JSDOM}=require("jsdom");const fs=require("fs");const path=(require("path").join(__dirname,"..","public")+"/");
const PF={scene:{},detective:{},people:{tess:"photos/people/tess.jpg"},evidence:{},clips:{tess:Object.assign({T_GREET:{v:"clips/tess/T_GREET.mp4"}},Object.fromEntries(["T_ST_DAY","T_ST_DAY_2","T_ST_JOB","T_ST_WORK","T_ST_ME","T_ST_WHY","T_ST_THANKS","T_ST_OFF_1","T_ST_OFF_2","T_ST_OFF_3","T_DUNNO_1","T_NOTSURE_1","T_NOREM_1"].map(id=>[id,{a:"clips/tess/"+id+".mp3"}])))}};
const html=fs.readFileSync(path+"index.html","utf8").replace(/<script src="photos\/manifest\.js"><\/script>/,"<script>window.PHOTO_FILES="+JSON.stringify(PF)+"</script>").replace(/<script src="(\w+\.js)"><\/script>/g,(m,f)=>"<script>"+fs.readFileSync(path+f,"utf8")+"</script>").replace(/<link[^>]+>/g,"");
const errs=[];
const dom=new JSDOM(html,{runScripts:"dangerously",pretendToBeVisual:true,url:"https://example.test/",beforeParse(w){w.onerror=(m)=>errs.push(String(m));w.HTMLMediaElement.prototype.play=function(){return Promise.resolve();};w.HTMLMediaElement.prototype.pause=function(){};w.HTMLMediaElement.prototype.load=function(){};}});
const w=dom.window,doc=w.document,E=w.__enquiry;let ok=0,bad=0;const check=(n,c)=>{if(c){ok++;console.log(" ok  ",n)}else{bad++;console.log(" FAIL",n)}};
let tag="OTHER",pick="T_ST_DAY",lastPicker="";
E.sample={json:async(p)=>{if(p.startsWith("You tag"))return {tag,sure:true};lastPicker=p;return {rapport_delta:0,set_id:pick,adopted:null,flags:[],coach:""};}};
const said=()=>E.S.P.tess.hist.filter(h=>h.t==="a").pop().k;
(async()=>{
await new Promise(r=>setTimeout(r,5400));
E.openEnquiry();E.startIV("tess","");await new Promise(r=>setTimeout(r,30));
E.hush();await E.ask("How are you doing today?");
check("'how are you' gets her small-talk line, not a nod",said()==="T_ST_DAY");
check("the picker sees her small-talk lines",/T_ST_JOB \[/.test(lastPicker)&&/_ST_\)/.test(lastPicker));
check("the picker is told to brush off off-topic questions",/_OFF_\)/.test(lastPicker));
tag="PROBING_WH";pick="T_ST_JOB";E.hush();await E.ask("What do you do at the winery?");
check("'what's your job' gets her job line",said()==="T_ST_JOB");
pick="T_ST_OFF_1";E.hush();await E.ask("Did you watch the rugby on Saturday?");
const b1=said();check("an off-topic question gets a polite brush-off",/^T_ST_OFF_/.test(b1));
tag="OTHER";E.hush();await E.ask("Nice weather today");const b2=said();
check("a brush-off is never turned into a nod",/^T_ST_OFF_/.test(b2));
tag="PROBING_WH";pick="T_ST_OFF_1";E.hush();await E.ask("Who do you reckon wins the cricket?");
check("brush-offs don't repeat the same line back to back",b2!==b1&&said()!==b2&&/^T_ST_OFF_/.test(said()));
check("no page errors",!errs.length);if(errs.length)console.log(errs);
console.log("ok",ok,"bad",bad);process.exit(0);
})();
