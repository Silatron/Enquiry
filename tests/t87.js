// Tower dump on the Ridge Road mast and subscriber checks (Steve, 31 Dec).
const {JSDOM}=require("jsdom");const fs=require("fs");const path=(require("path").join(__dirname,"..","public")+"/");
const html=fs.readFileSync(path+"index.html","utf8").replace(/<script src="(\w+\.js)"><\/script>/g,(m,f)=>"<script>"+fs.readFileSync(path+f,"utf8")+"</script>").replace(/<link[^>]+>/g,"");
const errs=[];
const dom=new JSDOM(html,{runScripts:"dangerously",pretendToBeVisual:true,url:"https://example.test/",beforeParse(w){w.onerror=(m)=>errs.push(String(m));}});
const w=dom.window;const E=w.__enquiry;const C=w.CASE;const S=E.S;
let ok=0,bad=0;const check=(n,c)=>{if(c){ok++;console.log(" ok  ",n)}else{bad++;console.log(" FAIL",n)}};
const M=(t,x)=>E.localMatch(t,x);
check("dump needs a mast",!!M("dump","every phone from 23:00 to 00:30").vague);
check("dump needs a window",!!M("dump","Ridge Road mast").vague);
check("a whole night is too wide",/three hours/.test(M("dump","VLY-03 from 20:00 to 02:00").vague));
const r=M("dump","Tower dump on the Ridge Rd mast VLY-03, 11pm to 12:30am");
check("tight window accepted",r.ids&&r.ids[0]==="TDUMP"&&r.win[0]===1380&&r.win[1]===1470);
check("town mast is no use",/thousands/.test(M("dump","ASH-02 Kowhai St 23:00 to 00:00").nil));
// the dump text follows the window
S.orders.push({id:"TDUMP",win:[1380,1470],status:"landed"});
const t=C.DOCS.TDUMP.text;
check("dump shows Tess's call to Martin",/Fri 23:38  021 448 2190/.test(t));
check("dump leaves out what's outside the window",!/Fri 22:12/.test(t)&&!/Sat 01:12/.test(t));
check("dump names nobody",!/Haddon|Kale|Lisle|Corrigan/.test(t));
check("dead ends in the dump",/\+44 7700 900461/.test(t)&&/022 417 9056/.test(t));
// subscriber checks
const s=M("check","subscriber check on 022 417 9056 and +44 7700 900461 and 021 448 2190");
check("numbers become a subscriber check",s.ids[0]==="SUBS"&&s.nums.length===3);
S.subs=s.nums;const st=C.DOCS.SUBS.text;
check("prepaid with no name",/No name registered/.test(st));
check("foreign roaming SIM is a dead end",/United Kingdom SIM roaming/.test(st));
check("Tess's number has her name",/021 448 2190  Southlink, on a monthly plan\. Tess Haddon/.test(st));
check("spaces don't matter",M("check","0274481102").nums[0]==="027 448 1102");
check("dump request is a production order",C.ENQ.find(e=>e.id==="TDUMP").ap==="phone"&&!!C.GROUNDS.phone.dump);
check("no script errors",!errs.length);
console.log(ok+" ok, "+bad+" bad");process.exit(bad?1:0);
