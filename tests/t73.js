// The valley map opens from the board and keeps the player's own pins.
const {JSDOM}=require("jsdom");const fs=require("fs");const path=(require("path").join(__dirname,"..","public")+"/");
const html=fs.readFileSync(path+"index.html","utf8").replace(/<script src="(\w+\.js)"><\/script>/g,(m,f)=>"<script>"+fs.readFileSync(path+f,"utf8")+"</script>").replace(/<link[^>]+>/g,"");
const errs=[];
const dom=new JSDOM(html,{runScripts:"dangerously",pretendToBeVisual:true,url:"https://example.test/",beforeParse(w){w.onerror=(m)=>errs.push(String(m));}});
const w=dom.window,doc=w.document;const E=w.__enquiry;
let ok=0,bad=0;const check=(n,c)=>{if(c){ok++;console.log(" ok  ",n)}else{bad++;console.log(" FAIL",n)}};
const render=f=>{const v=doc.createElement("div");f(v);return v};
E.openEnquiry();const S=E.S;
let v=render(E.viewBoard);check("board has the map button",/Map of the valley/.test(v.textContent));
E.openMap();const sh=doc.getElementById("sheetHost");
check("map shows the masts and the gate",/VLY-03/.test(sh.textContent)&&/Estate gate/.test(sh.textContent)&&/Service station/.test(sh.textContent));
S.mapPins.push({x:50,y:50,t:"Red car seen here"});E.openMap();check("pins listed",/Red car seen here/.test(doc.getElementById("sheetHost").textContent));
check("no page errors",!errs.length);
console.log("ok",ok,"bad",bad,"errors",errs);process.exit(0);
