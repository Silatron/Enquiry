// Steve, 23 Dec: Caution, Consent and Take a break buttons in the interview, with no prompt saying when to use them.
// The caution wording follows the rules the player picks (New Zealand, UK or US).
const {JSDOM}=require("jsdom");const fs=require("fs"),os=require("os"),path=require("path"),cp=require("child_process");
const out=path.join(os.tmpdir(),"enquiry-single-test68.html");
cp.execFileSync(process.execPath,[path.join(__dirname,"..","tools","build-single.js"),out]);
const html=fs.readFileSync(out,"utf8").replace(/<link[^>]+>/g,"");
const errs=[];const dom=new JSDOM(html,{runScripts:"dangerously",pretendToBeVisual:true,url:"https://example.test/",beforeParse(w){w.onerror=(m)=>errs.push(String(m));}});
const w=dom.window;let ok=0,bad=0;const check=(n,c)=>{if(c){ok++;console.log(" ok  ",n)}else{bad++;console.log(" FAIL",n)}};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
  for(let i=0;i<40&&!(w.__enquiry&&w.claude);i++)await sleep(100);await sleep(600);
  const E=w.__enquiry,doc=w.document;E.openEnquiry();
  check("the interview has Caution, Consent and Take a break, and no lawyer button",["ivCaution","ivConsent","ivBreak"].every(i=>!!doc.getElementById(i))&&!/Offer a lawyer/.test(doc.body.innerHTML));
  for(const r of ["nz","uk","us"]){E.S.rules=r;const P=E.S.P.tess;P.hist=[];P.played=[];P.cautionGiven=false;E.startIV("tess","");
    doc.getElementById("ivCaution").click();await sleep(1300);
    check(r+" caution from the button counts as a full caution",P.cautionGiven===true);}
  check("the US button reads Miranda",doc.getElementById("ivCaution").textContent==="Miranda");
  E.S.rules="nz";const P=E.S.P.tess;P.hist=[];P.played=[];E.startIV("tess","");
  doc.getElementById("ivConsent").click();const ta=doc.querySelector("#sheetHost textarea");ta.value="have a look through your phone";
  [...doc.querySelectorAll("#sheetHost button")].find(b=>b.textContent==="Ask").click();await sleep(1500);
  const q=P.hist.filter(h=>h.t==="q").pop();check("consent asks in plain words, says it's voluntary and can be withdrawn",/let me have a look through your phone\?/.test(q.x)&&/change your mind/.test(q.x));
  {const a=P.hist.filter(h=>h.t==="a").map(h=>h.k);check("asking consent to look at her phone gets her yes, and she takes in that she can change her mind ("+a.slice(-2).join(" + ")+")",a.includes("T_PHONE_YES")&&a.includes("T_PHONE_CONSENT_OK"));}
  doc.getElementById("ivBreak").click();const sh=()=>doc.getElementById("sheetHost").textContent;
  check("a break offers the transcript and the board",/Read the transcript/.test(sh())&&/Look over your board/.test(sh()));
  [...doc.querySelectorAll("#sheetHost button")].find(b=>/board/.test(b.textContent)).click();check("the board shows what you hold",/Your board/.test(sh()));
  [...doc.querySelectorAll("#sheetHost button")].find(b=>/Back to the interview/.test(b.textContent)).click();
  check("no prompt tells you when to caution",!/Caution them/.test(doc.body.textContent));
  check("no page errors",!errs.length);if(errs.length)console.log(errs.slice(0,3));
  console.log("ok "+ok+" bad "+bad);process.exit(bad?1:0);
})();
