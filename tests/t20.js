const {JSDOM}=require("jsdom");const fs=require("fs");const path=(require("path").join(__dirname,"..","public")+"/");
const html=fs.readFileSync(path+"index.html","utf8").replace(/<script src="(\w+\.js)"><\/script>/g,(m,f)=>"<script>"+fs.readFileSync(path+f,"utf8")+"</script>").replace(/<link[^>]+>/g,"");
const errs=[];
const dom=new JSDOM(html,{runScripts:"dangerously",pretendToBeVisual:true,url:"https://example.test/",beforeParse(w){w.onerror=(m)=>errs.push(String(m));}});
const w=dom.window,doc=w.document;const E=w.__enquiry;
let ok=0,bad=0;const check=(n,c)=>{if(c){ok++;console.log(" ok  ",n)}else{bad++;console.log(" FAIL",n)}};
(async()=>{
 E.openEnquiry();const S=E.S;
 // every pinnable doc renders on the timeline
 S.pinned.push(...Object.keys(w.CASE.DOCS));S.tab="time";
 let threw=null;try{E.tick(true);doc.querySelector("nav")&&[...doc.querySelectorAll("nav.tabs button")].find(b=>b.textContent==="Timeline").click();}catch(e){threw=e;}
 check("timeline with every doc pinned (incl. MCAR) doesn't throw",!threw&&!errs.length);
 const src=fs.readFileSync(path+"app.js","utf8");const m=src.match(/T_L4: \(P, q\) => [^\n]+/)[0];const re=new RegExp(m.match(/\/(23\[.*?)\/i/)[1],"i");
 for(const s of ["about eleven forty one","twenty to twelve","twelve oh eight","eight minutes past midnight","23:41"])check("spoken time matches: "+s,re.test(s));
 check("recap rule in tag prompt",/short recap of what they just said followed by one question/.test(src));
 console.log("ok",ok,"bad",bad,"errors",errs);process.exit(0);
})();
