// Steve's iPhone play-test, 23 Dec: an affair question got her texting line, and her phone number got her age.
const {JSDOM}=require("jsdom");const fs=require("fs"),os=require("os"),path=require("path"),cp=require("child_process");
const out=path.join(os.tmpdir(),"enquiry-single-test66.html");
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
  const tries=[["Did you have a sexual relationship with Martin?",/^T_PF_AFFAIR$/],["Were you sleeping with him?",/^T_PF_AFFAIR$/],["What's your phone number?",/^T_PF_CONTACT$/],["What's your email?",/^T_PF_CONTACT$/],["How old are you?",/^T_PF_AGE$/],["How do you usually get hold of Martin?",/^T_TEXT_MARTIN$/],["Did you have any issues with Martin?",/^T_FR_MARTIN$/],["Tell me about Martin and Nadia",/^T_WHO_ISSUES$/]];
  for(const [q,re] of tries){E.startIV("tess","");await E.ask(q);await sleep(1100);const a=E.S.P.tess.hist.filter(h=>h.t==="a").pop();check("\""+q+"\" -> "+(a?a.k:"nothing"),a&&re.test(a.k));}
  check("no page errors",!errs.length);if(errs.length)console.log(errs);
  console.log("ok",ok,"bad",bad);fs.unlinkSync(out);process.exit(0);
})();
