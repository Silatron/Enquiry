// Social media data, IP checks and the estate router (Steve, 31 Dec): most addresses are dead ends; one fixed one is the estate.
const {JSDOM}=require("jsdom");const fs=require("fs");const path=(require("path").join(__dirname,"..","public")+"/");
const html=fs.readFileSync(path+"index.html","utf8").replace(/<script src="(\w+\.js)"><\/script>/g,(m,f)=>"<script>"+fs.readFileSync(path+f,"utf8")+"</script>").replace(/<link[^>]+>/g,"");
const errs=[];
const dom=new JSDOM(html,{runScripts:"dangerously",pretendToBeVisual:true,url:"https://example.test/",beforeParse(w){w.onerror=(m)=>errs.push(String(m));}});
const w=dom.window;const E=w.__enquiry;const C=w.CASE;
let ok=0,bad=0;const check=(n,c)=>{if(c){ok++;console.log(" ok  ",n)}else{bad++;console.log(" FAIL",n)}};
const M=(t,x)=>E.localMatch(t,x);const ids=r=>(r&&r.ids||[]).join(",");
// social media
check("Tess needs the app or her username before you've seen her phone",!!M("social","Tess Haddon's social media").redirect);
check("naming the app is enough",ids(M("social","Tess Haddon's Facepage account and login IPs"))==="TSOC");
check("her username is enough",ids(M("social","account data for tessh_88"))==="TSOC");
check("Nadia, Owen and Grant by app",ids(M("social","Facepage for Nadia"))==="NSOC"&&ids(M("social","Owen's Loopr"))==="OSOC"&&ids(M("social","Grant Whitfield on Facepage"))==="GSOC");
check("Martin's go to his phone",!!M("social","Martin's Facepage").redirect);
check("no messages come back",/not included/.test(C.DOCS.TSOC.text)&&!/\bmessage:/i.test(C.DOCS.TSOC.text));
check("social needs the duty boss",C.ENQ.filter(e=>/SOC$/.test(e.id)).every(e=>e.ap==="phone"));
// IP checks
check("no IP, no check",!!M("ip","Who owns Tess's internet").vague);
check("the estate's fixed IP",ids(M("ip","203.0.113.58 at Fri 23:46"))==="IPESTATE");
check("a home IP needs a time",!!M("ip","198.51.100.214").vague&&ids(M("ip","198.51.100.214 on Saturday 07:20"))==="IPHOME");
check("shared mobile IP is a dead end",/shared mobile/.test(M("ip","192.0.2.140 Sat 00:21").nil));
check("rural roaming IP is a dead end",/roam/.test(M("ip","198.51.100.7 at 23:35").nil));
check("unknown IP",/No New Zealand/.test(M("ip","10.1.2.3 at 22:00").nil));
check("Oak Room and Grant's home",ids(M("ip","203.0.113.201"))==="IPOAK"&&ids(M("ip","198.51.100.150 Friday 23:31"))==="IPGRANT");
// router
check("router log",ids(M("logs","the estate office router wifi log"))==="ROUTER");
check("internet access isn't the gate",!ids(M("logs","router internet access log")).includes("GATE"));
check("gate still works",ids(M("logs","gate keypad log"))==="GATE");
check("router log shows NV-7 back at 23:43",/23:43  JOINED  KaleEstate-Staff   NV-7/.test(C.DOCS.ROUTER.text));
check("Tess's estate IP lines up",/Fri 23:46  app session              203\.0\.113\.58/.test(C.DOCS.TSOC.text));
check("router and the estate IP count toward her being there",C.PARTS.find(p=>p.id==="present").src[1].includes("ROUTER")&&C.PARTS.find(p=>p.id==="present").src[1].includes("IPESTATE"));
check("every new result is a document",["TSOC","NSOC","OSOC","GSOC","IPESTATE","IPHOME","IPOAK","IPGRANT","ROUTER"].every(k=>C.DOCS[k]&&C.ENQ.find(e=>e.id===k)));
check("no Australian addresses",!/Australia/.test(JSON.stringify(["TSOC","NSOC","OSOC","GSOC","IPESTATE","IPHOME","IPOAK","IPGRANT"].map(k=>C.DOCS[k].text))));
check("no script errors",!errs.length);
console.log(ok+" ok, "+bad+" bad");process.exit(bad?1:0);
