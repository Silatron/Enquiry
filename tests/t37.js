// Pace: real time by default (no skipping); quick play can be picked at the start or switched to once.
const {JSDOM}=require("jsdom");const fs=require("fs");const path=(require("path").join(__dirname,"..","public")+"/");
const html=fs.readFileSync(path+"index.html","utf8").replace(/<script src="(\w+\.js)"><\/script>/g,(m,f)=>"<script>"+fs.readFileSync(path+f,"utf8")+"</script>").replace(/<link[^>]+>/g,"");
const errs=[];const dom=new JSDOM(html,{runScripts:"dangerously",pretendToBeVisual:true,url:"https://example.test/",beforeParse(w){w.onerror=(m)=>errs.push(String(m));}});
const E=dom.window.__enquiry,doc=dom.window.document,$=id=>doc.getElementById(id);let ok=0,bad=0;const check=(n,c)=>{if(c){ok++;console.log(" ok  ",n)}else{bad++;console.log(" FAIL",n)}};
const S=E.S;check("real time is the default",S.pace==="real");
let v=doc.createElement("div");E.viewIntro(v);check("the start screen offers the pace",/Real time/.test(v.textContent)&&/Quick play/.test(v.textContent));
E.openEnquiry();E.tick(true);
check("skip buttons hidden in real time",$("skip1").hidden&&$("skipNext").hidden);
const t0=E.now();$("skip1").click();check("skip does nothing in real time",Math.abs(E.now()-t0)<1);
S.pace="quick";E.tick(true);dom.window.__enquiry.S.tab="board";
$("skip1").click();check("quick play can skip",E.now()-t0>=59);
check("no page errors",!errs.length);if(errs.length)console.log(errs);
console.log("ok",ok,"bad",bad);process.exit(0);
