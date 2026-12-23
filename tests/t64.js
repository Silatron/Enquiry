// Text-only lines (Steve, 23 Dec: "we can test without the lines being recorded as long as there is a response just text would be fine for now").
const {JSDOM}=require("jsdom");const fs=require("fs");const path=(require("path").join(__dirname,"..","public")+"/");
const PF={scene:{},detective:{},people:{},evidence:{},stills:{},clips:{}};
const html=fs.readFileSync(path+"index.html","utf8").replace(/<script src="photos\/manifest\.js"><\/script>/,"<script>window.PHOTO_FILES="+JSON.stringify(PF)+"</script>").replace(/<script src="(\w+\.js)"><\/script>/g,(m,f)=>"<script>"+fs.readFileSync(path+f,"utf8")+"</script>").replace(/<link[^>]+>/g,"");
const errs=[];
const dom=new JSDOM(html,{runScripts:"dangerously",pretendToBeVisual:true,url:"https://example.test/",beforeParse(w){w.onerror=m=>errs.push(String(m));w.HTMLMediaElement.prototype.play=function(){return Promise.resolve();};w.HTMLMediaElement.prototype.pause=function(){};w.HTMLMediaElement.prototype.load=function(){};}});
const w=dom.window,doc=w.document,E=w.__enquiry;let ok=0,bad=0;const check=(n,c)=>{if(c){ok++;console.log(" ok  ",n)}else{bad++;console.log(" FAIL",n)}};
let pick="T_F_MONEY_WHO";E.sample={json:async p=>{if(p.startsWith("You tag"))return {tag:"PROBING_WH",sure:true};return {rapport_delta:0,set_id:pick,adopted:null,flags:[],coach:""};}};
const wait=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
await wait(5400);doc.getElementById("voice").value="off";E.openEnquiry();E.startIV("tess","");await wait(30);
const P=E.S.P.tess;
check("before she admits the money, 'who else knew' isn't offered",!E.pickerPrompt("tess","x",null,[],null).includes("T_F_MONEY_WHO ["));
P.played.push("T_MONEY_2");P.hist.push({t:"a",x:"I was going to pay it back.",k:"T_MONEY_2"});
check("after she admits it, 'who else knew' is offered",E.pickerPrompt("tess","x",null,[],null).includes("T_F_MONEY_WHO ["));
await E.ask("Who else knew you were taking deposits?");
const last=P.hist.filter(h=>h.t==="a").pop();
check("the text-only line plays (shown as her words)",last&&last.k==="T_F_MONEY_WHO"&&/Nobody/.test(last.x));
check("before she says she went back, the Callum line isn't offered",!E.pickerPrompt("tess","x",null,[],null).includes("T_F_RANG_CALLUM ["));
P.lay.main=3;P.played.push("T_L3");P.hist.push({t:"a",x:"I just wanted to talk to him.",k:"T_L3"});
check("once she says she went back, the Callum line is offered",E.pickerPrompt("tess","x",null,[],null).includes("T_F_RANG_CALLUM ["));
check("no page errors",!errs.length);if(errs.length)console.log(errs);
console.log("ok",ok,"bad",bad);process.exit(0);
})();
