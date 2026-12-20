/* The Enquiry, Case 1 demo. Look-around scene: placeholder art and evidence spots.
   Each place is a wide panorama 2400 x 700. Spots use the same units.
   To use a real photo or a photoreal AI image instead of the drawing, set img to its file
   (a wide panorama, ideally about 3.4:1) and move the spot boxes to match. */
(() => {
const W = 2400, H = 700;
const defs = `<defs>
<linearGradient id="steel" x1="0" x2="1"><stop offset="0" stop-color="#6d7377"/><stop offset=".18" stop-color="#c9ced1"/><stop offset=".35" stop-color="#eef1f2"/><stop offset=".55" stop-color="#a7aeb2"/><stop offset=".8" stop-color="#d7dcde"/><stop offset="1" stop-color="#5d6367"/></linearGradient>
<linearGradient id="floorC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8d8a84"/><stop offset="1" stop-color="#5f5c57"/></linearGradient>
<linearGradient id="wallC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8d3c6"/><stop offset="1" stop-color="#bdb6a6"/></linearGradient>
<linearGradient id="wallB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c7c3bb"/><stop offset="1" stop-color="#a9a49a"/></linearGradient>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9cc3e4"/><stop offset="1" stop-color="#e3eef5"/></linearGradient>
<linearGradient id="gravel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a49b8c"/><stop offset="1" stop-color="#7c7365"/></linearGradient>
<linearGradient id="wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a5434"/><stop offset="1" stop-color="#5a3c24"/></linearGradient>
<radialGradient id="lamp" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe8a8" stop-opacity=".75"/><stop offset="1" stop-color="#ffe8a8" stop-opacity="0"/></radialGradient>
<radialGradient id="lees" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#4a1630"/><stop offset=".8" stop-color="#5e1d3c"/><stop offset="1" stop-color="#5e1d3c" stop-opacity="0"/></radialGradient>
<radialGradient id="vig" cx=".5" cy=".45" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></radialGradient>
<pattern id="grit" width="40" height="40" patternUnits="userSpaceOnUse"><circle cx="5" cy="7" r="1" fill="#000" opacity=".12"/><circle cx="23" cy="19" r="1.4" fill="#fff" opacity=".08"/><circle cx="33" cy="34" r="1" fill="#000" opacity=".1"/><circle cx="14" cy="29" r=".8" fill="#000" opacity=".1"/></pattern>
<pattern id="block" width="120" height="50" patternUnits="userSpaceOnUse"><rect width="120" height="50" fill="none" stroke="#000" stroke-opacity=".08"/><path d="M60 25V50M0 25H120" stroke="#000" stroke-opacity=".08"/></pattern>
<pattern id="stones" width="30" height="30" patternUnits="userSpaceOnUse"><circle cx="6" cy="8" r="3" fill="#000" opacity=".12"/><circle cx="20" cy="20" r="4" fill="#fff" opacity=".1"/><circle cx="25" cy="6" r="2" fill="#000" opacity=".15"/></pattern>
</defs>`;
const svg = body => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">${defs}${body}<rect width="${W}" height="${H}" fill="url(#vig)" pointer-events="none"/></svg>`;
const tank = (x, w, n, top = 70, bot = 600) => `<g>
<rect x="${x}" y="${top}" width="${w}" height="${bot - top}" fill="url(#steel)"/>
<ellipse cx="${x + w / 2}" cy="${top}" rx="${w / 2}" ry="14" fill="#dfe3e5" stroke="#7d8488"/>
<rect x="${x}" y="${top + 140}" width="${w}" height="6" fill="#000" opacity=".12"/><rect x="${x}" y="${bot - 160}" width="${w}" height="6" fill="#000" opacity=".12"/>
<rect x="${x + w / 2 - 34}" y="${top + 190}" width="68" height="46" rx="4" fill="#f4f1e8" stroke="#555"/><text x="${x + w / 2}" y="${top + 224}" font-size="34" font-family="Arial" font-weight="700" text-anchor="middle" fill="#222">${n}</text>
<rect x="${x + 12}" y="${bot - 60}" width="${w - 24}" height="8" fill="#8a9094"/>
<rect x="${x + 22}" y="${bot}" width="14" height="40" fill="#777"/><rect x="${x + w - 36}" y="${bot}" width="14" height="40" fill="#777"/>
<circle cx="${x + w / 2}" cy="${bot - 90}" r="16" fill="#9aa0a4" stroke="#555"/><rect x="${x + w / 2 - 4}" y="${bot - 74}" width="8" height="70" fill="#8a9094"/>
</g>`;
const tubeLight = (x) => `<rect x="${x}" y="18" width="220" height="12" rx="6" fill="#fffdf2"/><rect x="${x - 40}" y="30" width="300" height="60" fill="#fffbe0" opacity=".08"/>`;

/* ---------- Ferment room ---------- */
const ferment = svg(`
<rect width="${W}" height="420" fill="url(#wallC)"/><rect width="${W}" height="420" fill="url(#block)"/>
<rect y="0" width="${W}" height="40" fill="#8f8a80"/>
${[300, 800, 1300, 1800, 2200].map(tubeLight).join("")}
<rect y="420" width="${W}" height="280" fill="url(#floorC)"/><rect y="420" width="${W}" height="280" fill="url(#grit)"/>
<path d="M0 420H${W}" stroke="#4d4a45" stroke-width="3"/>
<!-- doorway, body -->
<rect x="20" y="120" width="230" height="330" fill="#3c3d3e"/><rect x="34" y="132" width="202" height="318" fill="#a9a49a"/>
<rect x="44" y="140" width="182" height="300" fill="#8e8a82"/>
<polygon points="250,124 330,104 330,470 250,452" fill="#7d8387" stroke="#4b5053" stroke-width="3"/>
<path d="M60 600 q30 -24 80 -18 l90 4 q24 2 30 14 l-6 16 q-50 10 -110 6 l-70 2 q-20 -2 -14 -24z" fill="#33414f"/>
<path d="M140 582 l40 -40 l16 6 l-34 42z" fill="#33414f"/><path d="M150 610 l52 22 l-8 14 l-56 -20z" fill="#33414f"/>
<circle cx="262" cy="592" r="20" fill="#c89a7a"/><path d="M246 580 q16 -14 34 2 l-4 6 q-14 -8 -28 0z" fill="#5a4636"/>
<circle cx="262" cy="592" r="20" fill="#7a3f44" opacity=".22"/><path d="M262 579 l14 4 l-2 5 l-14 -3z" fill="#4e2340" opacity=".85"/><path d="M265 582 l7 2" stroke="#7a1220" stroke-width="1.6"/>
<path d="M36 598 l26 -8 l6 16 l-28 6z" fill="#2a241e"/><path d="M36 622 l26 -4 l4 14 l-28 4z" fill="#2a241e"/>
<!-- bench, glass -->
<rect x="350" y="380" width="300" height="16" fill="#8a8f92"/><rect x="360" y="396" width="10" height="140" fill="#6f7477"/><rect x="630" y="396" width="10" height="140" fill="#6f7477"/>
<rect x="380" y="352" width="60" height="28" fill="#2c6e8a"/><rect x="455" y="340" width="40" height="40" rx="4" fill="#ddd" stroke="#888"/>
<path d="M560 318 q-16 0 -16 22 q0 22 16 24 q16 -2 16 -24 q0 -22 -16 -22z" fill="#fff" fill-opacity=".35" stroke="#ccc"/><path d="M546 344 q14 6 28 0 q-2 18 -14 20 q-12 -2 -14 -20z" fill="#5a1022"/><rect x="558" y="364" width="4" height="10" fill="#ddd"/><ellipse cx="560" cy="377" rx="12" ry="3" fill="#ddd"/>
<!-- roster on wall -->
<rect x="690" y="170" width="120" height="150" fill="#fbfaf4" stroke="#999"/><rect x="738" y="162" width="24" height="14" fill="#555"/>
${[0,1,2,3,4,5,6].map(i => `<rect x="702" y="${196 + i * 16}" width="${60 + (i * 13) % 36}" height="5" fill="#666"/>`).join("")}<text x="750" y="190" font-size="13" font-family="Arial" font-weight="700" text-anchor="middle" fill="#333">ROSTER</text>
${tank(860, 170, 4)}${tank(1080, 180, 5)}
<!-- tank 6 with platform -->
${tank(1320, 200, 6)}
<rect x="1270" y="350" width="300" height="12" fill="#9ba1a5" stroke="#5f6468"/><rect x="1270" y="362" width="300" height="6" fill="#6b7175"/>
<path d="M1280 350V250M1560 350V250M1280 250H1560M1280 300H1560" stroke="#8d9397" stroke-width="7" fill="none"/>
<path d="M1580 362 L1630 600 M1620 362 L1670 600" stroke="#8d9397" stroke-width="8"/>${[0,1,2,3,4,5].map(i => `<path d="M${1588 + i * 8.5} ${400 + i * 40}h40" stroke="#8d9397" stroke-width="6"/>`).join("")}
<path d="M1538 361 q6 4 3 8 q-6 1 -9 -3z" fill="#6e1414"/>
<!-- tablet on post -->
<rect x="1700" y="330" width="10" height="270" fill="#6f7477"/><rect x="1672" y="300" width="66" height="48" rx="5" fill="#1d1f22"/><rect x="1678" y="306" width="54" height="36" fill="#3d6c8a"/>
<!-- lees and print -->
<ellipse cx="1420" cy="628" rx="140" ry="26" fill="url(#lees)"/>
<path d="M1450 620 q12 -6 22 0 l3 10 q-12 6 -24 2z" fill="#2c0b1b" opacity=".75"/>${[0,1,2,3].map(i=>`<path d="M${1453+i*5} 619v12" stroke="#5e1d3c" stroke-width="1.5"/>`).join("")}
<!-- plunging tool on floor -->
<path d="M1640 668 L1930 640" stroke="#9aa0a4" stroke-width="9" stroke-linecap="round"/><ellipse cx="1940" cy="638" rx="12" ry="34" fill="#b5babd" stroke="#6b7175" stroke-width="3" transform="rotate(-6 1940 638)"/>
${tank(1960, 170, 7)}
<!-- sign, extinguisher, hose, drain -->
<rect x="2170" y="140" width="150" height="100" fill="#f2d21c" stroke="#222" stroke-width="3"/><text x="2245" y="180" font-size="24" font-family="Arial" font-weight="700" text-anchor="middle" fill="#111">DANGER</text><text x="2245" y="214" font-size="18" font-family="Arial" text-anchor="middle" fill="#111">CO2 RISK</text>
<rect x="2200" y="420" width="34" height="80" rx="10" fill="#c22a22"/><rect x="2210" y="404" width="14" height="18" fill="#222"/>
<g fill="none" stroke="#2f6b3a" stroke-width="10"><ellipse cx="2300" cy="640" rx="60" ry="16"/><ellipse cx="2300" cy="632" rx="52" ry="14"/></g>
<rect x="760" y="610" width="90" height="26" fill="#4d4a45"/>${[0,1,2,3,4,5].map(i=>`<path d="M${768+i*14} 612v22" stroke="#2c2a27" stroke-width="3"/>`).join("")}
<rect x="1100" y="640" width="70" height="40" fill="#2f5d8c"/><ellipse cx="1135" cy="640" rx="35" ry="7" fill="#264c74"/>
`);

/* ---------- Corridor ---------- */
const corridor = svg(`
<rect width="${W}" height="440" fill="url(#wallB)"/><rect width="${W}" height="440" fill="url(#block)"/>
<rect y="0" width="${W}" height="34" fill="#8a857b"/>${[200, 900, 1600, 2150].map(tubeLight).join("")}
<rect y="440" width="${W}" height="260" fill="url(#floorC)"/><rect y="440" width="${W}" height="260" fill="url(#grit)"/><path d="M0 440H${W}" stroke="#4d4a45" stroke-width="3"/>
<!-- ferment room door, open, hasp and peg -->
<rect x="240" y="110" width="260" height="350" fill="#3c3d3e"/><rect x="256" y="124" width="228" height="336" fill="#55524c"/>
<rect x="272" y="140" width="196" height="320" fill="#8e8a82"/><rect x="300" y="160" width="80" height="250" fill="url(#steel)" opacity=".7"/>
<path d="M290 440 q40 -8 90 0 l20 14 l-120 4z" fill="#33414f"/>
<polygon points="500,114 600,96 600,480 500,460" fill="#7d8387" stroke="#4b5053" stroke-width="3"/>
<rect x="566" y="270" width="26" height="40" fill="#555"/><rect x="522" y="282" width="30" height="16" fill="#666"/>
<path d="M580 310 q-10 40 6 70" stroke="#777" stroke-width="3" fill="none" stroke-dasharray="4 3"/><rect x="580" y="378" width="8" height="40" fill="#a8adb0"/>
<text x="370" y="96" font-size="22" font-family="Arial" font-weight="700" text-anchor="middle" fill="#333">FERMENT ROOM</text>
<!-- gas panel -->
<rect x="860" y="150" width="280" height="250" rx="6" fill="#e8e6df" stroke="#666" stroke-width="3"/>
<rect x="880" y="170" width="240" height="110" fill="#122a1c"/>
<text x="890" y="196" font-size="15" font-family="Courier New" fill="#8ff0a8">07:50 MUTE EXPIRED</text><text x="890" y="218" font-size="15" font-family="Courier New" fill="#8ff0a8">07:42 FAN ON  MANUAL</text>
<text x="890" y="240" font-size="15" font-family="Courier New" fill="#8ff0a8">CO2 1 0.4%  2 0.6%</text><text x="890" y="262" font-size="15" font-family="Courier New" fill="#8ff0a8">CO2 3 0.5%</text>
<rect x="890" y="300" width="64" height="40" rx="4" fill="#2e8a46"/><text x="922" y="326" font-size="14" font-family="Arial" font-weight="700" text-anchor="middle" fill="#fff">FAN ON</text>
<rect x="968" y="300" width="64" height="40" rx="4" fill="#8a2e2e"/><text x="1000" y="326" font-size="14" font-family="Arial" font-weight="700" text-anchor="middle" fill="#fff">MUTE</text>
<rect x="1046" y="300" width="64" height="40" rx="4" fill="#555"/>${[0,1,2].map(r=>[0,1,2].map(c=>`<rect x="${1052+c*20}" y="${346+r*14}" width="14" height="10" fill="#888"/>`).join("")).join("")}
<circle cx="1120" cy="380" r="10" fill="#d33"/><text x="1000" y="140" font-size="18" font-family="Arial" font-weight="700" text-anchor="middle" fill="#333">GAS SAFETY PANEL</text>
<!-- notice board, first aid, hi-vis -->
<rect x="1330" y="170" width="260" height="170" fill="#b58a5a" stroke="#6d4f2e" stroke-width="6"/>${[0,1,2,3,4].map(i=>`<rect x="${1350+i*46}" y="${190+(i%2)*60}" width="38" height="50" fill="#fbfaf2" transform="rotate(${(i%3)-1} ${1370+i*46} ${215})"/>`).join("")}
<rect x="1680" y="200" width="90" height="70" fill="#1f8a4c"/><path d="M1725 214v42M1704 235h42" stroke="#fff" stroke-width="10"/>
<path d="M1850 170h120" stroke="#555" stroke-width="6"/><path d="M1866 176 l-14 140 h56 l-12 -140z" fill="#e8f22a"/><path d="M1932 176 l-14 140 h56 l-12 -140z" fill="#f28a1a"/>
<!-- exit door, office door -->
<rect x="2040" y="130" width="150" height="320" fill="#5d7a5a" stroke="#333" stroke-width="4"/><rect x="2060" y="150" width="110" height="90" fill="#cfe6f2"/><text x="2115" y="120" font-size="18" font-family="Arial" font-weight="700" text-anchor="middle" fill="#2a6b2a">EXIT TO YARD</text>
<rect x="2250" y="130" width="130" height="320" fill="url(#wood)" stroke="#333" stroke-width="4"/><circle cx="2362" cy="300" r="7" fill="#d8c27a"/><text x="2315" y="120" font-size="18" font-family="Arial" font-weight="700" text-anchor="middle" fill="#333">OFFICE</text>
`);

/* ---------- Office ---------- */
const office = svg(`
<rect width="${W}" height="450" fill="#cbbfa8"/><rect y="450" width="${W}" height="250" fill="#5b4b3d"/><rect y="450" width="${W}" height="250" fill="url(#grit)"/><path d="M0 450H${W}" stroke="#3a2e24" stroke-width="4"/>
<!-- window -->
<rect x="140" y="90" width="420" height="250" fill="#86b3d6" stroke="#eee" stroke-width="14"/><path d="M350 90v250M140 215h420" stroke="#eee" stroke-width="8"/>
${[0,1,2,3,4,5].map(i=>`<path d="M150 ${250+i*15} L550 ${236+i*15}" stroke="#4d7a3a" stroke-width="5"/>`).join("")}<path d="M150 230 q120 -60 400 -20 v20 h-400z" fill="#7aa25a" opacity=".6"/>
<!-- bookshelf -->
<rect x="640" y="80" width="260" height="380" fill="url(#wood)"/>${[0,1,2,3].map(r=>`<rect x="652" y="${100+r*90}" width="236" height="74" fill="#3a2a1c"/>`+[0,1,2,3,4,5,6,7,8].map(b=>`<rect x="${656+b*25}" y="${108+r*90+(b%3)*4}" width="20" height="${62-(b%3)*4}" fill="${["#7a2f45","#2f4a7a","#c8b27a","#3d5a3a","#6d6d6d"][(b+r)%5]}"/>`).join("")).join("")}
<!-- certificates -->
<rect x="980" y="110" width="110" height="80" fill="#f2e7c9" stroke="#8a6a2a" stroke-width="6"/><circle cx="1035" cy="160" r="14" fill="#c9a23a"/>
<!-- framed first vintage photo -->
<rect x="1110" y="96" width="150" height="112" fill="#2a2018" stroke="#1a140e" stroke-width="4"/><rect x="1120" y="106" width="130" height="78" fill="#9fb4a0"/><path d="M1120 160 q40 -26 130 -10 v34 h-130z" fill="#6f8f56"/>${[0,1,2,3].map(i=>`<circle cx="${1140+i*28}" cy="146" r="8" fill="#e9d2b0"/><rect x="${1133+i*28}" y="154" width="14" height="24" fill="${["#3a4a6a","#7a2f45","#5a5a5a","#3d5a3a"][i]}"/>`).join("")}<rect x="1150" y="190" width="70" height="10" fill="#c8a24a"/>
<!-- desk diary -->
<rect x="1440" y="356" width="70" height="22" rx="2" fill="#5a1a26" transform="rotate(-3 1475 367)"/><rect x="1444" y="358" width="62" height="3" fill="#c8a24a" transform="rotate(-3 1475 367)"/>
<!-- desk -->
<ellipse cx="1360" cy="250" rx="180" ry="130" fill="url(#lamp)"/>
<rect x="1000" y="380" width="760" height="26" fill="#6b4a2e"/><rect x="1010" y="406" width="250" height="210" fill="#5a3c24"/><rect x="1500" y="406" width="250" height="210" fill="#5a3c24"/>
${[0,1,2].map(i=>`<rect x="1020" y="${416+i*66}" width="230" height="56" fill="#6b4a2e" stroke="#3a2818"/><rect x="1120" y="${440+i*66}" width="30" height="8" fill="#c8b27a"/>`).join("")}
<rect x="1510" y="416" width="230" height="56" fill="#6b4a2e" stroke="#3a2818"/><rect x="1510" y="${416+10}" width="230" height="56" fill="#3a2818"/><rect x="1510" y="432" width="230" height="56" fill="#6b4a2e" stroke="#3a2818"/><rect x="1590" y="438" width="70" height="16" fill="#f4f0e2"/><text x="1625" y="450" font-size="9" font-family="Arial" text-anchor="middle" fill="#333">EVENTS DEPOSITS</text>
${[1,2].map(i=>`<rect x="1510" y="${432+i*62}" width="230" height="52" fill="#6b4a2e" stroke="#3a2818"/><rect x="1610" y="${452+i*62}" width="30" height="8" fill="#c8b27a"/>`).join("")}
<!-- monitor with sticky note, lamp, phone on charger, papers -->
<rect x="1180" y="230" width="230" height="140" rx="6" fill="#1b1c1e"/><rect x="1190" y="240" width="210" height="116" fill="#2a3440"/><rect x="1280" y="370" width="30" height="12" fill="#333"/>
<rect x="1392" y="236" width="40" height="38" fill="#f6e86a" transform="rotate(6 1412 255)"/><path d="M1397 248h28M1397 256h22M1397 264h26" stroke="#555" stroke-width="2" transform="rotate(6 1412 255)"/>
<path d="M1480 378 l20 -110 l-40 -40" stroke="#333" stroke-width="7" fill="none"/><path d="M1430 220 l60 -20 l14 40 z" fill="#2f4a3a"/><circle cx="1466" cy="240" r="9" fill="#fff3c0"/>
<rect x="1620" y="352" width="26" height="40" rx="5" fill="#111"/><path d="M1633 392 q10 20 60 14" stroke="#eee" stroke-width="3" fill="none"/><rect x="1626" y="358" width="14" height="26" fill="#2b5c80"/>
<rect x="1060" y="360" width="90" height="20" fill="#f6f3ea" transform="rotate(-4 1105 370)"/><rect x="1066" y="354" width="90" height="20" fill="#fdfcf6" transform="rotate(3 1111 364)"/>
<!-- chair, filing cabinet, wine posters -->
<path d="M1300 500 h150 v-40 q0 -30 -30 -30 h-90 q-30 0 -30 30z" fill="#222"/><rect x="1365" y="500" width="14" height="80" fill="#333"/><path d="M1300 600 h150" stroke="#333" stroke-width="10"/>
<rect x="1880" y="210" width="170" height="260" fill="#7f8589" stroke="#4d5255" stroke-width="3"/>${[0,1,2].map(i=>`<rect x="1892" y="${224+i*82}" width="146" height="70" fill="#9aa0a4" stroke="#4d5255"/><rect x="1945" y="${250+i*82}" width="40" height="10" fill="#4d5255"/>`).join("")}
<rect x="2130" y="100" width="180" height="240" fill="#3a1424"/><text x="2220" y="180" font-size="26" font-family="Georgia" text-anchor="middle" fill="#e8d6a8">KALE</text><text x="2220" y="214" font-size="16" font-family="Georgia" text-anchor="middle" fill="#e8d6a8">ESTATE</text><path d="M2220 240 q-30 40 0 70 q30 -30 0 -70z" fill="#7a2f45"/>
`);

/* ---------- Grounds ---------- */
const grounds = svg(`
<rect width="${W}" height="360" fill="url(#sky)"/>
<path d="M0 300 q300 -140 700 -60 q400 80 800 -40 q500 -120 900 40 V380 H0z" fill="#8fa77a"/><path d="M0 340 q500 -60 1100 -10 q700 50 1300 -20 V400 H0z" fill="#6f8f56"/>
${[0,1,2,3,4,5,6,7].map(i=>`<path d="M${1400+i*20} 360 L${-200+i*260} 520" stroke="#3f5f2a" stroke-width="6" opacity=".7"/>`).join("")}
<rect y="400" width="${W}" height="300" fill="url(#gravel)"/><rect y="400" width="${W}" height="300" fill="url(#stones)"/>
<!-- winery building -->
<rect x="120" y="190" width="560" height="230" fill="#d9d4c8"/><polygon points="100,195 400,110 700,195" fill="#6b6f72"/><rect x="330" y="290" width="120" height="130" fill="#55524c"/><text x="390" y="250" font-size="28" font-family="Georgia" text-anchor="middle" fill="#4a3a2a">WINERY</text>
<!-- bond shed with open door and stacks -->
<rect x="860" y="210" width="400" height="210" fill="#a8adb0"/><polygon points="840,215 1060,150 1280,215" fill="#8a9094"/>${[0,1,2,3,4,5,6,7,8,9].map(i=>`<path d="M${870+i*40} 215v205" stroke="#90969a" stroke-width="3"/>`).join("")}
<rect x="960" y="270" width="200" height="150" fill="#2a2622"/>
${[0,1,2,3].map(c=>[0,1,2,3,4].map(r=> (c===2 && (r===2||r===3)) ? "" : `<rect x="${972+c*46}" y="${392-r*24}" width="42" height="22" fill="#b48a5a" stroke="#6d4f2e"/>`).join("")).join("")}
<text x="1060" y="200" font-size="22" font-family="Arial" font-weight="700" text-anchor="middle" fill="#333">BOND STORE</text>
<!-- cellar door, bins -->
<rect x="1390" y="220" width="400" height="200" fill="#efe8d8"/><polygon points="1370,225 1590,160 1810,225" fill="#7a2f45"/><rect x="1430" y="300" width="90" height="120" fill="#6b4a2e"/><rect x="1560" y="270" width="190" height="70" fill="#a9c9dc"/><text x="1590" y="205" font-size="20" font-family="Georgia" text-anchor="middle" fill="#fff">CELLAR DOOR</text>
${[0,1,2].map(i=>`<rect x="${1820+i*58}" y="340" width="50" height="80" rx="4" fill="${["#3d7a3a","#c9a21a","#555"][i]}"/><path d="M${1818+i*58} 340 q27 -24 54 0" fill="#333"/><rect x="${1826+i*58}" y="326" width="36" height="16" fill="#222" opacity=".6"/>`).join("")}
<!-- Martin's house on the hill -->
<rect x="2040" y="200" width="220" height="110" fill="#f4f1ea"/><polygon points="2020,205 2150,140 2280,205" fill="#4d5a66"/><rect x="2090" y="230" width="44" height="40" fill="#a9c9dc"/><rect x="2170" y="240" width="40" height="70" fill="#6b4a2e"/>
<path d="M2150 310 q60 60 -30 100" stroke="#bfb6a5" stroke-width="18" fill="none"/>
<!-- parked vehicles -->
<g><rect x="1500" y="520" width="240" height="70" rx="18" fill="#d8dcdf"/><rect x="1550" y="480" width="130" height="50" rx="12" fill="#b9c4cc"/><circle cx="1550" cy="595" r="24" fill="#222"/><circle cx="1690" cy="595" r="24" fill="#222"/></g>
<g><path d="M700 560 l70 -10 l40 30 h-110z" fill="#222"/><circle cx="700" cy="600" r="22" fill="#222" stroke="#666" stroke-width="5"/><circle cx="810" cy="600" r="22" fill="#222" stroke="#666" stroke-width="5"/><path d="M700 600 l60 -40 l50 40" stroke="#b33" stroke-width="8" fill="none"/></g>
<path d="M1200 640 q60 -10 120 0" stroke="#000" stroke-opacity=".15" stroke-width="6" fill="none"/>
`);

window.SCENEART = {
  // The scene photos are 4:1 panoramas (2400 x 600 in these units); the drawn art above stretches to fit if a photo is missing.
  W, H: 600,
  places: [
    { id: "ferment", n: "Ferment room", img: "", art: ferment, spots: [
      { dud: "Tank 4. Lid down, sealed. Nothing out of place.", r: [1010, 160, 140, 240] },
      { dud: "Tank 5. Lid down, sealed. Nothing out of place.", r: [1160, 140, 180, 280] },
      { dud: "Tank 7. Lid down, sealed. Nothing out of place.", r: [1680, 100, 280, 370] },
      { dud: "A warning sign about carbon dioxide in the room.", r: [2160, 95, 110, 135] },
      { dud: "Fire extinguisher, still sealed.", r: [2215, 285, 80, 170] },
      { dud: "A hose coiled neatly on the floor. Dry.", r: [1945, 340, 230, 230] },
      { dud: "Floor drain. Clean.", r: [110, 475, 150, 115] },
      { dud: "Bench with a sample kit and a lab scale.", r: [355, 250, 320, 160] },
      { id: "body", r: [365, 445, 515, 140] }, { id: "glass", r: [675, 255, 60, 70] }, { id: "roster", r: [630, 160, 100, 85] },
      { id: "platform", r: [1290, 15, 160, 115] }, { id: "tablet", r: [1540, 195, 80, 70] }, { id: "lees", r: [1265, 475, 215, 115] },
      { id: "tool", r: [1480, 455, 365, 130] }
    ]},
    { id: "corridor", n: "Corridor", img: "", art: corridor, spots: [
      { id: "door", r: [150, 115, 310, 430] }, { id: "panel", r: [910, 150, 130, 150] },
      { go: "office", r: [1995, 140, 125, 340] }, { go: "grounds", r: [2190, 130, 160, 335] },
      { dud: "Notice board: the vintage schedule and a staff barbecue flyer.", r: [1135, 158, 260, 180] },
      { dud: "First aid kit. Sealed.", r: [1470, 195, 95, 80] },
      { dud: "Hi-vis vests on hooks.", r: [1675, 185, 300, 215] }
    ]},
    { id: "office", n: "Martin's office", img: "", art: office, spots: [
      { dud: "Wine books and old trade magazines.", r: [400, 0, 270, 580] },
      { dud: "Filing cabinet with staff and compliance folders. Nothing out of place.", r: [1985, 120, 285, 470] },
      { dud: "A wine show certificate for the 2019 Reserve Syrah.", r: [730, 75, 108, 136] },
      { dud: "Invoices for barrels and bottling. All dated before Friday.", r: [1285, 280, 240, 80] },
      { dud: "The vineyard in morning light.", r: [35, 25, 340, 375] },
      { dud: "The left drawers hold stationery and spare keys.", r: [1275, 350, 115, 200] },
      { id: "office", r: [1575, 160, 190, 170] }, { id: "office", r: [1290, 115, 205, 105] }, { id: "office", r: [1540, 435, 275, 160] },
      { id: "office", r: [1792, 188, 108, 165] }, { id: "office", r: [1670, 280, 52, 45] },
      { id: "diary", r: [1605, 338, 170, 70] }, { id: "mphone", r: [1778, 370, 88, 58] }, { id: "vphoto", r: [880, 48, 240, 198] }
    ]},
    { id: "grounds", n: "Grounds", img: "", art: grounds, spots: [
      { dud: "Rows of vines. Nobody has been through them since Thursday.", r: [0, 260, 580, 230] },
      { dud: "The fire crew's truck and an ambulance, parked by the cellar door.", r: [1485, 265, 200, 100] },
      { id: "shed", r: [855, 158, 415, 255] }, { id: "cellar", r: [1245, 215, 430, 140] }, { id: "house", r: [1915, 165, 390, 155] },
      { id: "carpark", r: [1725, 295, 390, 105] },
      { go: "corridor", r: [620, 270, 90, 105] },
      { dud: "Jordy's motorbike, parked where he left it this morning.", r: [805, 320, 160, 125] },
      { id: "cellar", r: [1415, 285, 80, 75] },
      { id: "yardcam", r: [1255, 230, 52, 44] }
    ]}
  ],
  open: "grounds"
};
})();
