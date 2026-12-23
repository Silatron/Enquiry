// Steve, 23 Dec: her phone should feel real. Turn it over (IMEI), check the SIM while she lets you look,
// a faint swipe-pattern smudge when it dims, a locked seized phone, settings pages, and her account locked
// unless you reset the password (which needs a warrant). Her handwritten card when she gives her details.
const {JSDOM}=require("jsdom");const fs=require("fs");const path=(require("path").join(__dirname,"..","public")+"/");
const html=fs.readFileSync(path+"index.html","utf8").replace(/<script src="(\w+\.js)"><\/script>/g,(m,f)=>f==="offline.js"?"":"<script>"+fs.readFileSync(path+f,"utf8")+"</script>").replace(/<link[^>]+>/g,"");
const errs=[];const dom=new JSDOM(html,{runScripts:"dangerously",pretendToBeVisual:true,url:"https://example.test/",beforeParse(w){w.onerror=m=>errs.push(String(m));}});
const w=dom.window,E=w.__enquiry,D=w.CASE_DATA,C=E.CASE;let ok=0,bad=0;const check=(n,c)=>{if(c){ok++;console.log(" ok  ",n)}else{bad++;console.log(" FAIL",n)}};
E.openEnquiry();const S=E.S;const doc=w.document;let sh;
const tap=t=>{sh=doc.getElementById("sheetHost");const b=[...sh.querySelectorAll("button")].find(x=>x.textContent.includes(t));b&&b.click();return !!b;};
const txt=()=>doc.getElementById("sheetHost").textContent;
// the phone in her hand, outside an interview
E.openPhone("tess_now");
check("you can turn it over and leave it on the table",tap("Turn it over")&&/IMEI 35 209611 482713 4/.test(txt()));
check("there's no SIM button outside an interview",![...doc.getElementById("sheetHost").querySelectorAll("button")].some(b=>/check the SIM/.test(b.textContent)));
tap("Photograph it");check("photographing the back puts it on the board",S.pinned.includes("TBACK")&&!!C.DOCS.TBACK.brief);
tap("Back");tap("Leave it on the table");
const sm=doc.querySelector(".ph-smudge polyline");check("when it dims, a faint smudge shows her pattern, with no words about it",!!sm&&!/pattern|smudge/i.test(txt()));
tap("Tap to wake");tap("Settings");
check("settings has real pages",["Nimbus account","Wi-Fi","Mobile network","Battery","Screen lock","About phone"].every(n=>txt().includes(n)));
tap("Mobile network");check("her own number shows as unknown",/My number\s*Unknown/.test(txt()));tap("Back");
tap("Nimbus account");check("her account details are hidden until you're signed in",doc.querySelectorAll(".ph-hidden").length>=5&&!/t\.haddon@/.test(txt()));
tap("Sign in");tap("Forgot password?");const code=S.tphone.code;
check("a reset code arrives on the phone",/reset code is/.test(txt())&&/^\d{6}$/.test(code));
const ci=doc.querySelector('#sheetHost input[aria-label="Reset code"]');ci.value=code;tap("Reset password");
check("with the code, her account opens: email and backup",/t\.haddon@nimbus\.mail/.test(txt())&&S.tphone.pwReset&&S.tphone.pwReset.lawful===false);
check("done with no warrant, the reviewer flags it",E.defenceNotes().some(x=>/password was reset with no warrant/.test(x)));
// the seized, restored phone is locked
S.orders.push({id:"TDL",status:"landed",landedAt:E.now(),auth:"consent"});
E.openPhone("tess_restored");check("the restored phone opens on a pattern lock",/Draw pattern to unlock/.test(txt())&&doc.querySelectorAll(".ph-dot").length===9);
const dots=()=>[...doc.querySelectorAll(".ph-dot")];
for(const n of [1,2,3])dots()[n-1].click();tap("Unlock");check("a wrong pattern doesn't open it",/Draw pattern/.test(txt())&&!S.tphone.unlocked);
for(const n of [1,2,3,5,7,8,9])dots()[n-1].click();tap("Unlock");check("her pattern opens it",!!S.tphone.unlocked&&/Messages/.test(txt()));
S.tphone.unlocked=0;E.openPhone("tess_restored");tap("forensics unit");check("or the forensics unit gets in a day later",S.tphone.bruteAt>E.now()&&/expect to be in/.test(txt()));
// in the interview, while she lets you look
S.tphone={};E.startIV("tess","");S.P.tess.hist.push({t:"a",x:"Sure.",k:"T_PHONE_YES"});S.intel=S.intel||[];S.intel.push({id:"TNOW",at:E.now(),kind:"phone",who:"tess"});
E.openPhone("tess_now");check("in the interview you can ask to check the SIM",tap("Ask to check the SIM")&&/89 64 01 0123 4567 8901 2/.test(txt()));
tap("Photograph it");check("the SIM photo goes on the board",S.pinned.includes("TSIM"));
// her card, and her new number
const cl=D.clips.tess;check("she writes her email and the work number, and doesn't know her new mobile",/don't know my new mobile/.test(cl.find(c=>c.id==="T_PF_CONTACT_GIVE").line)&&!!cl.find(c=>c.id==="T_PF_NEWNUM"));
S.P.tess.hist.push({t:"a",x:cl.find(c=>c.id==="T_PF_CONTACT_GIVE").line,k:"T_PF_CONTACT_GIVE"});E.renderIV();
check("her handwritten card shows under that answer",!!doc.querySelector("#log .tcard")&&/t\.haddon@nimbus\.mail/.test(doc.querySelector("#log .tcard").textContent));
check("no page errors",!errs.length);if(errs.length)console.log(errs.slice(0,3));
console.log("ok "+ok+" bad "+bad);process.exit(bad?1:0);
