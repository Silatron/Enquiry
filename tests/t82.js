// Requests a real detective would make get a sensible answer: Martin's own ute, his house, his clothes, the seized gumboots.
const {JSDOM}=require("jsdom");const fs=require("fs");const path=(require("path").join(__dirname,"..","public")+"/");
const html=fs.readFileSync(path+"index.html","utf8").replace(/<script src="(\w+\.js)"><\/script>/g,(m,f)=>"<script>"+fs.readFileSync(path+f,"utf8")+"</script>").replace(/<link[^>]+>/g,"");
const errs=[];const dom=new JSDOM(html,{runScripts:"dangerously",pretendToBeVisual:true,url:"https://example.test/",beforeParse(w){w.onerror=(m)=>errs.push(String(m));}});
const E=dom.window.__enquiry,S=E.S;let ok=0,bad=0;const check=(n,c)=>{if(c){ok++;console.log(" ok  ",n)}else{bad++;console.log(" FAIL",n)}};
const m=(t,a)=>E.localMatch(t,a)||{};
check("Martin's ute is not Nadia's car",!(m("vehicle","Martin's ute").ids||[]).includes("NCAR")&&/morning briefing/.test(m("vehicle","Martin's ute").redirect));
check("a white ute with no owner asks whose",/Whose ute/.test(m("vehicle","the white ute").vague||""));
check("Nadia's ute still works",(m("vehicle","Nadia's white ute").ids||[]).includes("NCAR"));
check("Martin's house is part of the scene",/no warrant is needed/.test(m("search","Martin's house").redirect||""));
check("Tess's home still needs a warrant",(m("search","Tess Haddon's home").ids||[]).includes("THOME"));
check("Martin's clothes go with the post-mortem",/post-mortem/.test(m("lab","Martin's clothing for fibres").redirect||""));
check("boots not seized: seize first",/Seize it first/.test(m("lab","the gumboots").redirect||""));
E.carSt("THOME").seized.push("gumboots");
check("seized gumboots can go to the lab",(m("lab","compare the gumboots with the print").ids||[]).includes("LBOOT"));
S.pinned.push("PRINT","LBOOT");check("the lab result counts as linking her to the act",E.grade({finding:"tess",att:{inside:["PRINT","LBOOT"]},weak:"",summary:""}).st.inside.full);
check("no page errors",!errs.length);
console.log("ok",ok,"bad",bad);setTimeout(()=>process.exit(0),10);
