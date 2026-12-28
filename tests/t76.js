// The ending: charge, months later, and the replay of the night.
const {JSDOM}=require("jsdom");const fs=require("fs");const path=(require("path").join(__dirname,"..","public")+"/");
const html=fs.readFileSync(path+"index.html","utf8").replace(/<script src="(\w+\.js)"><\/script>/g,(m,f)=>"<script>"+fs.readFileSync(path+f,"utf8")+"</script>").replace(/<link[^>]+>/g,"");
const errs=[];
const dom=new JSDOM(html,{runScripts:"dangerously",pretendToBeVisual:true,url:"https://example.test/",beforeParse(w){w.onerror=(m)=>errs.push(String(m));}});
const w=dom.window,doc=w.document;const E=w.__enquiry;
let ok=0,bad=0;const check=(n,c)=>{if(c){ok++;console.log(" ok  ",n)}else{bad++;console.log(" FAIL",n)}};
const render=f=>{const v=doc.createElement("div");f(v);return v};
const sh=()=>doc.getElementById("sheetHost");
E.openEnquiry();const S=E.S;S.outcome={kind:"strong",at:E.now()};
let v=render(E.viewDebrief);check("debrief offers the charge and the replay",/Charge Tess Haddon/.test(v.textContent)&&/Watch what really happened/.test(v.textContent));
E.chargeSheet();check("charge for murder read out",/murdered Martin Kale/.test(sh().textContent));
[...sh().querySelectorAll("button")].find(b=>b.textContent==="Months later").click();check("months later: murder verdict",/Guilty of murder/.test(sh().textContent));
E.openReplay();check("replay steps through the true timeline",/1 of /.test(sh().textContent));
[...sh().querySelectorAll("button")].find(b=>b.textContent==="Next").click();check("next step",/2 of /.test(sh().textContent));
S.outcome={kind:"nocharge",at:E.now()};v=render(E.viewDebrief);check("no charge, no charge button",!/Charge Tess Haddon/.test(v.textContent));
check("no page errors",!errs.length);
console.log("ok",ok,"bad",bad,"errors",errs);process.exit(0);
