// Opening sequence: shows once on a new case, can be skipped, names no suspect, and stays out of ?try= practice.
const {JSDOM}=require("jsdom");const fs=require("fs");const path=(require("path").join(__dirname,"..","public")+"/");
const build=()=>fs.readFileSync(path+"index.html","utf8").replace(/<script src="photos\/manifest\.js"><\/script>/,"<script>window.PHOTO_FILES={}</script>").replace(/<script src="(\w+\.js)"><\/script>/g,(m,f)=>"<script>"+fs.readFileSync(path+f,"utf8")+"</script>").replace(/<link[^>]+>/g,"");
let ok=0,bad=0;const check=(n,c)=>{if(c){ok++;console.log(" ok  ",n)}else{bad++;console.log(" FAIL",n)}};const errs=[];
const open=(url,store)=>{const dom=new JSDOM(build(),{runScripts:"dangerously",pretendToBeVisual:true,url,beforeParse(w){w.onerror=(m)=>errs.push(String(m));if(store)for(const k in store)w.localStorage.setItem(k,store[k]);w.HTMLMediaElement.prototype.play=function(){return Promise.resolve();};w.HTMLMediaElement.prototype.pause=function(){};w.HTMLMediaElement.prototype.load=function(){};}});return dom.window;};
const wait=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
 const w=open("https://example.test/");await wait(300);
 const op=w.document.querySelector(".op");
 check("opening shows on a new case",!!op);
 const txt=op?op.textContent:"";
 check("title and case name",/THE ENQUIRY/.test(txt)&&/Case 1: The Last Pour/.test(txt));
 check("five paragraphs of text",w.document.querySelectorAll(".op-crawl p").length===5);
 check("no suspect or witness named",!/Tess|Nadia|Owen|Jordy|Callum|Leigh|Hine|Priya|Martin/.test(txt));
 check("no borrowed film words",!/star wars|galaxy|far, far away|long time ago|jedi|episode/i.test(txt));
 check("has a Skip button",!!w.document.querySelector(".op-skip"));
 check("setup sits underneath",/Who are you\?/.test(w.document.body.textContent));
 w.document.querySelector(".op-begin").click();await wait(5400);
 check("Begin starts the scroll",w.document.querySelector(".op-stage.on")&&!w.document.querySelector(".op-start"));
 w.document.querySelector(".op-skip").click();await wait(600);
 check("Skip closes it",!w.document.querySelector(".op"));
 const S=w.__enquiry.S;check("marked as seen",S.openingSeen===1);
 const saved={};for(let i=0;i<w.localStorage.length;i++){const k=w.localStorage.key(i);saved[k]=w.localStorage.getItem(k);}
 const w2=open("https://example.test/",saved);await wait(300);
 check("not shown again once seen",!w2.document.querySelector(".op"));
 const again=[...w2.document.querySelectorAll("button")].find(b=>/Watch the opening again/.test(b.textContent));
 check("can watch it again from setup",!!again);
 if(again){again.click();await wait(50);check("watching again opens it",!!w2.document.querySelector(".op"));
  const ev=new w2.KeyboardEvent("keydown",{key:"Escape"});w2.document.dispatchEvent(ev);await wait(600);check("Escape closes it",!w2.document.querySelector(".op"));}
 const before={};for(let i=0;i<w2.localStorage.length;i++){const k=w2.localStorage.key(i);before[k]=w2.localStorage.getItem(k);}
 const w4=open("https://example.test/?intro=1",before);await wait(300);
 check("intro link plays it even after it was seen",!!w4.document.querySelector(".op .op-begin"));
 w4.document.querySelector(".op-skip").click();await wait(600);
 const after={};for(let i=0;i<w4.localStorage.length;i++){const k=w4.localStorage.key(i);after[k]=w4.localStorage.getItem(k);}
 check("intro link leaves the saved game alone",JSON.stringify(before)===JSON.stringify(after));
 w4.document.getElementById("menuBtn").click();await wait(50);
 const wo=[...w4.document.querySelectorAll("button")].find(b=>/^Watch the opening$/.test(b.textContent));
 check("menu has Watch the opening",!!wo);
 if(wo){wo.click();await wait(50);check("menu option opens it",!!w4.document.querySelector(".op"));}
 const w3=open("https://example.test/?try=tess");await wait(300);
 check("practice interview link skips it",!w3.document.querySelector(".op"));
 console.log("errors",errs);console.log("ok",ok,"bad",bad);process.exit(0);
})();
