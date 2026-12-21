// Measures how often the offline (on-the-phone, no server) matcher picks an acceptable line for Tess.
// Usage: node tools/eval/match-eval.js   (needs jsdom from the dev dependencies)
const {JSDOM}=require("jsdom");const fs=require("fs");const path=require("path");
const pub=path.join(__dirname,"..","..","public")+"/";
const html=fs.readFileSync(pub+"index.html","utf8").replace(/<script src="([\w\/.-]+\.js)"><\/script>/g,(m,f)=>f==="claude-shim.js"?"<script>"+fs.readFileSync(pub+"offline.js","utf8")+"</script>":f==="photos/manifest.js"?"<script>window.PHOTO_FILES={scene:{},people:{},detective:{},evidence:{},clips:{}}</script>":"<script>"+fs.readFileSync(pub+f,"utf8")+"</script>").replace(/<link[^>]+>/g,"");
const file=process.argv[2]||"tess-questions.json";const set=JSON.parse(fs.readFileSync(path.join(__dirname,file),"utf8"));
const dom=new JSDOM(html,{runScripts:"dangerously",pretendToBeVisual:true,url:"https://example.test/"});
const w=dom.window,E=w.__enquiry;
(async()=>{
  await new Promise(r=>setTimeout(r,300));
  E.openEnquiry();E.startIV("tess","");
  const P=E.S.P.tess;
  // the follow-up lines unlock once she has said the main line they follow
  for(const id of ["T_MARTIN","T_BBQ","T_L1","T_AFTER"]){P.hist.push({t:"a",x:"",k:id});}
  const fam=id=>E.family(id)||id;
  let hit=0;const miss=[];
  for(const [q,ok] of set){
    const r=w.claude._pick(E.pickerPrompt("tess",q,null,[],null));
    const id=r&&r.set_id;const good=ok.includes(id)||(id&&E.family(id)&&ok.some(o=>E.family(o)===E.family(id)));
    if(good)hit++;else miss.push([q,id,ok[0]]);
  }
  console.log(file+`: offline matching: ${hit} of ${set.length} right (${Math.round(100*hit/set.length)}%)`);
  for(const m of miss)console.log("  miss:",m[0],"->",m[1],"(wanted",m[2]+")");
  process.exit(0);
})();
