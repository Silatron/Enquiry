// Stock answers: every stock clip maps to a family, and the same stock line doesn't come back within 6 picks.
const {JSDOM}=require("jsdom");const fs=require("fs");const path=(require("path").join(__dirname,"..","public")+"/");
const html=fs.readFileSync(path+"index.html","utf8").replace(/<script src="(\w+\.js)"><\/script>/g,(m,f)=>"<script>"+fs.readFileSync(path+f,"utf8")+"</script>").replace(/<link[^>]+>/g,"");
const errs=[];const dom=new JSDOM(html,{runScripts:"dangerously",pretendToBeVisual:true,url:"https://example.test/",beforeParse(w){w.onerror=(m)=>errs.push(String(m));}});
const E=dom.window.__enquiry;const D=dom.window.CASE_DATA;let ok=0,bad=0;const check=(n,c)=>{if(c){ok++;console.log(" ok  ",n)}else{bad++;console.log(" FAIL",n)}};
E.sample={json:async()=>({})};E.openEnquiry();
for(const k of Object.keys(D.clips)){
  const stock=D.clips[k].filter(c=>["dunno","notsure","norem","told"].includes(E.family(c.id)));
  check(k+": has stock lines",stock.length>0);
  check(k+": no two stock clips share the same words",new Set(stock.map(c=>c.line.replace(/\([^)]*\)\s*/g,"").toLowerCase())).size===stock.length);
  E.startIV(k,"");
  for(const fam of ["dunno","notsure","norem"]){
    const n=stock.filter(c=>E.family(c.id)===fam).length;const seen=[];
    for(let i=0;i<40;i++)seen.push(E.pickStock(k,fam));
    let rep=false;const win=Math.min(n,6);
    for(let i=0;i<seen.length;i++)for(let j=Math.max(0,i-win+1);j<i;j++)if(seen[i]===seen[j])rep=true;
    check(k+" "+fam+" ("+n+" lines): no repeat inside "+win+" picks",!rep);
  }
}
const blur=[];for(const k of Object.keys(D.clips))D.clips[k].forEach(c=>{if(/blur/i.test(c.line)&&E.family(c.id)==="norem")blur.push(k)});
check("blur lines only for Tess, Jordy, Hine or Leigh",blur.every(k=>["tess","jordy","hine","leigh"].includes(k)));
console.log("errors",errs);console.log("ok",ok,"bad",bad);process.exit(0);
