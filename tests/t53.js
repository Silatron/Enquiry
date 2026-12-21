// Dialogue flow: a short probe on her last line ("What work stuff?") is given her last line and the
// follow-ups that dig into it, and every new follow-up is reachable once its statement is said.
const {JSDOM}=require("jsdom");const fs=require("fs");const path=(require("path").join(__dirname,"..","public")+"/");
const PF={scene:{},detective:{},people:{},evidence:{},clips:{}};
const html=fs.readFileSync(path+"index.html","utf8").replace(/<script src="photos\/manifest\.js"><\/script>/,"<script>window.PHOTO_FILES="+JSON.stringify(PF)+"</script>").replace(/<script src="(\w+\.js)"><\/script>/g,(m,f)=>"<script>"+fs.readFileSync(path+f,"utf8")+"</script>").replace(/<link[^>]+>/g,"");
const errs=[];const dom=new JSDOM(html,{runScripts:"dangerously",pretendToBeVisual:true,url:"https://example.test/",beforeParse(w){w.onerror=m=>errs.push(String(m));w.HTMLMediaElement.prototype.play=function(){return Promise.resolve();};w.HTMLMediaElement.prototype.pause=function(){};}});
const w=dom.window,doc=w.document,E=w.__enquiry;let ok=0,bad=0;const check=(n,c)=>{if(c){ok++;console.log(" ok  ",n)}else{bad++;console.log(" FAIL",n)}};
(async()=>{
await new Promise(r=>setTimeout(r,5400));
E.openEnquiry();E.startIV("tess","");await new Promise(r=>setTimeout(r,30));
const P=E.S.P.tess;
P.hist.push({t:"a",k:"T_MARTIN",x:"He was so good to work for."});P.hist.push({t:"a",k:"T_F_JOB_LAST",x:"At the barbecue. Just work stuff."});
const p=E.pickerPrompt("tess","What work stuff?",null,[],false);
check("the picker is told her last line",/their_last_line: T_F_JOB_LAST: At the barbecue\. Just work stuff\./.test(p));
check("and the follow-ups that dig into it",/follow_ups_on_their_last_line: .*T_F_LASTWORK_WHAT/.test(p));
check("the follow-up is in the clip list",/T_F_LASTWORK_WHAT \[Follow-up/.test(p));
check("short probes on what she just said never get a don't-remember",/Never a don't-know or don't-remember clip about what they just said/.test(p));
P.hist.push({t:"a",k:"T_ST_ME",x:"Me and Callum, and Biscuit."});
const p2=E.pickerPrompt("tess","Who's Callum?",null,[],false);
check("after she mentions Callum, a question about him has its follow-up",/follow_ups_on_their_last_line: .*T_F_ME_CALLUM/.test(p2));
check("tea at the start has an answer either way",/T_ST_TEA_YES/.test(p2)&&/T_ST_TEA_NO/.test(p2));
check("no page errors",!errs.length);
console.log("ok",ok,"bad",bad);process.exit(bad?1:0);
})();
