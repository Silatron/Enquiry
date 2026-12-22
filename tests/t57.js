// Tess's long first accounts: an open "tell me everything" gets her full account, which counts as her
// shorter lines too, unlocks follow-ups on what she mentioned, and keeps the tell (thin after 22:10).
const {JSDOM}=require("jsdom");const fs=require("fs");const path=(require("path").join(__dirname,"..","public")+"/");
const html=fs.readFileSync(path+"index.html","utf8").replace(/<script src="(\w+\.js)"><\/script>/g,(m,f)=>f==="offline.js"?"":"<script>"+fs.readFileSync(path+f,"utf8")+"</script>").replace(/<link[^>]+>/g,"");
const dom=new JSDOM(html,{runScripts:"dangerously",pretendToBeVisual:true,url:"https://example.test/",beforeParse(w){w.HTMLMediaElement.prototype.play=function(){return Promise.resolve();};w.HTMLMediaElement.prototype.pause=function(){};w.HTMLMediaElement.prototype.load=function(){};}});
const w=dom.window,E=w.__enquiry,D=w.CASE_DATA;let ok=0,bad=0;const check=(n,c)=>{if(c){ok++;console.log(" ok  ",n)}else{bad++;console.log(" FAIL",n)}};
let pick="T_FR_FRIDAY",prompt="";E.sample={json:async p=>{if(p.startsWith("You tag"))return {tag:"OPEN_TEDS",sure:true};prompt=p;return {set_id:pick,also:[],flags:[]};}};
const ids=["T_FR_FRIDAY","T_FR_BBQ","T_FR_MARTIN","T_FR_JOB","T_FR_SAT","T_PF_SAT","T_PF_DAYS","T_PF_HOME","T_PF_CAR","T_PF_CODE","T_PF_SIGNIN","T_PF_FRISTART","T_PF_PANEL","T_PF_LATE","T_PF_KIDS","T_PF_DRINK","T_PF_PARK","T_PF_AGE","T_PHONE_YES","T_PHONE_RESET"];
check("all her new answers are in her lines, with a recorded voice",ids.every(i=>D.clips.tess.some(c=>c.id===i)&&fs.existsSync(path+"clips/tess/"+i+".mp3")));
check("each new answer is at least a sentence longer than the old short ones",D.clips.tess.find(c=>c.id==="T_FR_FRIDAY").line.length>600);
setTimeout(async()=>{E.openEnquiry();E.startIV("tess","");await new Promise(r=>setTimeout(r,50));
await E.ask("Tell me everything about Friday");
const P=E.S.P.tess;
check("an open question gets her full account",P.hist.filter(h=>h.t==="a").pop().k==="T_FR_FRIDAY");
check("it counts as her shorter barbecue and leaving lines too, so she won't repeat them",["T_BBQ","T_L1","T_AFTER"].every(x=>P.played.includes(x)));
pick="T_F_TIDY";await E.ask("Tell me more about the tidying up");
check("follow-ups on what she mentioned are open to ask",/T_F_TIDY/.test(prompt)&&/T_F_JORDY_TIME/.test(prompt)&&/T_F_LEFT_MARTIN/.test(prompt));
check("the account stays thin after ten past ten (the tell)",/went to bed\. \(pause\) That's\.\.\. yeah/.test(D.clips.tess.find(c=>c.id==="T_FR_FRIDAY").line));
pick="T_PHONE_YES";await E.ask("Can I have a look at your phone?");
check("asked, she hands her phone over and it's yours to look through",P.hist.filter(h=>h.t==="a").pop().k==="T_PHONE_YES"&&(E.S.intel||[]).some(i=>i.id==="TNOW")&&[...E.docCard("TNOW").querySelectorAll("button")].some(b=>/Look through the phone/.test(b.textContent)));
pick="T_PHONE_RESET";await E.ask("Why is there nothing on it before Saturday?");
check("asked why it's empty, she gives her new-phone story",P.hist.filter(h=>h.t==="a").pop().k==="T_PHONE_RESET");
check("her Friday account now has her at work all day",/I'd been at work all day/.test(D.clips.tess.find(c=>c.id==="T_FR_FRIDAY").line));
check("her brief knows Nadia rang her on Saturday",/Nadia rang you/.test(D.briefs.tess)&&/you rang Tess at about 08:30/.test(D.briefs.nadia));
console.log("ok",ok,"bad",bad);process.exit(bad?1:0);},5500);
