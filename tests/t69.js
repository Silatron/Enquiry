// Walk-in version (Steve, 25 Dec): Tess parks short of the gate and walks in, so the gate log no longer names her.
// What places her has to be asked for and read; Nadia and Owen know the unlogged top gate, and each has a record that clears them.
const {JSDOM}=require("jsdom");const fs=require("fs"),os=require("os"),path=require("path"),cp=require("child_process");
let ok=0,bad=0;const check=(n,c)=>{if(c){ok++;console.log(" ok  ",n)}else{bad++;console.log(" FAIL",n)}};
const out=path.join(os.tmpdir(),"enquiry-single-t69.html");cp.execFileSync(process.execPath,[path.join(__dirname,"..","tools","build-single.js"),out]);
const errs=[];const dom=new JSDOM(fs.readFileSync(out,"utf8").replace(/<link[^>]+>/g,""),{runScripts:"dangerously",pretendToBeVisual:true,url:"https://example.test/",beforeParse(w){w.onerror=(m)=>errs.push(String(m));}});
const w=dom.window;const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{for(let i=0;i<40&&!(w.__enquiry&&w.claude);i++)await sleep(100);await sleep(600);
  const E=w.__enquiry,C=E.CASE;E.openEnquiry();const S=E.S;
  check("gate log doesn't name Tess",!/T\. Haddon|Code 07  T/.test(C.DOCS.GATE.text.split("Fri 17:00")[1]));
  check("Martin's phone has no gate alert for Tess",!/Tess's code/.test(C.DOCS.MPHONE.text));
  check("panel log doesn't list the code holders",!/T\. Haddon|code holders/.test(C.DOCS.PANEL.text));
  check("Tess's phone records are a raw list to search",/23:38  VOICE OUT/.test(C.DOCS.TPHONE.text)&&C.DOCS.TPHONE.text.split("\n").length>15);
  check("neighbour camera has the car on the verge among other clips",/23:41  small car/.test(C.DOCS.VCAM.text)&&C.DOCS.VCAM.text.split("\n").length>25);
  const req=async(t,txt)=>E.matchRequest(E.RTYPES?E.RTYPES.find(r=>r.id===t):{id:t,c:[]},txt);
  const lm=(t,txt)=>E.localMatch?E.localMatch(t,txt):null;
  if(E.localMatch){
    check("asking for neighbours' cameras gets the Mahon camera",(lm("cam","Any cameras at the neighbours' houses near the estate gate?").ids||[]).includes("VCAM"));
    check("asking for The Oak Room staff gets the bar statement",(lm("check","Talk to The Oak Room bar staff about Nadia").ids||[]).includes("OAKSTAFF"));
    check("asking about Owen's gaming gets the game records",(lm("check","Check Owen's online gaming account").ids||[]).includes("GAMELOG"));
  }
  check("the Jordy-code lie can't play",C.PEOPLE.tess.need.T_L2.flag==="never");
  check("the case file wants the camera or her phone to place her",C.PARTS.find(p=>p.id==="present").src[0].includes("VCAM"));
  check("Nadia needs the bar staff to be ruled out",C.PARTS.find(p=>p.id==="nadia").src[0].join()==="OAKSTAFF");
  check("Owen needs the game records to be ruled out",C.PARTS.find(p=>p.id==="owen").src[0].join()==="GAMELOG");
  check("the top gate is at the scene for the player to find",/Ridge Road/.test(C.SCENE.find(x=>x.id==="house").x));
  // Tess: missed call shown moves her to "sat at the gate"; the camera's walk back moves her to "went in"
  E.startIV("tess","");S.pinned.push("MPHONE","VCAM");
  S.P.tess.pending.push("MPHONE");await E.ask("Why does Martin's phone show a missed call from you at 23:38?");await sleep(1100);
  let a=S.P.tess.hist.filter(h=>h.t==="a").pop();check("missed call: sat at the gate ("+(a&&a.k)+")",a&&a.k==="T_L3"&&S.P.tess.lay.main===3);
  S.P.tess.pending.push("VCAM");await E.ask("Why does the neighbour's camera show someone with a torch walking back to your car at 00:07?");await sleep(1100);
  a=S.P.tess.hist.filter(h=>h.t==="a").pop();check("the walk back: she went in ("+(a&&a.k)+")",a&&a.k==="T_L4"&&S.P.tess.lay.main===4);
  check("Owen has a line on the top gate",E.CASE&&w.CASE_DATA.clips.owen.some(c=>c.id==="O_LANE"));
  check("no page errors",!errs.length);if(errs.length)console.log(errs);
  fs.unlinkSync(out);console.log("ok",ok,"bad",bad);process.exit(0);})();
