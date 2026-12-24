// Talking faces: the five people with HeyGen video have a clip for every recorded line, and the rest keep their photo.
const fs=require("fs"),path=require("path");
const {list}=require("../tools/build-photo-manifest");
const root=path.join(__dirname,"..","public");
const L=list();let ok=0,bad=0;const check=(n,c)=>{if(c){ok++;console.log(" ok  ",n)}else{bad++;console.log(" FAIL",n)}};
const FACE=["tess","nadia","owen","jordy","callum"];
const NO_VIDEO=["ben","grant","wade","hine","priya","leigh"];
// Tess lines voiced on 21 Dec whose faces wait for more HeyGen credits (the game only plays them as fill-ins once filmed).
const AWAIT_FACE={tess:["T_F_JOB_REL","T_SIL_DAY","T_SIL_DOG","T_SIL_HOME","T_SIL_JOB","T_SIL_LEFTM","T_SIL_REL","T_SIL_SHOUT","T_SIL_TIDY","T_SIL_WORK","T_ST_DAY","T_ST_DAY_2","T_ST_JOB","T_ST_ME","T_ST_OFF_1","T_ST_OFF_2","T_ST_OFF_3","T_ST_THANKS","T_ST_WHY","T_ST_WORK","T_TAN_BACK_1","T_TAN_BACK_2","T_TAN_WED","T_ST_TEA_YES","T_ST_TEA_NO","T_ST_GOON","T_F_SHOUT_WHAT","T_F_AFTER_MOOD","T_F_SPEECH","T_F_HOME_CALLUM","T_F_LASTWORK_WHAT","T_F_LASTWORK_HOW","T_F_WORK_TEAM","T_F_ME_CALLUM","T_F_ME_DOG","T_F_DAY_TEXT","T_F_WED_WHAT","T_F_WHY_THERE","T_F_CAMS_WHO","T_F_CAMS_WHEN","T_RAM_1","T_RAM_2","T_RAM_3","T_RAM_4","T_RAM_5","T_RAM_6","T_FR_FRIDAY","T_FR_BBQ","T_FR_MARTIN","T_FR_JOB","T_FR_SAT","T_PF_SAT","T_PF_DAYS","T_PF_HOME","T_PF_CAR","T_PF_CODE","T_PF_SIGNIN","T_PF_FRISTART","T_PF_PANEL","T_PF_LATE","T_PF_KIDS","T_PF_DRINK","T_PF_PARK","T_PF_AGE","T_PHONE_YES","T_PHONE_RESET","T_PHONE_IMEI","T_ABOUT_HINE","T_ABOUT_JORDY","T_ABOUT_LEIGH","T_ABOUT_NADIA","T_ABOUT_OWEN","T_ABOUT_PRIYA","T_DENY","T_HOW_DIED","T_PF_AFFAIR","T_PF_BBQ_START","T_PF_CONTACT","T_PF_CONTACT_GIVE","T_PF_FERM","T_PF_FERM_ABOUT","T_PF_GUESTLIST","T_PF_INCHARGE","T_PF_LASTSAW","T_PF_LIGHT","T_PF_MARTIN_MOOD","T_PF_NEWNUM","T_PF_OWN_MONEY","T_PF_PANEL_ASK","T_PF_PANEL_WHO","T_PF_SALE_WHO","T_PF_SIGNED_IN","T_PF_SIGNOUT","T_PF_WHO_BBQ","T_PHONE_CONSENT_OK","T_PHONE_SIGN","T_PHONE_TAKE_NO","T_PHONE_TAKE_YES","T_PHONE_WITHDRAW","T_ST_CONDOL","T_ST_OTHERQ","T_TEXT_MARTIN","T_WHO_ISSUES","T_F_MONEY_WHO","T_F_NEWPH_GOT","T_F_NEWPH_REPORT","T_F_NEWPH_WHEN","T_F_NEWPH_WHERE","T_F_NOHELP","T_F_RANG_CALLUM","T_F_RANG_DOGLIE","T_PHONE_SIM","T_DOG_WHY","T_NOHELP_DENY","T_PF_ORDER"]};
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
