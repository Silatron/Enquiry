// A test link (?try=tess) opens a fresh practice game straight into Tess's interview, without touching a real saved game.
const {JSDOM}=require("jsdom");const fs=require("fs");const path=(require("path").join(__dirname,"..","public")+"/");
const PF={scene:{},detective:{},people:{tess:"photos/people/tess.jpg"},evidence:{},clips:{tess:{T_GREET:{v:"clips/tess/T_GREET.mp4"}}}};
const html=fs.readFileSync(path+"index.html","utf8").replace(/<script src="photos\/manifest\.js"><\/script>/,"<script>window.PHOTO_FILES="+JSON.stringify(PF)+"</script>").replace(/<script src="(\w+\.js)"><\/script>/g,(m,f)=>"<script>"+fs.readFileSync(path+f,"utf8")+"</script>").replace(/<link[^>]+>/g,"");
let ok=0,bad=0;const check=(n,c)=>{if(c){ok++;console.log(" ok  ",n)}else{bad++;console.log(" FAIL",n)}};
const real=JSON.stringify({v:1,marker:"my real game"});
function open(url){const errs=[];const dom=new JSDOM(html,{runScripts:"dangerously",pretendToBeVisual:true,url,beforeParse(w){w.localStorage.setItem("enquiry-case1-v1",real);w.onerror=(m)=>errs.push(String(m));w.HTMLMediaElement.prototype.play=function(){return Promise.resolve();};w.HTMLMediaElement.prototype.pause=function(){};w.HTMLMediaElement.prototype.load=function(){};}});return {dom,errs};}
(async()=>{
const {dom,errs}=open("https://example.test/?try=tess");const w=dom.window,doc=w.document,E=w.__enquiry;
await new Promise(r=>setTimeout(r,300));
check("the interview with Tess is open straight away",!doc.getElementById("iv").hidden&&E.S.P.tess.inSession);
check("Tess is on the People list",(E.S.known||[]).includes("tess"));
check("the practice game skips the setup",E.S.phase==="open"&&E.S.pace==="quick"&&!!E.S.me);
const sb=doc.querySelector(".startbtn");check("on a test link she waits for a Start tap, so her voice can play on a phone",!!sb);sb&&sb.click();
check("tapping Start plays her greeting",!doc.querySelector(".startbtn")&&[...doc.querySelectorAll("#faceBox video")].some(v=>/T_GREET/.test(v.src)));
check("her greeting is the first line",E.S.P.tess.hist.some(h=>h.t==="a"&&/GREET/.test(h.k)));
check("the real saved game is untouched",w.localStorage.getItem("enquiry-case1-v1")===real&&!!w.localStorage.getItem("enquiry-case1-v1-try"));
check("no page errors",!errs.length);if(errs.length)console.log(errs);
const b=open("https://example.test/");await new Promise(r=>setTimeout(r,300));
check("without the link, the game opens as normal with no interview",b.dom.window.document.getElementById("iv").hidden);
const c=open("https://example.test/?try=nobody");await new Promise(r=>setTimeout(r,300));
check("a wrong name in the link does nothing",c.dom.window.document.getElementById("iv").hidden&&!c.errs.length);
console.log("ok",ok,"bad",bad);process.exit(0);
})();
