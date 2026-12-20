// Scene photos: real photos replace the drawings, the camera on the main shed can be found, the body has a close-up, and the view zooms.
const {JSDOM}=require("jsdom");const fs=require("fs");const path=(require("path").join(__dirname,"..","public")+"/");
const PF={scene:{ferment:"photos/scene/ferment.jpg",grounds:"photos/scene/grounds.jpg",office:"photos/scene/office.jpg",corridor:"photos/scene/corridor.jpg","body-close":"photos/scene/body-close.jpg"},detective:{},people:{},evidence:{},clips:{}};
const html=fs.readFileSync(path+"index.html","utf8").replace(/<script src="photos\/manifest\.js"><\/script>/,"<script>window.PHOTO_FILES="+JSON.stringify(PF)+"</script>").replace(/<script src="(\w+\.js)"><\/script>/g,(m,f)=>"<script>"+fs.readFileSync(path+f,"utf8")+"</script>").replace(/<link[^>]+>/g,"");
const errs=[];
const dom=new JSDOM(html,{runScripts:"dangerously",pretendToBeVisual:true,url:"https://example.test/",beforeParse(w){w.onerror=(m)=>errs.push(String(m));}});
const w=dom.window,doc=w.document,E=w.__enquiry;let ok=0,bad=0;const check=(n,c)=>{if(c){ok++;console.log(" ok  ",n)}else{bad++;console.log(" FAIL",n)}};
(async()=>{
await new Promise(r=>setTimeout(r,300));
const A=w.SCENEART;
check("every place has its photo",A.places.every(p=>/photos\/scene\/\w+\.jpg$/.test(p.img)));
check("panoramas are 4:1",A.W/A.H===4);
check("every spot sits inside the photo",A.places.every(p=>p.spots.every(s=>{const[x,y,ww,h]=s.r;return x>=0&&y>=0&&x+ww<=A.W&&y+h<=A.H;})));
check("every spot points at a scene item or a place",A.places.every(p=>p.spots.every(s=>s.dud||(s.go&&A.places.some(q=>q.id===s.go))||E.CASE.SCENE.some(it=>it.id===s.id))));
check("the body has a close-up photo",A.close&&/body-close\.jpg$/.test(A.close.body));
E.openEnquiry();E.openScene("grounds");
check("the grounds show the photo",!!doc.querySelector("#sv .svpano img[src$='grounds.jpg']"));
const g=A.places.find(p=>p.id==="grounds"),ci=g.spots.findIndex(s=>s.id==="yardcam");
check("the shed camera is a small spot",ci>=0&&g.spots[ci].r[2]<=60&&g.spots[ci].r[3]<=60);
E.svTap(ci);
check("tapping the camera tells you about it",/security camera/.test(doc.body.textContent)&&E.S.scene.seen.includes("yardcam"));
const z0=E.SV.zoom;doc.querySelector("#sv .svstage").dispatchEvent(new w.WheelEvent("wheel",{deltaY:-400,clientX:100,clientY:100,bubbles:true,cancelable:true}));
check("the mouse wheel zooms in",E.SV.zoom>z0);
E.goPlace("ferment");const f=A.places.find(p=>p.id==="ferment");E.svTap(f.spots.findIndex(s=>s.id==="body"));
check("the body close-up uses the close-up photo",[...doc.querySelectorAll(".svclose")].some(d=>/body-close\.jpg/.test(d.style.backgroundImage)));
check("no page errors",!errs.length);if(errs.length)console.log(errs);
console.log("ok",ok,"bad",bad);process.exit(0);
})();
