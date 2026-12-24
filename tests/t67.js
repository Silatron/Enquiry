// Steve, 23 Dec: her phone should feel real. Turn it over (IMEI), check the SIM while she lets you look,
// a faint swipe-pattern smudge when it dims, a locked seized phone, settings pages, and her account locked
// unless you reset the password (which needs a warrant). Her handwritten card when she gives her details.
const {JSDOM}=require("jsdom");const fs=require("fs");const path=(require("path").join(__dirname,"..","public")+"/");
const html=fs.readFileSync(path+"index.html","utf8").replace(/<script src="(\w+\.js)"><\/script>/g,(m,f)=>f==="offline.js"?"":"<script>"+fs.readFileSync(path+f,"utf8")+"</script>").replace(/<link[^>]+>/g,"");
const errs=[];const dom=new JSDOM(html,{runScripts:"dangerously",pretendToBeVisual:true,url:"https://example.test/",beforeParse(w){w.onerror=m=>errs.push(String(m));}});
const w=dom.window,E=w.__enquiry,D=w.CASE_DATA,C=E.CASE;let ok=0,bad=0;const check=(n,c)=>{if(c){ok++;console.log(" ok  ",n)}else{bad++;console.log(" FAIL",n)}};
E.openEnquiry();const S=E.S;const doc=w.document;let sh;
const tap=t=>{sh=doc.getElementById("sheetHost");const bs=[...sh.querySelectorAll("button")];const b=bs.find(x=>x.textContent.trim()===t)||bs.find(x=>x.textContent.includes(t));b&&b.click();return !!b;};
const txt=()=>doc.getElementById("sheetHost").textContent;
// the phone in her hand, outside an interview
E.openPhone("tess_now");
tap("Examine the phone");tap("Back");check("examining the phone, the back shows the IMEI and no made-in place",/IMEI 35 209611 482713 4/.test(txt())&&!/Auckland|Vietnam|made in|assembled/i.test(txt()));
check("there's no SIM button outside an interview",![...doc.getElementById("sheetHost").querySelectorAll("button")].some(b=>/check the SIM/.test(b.textContent)));
tap("Photograph it");check("photographing the back puts it on the board",S.pinned.includes("TBACK")&&!!C.DOCS.TBACK.brief);
check("no 'leave it on the table' button any more",![...doc.querySelectorAll("#sheetHost button")].some(b=>/table/.test(b.textContent)));
tap("Edges");const pw=doc.querySelector(".ph-power");check("the edges show a side button with no label on it",!!pw&&!pw.textContent);
pw.click();const sm=doc.querySelector(".ph-prints .sm"),fp=[...doc.querySelectorAll(".ph-prints g.fp")].filter(g=>g.children.length>=10);
check("pressing it darkens the screen, which shows faint prints and a smudge of her pattern, with no words about it",!!sm&&fp.length>=4&&doc.querySelectorAll(".ph-prints .sm").length===3&&!/pattern|smudge|print/i.test(txt()));
doc.querySelector(".ph-glassbtn").click();doc.querySelector(".ph-glassbtn").click();
tap("Settings");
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
// the apps look like real apps
S.skip=(S.skip||0)+20*60-E.now();E.openPhone("tess_now");tap("Facepage");check("Facepage shows posts as cards with a name, picture and Like",doc.querySelectorAll(".ph-post .ph-av").length>=3&&/Like/.test(txt()));
tap("Back");tap("Snapz");check("Snapz has a new snap you can open",doc.querySelectorAll(".ph-snapsq.new").length>=2);
doc.querySelector(".ph-snaprow").click();check("Kirsty's snap opens with her photo",/thinking of you/.test(txt())&&/kirsty-candle\.jpg/.test(doc.querySelector(".ph-snapview").style.backgroundImage));doc.querySelector(".ph-snapview").click();
[...doc.querySelectorAll(".ph-snaprow")].find(r=>/Callum/.test(r.textContent)).click();const sv=doc.querySelector(".ph-snapview");check("a new snap opens full screen with a real photo",!!sv&&/biscuit\.jpg/.test(sv.style.backgroundImage)&&/out cold/.test(txt()));
doc.querySelector(".ph-snapview").click();doc.querySelector(".ph-gear").click();check("each app has its own settings with the account and a data download",/Username/.test(txt())&&/Download your data/.test(txt()));
[...doc.querySelectorAll("#sheetHost .ph-dl")][0].click();check("asking for a download says it goes to her email, like a real app",/email a link to/.test(txt())&&!!S.tphone["takeout:snapz"]);
E.openPhone("tess_now");tap("Mailbox");check("a mail app with an inbox, newest first",/Search mail/.test(txt())&&doc.querySelectorAll(".ph-mailrow").length>=5&&/Tasting Room Supplies/.test(doc.querySelector(".ph-mailrow").textContent));
[...doc.querySelectorAll(".ph-mailrow")].find(r=>/New sign-in/.test(r.textContent)).click();check("an email opens with sender, address and body",/no-reply@nimbus\.mail/.test(txt())&&/signed in to on a new device/.test(txt()));
E.openPhone("tess_now");tap("Maps");check("a maps app: the map, search, saved places, recents and the timeline setting",!!doc.querySelector(".ph-map svg")&&/Search here/.test(txt())&&/Set location/.test(txt())&&/Location history is off/.test(txt()));
S.tphone.unlocked=1;E.openPhone("tess_restored");tap("Maps");check("her restored phone's maps has recents, and points to the account for the timeline",/Ashby supermarket/.test(txt())&&/Sign in on the web/.test(txt()));
check("the home screen has a clock widget and a dock",(()=>{E.openPhone("tess_now");return !!doc.querySelector(".ph-widget")&&doc.querySelectorAll(".ph-dock .ph-app").length>=3;})());
// her card, and her new number
const cl=D.clips.tess;check("she writes her email and the work number, and doesn't know her new mobile",/don't know my new mobile/.test(cl.find(c=>c.id==="T_PF_CONTACT_GIVE").line)&&!!cl.find(c=>c.id==="T_PF_NEWNUM"));
S.P.tess.hist.push({t:"a",x:cl.find(c=>c.id==="T_PF_CONTACT_GIVE").line,k:"T_PF_CONTACT_GIVE"});E.renderIV();
check("her handwritten card shows under that answer",!!doc.querySelector("#log .tcard")&&/t\.haddon@nimbus\.mail/.test(doc.querySelector("#log .tcard").textContent));
check("no page errors",!errs.length);if(errs.length)console.log(errs.slice(0,3));
console.log("ok "+ok+" bad "+bad);process.exit(bad?1:0);
