// Plain facts: a plain question about her own work or life gets a real answer, never a stock "not sure".
const {JSDOM}=require("jsdom");const fs=require("fs");const path=(require("path").join(__dirname,"..","public")+"/");
const html=fs.readFileSync(path+"index.html","utf8").replace(/<script src="(\w+\.js)"><\/script>/g,(m,f)=>f==="offline.js"?"":"<script>"+fs.readFileSync(path+f,"utf8")+"</script>").replace(/<link[^>]+>/g,"");
const dom=new JSDOM(html,{runScripts:"dangerously",pretendToBeVisual:true,url:"https://example.test/"});
const w=dom.window,E=w.__enquiry;let ok=0,bad=0;const check=(n,c)=>{if(c){ok++;console.log(" ok  ",n)}else{bad++;console.log(" FAIL",n)}};
let prompt="";E.sample={json:async p=>{if(p.startsWith("You tag"))return {tag:"CLOSED_YN",sure:true};prompt=p;return {set_id:"T_NO",also:[],flags:[]};}};
setTimeout(async()=>{E.openEnquiry();E.startIV("tess","");await new Promise(r=>setTimeout(r,50));
await E.ask("Were you rostered on Saturday?");
check("the picker is told plain questions about her own life get a real answer",/PLAIN FACTS/.test(prompt)&&/nobody is unsure whether they were working on Saturday/.test(prompt));
check("her brief says she wasn't rostered that weekend",/not rostered on Saturday or Sunday/.test(prompt));
check("a clear yes/no about her roster can get a plain No",E.S.P.tess.hist.filter(h=>h.t==="a").pop().k==="T_NO");
console.log("ok",ok,"bad",bad);process.exit(bad?1:0);},5500);
