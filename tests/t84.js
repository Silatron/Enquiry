// Scene exam feel (Steve, 28 Dec: "budget clunky... like the 90s"): tapping flies the camera in, things with
// writing open as close-ups you can read, closing flies back out, and moving rooms fades.
const {JSDOM}=require("jsdom");const fs=require("fs");const path=(require("path").join(__dirname,"..","public")+"/");
const PF={scene:{ferment:"photos/scene/ferment.jpg",grounds:"photos/scene/grounds.jpg",office:"photos/scene/office.jpg",corridor:"photos/scene/corridor.jpg","body-close":"photos/scene/body-close.jpg"},detective:{},people:{},evidence:{},clips:{}};
const html=fs.readFileSync(path+"index.html","utf8").replace(/<script src="photos\/manifest\.js"><\/script>/,"<script>window.PHOTO_FILES="+JSON.stringify(PF)+"</script>").replace(/<script src="(\w+\.js)"><\/script>/g,(m,f)=>"<script>"+fs.readFileSync(path+f,"utf8")+"</script>").replace(/<link[^>]+>/g,"");
const errs=[];const dom=new JSDOM(html,{runScripts:"dangerously",pretendToBeVisual:true,url:"https://example.test/",beforeParse(w){w.onerror=(m)=>errs.push(String(m));}});
const w=dom.window,doc=w.document,E=w.__enquiry,S=E.S;let ok=0,bad=0;const check=(n,c)=>{if(c){ok++;console.log(" ok  ",n)}else{bad++;console.log(" FAIL",n)}};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
await sleep(300);const A=w.SCENEART;S.me={first:"Sam",last:"Reid",look:"a"};S.scene.met=1;
S.scene.walking=true;S.scene.walks=1;E.openScene("office");
const o=A.places.find(p=>p.id==="office");const i=o.spots.findIndex(s=>s.id==="office");
const z0=E.SV?E.SV.zoom:1;
E.svTap(i);
const sh=()=>doc.getElementById("sheetHost");
check("the desk close-up opens",/Martin's desk/.test(sh().textContent));
const note=[...sh().querySelectorAll(".propbtn")].find(b=>/Note on the monitor/.test(b.textContent));
check("the note on the monitor is a readable close-up",!!note&&/Deposit book/.test(note.textContent)&&/Mon 8am/.test(note.textContent)&&/Priya/.test(note.textContent));
note.click();const big=doc.querySelector(".prop-big");check("tapping it opens it big",!!big&&/Deposit book/.test(big.textContent));
big.click();await sleep(260);check("tap closes it",!doc.querySelector(".prop-big"));
await sleep(650);check("the camera flew in to the desk",E.SV.zoom>z0+0.3);
E.closeSheet&&E.closeSheet();
check("the panel screen is readable",(()=>{E.goPlace("corridor");const c=A.places.find(p=>p.id==="corridor");E.svTap(c.spots.findIndex(s=>s.id==="panel"));return /07:42/.test((sh().querySelector(".lcd")||{}).textContent||"")})());
check("no page errors",!errs.length);
console.log("ok",ok,"bad",bad);process.exit(0);
})();
