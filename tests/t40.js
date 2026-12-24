// Talking faces: the five people with HeyGen video have a clip for every recorded line, and the rest keep their photo.
const fs=require("fs"),path=require("path");
const {list}=require("../tools/build-photo-manifest");
const root=path.join(__dirname,"..","public");
const L=list();let ok=0,bad=0;const check=(n,c)=>{if(c){ok++;console.log(" ok  ",n)}else{bad++;console.log(" FAIL",n)}};
const FACE=["tess","nadia","owen","jordy","callum"];
const NO_VIDEO=["ben","grant","wade","hine","priya","leigh"];
// Tess lines voiced on 21 Dec whose faces wait for more HeyGen credits (the game only plays them as fill-ins once filmed).
const AWAIT_FACE={tess:[]};
const NO_VOICE={tess:["T_IDLE_1","T_IDLE_2"]};
const lineIds=who=>fs.readdirSync(path.join(root,"clips",who)).filter(n=>/\.mp3$/i.test(n)).map(n=>n.replace(/\.mp3$/i,"")).sort();
for(const who of FACE){
  const ids=lineIds(who),vids=(L.clips||{})[who]||{};
  const wait=AWAIT_FACE[who]||[],quiet=NO_VOICE[who]||[];
  const missing=ids.filter(id=>!wait.includes(id)&&!(vids[id]&&vids[id].v));
  check(who+": a face video for each of its "+ids.length+" lines"+(missing.length?" (missing "+missing.slice(0,5).join(", ")+")":""),missing.length===0);
  const mp4=Object.values(vids).filter(c=>c.v).length;
  check(who+": "+mp4+" face videos listed, all files on disk",mp4===ids.length-ids.filter(i=>wait.includes(i)&&!(vids[i]&&vids[i].v)).length+quiet.filter(i=>vids[i]&&vids[i].v).length&&Object.values(vids).filter(c=>c.v).every(c=>fs.existsSync(path.join(root,decodeURIComponent(c.v)))));
  check(who+": still has its photo",!!(L.people||{})[who]);
}
const T=(L.clips||{}).tess||{};
check("Tess's five sample lines each have a face video",["T_GREET","T_BBQ","T_MARTIN","T_L3","T_L4"].every(id=>T[id]&&T[id].v));
for(const who of NO_VIDEO){
  const vids=(L.clips||{})[who]||{};
  check(who+": no face video yet, so the photo stays",!Object.values(vids).some(c=>c.v));
  check(who+": still has its photo",!!(L.people||{})[who]);
}
console.log("ok",ok,"bad",bad);process.exit(bad?1:0);
