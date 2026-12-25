// Nadia to Tess's standard (25 Dec): her new text lines play, follow-ups wait for their statement, and her bar story
// gives way to the bar cameras, her phone records, the detective naming The Oak Room or Ben, or rapport 3.
const {JSDOM}=require("jsdom");const fs=require("fs"),os=require("os"),path=require("path"),cp=require("child_process");
const out=path.join(os.tmpdir(),"enquiry-single-test69.html");
cp.execFileSync(process.execPath,[path.join(__dirname,"..","tools","build-single.js"),out]);
const html=fs.readFileSync(out,"utf8").replace(/<link[^>]+>/g,"");
const errs=[];const dom=new JSDOM(html,{runScripts:"dangerously",pretendToBeVisual:true,url:"https://example.test/",beforeParse(w){w.onerror=(m)=>errs.push(String(m));}});
const w=dom.window;let ok=0,bad=0;const check=(n,c)=>{if(c){ok++;console.log(" ok  ",n)}else{bad++;console.log(" FAIL",n)}};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
  for(let i=0;i<40&&!(w.__enquiry&&w.claude);i++)await sleep(100);await sleep(600);
  const E=w.__enquiry;E.openEnquiry();const c0=w.CASE.PEOPLE.nadia;
  const fresh=(rap)=>{Object.assign(E.S.P.nadia,{rap:rap==null?c0.start:rap,pre:0,lay:{main:1},shown:[],pending:[],hist:[],closedRun:0,played:[],set:[],recentStock:[],usedExt:[],over:false,lawyer:false,dumpNC:false});E.S.logged=[];E.S.pinned=[];E.startIV("nadia","");};
  const ask=async q=>{const n=E.S.P.nadia.hist.length;await E.ask(q);await sleep(400);return E.S.P.nadia.hist.slice(n).filter(h=>h.t==="a").map(h=>h.k);};
  const put=c=>{if(!E.S.pinned.includes(c))E.S.pinned.push(c);E.S.P.nadia.pending.push(c);};
  const D=w.CASE_DATA.clips.nadia;check("Nadia has at least 130 lines ("+D.length+")",D.length>=130);
  check("every new line has its own words and a when",D.filter(l=>l.added).every(l=>l.line&&l.when));
  fresh();let g=await ask("how are you holding up");check("small talk gets her own line ("+g+")",g.includes("N_ST_DAY"));
  g=await ask("is there any other way onto the estate apart from the front gate");check("she tells you about the top gate ("+g+")",g.includes("N_LANE"));
  g=await ask("is that gate logged at all");check("the top gate follow-up opens after it ("+g+")",g.includes("N_F_LANE_LOG"));
  fresh();g=await ask("what were you doing in the courtyard");check("the courtyard follow-up waits for The Oak Room ("+g+")",!g.includes("N_F_OAK_COURT"));
  check("still on her first story",E.S.P.nadia.lay.main===1);
  fresh();g=await ask("were you at the oak room with ben arlo on friday night");check("naming The Oak Room and Ben breaks her bar story ("+g+")",g.includes("N_L2")&&E.S.P.nadia.lay.main===2);
  g=await ask("what were you doing in the courtyard");check("then the courtyard follow-up plays ("+g+")",g.includes("N_F_OAK_COURT"));
  fresh();put("NPHONE");g=await ask("these are your phone records, you're on the town tower all night, not at home");check("her phone records on the town tower break the story ("+g+")",g.includes("N_L2")&&E.S.P.nadia.lay.main===2);
  fresh();g=await ask("did you kill martin");check("a straight question gets a straight denial ("+g+")",g.includes("N_DENY"));
  fresh();g=await ask("did you go to the oak room");check("a yes or no about The Oak Room still breaks it ("+g+")",E.S.P.nadia.lay.main===2);
  fresh();g=await ask("how did you find out martin had died");g=await ask("how did tess sound when you told her");check("the Saturday follow-up about Tess plays ("+g+")",g.includes("N_F_SAT_TESS"));
  fresh();g=await ask("what was going on between martin and tess");check("low rapport: she won't say what she noticed ("+g+")",g.includes("N_TESS_MARTIN_0"));
  fresh(2);g=await ask("was martin worried about anything that week");check("rapport 2: the events books line ("+g+")",g.includes("N_BOOKS"));
  check("no page errors",!errs.length);if(errs.length)console.log(errs);
  console.log("ok",ok,"bad",bad);fs.unlinkSync(out);process.exit(0);
})();
