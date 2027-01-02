// Come-back reminders and the world moving on (Steve, 2 Jan).
const {JSDOM}=require("jsdom");const fs=require("fs");const path=(require("path").join(__dirname,"..","public")+"/");
const html=fs.readFileSync(path+"index.html","utf8").replace(/<script src="(\w+\.js)"><\/script>/g,(m,f)=>"<script>"+fs.readFileSync(path+f,"utf8")+"</script>").replace(/<link[^>]+>/g,"");
const errs=[];
const dom=new JSDOM(html,{runScripts:"dangerously",pretendToBeVisual:true,url:"https://example.test/",beforeParse(w){w.onerror=(m)=>errs.push(String(m));}});
const w=dom.window,doc=w.document;const E=w.__enquiry;const C=w.CASE;const S=E.S;
let ok=0,bad=0;const check=(n,c)=>{if(c){ok++;console.log(" ok  ",n)}else{bad++;console.log(" FAIL",n)}};
const render=f=>{const v=doc.createElement("div");f(v);return v};
S.me={first:"Sam",last:"Reid",look:"a"};S.radio=1;S.pace="real";E.openEnquiry();
const at=(min)=>{E.S.skip+=min-E.now();E.tick(true);};
// 1: next thing due, and a calendar reminder
const nd=E.nextDue();check("the post-mortem is the next thing due",nd===E.S.orders.find(o=>o.id==="PM").due);
const ics=E.icsFor(nd);check("calendar reminder is a real calendar file",/BEGIN:VCALENDAR/.test(ics)&&/DTSTART:\d{8}T\d{6}Z/.test(ics)&&/BEGIN:VALARM/.test(ics));
const v=render(E.remindCard);check("board says when to come back",/Next thing due/.test(v.textContent)&&/Add a reminder to my calendar/.test(v.textContent));
S.pace="quick";check("quick play has no reminder",!render(E.remindCard).textContent);S.pace="real";
// 2: Tess deletes Snapz and Loopr on Sunday unless a request for her accounts went in
at(1440+15*60);
check("accounts deleted with nothing preserved",S.world.tsoc_gone>0&&/Account deleted by the user on Sunday/.test(C.DOCS.TSOC.text)&&!/23:46/.test(C.DOCS.TSOC.text));
check("Facepage still there",/FACEPAGE   account "Tess Haddon"/.test(C.DOCS.TSOC.text));
// Owen sells the wine on Sunday evening if his car isn't in hand
at(1440+19*60);
check("wine sold",S.world.wine_gone>0);
const p=E.mediaView("OCAR",{id:"cases",n:"Under the blanket",x:"",items:[{id:"syrah"}]});
check("boot is empty after the sale",!p.items.length&&/Six neat squares/.test(p.x));
S.outcome={kind:"workable"};const dv=render(E.viewDebrief);
check("debrief lists routes never taken",/Routes you never took/.test(dv.textContent)&&/router's Wi-Fi log/.test(dv.textContent));
check("debrief says what was lost by waiting",/deleted her Snapz and Loopr/.test(dv.textContent)&&/sold the Reserve/.test(dv.textContent));
check("no script errors",!errs.length);
console.log(ok+" ok, "+bad+" bad");process.exit(bad?1:0);
