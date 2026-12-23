// A good opening (who you are, how they're doing, why you're here) earns one rapport point, once per person.
const {JSDOM}=require("jsdom");const fs=require("fs");const path=(require("path").join(__dirname,"..","public")+"/");
const PF={scene:{},detective:{},people:{},evidence:{},clips:{}};
const html=fs.readFileSync(path+"index.html","utf8").replace(/<script src="photos\/manifest\.js"><\/script>/,"<script>window.PHOTO_FILES="+JSON.stringify(PF)+"</script>").replace(/<script src="(\w+\.js)"><\/script>/g,(m,f)=>"<script>"+fs.readFileSync(path+f,"utf8")+"</script>").replace(/<link[^>]+>/g,"");
const errs=[];
const dom=new JSDOM(html,{runScripts:"dangerously",pretendToBeVisual:true,url:"https://example.test/",beforeParse(w){w.onerror=(m)=>errs.push(String(m));w.HTMLMediaElement.prototype.play=function(){return Promise.resolve();};w.HTMLMediaElement.prototype.pause=function(){};}});
const w=dom.window,E=w.__enquiry;let ok=0,bad=0;const check=(n,c)=>{if(c){ok++;console.log(" ok  ",n)}else{bad++;console.log(" FAIL",n)}};
let delta=0;
E.sample={json:async(p)=>{if(p.startsWith("You tag"))return {tag:"OTHER",sure:true};return {rapport_delta:delta,set_id:"NONE",adopted:null,flags:[],coach:""};}};
(async()=>{
await new Promise(r=>setTimeout(r,300));
E.openEnquiry();
E.startIV("callum","");let P=E.S.P.callum;const r0=P.rap;
await E.ask("Hi Callum, I'm Detective Doyle. How are you holding up? I'm here because we're looking into what happened to Martin.");
check("a full opening earns one rapport point",P.rap===r0+1);
check("the coach line says why",/Good opening/.test(P.hist.filter(h=>h.t==="a").pop().c||""));
delta=1;const r1=P.rap;await E.ask("Thanks. How are you doing today, mate? I'm here about Martin.");
check("it only counts once, on the first thing said",P.rap===r1+1&&P.set.filter(x=>x==="goodOpening").length===1);
delta=1;E.startIV("owen","");P=E.S.P.owen;const r2=P.rap;
await E.ask("Hi Owen, I'm Detective Doyle. I'm here because we're looking into Martin's death.");
check("an opening with a part missing earns no bonus and the picker can't add one on that turn",P.rap===r2);
check("no hint about what a fuller opening would earn (Steve, 23 Dec)",!/ask how they're doing|fuller opening/.test(P.hist.filter(h=>h.t==="a").pop().c||""));
delta=0;E.startIV("tess","");P=E.S.P.tess;const r3=P.rap;
await E.ask("Where were you on Friday night?");
check("jumping straight in gets nothing",P.rap===r3&&!P.set.includes("goodOpening"));
check("no page errors",!errs.length);if(errs.length)console.log(errs);
console.log("ok",ok,"bad",bad);process.exit(0);
})();
