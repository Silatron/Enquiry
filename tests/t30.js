// Scene, Day 1: the injury close-up doesn't count as a photo of the body, and the scene can be shut down
// without the game pointing at the head first.
const {JSDOM}=require("jsdom");const fs=require("fs");const path=(require("path").join(__dirname,"..","public")+"/");
const html=fs.readFileSync(path+"index.html","utf8").replace(/<script src="(\w+\.js)"><\/script>/g,(m,f)=>"<script>"+fs.readFileSync(path+f,"utf8")+"</script>").replace(/<link[^>]+>/g,"");
const errs=[];const dom=new JSDOM(html,{runScripts:"dangerously",pretendToBeVisual:true,url:"https://example.test/",beforeParse(w){w.onerror=(m)=>errs.push(String(m));}});
const E=dom.window.__enquiry,C=dom.window.CASE,doc=dom.window.document;let ok=0,bad=0;const check=(n,c)=>{if(c){ok++;console.log(" ok  ",n)}else{bad++;console.log(" FAIL",n)}};
const body=C.SCENE.find(i=>i.id==="body");
check("body description gives no conclusion",!/could have hit|before you decide/i.test(body.x+(body.note||"")));
check("head description is what you see, not what it means",!/as if he hit/i.test(body.head));
const S=E.S;S.scene.walks=1;S.scene.walking=false;S.scene.seen=["body"];
let v=doc.createElement("div");E.viewIntro(v);
check("Day 1: shut down offered without looking at the head",[...v.querySelectorAll("button")].some(b=>/Shut the scene down/.test(b.textContent)));
check("Day 1: writing it off offered too",[...v.querySelectorAll("button")].some(b=>/accident/.test(b.textContent)));
S.scene.head=1;E.photoHead();
v=doc.createElement("div");E.viewScene(v);
check("scene card: body still shows not photographed after the injury close-up",/Whole body: not photographed/.test(v.textContent));
check("scene card: the injury close-up shows as its own photo",/Injury close-up: photo 1/.test(v.textContent));
check("no page errors",!errs.length);if(errs.length)console.log(errs);
console.log("ok",ok,"bad",bad);process.exit(0);
