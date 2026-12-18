const {JSDOM}=require("jsdom");const fs=require("fs");const path=(require("path").join(__dirname,"..","public")+"/");
const html=fs.readFileSync(path+"index.html","utf8").replace(/<script src="(\w+\.js)"><\/script>/g,(m,f)=>"<script>"+fs.readFileSync(path+f,"utf8")+"</script>").replace(/<link[^>]+>/g,"");
const errs=[];const prompts=[];
const dom=new JSDOM(html,{runScripts:"dangerously",pretendToBeVisual:true,url:"https://example.test/",beforeParse(w){w.onerror=(m)=>errs.push(String(m));}});
const w=dom.window,doc=w.document;const E=w.__enquiry;
let tag=null,picks=[];
E.sample={json:async(p)=>{prompts.push(p);if(p.startsWith("You tag"))return tag;return picks.shift()||pk("NONE");}};
const pk=(id)=>({rapport_delta:0,set_id:id,adopted:null,flags:[],coach:"c"});
let ok=0,bad=0;const check=(n,c)=>{if(c){ok++;console.log(" ok  ",n)}else{bad++;console.log(" FAIL",n)}};
async function Q(k,q,t,ps,sure=true){tag={tag:t,sure,reason:"t",caution:"none",caution_missing:[],explains_purpose:true,threat_or_promise:false,follows_point:null};picks=ps.slice();prompts.length=0;await E.ask(q);return E.S.P[k].hist.filter(h=>h.t==="a").pop();}
const render=f=>{const v=doc.createElement("div");f(v);return v};
const at=(min)=>{E.S.skip+=min-E.now();E.tick(true);};
(async()=>{
 E.openEnquiry();const S=E.S;
 // three plain closed questions still bring the complaint
 E.startIV("owen","");
 await Q("owen","Do you text?","CLOSED_YN",[pk("O_YES")]);await Q("owen","Were you home?","CLOSED_YN",[pk("O_YES")]);
 let a=await Q("owen","Did you go out?","CLOSED_YN",[pk("O_NO")]);check("curt still fires on 3 bare closed ("+a.k+")",a.k==="O_CURT");
 // attend a running vehicle exam
 S.orders.push({id:"TCAR",n:"Vehicle exam: Tess's hatchback",h:2,status:"running",due:1440+20*60,who:"tess"});
 at(1440+8*60+5);
 check("job is attending ("+JSON.stringify(S.job)+")",S.job&&S.job.id==="VEH_ATTEND"&&/Attend the vehicle exam of Tess's hatchback/.test(E.jobName(S.job)));
 E.startJob();[...doc.getElementById("sheetHost").querySelectorAll("button")].find(b=>b.textContent==="Go now").click();
 const o=S.orders.find(o=>o.id==="TCAR");check("exam landed early ("+o.status+")",o.status==="landed"&&o.landedAt<1440+11*60);
 // unfinished job carries over
 at(2*1440+8*60+5);check("Monday new job ("+(S.job&&S.job.id)+")",S.job&&S.job.id==="VEH_MARTIN");
 at(3*1440+8*60+5);
 console.log("ok",ok,"bad",bad,"errors",errs);process.exit(0);
})();
