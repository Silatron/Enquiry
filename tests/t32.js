// Red herrings: Leigh's life policy, the buyer's text, the spotlight on the boundary.
const {JSDOM}=require("jsdom");const fs=require("fs");const path=(require("path").join(__dirname,"..","public")+"/");
const html=fs.readFileSync(path+"index.html","utf8").replace(/<script src="(\w+\.js)"><\/script>/g,(m,f)=>"<script>"+fs.readFileSync(path+f,"utf8")+"</script>").replace(/<link[^>]+>/g,"");
const errs=[];const dom=new JSDOM(html,{runScripts:"dangerously",pretendToBeVisual:true,url:"https://example.test/",beforeParse(w){w.onerror=(m)=>errs.push(String(m));}});
const E=dom.window.__enquiry,C=E.CASE,doc=dom.window.document;let ok=0,bad=0;const check=(n,c)=>{if(c){ok++;console.log(" ok  ",n)}else{bad++;console.log(" FAIL",n)}};
E.openEnquiry();const S=E.S;
const m=(t,x)=>E.localMatch(t,x)||{};const ids=(t,x)=>(m(t,x).ids||[]).join(",");
check("Leigh's phone records",ids("phonerec","Leigh Morgan's phone records for Friday night")==="LPHONE");
check("Leigh's building cameras",/LCAM/.test(ids("cam","cameras at Leigh's apartment building in the city")));
check("bar cameras still bars",ids("cam","the bars in Ashby town")==="BARS");
check("Grant's phone records",ids("phonerec","phone records for Grant Whitfield, the buyer")==="GPHONE");
check("Grant's travel",/GTRAVEL/.test(ids("check","Grant Whitfield's flights and hotel")));
check("spotlight permit",/HUNT/.test(ids("check","who was spotlighting on the back boundary? council shooting permits")));
check("licence check still works",ids("check","licence check on Tess")==="LICENCE");
check("Leigh's phone grounds: the life policy",C.GROUNDS.phone.leigh.includes("MONEY"));
check("Grant's phone grounds: his text",C.GROUNDS.phone.grant.includes("MPHONE"));
check("nothing raised at the start",!E.herringRaised("leigh")&&!E.herringRaised("grant")&&!E.herringRaised("hunter"));
check("life policy is in the financial records",/Leigh Morgan the only beneficiary/.test(C.DOCS.MONEY.text));
check("buyer's text is on Martin's phone",/You'll regret this, Martin/.test(C.DOCS.MPHONE.text));
check("spotlight is in the door-knock",/spotlight/.test(C.DOCS.DOORKNOCK.text));
S.pinned.push("MONEY","MPHONE");S.seenDocs.push("DOORKNOCK");
check("raised once read",E.herringRaised("leigh")&&E.herringRaised("grant")&&E.herringRaised("hunter"));
S.skip+=180;S.file.finding="tess";const v=doc.createElement("div");E.viewFile(v); // Leigh is known once told as next of kin, Sat 10:00
check("file offers them as people to rule out",/Grant Whitfield/.test(v.textContent)&&/The 4WD with the spotlight/.test(v.textContent)&&/Leigh Morgan/.test(v.textContent));
check("each herring has two sources to rule it out",["leigh","grant","hunter"].every(id=>C.PARTS.find(p=>p.id===id).src.length===2));
check("Leigh has a clip for the policy",dom.window.CASE_DATA.clips.leigh.some(c=>c.id==="L_POLICY"));
check("no page errors",!errs.length);if(errs.length)console.log(errs);
console.log("ok",ok,"bad",bad);process.exit(0);
