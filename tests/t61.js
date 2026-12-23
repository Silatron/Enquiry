// Back on a phone (Steve, 23 Dec): a back swipe while looking at her phone closed the whole page.
// Back now closes the open sheet first, and in an interview it stays put with a note on how to leave.
const {JSDOM}=require("jsdom");const fs=require("fs");const path=(require("path").join(__dirname,"..","public")+"/");
const PF={scene:{},detective:{},people:{},evidence:{},stills:{},clips:{}};
const html=fs.readFileSync(path+"index.html","utf8").replace(/<script src="photos\/manifest\.js"><\/script>/,"<script>window.PHOTO_FILES="+JSON.stringify(PF)+"</script>").replace(/<script src="(\w+\.js)"><\/script>/g,(m,f)=>"<script>"+fs.readFileSync(path+f,"utf8")+"</script>").replace(/<link[^>]+>/g,"");
const errs=[];
const dom=new JSDOM(html,{runScripts:"dangerously",pretendToBeVisual:true,url:"https://example.test/",beforeParse(w){w.onerror=m=>errs.push(String(m));w.HTMLMediaElement.prototype.play=function(){return Promise.resolve();};w.HTMLMediaElement.prototype.pause=function(){};w.HTMLMediaElement.prototype.load=function(){};}});
const w=dom.window,doc=w.document,E=w.__enquiry;let ok=0,bad=0;const check=(n,c)=>{if(c){ok++;console.log(" ok  ",n)}else{bad++;console.log(" FAIL",n)}};
E.sample={json:async p=>{if(p.startsWith("You tag"))return {tag:"CLOSED_YN",sure:true};return {rapport_delta:0,set_id:"T_PHONE_YES",adopted:null,flags:[],coach:""};}};
const wait=ms=>new Promise(r=>setTimeout(r,ms));const sheetOpen=()=>doc.getElementById("sheetHost").children.length>0;
(async()=>{
await wait(5400);doc.getElementById("voice").value="off";E.openEnquiry();const h0=w.history.length;E.startIV("tess","");await wait(30);
check("starting an interview holds back once",w.history.length===h0+1);
await E.ask("Can I have a look at your phone?");
E.openPhone("tess_now");await wait(50);check("opening her phone holds back again",sheetOpen()&&w.history.length===h0+2);
w.history.back();await wait(150);
check("back closes the phone",!sheetOpen());
check("and you're still in the interview",!!E.cur&&!doc.getElementById("iv").hidden);
E.openPhone("tess_now");await wait(50);
const cb=[...doc.querySelectorAll("#sheetHost button")].find(b=>/Put the phone down/.test(b.textContent));cb.click();await wait(150);
check("putting the phone down closes it and stays in the interview",!sheetOpen()&&!!E.cur);
w.history.back();await wait(150);
check("back in the interview with nothing open stays in the interview",!!E.cur&&!doc.getElementById("iv").hidden);
check("and says how to leave",/End interview/.test(doc.getElementById("toastHost").textContent));
E.endIV();await wait(150);
check("ending the interview shows the transcript",sheetOpen());
w.history.back();await wait(150);
check("back closes the transcript",!sheetOpen());
check("no page errors",errs.length===0||(console.log(errs),false));
console.log("ok",ok,"bad",bad);process.exit(bad?1:0);
})();
