const fs=require("fs");global.window={};
for(const f of ["data","followups"])eval(fs.readFileSync((require("path").join(__dirname,"..","public")+"/")+f+".js","utf8"));
const D=Object.values(window).find(v=>v&&v.clips&&v.briefs);const F=window.FOLLOW;
const old=fs.readFileSync(process.argv[2],"utf8");
const sub={};let m;const re=/^## (.+)\n\n(_.+_)$/gm;while((m=re.exec(old)))sub[m[1]]=m[2];
const head=old.split("\n## ")[0];
const NAMES={tess:"Tess Haddon",nadia:"Nadia Kerr",owen:"Owen Lisle",jordy:"Jordy Mason",callum:"Callum Haddon",hine:"Hine Walker",priya:"Priya Nair",leigh:"Leigh Morgan",wade:"Wade Corrigan",grant:"Grant Whitfield",ben:"Ben Arlo"};
const SUBNEW={wade:"_Pest controller with the night shooting permit on the farm behind the estate, 47. Opens up from the council permit check._",grant:"_The buyer, Te Awa Wine Group, 49, on a video call from Auckland. Opens up from Martin's phone._",ben:"_Owner and winemaker, Arlo Wines, 51. Nadia's companion at The Oak Room. Opens up from the bar cameras or Nadia's second account._"};
let out=head.replace(/\n+$/,"")+"\n\n";
for(const k of Object.keys(NAMES)){const n=NAMES[k];out+="## "+n+"\n\n"+(sub[n]||SUBNEW[k])+"\n\n### Main lines\n\n";
 for(const l of D.clips[k])out+="**"+l.id+"** ("+l.mood+")  \n"+l.line+"  \n_When: "+l.when+"_\n\n";
 if(F[k]){out+="### Follow-up lines, by topic\n\n";for(const tp of F[k]){out+="#### "+tp.n+"\n\n";for(const p of tp.pts){out+="Statement: \""+p.t+"\"\n\n";for(const [id,mood,what,line] of p.q)out+="**"+id+"** ("+mood+"), answers "+what+"  \n"+line+"\n\n";}}}}
process.stdout.write(out.replace(/\n+$/,"\n"));
