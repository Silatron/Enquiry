// Grok dialogue review 2: Tess hedges on the panel at layer 4, Owen's theft and "never saw Martin" are separate beats,
// Nadia's second "you'll kill" reaction, more stock lines for Wade, Grant and Ben.
const {JSDOM}=require("jsdom");const fs=require("fs");const path=(require("path").join(__dirname,"..","public")+"/");
const html=fs.readFileSync(path+"index.html","utf8").replace(/<script src="(\w+\.js)"><\/script>/g,(m,f)=>"<script>"+fs.readFileSync(path+f,"utf8")+"</script>").replace(/<link[^>]+>/g,"");
const errs=[];const dom=new JSDOM(html,{runScripts:"dangerously",pretendToBeVisual:true,url:"https://example.test/",beforeParse(w){w.onerror=(m)=>errs.push(String(m));}});
const E=dom.window.__enquiry,W=dom.window;let ok=0,bad=0;const check=(n,c)=>{if(c){ok++;console.log(" ok  ",n)}else{bad++;console.log(" FAIL",n)}};
const S=E.S,D=W.CASE_DATA,line=(k,id)=>(D.clips[k].find(c=>c.id===id)||{}).line||"";
S.P.tess.lay.main=2;check("Tess's flat panel denial before she admits going in",E.needMet("tess","T_PANEL")&&!E.needMet("tess","T_PANEL_L4"));
S.P.tess.lay.main=4;check("at layer 4 she hedges instead",!E.needMet("tess","T_PANEL")&&E.needMet("tess","T_PANEL_L4"));
check("the hedge admits nothing about the panel",!/fan|panel|alarm|code|switch/i.test(line("tess","T_PANEL_L4")));
check("Owen's confession is the theft only",/six cases/.test(line("owen","O_L3"))&&!/Martin/.test(line("owen","O_L3")));
const of=W.FOLLOW.owen.flatMap(t=>t.pts).find(p=>p.id==="of_cases");check("follow-up on whether anyone saw him, to test against Martin's 22:40 text",of.q.some(q=>q[0]==="O_F_CASES_SEEN"));
check("Nadia's second reaction waits for the first and for The Oak Room",!E.needMet("nadia","N_KILL_2"));
S.P.nadia.played.push("N_KILL");S.P.nadia.lay.main=2;check("then it's there",E.needMet("nadia","N_KILL_2"));
for(const k of ["wade","grant","ben"]){const n=D.clips[k].filter(c=>c.when==="Stock").length;check(k+" has at least 12 stock lines ("+n+")",n>=12);const ls=D.clips[k].map(c=>c.line);check(k+" lines are all different",new Set(ls).size===ls.length);}
check("no page errors",!errs.length);if(errs.length)console.log(errs);
console.log("ok",ok,"bad",bad);process.exit(0);
