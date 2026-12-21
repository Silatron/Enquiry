const {JSDOM}=require("jsdom");const fs=require("fs");const path=(require("path").join(__dirname,"..","public")+"/");
const html=fs.readFileSync(path+"index.html","utf8").replace(/<script src="(\w+\.js)"><\/script>/g,(m,f)=>"<script>"+fs.readFileSync(path+f,"utf8")+"</script>").replace(/<link[^>]+>/g,"");
const dom=new JSDOM(html,{runScripts:"dangerously",pretendToBeVisual:true,url:"https://example.test/"});
const w=dom.window,doc=w.document,E=w.__enquiry;const D=w.CASE_DATA;
E.openEnquiry();E.startIV("jordy","");setTimeout(()=>{
const vs=doc.getElementById("voice");const op=doc.createElement("option");op.value="phone";vs.append(op);vs.value="phone";
const id=Object.keys(D.ext).find(k=>k.startsWith("J_"));
E.talking(true);E.startSilence(id,"short line",true);
setTimeout(()=>{const s1=doc.getElementById("silence").hidden;E.talking(false);
 setTimeout(()=>{const s2=doc.getElementById("silence").hidden;console.log("voice",vs.value,"| still talking at 6s, silence hidden:",s1,"| 3s after voice ends, hidden:",s2, s1&&!s2?"PASS":"FAIL");process.exit(0)},4800)},6000);},6000);
