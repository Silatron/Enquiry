// Money trail: the records don't name anyone; the player matches bookings to the bank, asks the clients, then checks the company.
const {JSDOM}=require("jsdom");const fs=require("fs");const path=(require("path").join(__dirname,"..","public")+"/");
const html=fs.readFileSync(path+"index.html","utf8").replace(/<script src="(\w+\.js)"><\/script>/g,(m,f)=>"<script>"+fs.readFileSync(path+f,"utf8")+"</script>").replace(/<link[^>]+>/g,"");
const errs=[];const dom=new JSDOM(html,{runScripts:"dangerously",pretendToBeVisual:true,url:"https://example.test/",beforeParse(w){w.onerror=(m)=>errs.push(String(m));}});
const E=dom.window.__enquiry,C=E.CASE;let ok=0,bad=0;const check=(n,c)=>{if(c){ok++;console.log(" ok  ",n)}else{bad++;console.log(" FAIL",n)}};
E.openEnquiry();const S=E.S;const ids=(t,x)=>((E.localMatch(t,x)||{}).ids||[]).join(",");
const M=C.DOCS.MONEY.text;
check("bank and booking records name no one",!/Tess|Haddon|Ashby Events/.test(M));
const book=[...M.matchAll(/^\d\d \w{3} +(.+?) {2,}.+?NZ\$([\d,]+)$/gm)].filter(m=>!/EFTPOS|Liquor/.test(m[0]));
const bankPart=M.split("TRADING ACCOUNT")[1].split("MARTIN KALE")[0];
const lines=M.split("TRADING ACCOUNT")[0].split("\n").filter(l=>/^\d\d \w{3} /.test(l));
let missing=0,n=0;for(const l of lines){const c=l.slice(9,27).trim().split(/[ &']/)[0].toUpperCase().replace("'","");const amt=+l.match(/NZ\$([\d,]+)/)[1].replace(",","");if(!bankPart.toUpperCase().includes(c.slice(0,5))){missing+=amt;n++;}}
check("matching bookings to the bank finds 14 deposits, NZ$38,400 ("+n+", "+missing+")",n===14&&missing===38400);
check("asking the clients",ids("finance","ask the event clients where they paid their deposits")==="CLIENTS");
check("the estate's statements",/MONEY/.test(ids("finance","the estate's bank statements and bookings")));
check("Companies Office",/COMPANY/.test(ids("check","Companies Office search on Ashby Events Ltd")));
check("clients paid Ashby Events on estate-style invoices",/Ashby Events/.test(C.DOCS.CLIENTS.text)&&!/Ltd\b.*director/.test(C.DOCS.CLIENTS.text));
check("company register names the director",/Tess Haddon/.test(C.DOCS.COMPANY.text));
S.pinned.push("MONEY","MPHONE");
check("bank records alone aren't a motive for Tess",!E.grade({finding:"tess",att:{motive:["MONEY","MPHONE"]},weak:"",summary:""}).st.motive.full);
S.pinned.push("COMPANY");
check("the company register plus Martin's text is",E.grade({finding:"tess",att:{motive:["COMPANY","MPHONE"]},weak:"",summary:""}).st.motive.full);
check("company address counts as a reason to search her home",C.NEXUS.tess.includes("COMPANY"));
check("no page errors",!errs.length);if(errs.length)console.log(errs);
console.log("ok",ok,"bad",bad);process.exit(0);
