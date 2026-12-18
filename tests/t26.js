// Gemini review 4 fixes
const {JSDOM}=require("jsdom");const fs=require("fs");const path=(require("path").join(__dirname,"..","public")+"/");
const html=fs.readFileSync(path+"index.html","utf8").replace(/<script src="(\w+\.js)"><\/script>/g,(m,f)=>"<script>"+fs.readFileSync(path+f,"utf8")+"</script>").replace(/<link[^>]+>/g,"");
const errs=[];let ok=0,bad=0;const check=(n,c)=>{if(c){ok++;console.log(" ok  ",n)}else{bad++;console.log(" FAIL",n)}};
function game(){const dom=new JSDOM(html,{runScripts:"dangerously",pretendToBeVisual:true,url:"https://example.test/",beforeParse(w){w.onerror=(m)=>errs.push(String(m));}});
 const w=dom.window,E=w.__enquiry;E.sample={json:async()=>({})};E.openEnquiry();return {w,doc:w.document,E,S:E.S};}
{ const {E,S,doc}=game();
  S.logged.push({id:"h_oneeye",text:"Hine: one-headlight car turned in at 23:44 by her oven clock",code:"HINE",time:"Fri 23:44",k:"hine"});
  S.P.hine.hist=S.P.hine.hist||[];E.hineClock();
  const v=doc.createElement("div");E.viewTime(v);const t=v.textContent;
  check("Hine clock: no 23:44 row left",!/Fri 23:44/.test(t));
  check("Hine clock: one 23:41 Hine row",(t.match(/23:41/g)||[]).length>=1&&!/corrected for her fast oven clock/.test(t));
  check("logged time updated",S.logged[0].time==="Fri 23:41");
}
{ const {E,S,doc}=game();S.P.hine.clock=true;const v=doc.createElement("div");E.viewTime(v);
  check("clock checked, nothing logged: correction row shows",/corrected for her fast oven clock/.test(v.textContent)); }
{ const {E,S}=game();S.extra=-42;const r={kind:"file",at:E.now(),snap:{finding:"owen",att:{},weak:"",summary:""}};S.reviews.push(r);E.deliverReview(r);
  check("wrong finding with no hours: 4 hour top-up",S.extra===-38&&r.lines.some(l=>/4 more team hours/.test(l)));
  const r2={kind:"file",at:E.now(),snap:{finding:"nadia",att:{},weak:"",summary:""}};S.reviews.push(r2);S.extra=-42;E.deliverReview(r2);
  check("top-up only once",S.extra===-42); }
{ const {E,S}=game();const r={kind:"file",at:E.now(),snap:{finding:"owen",att:{},weak:"",summary:""}};S.reviews.push(r);const x=S.extra;E.deliverReview(r);
  check("wrong finding with hours left: no top-up",S.extra===x); }
{ const {E,S}=game();S.pinned.push("GATE","SERVO");const o={id:"OHOME",n:"Search of Owen's home",h:4,d:10,ap:"search",who:"owen",cited:["GATE","SERVO","OCAR","OTHEFT","SHED"],decideAt:E.now(),status:"asking"};S.orders.push(o);E.decide(o);
  check("no judge in any duty boss line",!S.alerts.some(a=>/judge/i.test(JSON.stringify(a)))); }
{ const {E,S,doc}=game();const v=doc.createElement("div");E.viewBoard(v);
  check("Teams is collapsible",!!v.querySelector("details.wb-teams summary h3"));
  check("Exhibits is collapsible",!!v.querySelector("details.wb-ex summary h3")); }
{ const src=fs.readFileSync(path+"app.js","utf8");check("phone records placeholder says court",/applies to the court for a production order/.test(src)&&!/judge.s production order|applies to a judge/i.test(src)); }
console.log("errors",errs);console.log("ok",ok,"bad",bad);process.exit(0);
