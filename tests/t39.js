// Recorded clips: a talking-face video or voice file dropped into public/clips plays for its line; CCTV frames show their footage.
const {JSDOM}=require("jsdom");const fs=require("fs");const path=(require("path").join(__dirname,"..","public")+"/");
const PF={scene:{},detective:{},people:{tess:"photos/people/tess.jpg"},evidence:{"servo-fri2212-video":"photos/evidence/servo-fri2212.mp4"},clips:{tess:{T_GREET:{v:"clips/tess/T_GREET.mp4"},T_BBQ:{a:"clips/tess/T_BBQ.mp3"}},radio:{RADIO_01:{a:"clips/radio/RADIO_01.mp3"}}}};
const html=fs.readFileSync(path+"index.html","utf8").replace(/<script src="(\w+\.js)"><\/script>/g,(m,f)=>"<script>"+fs.readFileSync(path+f,"utf8")+"</script>").replace(/<link[^>]+>/g,"").replace('<script src="photos/manifest.js"></script>',"<script>window.PHOTO_FILES="+JSON.stringify(PF)+";</script>");
const errs=[],played=[];
const dom=new JSDOM(html,{runScripts:"dangerously",pretendToBeVisual:true,url:"https://example.test/",beforeParse(w){w.onerror=(m)=>errs.push(String(m));w.HTMLMediaElement.prototype.play=function(){played.push(this.src);return Promise.resolve();};w.HTMLMediaElement.prototype.pause=function(){};}});
const w=dom.window,doc=w.document,E=w.__enquiry;let ok=0,bad=0;const check=(n,c)=>{if(c){ok++;console.log(" ok  ",n)}else{bad++;console.log(" FAIL",n)}};
const pk=(id)=>({rapport_delta:0,set_id:id,adopted:null,flags:[],coach:"c"});let picks=[];
E.sample={json:async(p)=>{if(p.startsWith("You tag"))return {tag:"OPEN_TEDS",topic:"night"};return picks.shift()||pk("NONE");}};
(async()=>{
await new Promise(r=>setTimeout(r,5400)); // the voice list fills once the page has waited for Claude
check("a 'recorded' voice option appears once clips exist",[...doc.getElementById("voice").options].some(o=>o.value==="clips")&&doc.getElementById("voice").value==="clips");
E.openEnquiry();E.startIV("tess","");
const box=doc.getElementById("faceBox");let v=[...box.querySelectorAll("video.clip")].find(x=>/T_GREET/.test(x.src));
check("Tess's greeting plays her video",!!v&&/clips\/tess\/T_GREET\.mp4$/.test(v.src)&&played.some(s=>/T_GREET\.mp4$/.test(s)));
await new Promise(r=>setTimeout(r,20)); // let photos.js swap the drawing for the photo
const face=doc.getElementById("face");
check("the face is one stage, not a separate photo that swaps out",face&&face.classList.contains("stage")&&box.children.length===1&&!box.querySelector("svg"));
v.dispatchEvent(new w.Event("playing"));await new Promise(r=>setTimeout(r,90));
check("the video fades in only once it is really playing",v.classList.contains("shown"));
check("talking state is on while it plays",(v.dispatchEvent(new w.Event("play")),face.classList.contains("talking")));
v.dispatchEvent(new w.Event("ended"));
check("when it ends the video holds its last frame",box.querySelector("video.held")===v&&v.classList.contains("shown"));
picks=[pk("T_BBQ")];await E.ask("Tell me about the barbecue");await new Promise(r=>setTimeout(r,50));
check("a voice-only clip plays as audio over her held frame",played.some(s=>/T_BBQ\.mp3$/.test(s))&&box.querySelectorAll("video.shown").length===1&&v.classList.contains("shown"));
picks=[pk("T_MARTIN")];const before=played.length;await E.ask("What was Martin like?");await new Promise(r=>setTimeout(r,50));
check("a line with no file plays nothing recorded",played.length===before);
doc.getElementById("voice").value="off";picks=[pk("T_BBQ")];const b2=played.length;await E.ask("And the barbecue again?");await new Promise(r=>setTimeout(r,50));
check("voice off plays no clip",played.length===b2);
E.S.job={id:"CCTV_SERVO"};E.startJob();
const vids=[...doc.querySelectorAll("video.cctv-vid")];
check("the 22:12 frame shows its footage",vids.length===1&&/servo-fri2212\.mp4$/.test(vids[0].src));
check("no page errors",!errs.length);if(errs.length)console.log(errs);
console.log("ok",ok,"bad",bad);process.exit(0);
})();
