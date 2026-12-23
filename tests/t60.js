// Consent for Tess's phone (Steve, 22 Dec): when you look at her phone, have her sign a consent form or tell her
// she's consenting and can withdraw at any time. Looking without either goes on your record, unprompted.
// She can take the phone back: once she's caught out over the reset, she does.
const {JSDOM}=require("jsdom");const fs=require("fs");const path=(require("path").join(__dirname,"..","public")+"/");
const PF={scene:{},detective:{},people:{},evidence:{},stills:{},clips:{}};
const html=fs.readFileSync(path+"index.html","utf8").replace(/<script src="photos\/manifest\.js"><\/script>/,"<script>window.PHOTO_FILES="+JSON.stringify(PF)+"</script>").replace(/<script src="(\w+\.js)"><\/script>/g,(m,f)=>"<script>"+fs.readFileSync(path+f,"utf8")+"</script>").replace(/<link[^>]+>/g,"");
const errs=[];
const dom=new JSDOM(html,{runScripts:"dangerously",pretendToBeVisual:true,url:"https://example.test/",beforeParse(w){w.onerror=m=>errs.push(String(m));w.HTMLMediaElement.prototype.play=function(){return Promise.resolve();};w.HTMLMediaElement.prototype.pause=function(){};w.HTMLMediaElement.prototype.load=function(){};}});
const w=dom.window,doc=w.document,E=w.__enquiry;let ok=0,bad=0;const check=(n,c)=>{if(c){ok++;console.log(" ok  ",n)}else{bad++;console.log(" FAIL",n)}};
let pick="T_PHONE_YES";
E.sample={json:async p=>{if(p.startsWith("You tag"))return {tag:"CLOSED_YN",sure:true};return {rapport_delta:0,set_id:pick,adopted:null,flags:[],coach:""};}};
const wait=ms=>new Promise(r=>setTimeout(r,ms));const said=id=>E.S.P.tess.hist.some(h=>h.t==="a"&&h.k===id);
(async()=>{
await wait(5400);doc.getElementById("voice").value="off";E.openEnquiry();E.startIV("tess","");await wait(30);
const S=()=>E.S;
check("only a plain Consent button (Steve, 23 Dec), nothing that says what to ask consent for",[...doc.querySelectorAll("button")].filter(b=>/consent/i.test(b.textContent)).every(b=>b.textContent==="Consent"));
pick="T_PHONE_YES";await E.ask("Can I have a look at your phone? It's voluntary and you can withdraw your consent any time.");
check("asking for her phone and telling her she can withdraw, in one go, gets both lines",said("T_PHONE_YES")&&said("T_PHONE_CONSENT_OK"));
check("that counts as told consent",S().tphone.consent==="verbal");
E.openPhone("tess_now");await wait(50);
check("so looking afterwards isn't a bare look",!S().tphone.lookedBare);
doc.getElementById("sheetHost").replaceChildren();
pick="T_PHONE_SIGN";await E.ask("Can you sign this consent form for me?");
check("she signs the consent form",said("T_PHONE_SIGN")&&S().tphone.consent==="form");
// caught out over the reset: she takes the phone back
const P=S().P.tess;P.played.push("T_PHONE_RESET");P.shown.push("TPHONE");
pick="T_PHONE_IMEI";await E.ask("These records say it's the same handset. Why did you say it was a new phone?");
check("after the IMEI line she takes her phone back",said("T_PHONE_IMEI")&&said("T_PHONE_WITHDRAW")&&S().tphone.withdrawn);
check("the phone button goes",doc.getElementById("ivPhone").hidden);
E.openPhone("tess_now");await wait(50);
check("and the phone won't open",!/Messages/.test(doc.getElementById("sheetHost").textContent));
check("the withdraw line is never picked by the matcher",/T_PHONE_WITHDRAW: \/\(\?!\)\//.test(fs.readFileSync(path+"offline.js","utf8")));
// a bare look: no form, no advice
S().tphone={};E.openPhone("tess_now");await wait(50);
check("looking with no form or advice goes on your record",!!S().tphone.lookedBare);
doc.getElementById("sheetHost").replaceChildren();
// once she's agreed to it going to forensics, she can't take it back
const P2=S().P.tess;P2.set=P2.set.filter(x=>x!=="phone_taken");P2.set.push("phone_taken");P2.played=P2.played.filter(x=>!/IMEI|WITHDRAW/.test(x));P2.hist=P2.hist.filter(h=>!/IMEI|WITHDRAW/.test(h.k||""));
pick="T_PHONE_IMEI";await E.ask("Same handset, isn't it?");
check("if she's already let you take it, she doesn't snatch it back",said("T_PHONE_IMEI")&&!said("T_PHONE_WITHDRAW"));
// after she's taken it back, asking to take it gets her refusal, not a yes
{ const P3=S().P.tess; P3.rap=3; if(!P3.set.includes("phone_withdrawn"))P3.set.push("phone_withdrawn"); P3.set=P3.set.filter(x=>x!=="phone_taken"); P3.played=P3.played.filter(x=>!/TAKE/.test(x));
  check("once she's taken it back, she won't let you take it, even at high rapport",!E.needMet("tess","T_PHONE_TAKE_YES")&&E.needMet("tess","T_PHONE_TAKE_NO")); }
check("no page errors",errs.length===0||(console.log(errs),false));
console.log("ok",ok,"bad",bad);process.exit(bad?1:0);
})();
