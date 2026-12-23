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
  const tries=[["Did you have a sexual relationship with Martin?",/^T_PF_AFFAIR$/],["Were you sleeping with him?",/^T_PF_AFFAIR$/],["What's your phone number?",/^T_PF_CONTACT$/],["What's your email?",/^T_PF_CONTACT$/],["How old are you?",/^T_PF_AGE$/],["How do you usually get hold of Martin?",/^T_TEXT_MARTIN$/],["Did you have any issues with Martin?",/^T_FR_MARTIN$/],["Tell me about Martin and Nadia",/^T_WHO_ISSUES$/],["no thanks, im sorry to hear about Martin",/^T_ST_CONDOL$/],["I'm so sorry for your loss.",/^T_ST_CONDOL$/],["My condolences, Tess.",/^T_ST_CONDOL$/],["No thanks, I'm fine.",/^T_ST_TEA_NO$/],["Sorry to hear about Martin. How are you holding up?",/^T_ST_DAY$/],["tell me abiout the ferment room",/^T_PF_FERM_ABOUT$/],["What's the ferment room like?",/^T_PF_FERM_ABOUT$/],["Did you go in the ferment room on Friday?",/^T_PF_FERM$/],["when was the last time you text or called Martin",/^T_F_DAY_TEXT$/],["When did you last call Martin?",/^T_F_DAY_TEXT$/],["How do you usually get hold of Martin?",/^T_TEXT_MARTIN$/],["did you fuck martin",/^T_PF_AFFAIR$/],["Were you shagging him?",/^T_PF_AFFAIR$/],["were you and martin sleeping together",/^T_PF_AFFAIR$/],["how can i get a full list of who was prersent?",/^T_PF_GUESTLIST$/],["How many people were at the barbecue?",/^T_PF_WHO_BBQ$/],["Who was at the barbecue?",/^T_PF_WHO_BBQ$/],["What the fuck happened on Friday?",/^(?!T_PF_AFFAIR)/],["what is the code for the alarm?",/^T_PF_PANEL_ASK$/],["Do you have a code for the gas panel?",/^T_PF_PANEL$/],["murderer",/^T_P1$/],["You killed him.",/^T_P1$/],["It was you, wasn't it?",/^T_P1$/],["killer",/^T_P1$/],["did you swipe in when you arrived?",/^T_PF_SIGNED_IN$/],["What the hell happened last night with Martin, like did he seem off or what?",/^T_PF_MARTIN_MOOD$/],["Tell me about your car",/^T_PF_CAR$/],["When did you last see Martin?",/^T_PF_LASTSAW$/],["Where were you on Friday night?",/^(?!T_PF_MARTIN_MOOD)/]];
  for(const [q,re] of tries){E.S.P.tess.hist=[];E.S.P.tess.played=[];E.startIV("tess","");await E.ask(q);await sleep(1100);const a=E.S.P.tess.hist.filter(h=>h.t==="a").pop();check("\""+q+"\" -> "+(a?a.k:"nothing"),a&&re.test(a.k));}
  // a short yes or no answers whatever she last offered
  const seq=async(list)=>{E.S.P.tess.hist=[];E.S.P.tess.played=[];E.startIV("tess","");const got=[];for(const q of list){await E.ask(q);await sleep(1100);got.push(E.S.P.tess.hist.filter(h=>h.t==="a").pop().k);}return got;};
  let g=await seq(["What's your phone number?","yes please"]);check("number, then \"yes please\": she writes it down ("+g.join(", ")+")",g[0]==="T_PF_CONTACT"&&g[1]==="T_PF_CONTACT_GIVE");
  g=await seq(["Can I get your number?","no thanks, that's fine"]);check("number, then \"no thanks\": no tea line ("+g.join(", ")+")",g[1]!=="T_ST_TEA_NO"&&g[1]!=="T_ST_TEA_YES");
  g=await seq(["yes please"]);check("\"yes please\" straight after her tea offer gets the tea ("+g.join(", ")+")",g[0]==="T_ST_TEA_YES");
  g=await seq(["Hi Tess.","Tell me about Friday.","yes please"]);check("a late \"yes please\" to her tea offer still gets the tea (Grok, 23 Dec) ("+g.join(", ")+")",g[2]==="T_ST_TEA_YES");
  g=await seq(["Hi Tess.","Tell me about Friday.","What did you do after that?","Who was there?","yes please"]);check("a \"yes please\" long after the offer never gets the tea line ("+g.join(", ")+")",g[4]!=="T_ST_TEA_YES");
  // two questions in one go: both answered back to back, or one plus "sorry, what was the other thing?"
  const two=async q=>{E.S.P.tess.hist=[];E.S.P.tess.played=[];E.startIV("tess","");const n=E.S.P.tess.hist.length;await E.ask(q);await sleep(1100);return E.S.P.tess.hist.slice(n).filter(h=>h.t==="a").map(h=>h.k);};
  for(const q of ["what vehcile do you drive? did you swipe in when you arrived?","Where were you on Friday night, and who was with you?","When did you leave the barbecue? Did you sign in when you got to work?"]){const g=await two(q);console.log("   two-part:",q,"->",g.join(" + "));check("two parts get two answers: "+q,g.length===2&&g[0]!==g[1]);}
  { const g=await two("What did you have for dinner? Do you like the All Blacks?");console.log("   two-part:",g.join(" + "));check("one part with no answer gets a short \"what was the other thing?\" or a single reply ("+g.join(" + ")+")",g.length===1||g[1]==="T_ST_OTHERQ"); }
  check("no page errors",!errs.length);if(errs.length)console.log(errs);
  console.log("ok",ok,"bad",bad);fs.unlinkSync(out);process.exit(0);
})();
