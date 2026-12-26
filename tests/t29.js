// The one-file offline copy builds, loads with no errors, and interviews answer with no AI.
const {JSDOM}=require("jsdom");const fs=require("fs"),os=require("os"),path=require("path"),cp=require("child_process");
const out=path.join(os.tmpdir(),"enquiry-single-test.html");
cp.execFileSync(process.execPath,[path.join(__dirname,"..","tools","build-single.js"),out]);
const html=fs.readFileSync(out,"utf8").replace(/<link[^>]+>/g,"");
const errs=[];const dom=new JSDOM(html,{runScripts:"dangerously",pretendToBeVisual:true,url:"https://example.test/",beforeParse(w){w.onerror=(m)=>errs.push(String(m));}});
const w=dom.window;let ok=0,bad=0;const check=(n,c)=>{if(c){ok++;console.log(" ok  ",n)}else{bad++;console.log(" FAIL",n)}};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
  for(let i=0;i<40&&!(w.__enquiry&&w.claude);i++)await sleep(100);await sleep(600);
  check("no script tags left to load",!/<script src=/.test(html));
  check("offline stand-in is in place",w.claude&&w.claude.offline===true);
  const E=w.__enquiry;E.openEnquiry();
  const tries=[["tess","Tell me about the barbecue.",/^T_FR_BBQ$/],["owen","Can I see your boots?",/^O_SHOES$/],["leigh","When did you last speak to him?",/^L_FRI$/],["jordy","What's your favourite colour?",/DUNNO|NOTSURE|_ST_OFF_/]];
  for(const [k,q,re] of tries){E.startIV(k,"");await E.ask(q);await sleep(1100);const a=E.S.P[k].hist.filter(h=>h.t==="a").pop();check(k+": \""+q+"\" -> "+(a?a.k:"nothing"),a&&re.test(a.k));}
  E.startIV("nadia","");await E.ask("You have the right to remain silent. You do not have to make any statement. Anything you say will be recorded and may be given in evidence. You have the right to speak with a lawyer without delay and in private, and there are lawyers you can speak to free of charge.");await sleep(1100);check("the New Zealand caution wording counts as a full caution offline",E.S.P.nadia.cautionGiven);
  check("no page errors",!errs.length);if(errs.length)console.log(errs);
  console.log("ok",ok,"bad",bad);fs.unlinkSync(out);process.exit(0);
})();
