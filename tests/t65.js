// Steve 23 Dec: social apps on her phone, and a location history export once her phone is restored.
const {JSDOM}=require("jsdom");const fs=require("fs");const path=(require("path").join(__dirname,"..","public")+"/");
const PF={scene:{},detective:{},people:{},evidence:{},stills:{},clips:{}};
const html=fs.readFileSync(path+"index.html","utf8").replace(/<script src="photos\/manifest\.js"><\/script>/,"<script>window.PHOTO_FILES="+JSON.stringify(PF)+"</script>").replace(/<script src="(\w+\.js)"><\/script>/g,(m,f)=>"<script>"+fs.readFileSync(path+f,"utf8")+"</script>").replace(/<link[^>]+>/g,"");
const errs=[];
const dom=new JSDOM(html,{runScripts:"dangerously",pretendToBeVisual:true,url:"https://example.test/",beforeParse(w){w.onerror=m=>errs.push(String(m));w.HTMLMediaElement.prototype.play=function(){return Promise.resolve();};w.HTMLMediaElement.prototype.pause=function(){};w.HTMLMediaElement.prototype.load=function(){};}});
const w=dom.window,doc=w.document,E=w.__enquiry;let ok=0,bad=0;const check=(n,c)=>{if(c){ok++;console.log(" ok  ",n)}else{bad++;console.log(" FAIL",n)}};
const wait=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
await wait(5400);
const P=w.PHONES;
for (const ph of ["tess_now","tess_restored"]) check(ph+" has the three social apps",["snapz","loopr","facepage"].every(id=>P[ph].apps.some(a=>a.id===id&&a.feed)));
check("nothing on the reset phone's social apps is from before the reset",P.tess_now.apps.filter(a=>a.feed).every(a=>a.feed.every(f=>!f.at||/^Sat/.test(f.at))));
check("no real brand names",!/snapchat|tiktok|facebook|instagram|google/i.test(JSON.stringify(P)));
const r1=E.localMatch("cloud","Tess Haddon's location history from her cloud account");
check("before her phone is restored, the team says what they need",!!(r1&&r1.redirect));
E.S.orders.push({id:"TDL",status:"landed",landedAt:100});
const r2=E.localMatch("cloud","Tess Haddon's location history from her cloud account");
check("once it's restored, the request maps to the export",JSON.stringify(r2)==='{"ids":["TLOC"]}');
check("the export puts her on foot at the winery from 23:43 to 00:05",/23:44 +Kale Estate, behind the winery/.test(w.CASE.DOCS.TLOC.text)&&/Sat 00:05/.test(w.CASE.DOCS.TLOC.text));
check("the export goes to the phone team, through the duty boss",w.CASE.ENQ.find(e=>e.id==="TLOC").ap==="phone");
check("no page errors",!errs.length);if(errs.length)console.log(errs);
console.log("ok",ok,"bad",bad);process.exit(0);
})();
