const {JSDOM}=require("jsdom");const fs=require("fs");const path=(require("path").join(__dirname,"..","public")+"/");
const html=fs.readFileSync(path+"index.html","utf8").replace(/<script src="(\w+\.js)"><\/script>/g,(m,f)=>"<script>"+fs.readFileSync(path+f,"utf8")+"</script>").replace(/<link[^>]+>/g,"");
const errs=[];const prompts=[];
const dom=new JSDOM(html,{runScripts:"dangerously",pretendToBeVisual:true,url:"https://example.test/",beforeParse(w){w.onerror=(m)=>errs.push(String(m));
 w.localStorage.setItem("enquiry-case1-v1",fs.readFileSync(require("path").join(__dirname,"fixtures","state1.json"),"utf8"));}});
const w=dom.window,doc=w.document;const E=w.__enquiry;
let tag=null,picks=[];
E.sample={json:async(p)=>{prompts.push(p);if(p.startsWith("You tag"))return tag;return picks.shift()||{rapport_delta:0,set_id:"NONE",adopted:null,flags:[],coach:"c"};}};
const pk=(id,coach)=>({rapport_delta:0,set_id:id,adopted:null,flags:[],coach:coach||"c"});
let ok=0,bad=0;const check=(n,c)=>{if(c){ok++;console.log(" ok  ",n)}else{bad++;console.log(" FAIL",n)}};
async function Q(q,t,ps){tag={tag:t,sure:true,reason:"t",caution:"none",caution_missing:[],explains_purpose:false,threat_or_promise:false,follows_point:null};picks=ps.slice();prompts.length=0;await E.ask(q);const P=E.S.P.jordy;return P.hist.filter(h=>h.t==="a").pop();}
(async()=>{
 E.startIV("jordy","");const P=E.S.P.jordy;P.rap=2;P.lay={plunge:1,disc:2};P.pre=0;
 let a=await Q("What did you do on Friday night?","OPEN_TEDS",[pk("J_FRI")]);check("Friday story",a.k==="J_FRI");
 a=await Q("So did you do the plunge?","CLOSED_YN",[pk("PLUNGE_YN"),pk("J_F_PL_HOW")]);check("second plunge claim swapped ("+a.k+")",a.k==="J_F_PL_HOW");
 a=await Q("What does the roster say?","PROBING_WH",[pk("ROSTER"),pk("NONE")]);check("third claim falls back to calm repeat ("+a.k+")",/TOLD/.test(a.k));
 a=await Q("Did you do the plunge? Tell me again","CLOSED_YN",[pk("PLUNGE_YN")]);check("asked again allowed ("+a.k+")",a.k==="PLUNGE_YN");
 P.pre=0;a=await Q("I don't think you did the plunge","CHALLENGE_NO_EVIDENCE",[pk("PRESS_1")]);check("first plunge challenge",a.k==="J_PRESS_PL");
 P.pre=0;a=await Q("You didn't do the plunge at all","CHALLENGE_NO_EVIDENCE",[pk("PRESS_1")]);check("second challenge is a normal press ("+a.k+")",a.k!=="J_PRESS_PL");
 P.pre=0;a=await Q("You're lying to me","CHALLENGE_NO_EVIDENCE",[pk("PRESS_1")]);check("non-plunge challenge no plunge line ("+a.k+")",a.k!=="J_PRESS_PL");
 const lines=P.hist.filter(h=>h.t==="a").map(h=>h.x||"");check("'I did it' never said ("+lines.filter(l=>/I did it/.test(l)).length+")",!lines.some(l=>/I did it/.test(l)));
 console.log("ok",ok,"bad",bad,"errors",errs);process.exit(0);
})();
