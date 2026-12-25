// Gemini review 3 fixes
const {JSDOM}=require("jsdom");const fs=require("fs");const path=(require("path").join(__dirname,"..","public")+"/");
const html=fs.readFileSync(path+"index.html","utf8").replace(/<script src="(\w+\.js)"><\/script>/g,(m,f)=>"<script>"+fs.readFileSync(path+f,"utf8")+"</script>").replace(/<link[^>]+>/g,"");
const errs=[];let ok=0,bad=0;const check=(n,c)=>{if(c){ok++;console.log(" ok  ",n)}else{bad++;console.log(" FAIL",n)}};
function game(){const dom=new JSDOM(html,{runScripts:"dangerously",pretendToBeVisual:true,url:"https://example.test/",beforeParse(w){w.onerror=(m)=>errs.push(String(m));}});
 const w=dom.window,E=w.__enquiry;E.sample={json:async()=>({})};E.openEnquiry();return {w,doc:w.document,E,S:E.S};}
{ const {E,S}=game();S.pinned.push("GATE","VCAM");
  const o={id:"TPHONE",n:"Phone records: Tess",h:3,d:24,ap:"phone",who:"tess",cited:["VCAM"],decideAt:E.now(),status:"asking"};S.orders.push(o);E.decide(o);
  check("phone records approval names the production order",o.status==="running"&&S.alerts.some(a=>/production order was granted/.test(JSON.stringify(a))));
  const o2={id:"OPHONE",n:"Phone records: Owen",h:3,d:24,ap:"phone",who:"owen",cited:["CS_1"].filter(()=>false).concat(["PRINTX"]),decideAt:E.now(),status:"asking"};S.orders.push(o2);E.decide(o2);
  check("refused phone records mention the judge",o2.status==="refused"&&S.alerts.some(a=>/court won.t grant/.test(JSON.stringify(a))));
  const o3={id:"OHOME",n:"Search of Owen's home",h:4,d:10,ap:"search",who:"owen",cited:["GATE"],decideAt:E.now(),status:"asking"};S.orders.push(o3);E.decide(o3);
  check("search refusal names the person, not 'her'",S.alerts.some(a=>/point at Owen/.test(JSON.stringify(a))));
}
{ const {E,S}=game();S.extra=-41;E.tick(true);
  check("low hours: duty boss says to put the file in",S.alerts.some(a=>/almost out of hours/.test(JSON.stringify(a))));
  const n=S.alerts.length;E.tick(true);check("low hours alert only once",S.alerts.length===n);
}
{ const {E,S,doc}=game();const v=doc.createElement("div");E.viewPeople(v);check("free chat window stated",/free until 07:00 on Day 2/.test(v.textContent)); }
console.log("errors",errs);console.log("ok",ok,"bad",bad);process.exit(0);
