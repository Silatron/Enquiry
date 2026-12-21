// The People list starts empty. Staff come in from the staff list and sign-in book (asked for, never pointed to),
// or from something found that names them. Leigh comes in as next of kin once police have told her (Sat 10:00).
const {JSDOM}=require("jsdom");const fs=require("fs");const path=(require("path").join(__dirname,"..","public")+"/");
const html=fs.readFileSync(path+"index.html","utf8").replace(/<script src="photos\/manifest\.js"><\/script>/,"<script>window.PHOTO_FILES={}</script>").replace(/<script src="(\w+\.js)"><\/script>/g,(m,f)=>"<script>"+fs.readFileSync(path+f,"utf8")+"</script>").replace(/<link[^>]+>/g,"");
let ok=0,bad=0;const check=(n,c)=>{if(c){ok++;console.log(" ok  ",n)}else{bad++;console.log(" FAIL",n)}};const errs=[];
function game(){const dom=new JSDOM(html,{runScripts:"dangerously",pretendToBeVisual:true,url:"https://example.test/",beforeParse(w){w.onerror=(m)=>errs.push(String(m));w.HTMLMediaElement.prototype.play=function(){return Promise.resolve();};w.HTMLMediaElement.prototype.pause=function(){};w.HTMLMediaElement.prototype.load=function(){};}});
 const w=dom.window,E=w.__enquiry;E.sample={json:async()=>({})};E.openEnquiry();return {w,doc:w.document,E,S:E.S};}
const people=(g)=>{const v=g.doc.createElement("div");g.E.viewPeople(v);return [...v.querySelectorAll("h3")].map(h=>h.textContent);};
const has=(list,n)=>list.some(t=>t.startsWith(n));
{ const g=game();const p=people(g);
  check("nobody on the People list at the start",p.length===0);
  const v=g.doc.createElement("div");g.E.viewPeople(v);check("People tab names nobody",!/Jordy|Tess|Nadia|Owen|Leigh/.test(v.textContent));
  check("staff list is a records check",JSON.stringify(g.E.localMatch("check","staff sign-in book for Friday"))==='{"ids":["STAFF"]}');
  check("asked as who was working",(g.E.localMatch("check","who was working on Friday night").ids||[]).includes("STAFF"));
  check("asked as a log",(g.E.localMatch("logs","the staff sign in sheet").ids||[]).includes("STAFF"));
  check("plunge roster still at the scene",!!g.E.localMatch("logs","the plunge roster").redirect);
}
{ const g=game();const S=g.S;
  g.E.submitRequest({id:"check",n:"Records check",h:0,d:0,c:[]},"staff list and sign in book",{ids:["STAFF"]},[],null);
  const o=S.orders.find(o=>o.id==="STAFF");check("staff list costs 1 hour and takes 1 hour",o&&o.h===1&&o.d===1);
  check("not known before it lands",!has(people(g),"Tess"));
  g.E.skip(70);g.E.tick(true);const p=people(g);
  check("staff list brings in Jordy, Tess, Nadia and Owen",["Jordy","Tess","Nadia","Owen"].every(n=>has(p,n)));
  check("not Callum, Hine, Priya or the second wave",!["Callum","Hine","Priya","Wade","Grant","Ben"].some(n=>has(p,n)));
}
{ const g=game();g.S.seenDocs.push("GATE");const p=people(g);
  check("gate log names Jordy, Tess and Owen",has(p,"Jordy")&&has(p,"Tess")&&has(p,"Owen")&&!has(p,"Nadia")); }
{ const g=game();g.S.seenDocs.push("PCODES");const p=people(g);
  check("installer codes name Tess and Nadia",has(p,"Tess")&&has(p,"Nadia")&&!has(p,"Jordy")); }
{ const g=game();g.S.scene.seen.push("roster");const p=people(g);
  check("plunge roster on the wall names Jordy",has(p,"Jordy")&&p.length===1); }
{ const g=game();check("Leigh not known before 10:00",!has(people(g),"Leigh"));
  g.S.skip+=150;check("Leigh known as next of kin after 10:00",has(people(g),"Leigh")); }
{ const g=game();const S=g.S;S.skip+=150;S.pinned.push("STAFF","GATE","MPHONE","BARS","HUNT");S.seenDocs.push("DOORKNOCK");S.scene.seen.push("office");
  const p=people(g);check("later people still come in",["Callum","Hine","Priya","Wade","Grant","Ben","Leigh"].every(n=>has(p,n))); }
console.log("errors",errs);console.log("ok",ok,"bad",bad);process.exit(0);
