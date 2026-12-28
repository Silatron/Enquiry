// Tapping a timed line in a document adds it to your own timeline with its source.
const {JSDOM}=require("jsdom");const fs=require("fs");const path=(require("path").join(__dirname,"..","public")+"/");
const html=fs.readFileSync(path+"index.html","utf8").replace(/<script src="(\w+\.js)"><\/script>/g,(m,f)=>"<script>"+fs.readFileSync(path+f,"utf8")+"</script>").replace(/<link[^>]+>/g,"");
const errs=[];
const dom=new JSDOM(html,{runScripts:"dangerously",pretendToBeVisual:true,url:"https://example.test/",beforeParse(w){w.onerror=(m)=>errs.push(String(m));}});
const w=dom.window,doc=w.document;const E=w.__enquiry;
let ok=0,bad=0;const check=(n,c)=>{if(c){ok++;console.log(" ok  ",n)}else{bad++;console.log(" FAIL",n)}};
E.openEnquiry();const S=E.S;S.pinned.push("GATE");
const card=E.docCard("GATE",{open:true});const lines=[...card.querySelectorAll(".tl-line")];
check("timed lines are tappable",lines.length>10);
lines.find(b=>/23:41/.test(b.textContent)).click();
const sh=doc.getElementById("sheetHost");check("sheet prefilled with day and time",sh.querySelector("select").value==="Fri"&&sh.querySelector("input").value==="23:41");
[...sh.querySelectorAll("button")].find(b=>b.textContent==="Add").click();
check("on the timeline with its source",S.mytl.length===1&&S.mytl[0].t==="Fri 23:41"&&S.mytl[0].src==="GATE");
check("no page errors",!errs.length);
console.log("ok",ok,"bad",bad,"errors",errs);process.exit(0);
