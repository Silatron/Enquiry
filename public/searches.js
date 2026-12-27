/* The Enquiry, Case 1: vehicles the player searches by hand.
   Each car is a set of places to open (glove box, console, under the seats, the boot...).
   Some places only show once you do something in another (lift the boot floor, slide a seat forward).
   Most of what's inside is ordinary clutter. Evidence is only where it really is, and only counts
   once the player photographs it where it lies and seizes it.
   Pictures: public/photos/search/<car>-<place>.jpg (for example tcar-boot.jpg). Without one, a drawing shows.
   Item fields: n name, x what you see, code a board item it becomes when seized (in case.js DOCS),
   read a document the player can open and read, noise true for clutter. */
window.SEARCHES = (() => {
const car = (o) => o;
const CARS = {
  TCAR: car({
    n: "Tess Haddon's red hatchback", short: "Tess's hatchback", owner: "tess", shape: "hatch", colour: "#b3261e", mins: 60,
    cutSound: "siren",
    cut: "Ashby's main street, mid-morning. A patrol car pulls Tess Haddon's red hatchback over to the kerb. A tow truck takes it to the police vehicle bay.",
    intro: "Tess Haddon's red hatchback is in the police vehicle bay under the duty boss's authority. The scene examiner is with you with a camera and exhibit bags. Search it however you like. Photograph anything where it lies before you seize it.",
    finish: "TCAR", need: ["TLEDGER", "TLEES"],
    places: [
      { id: "outside", n: "Outside", zone: "outside", x: "A small red hatchback, about ten years old. Pale clay dust along the sills and inside the wheel arches. The tyres are worn but legal. Nothing on the paintwork.",
        acts: [["Switch the headlights on", "lights"]], items: [
          { id: "clay", n: "Clay dust on the sills", x: "Fine pale clay, the kind on every unsealed road in the valley. Half the cars in Ashby carry it.", noise: true }
        ] },
      { id: "lights", n: "Headlights, switched on", under: "outside", x: "The scene examiner switches the lights on. The right headlight comes on. The left one stays dark.",
        items: [
          { id: "bulb", n: "Left headlight", x: "The left headlight bulb is dead. Through the glass, its filament is broken and the inside of the bulb is blackened.", code: "TBULB" }
        ] },
      { id: "front", n: "Front seats", zone: "front", x: "Cloth seats. A grey cardigan on the passenger seat. Sunglasses on the dash.",
        acts: [["Look in the driver's footwell", "dwell"], ["Look under the driver's seat", "udrv"], ["Look under the passenger seat", "upass"], ["Check the door pockets", "pockets"]], items: [
          { id: "cardigan", n: "Grey cardigan", x: "A woman's grey cardigan. A crumpled tissue in one pocket.", noise: true },
          { id: "shades", n: "Sunglasses", x: "Cheap sunglasses, one arm bent.", noise: true }
        ] },
      { id: "dwell", n: "Driver's footwell", under: "front", x: "A rubber floor mat under the pedals.",
        items: [
          { id: "lees", n: "Mat under the pedals", x: "Dried purple-red sludge pressed into the ridges of the mat around the pedals, with grape skins and small seeds in it. It's thicker on the heel side, where a right foot would rest.", code: "TLEES" },
          { id: "receipt", n: "Crumpled receipt", x: "Valley Rd Service. Thursday, 14:12. One flat white, one bag of dog treats. Paid by card.", noise: true }
        ] },
      { id: "udrv", n: "Under the driver's seat", under: "front", x: "The examiner slides the seat right forward.",
        items: [
          { id: "brolly", n: "Folding umbrella", x: "A black folding umbrella, dry and dusty.", noise: true },
          { id: "ticket", n: "Old parking ticket", x: "A city parking ticket from last September, paid.", noise: true },
          { id: "coins", n: "Coins and a hair tie", x: "Two dollars in coins and a black hair tie.", noise: true }
        ] },
      { id: "upass", n: "Under the passenger seat", under: "front", x: "The examiner slides the passenger seat back.",
        items: [
          { id: "lid", n: "Water bottle", x: "An empty plastic water bottle.", noise: true },
          { id: "card", n: "Tasting card", x: "A Kale Estate tasting card with nothing written on it.", noise: true }
        ] },
      { id: "pockets", n: "Door pockets", under: "front", x: "Both front door pockets.",
        items: [
          { id: "price", n: "Cellar door price list", x: "This season's Kale Estate cellar door price list, folded in four.", noise: true },
          { id: "mints", n: "Mints and a pen", x: "Half a roll of mints and a Kale Estate pen.", noise: true }
        ] },
      { id: "glove", n: "Glove box", zone: "glove", x: "The glove box drops open.",
        items: [
          { id: "manual", n: "Owner's manual and service book", x: "The car's manual and service book. The last service was in May, nothing noted.", noise: true },
          { id: "rego", n: "Registration papers", x: "Registration papers in the name of Tess Haddon, 14 Kowhai Street, Ashby.", noise: true },
          { id: "torch", n: "Small torch", x: "A small torch. The batteries are flat.", noise: true }
        ] },
      { id: "console", n: "Centre console", zone: "console", x: "The lid of the console between the front seats lifts up.",
        items: [
          { id: "notebook", n: "Small notebook", x: "A spiral notebook of event to-do lists in Tess's writing: \"Patel: final numbers\", \"chairs for Fraser\", \"Liu menu tasting Thurs\", \"ring Bayview re date\". Nothing from Friday night.", noise: true },
          { id: "cable", n: "Phone cable", x: "A phone charging cable, frayed at one end.", noise: true },
          { id: "balm", n: "Lip balm and car park coins", x: "Lip balm and a handful of coins.", noise: true }
        ] },
      { id: "back", n: "Back seat", zone: "back", x: "A box of brochures on the back seat, a bag of table decorations, and a black apron balled up in the footwell.",
        items: [
          { id: "apron", n: "Black apron", x: "A black cellar door apron, splashed red around the pocket. It smells of wine. No skins, seeds or sludge, just wine.", noise: true },
          { id: "brochures", n: "Box of brochures", x: "A box of Kale Estate wedding brochures.", noise: true },
          { id: "decor", n: "Bag of table decorations", x: "Fairy lights, table numbers 1 to 12 and a bag of fake ivy, for weddings.", noise: true }
        ] },
      { id: "boot", n: "Boot", zone: "boot", x: "The boot lifts up. Shopping bags, a picnic rug and a box of empty wine bottles. The boot floor is a carpeted board.",
        acts: [["Lift the boot floor", "spare"]], items: [
          { id: "bottles", n: "Box of empty bottles", x: "A dozen empty Kale Estate bottles, rinsed, for recycling.", noise: true },
          { id: "rug", n: "Picnic rug", x: "A folded picnic rug. Clean.", noise: true },
          { id: "leads", n: "Jumper leads", x: "A set of jumper leads in a bag.", noise: true }
        ] },
      { id: "spare", n: "Spare wheel well", under: "boot", x: "Under the boot floor, the space-saver spare tyre. The examiner lifts it out. Underneath, something is wrapped in a supermarket bag.",
        items: [
          { id: "ledger", n: "Book in a supermarket bag", x: "A dark-green hardback ledger. Written on the cover in marker: \"EVENTS DEPOSITS\".", code: "TLEDGER", read: "TLEDGER" }
        ] }
    ]
  }),
  OCAR: car({
    n: "Owen Lisle's silver sedan", short: "Owen's sedan", owner: "owen", shape: "sedan", colour: "#a7adb3", mins: 60,
    cutSound: "winch",
    cut: "Early morning outside Owen Lisle's unit in Ashby town. A tow truck takes his silver sedan away while a constable watches.",
    intro: "Owen Lisle's silver sedan is in the police vehicle bay under the duty boss's authority. The scene examiner is with you. Search it however you like. Photograph anything where it lies before you seize it.",
    finish: "OCAR", need: ["OCAR"],
    places: [
      { id: "outside", n: "Outside", zone: "outside", x: "An old silver sedan. A dent in the rear bumper, a cracked tail light lens taped over. Both headlights work.", items: [
        { id: "dent", n: "Dented bumper", x: "An old dent with rust in it. Not recent.", noise: true }] },
      { id: "front", n: "Front seats", zone: "front", x: "Energy drink cans in the footwells and a gaming headset on the passenger seat.",
        acts: [["Look under the driver's seat", "udrv"], ["Check the door pockets", "pockets"]], items: [
        { id: "cans", n: "Energy drink cans", x: "A pile of empty energy drink cans, all the same brand.", noise: true },
        { id: "headset", n: "Gaming headset", x: "A wireless gaming headset with a broken ear cushion.", noise: true }] },
      { id: "udrv", n: "Under the driver's seat", under: "front", x: "The examiner slides the seat forward.", items: [
        { id: "raffle", n: "Raffle book", x: "An Ashby Rugby Club raffle book, half sold, with Owen's name on the cover.", noise: true },
        { id: "wrappers", n: "Food wrappers", x: "Burger wrappers and a chip packet.", noise: true }] },
      { id: "pockets", n: "Door pockets", under: "front", x: "Both front door pockets.", items: [
        { id: "vape", n: "Vape", x: "A vape, nearly empty.", noise: true }] },
      { id: "glove", n: "Glove box", zone: "glove", x: "The glove box is stuffed with paper.", items: [
        { id: "fines", n: "Parking fines", x: "Three unpaid parking fines from Ashby council, the oldest marked overdue.", noise: true },
        { id: "rego", n: "Registration papers", x: "Registration papers in the name of Owen Lisle, Flat 3, 41 Station Road, Ashby.", noise: true }] },
      { id: "console", n: "Centre console", zone: "console", x: "The console lid is broken and won't stay up.", items: [
        { id: "cable", n: "Phone cable and coins", x: "A phone cable and some coins.", noise: true }] },
      { id: "back", n: "Back seat", zone: "back", x: "A hi-vis work jacket and a pair of muddy steel cap boots.", items: [
        { id: "boots", n: "Steel cap boots", x: "Muddy steel cap work boots, size 11. Vineyard clay on the soles, no purple sludge.", noise: true },
        { id: "jacket", n: "Hi-vis jacket", x: "A hi-vis vineyard jacket. Empty pockets.", noise: true }] },
      { id: "boot", n: "Boot", zone: "boot", x: "The boot is heavy to lift. Something bulky is under a grey moving blanket.",
        acts: [["Pull the blanket back", "cases"]], items: [] },
      { id: "cases", n: "Under the blanket", under: "boot", x: "Six cardboard wine cases, still taped shut, stencilled \"KALE ESTATE RESERVE SYRAH 2019\".", items: [
        { id: "syrah", n: "Six cases of 2019 Reserve Syrah", x: "Six full cases of Kale Estate 2019 Reserve Syrah, twelve bottles each, sealed with the estate's own tape.", code: "OCAR" }] }
    ]
  }),
  NCAR: car({
    n: "Nadia Kerr's white ute", short: "Nadia's ute", owner: "nadia", shape: "ute", colour: "#e9ebe8", mins: 60,
    cutSound: "siren",
    cut: "The valley road, morning. A patrol car follows Nadia Kerr's white ute and pulls it over beside the vines. It goes to the police vehicle bay.",
    intro: "Nadia Kerr's white ute is in the police vehicle bay under the duty boss's authority. The scene examiner is with you. Search it however you like. Photograph anything where it lies before you seize it.",
    finish: "NCAR", need: [],
    places: [
      { id: "outside", n: "Outside", zone: "outside", x: "A white work ute with a steel tray. Both headlights work. Mud on the tyres.", items: [] },
      { id: "front", n: "Cab", zone: "front", x: "A worn single cab with a muddy floor mat. A clipboard and a hydrometer on the bench seat, sunglasses on the dash.",
        acts: [["Look behind the seat", "useat"], ["Check the door pockets", "pockets"]], items: [
        { id: "clip", n: "Clipboard", x: "A clipboard of ferment readings in Nadia's writing: sugar and temperature for each tank, twice a day. The last line is Friday 17:40, tank 6, 15.1 Brix, 27C.", noise: true },
        { id: "hydro", n: "Hydrometer", x: "A glass hydrometer in a plastic tube.", noise: true }] },
      { id: "useat", n: "Behind the seat", under: "front", x: "The seat back tips forward. A narrow gap behind it, with dirt and cable ties on the floor.", items: [
        { id: "canister", n: "Small gas canister", x: "A small canister labelled ARGON, for a wine preserver: it squirts a layer of gas into an opened bottle to keep the wine fresh. Every winery has one.", noise: true },
        { id: "torch", n: "Torch", x: "A heavy work torch. It works.", noise: true }] },
      { id: "pockets", n: "Door pocket", under: "front", x: "The door pocket.", items: [
        { id: "pens", n: "Pens and a pocketknife", x: "A handful of pens and a small pocketknife.", noise: true }] },
      { id: "glove", n: "Glove box", zone: "glove", x: "The glove box drops open.", items: [
        { id: "letter", n: "Folded letter", x: "A letter from a land agent in Ashby, dated three weeks ago: \"Further to our conversation about your share in Kale Estate...\" It invites her to call to discuss a valuation.", noise: true },
        { id: "rego", n: "Registration papers", x: "Registration papers in the name of Nadia Kerr, 1290 Ashby Valley Road.", noise: true }] },
      { id: "console", n: "Centre console", zone: "console", x: "A narrow console between the seats.", items: [
        { id: "coins", n: "Coins and hair clips", x: "Coins and a couple of hair clips.", noise: true }] },
      { id: "back", n: "Tray", zone: "back", x: "Steel tray. Pruning gear, a coiled hose, and a pair of work boots.", items: [
        { id: "boots", n: "Work boots", x: "Size 7 Ridgeline steel cap boots. Ribbed soles with a chunky lug pattern, both heels even. Not gumboots.", noise: true },
        { id: "pruners", n: "Pruning gear", x: "Secateurs and a pruning saw in a bucket.", noise: true }] }
    ]
  }),
  MUTE: car({
    n: "Martin's white ute", short: "Martin's ute", owner: "martin", shape: "ute", colour: "#f2f2ee", mins: 90, job: "VEH_MARTIN",
    cutSound: "gravel",
    cut: "First light at Martin's house. A patrol car and the scene examiner's van pull up beside his white ute.",
    intro: "Martin's white ute is parked up at the house. Do a vehicle exam: when it last moved, and anything inside that matters.",
    need: [],
    places: [
      { id: "outside", n: "Outside", zone: "outside", x: "Parked beside the house. Dew on the windscreen, undisturbed. Bonnet stone cold. \"Kale Estate\" signwriting on the doors.", items: [] },
      { id: "diary", n: "Logbook in the door pocket", zone: "front", x: "The estate's vehicle logbook. Last entry, in Martin's writing: \"Fri. Town, parts. 62 km.\" Odometer matches it.", items: [] },
      { id: "cab", n: "Cab", zone: "console", x: "Phone charger, sunglasses, a hi-vis vest. Tidy. Nothing out of place.", items: [] },
      { id: "glovebox", n: "Glovebox", zone: "glove", x: "Registration papers, a tyre gauge, and a folded bank printout with yellow highlighter on it.", items: [
        { id: "printout", n: "Folded bank printout", x: "The accountant's printout of the events bookings, printed Thursday, with yellow highlighter and handwriting on it.", code: "MCAR", read: "MCAR" }] },
      { id: "tray", n: "Tray", zone: "back", x: "Irrigation fittings, a coil of black pipe and a spade. Nothing from the winery.", items: [] }
    ]
  })
};
/* Homes searched under a warrant, in the same swipe-to-look-around viewer as the winery.
   Each room is a wide panorama (2400 x 600 units, like the scene). Pictures: public/photos/search/<home>-<room>.jpg,
   ideally a 360 picture cropped to its middle band (4:1). Spots: dud (a quick look), go (another room), item (open it). */
const room = (wall, floor, body) => '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2400 600" preserveAspectRatio="none"><rect width="2400" height="420" fill="' + wall + '"/><rect y="420" width="2400" height="180" fill="' + floor + '"/><path d="M0 420H2400" stroke="#0003" stroke-width="4"/>' + body + '</svg>';
const R = (x, y, w, h, f, extra) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + f + '" ' + (extra || 'stroke="#0005" stroke-width="3"') + '/>';
const door = (x) => R(x, 110, 170, 310, "#8a6a4a") + '<circle cx="' + (x + 150) + '" cy="270" r="7" fill="#d9c27a"/>';
const win = (x, w) => R(x, 90, w, 170, "#b9d3e3") + '<path d="M' + (x + w / 2) + ' 90v170" stroke="#fff" stroke-width="6"/>';
const HOMES = {
  THOME: {
    n: "Tess Haddon's home", short: "Tess's home", owner: "tess", mins: 120, finish: "THOME", need: ["HBOOTS", "HSCRIPT"],
    intro: "14 Kowhai Street, Ashby. The search warrant covers evidence of Martin Kale's death: clothing and footwear worn at the estate, anything from his office, and records about the events deposits and her own finances. Callum lets the search team in. Look around, open what you want, and photograph anything before you seize it.",
    places: [
      { id: "entry", n: "Back door and laundry", art: room("#e8e1d3", "#9a8f80", door(160) + R(420, 300, 260, 120, "#d8d8d8") + R(440, 280, 220, 30, "#c9c9c9") + R(780, 330, 260, 90, "#6b5a46") + '<path d="M820 330 v-60 h30 v60 M900 330 v-55 h30 v55" stroke="#2f5b2f" stroke-width="22"/>' + R(1200, 150, 300, 270, "#f2f2f2") + win(1650, 360) + R(2050, 300, 220, 120, "#5d6b78")),
        spots: [
          { r: [130, 100, 230, 330], go: "lounge" },
          { r: [400, 260, 300, 170], dud: "The laundry tub. Scrubbed clean. It smells of bleach." },
          { r: [770, 250, 290, 180], item: { id: "gumboots", n: "Gumboots on the rack", x: "A pair of women's green gumboots on the rack by the back door, still damp, with no mud on them at all. Size 7, Fieldmaster. The tread is ribbed, and the left heel is worn down on the outside edge.", code: "HBOOTS" } },
          { r: [1190, 140, 320, 290], dud: "The washing machine. Empty." },
          { r: [2040, 290, 240, 140], item: { id: "jackets", n: "Coats on hooks", x: "Two rain jackets and a fleece. Empty pockets apart from a dog biscuit and a tissue.", noise: true } }
        ] },
      { id: "lounge", n: "Lounge", art: room("#d9cfc0", "#7d6a55", door(100) + R(380, 300, 520, 140, "#5b6a7a") + R(1000, 330, 180, 90, "#6b4a2e") + R(1300, 160, 420, 240, "#222") + R(1820, 140, 260, 280, "#7a5a3a") + '<ellipse cx="2250" cy="430" rx="110" ry="30" fill="#8b6b4a"/>'),
        spots: [
          { r: [80, 100, 210, 330], go: "kitchen" },
          { r: [370, 280, 540, 170], dud: "A couch with a throw rug. Nothing down the sides but crumbs." },
          { r: [990, 320, 200, 110], item: { id: "remote", n: "Coffee table", x: "A coffee table with two remotes, a wedding magazine and a mug ring.", noise: true } },
          { r: [1290, 150, 440, 260], dud: "The television. Off." },
          { r: [1810, 130, 280, 300], item: { id: "photo", n: "Bookshelf", x: "Paperbacks, a framed wedding photo of Tess and Callum, and a jar of loose change.", noise: true } },
          { r: [2130, 380, 240, 90], dud: "An old dog bed by the ranch slider, worn flat." }
        ] },
      { id: "kitchen", n: "Kitchen", art: room("#ece6d6", "#8f8270", door(100) + R(420, 300, 900, 120, "#c9b79a") + R(420, 290, 900, 14, "#b7a68a") + R(1440, 120, 120, 120, "#efefef") + R(1450, 250, 100, 40, "#9a8a70") + R(1700, 110, 300, 280, "#f4f4f2") + win(600, 300)),
        spots: [
          { r: [80, 100, 210, 330], go: "study" },
          { r: [410, 280, 600, 150], dud: "The bench. A coffee plunger, a fruit bowl and a stack of clean dishes on the rack." },
          { r: [1430, 110, 140, 190], item: { id: "bankletter", n: "Papers in the kitchen drawer", x: "The drawer under the wall phone. Takeaway menus, batteries, and on top a folded letter from the bank, addressed to Tess and Callum Haddon: an arrears notice on their home loan.", code: "HBANK" } },
          { r: [1690, 100, 320, 300], dud: "The fridge. A school newsletter and a dentist's appointment card under magnets." },
          { r: [590, 80, 320, 190], dud: "The window over the sink looks onto the back yard." }
        ] },
      { id: "study", n: "Spare room", art: room("#e3e6e8", "#8d8a84", door(100) + R(500, 270, 600, 30, "#7a5a3a") + R(520, 300, 30, 120, "#6b4a2e") + R(1050, 300, 30, 120, "#6b4a2e") + R(620, 190, 200, 80, "#333") + R(880, 220, 150, 50, "#dcdcdc") + R(1400, 150, 220, 270, "#9aa2a8") + win(1800, 380)),
        spots: [
          { r: [80, 100, 210, 330], go: "entry" },
          { r: [610, 180, 220, 100], item: { id: "laptop", n: "Laptop on the desk", x: "A laptop, closed and locked. The warrant lets you seize it, but getting into it is a digital forensics job.", noise: true } },
          { r: [870, 200, 170, 80], item: { id: "printer", n: "Printer", x: "A home printer. In its paper tray, under plain paper, a few sheets of letterhead with the Kale Estate logo at the top.", noise: true } },
          { r: [490, 260, 620, 60], item: { id: "script", n: "Papers on the desk", x: "A pile of papers. Among household bills, a stapled printout: \"Kale Estate winery tour: script for guides\". Page 3, under \"Ferment room\", is highlighted: \"If the fan is ever off, CO2 pools at floor level. A person on the floor can be unconscious in minutes. Never mute the alarm with anyone inside.\"", code: "HSCRIPT" } },
          { r: [1390, 140, 240, 290], dud: "A filing cabinet: insurance, the car, the mortgage. Nothing about the estate's money." },
          { r: [1790, 80, 400, 190], dud: "The window looks over the back yard." }
        ] }
    ]
  },
  OHOME: {
    n: "Owen Lisle's unit", short: "Owen's unit", owner: "owen", mins: 90, finish: "OHOME", need: [],
    intro: "A rented unit in Ashby town. The search warrant covers wine taken from Kale Estate and anything linking Owen to Martin's death. Look around, open what you want, and photograph anything before you seize it.",
    places: [
      { id: "lounge", n: "Lounge", art: room("#cfd2c8", "#6f6a62", door(100) + R(400, 300, 480, 130, "#3f4a55") + R(1000, 200, 520, 220, "#1c1c1c") + R(1100, 160, 320, 140, "#222") + R(1650, 320, 260, 100, "#6b4a2e") + win(2000, 300)),
        spots: [
          { r: [80, 100, 210, 330], go: "bedroom" },
          { r: [390, 280, 500, 160], dud: "A sagging couch. A blanket and a pizza box." },
          { r: [990, 150, 540, 280], item: { id: "pc", n: "Gaming setup", x: "A gaming PC, two screens and a headset stand. Energy drink cans lined up along the back of the desk.", noise: true } },
          { r: [1640, 310, 280, 120], item: { id: "table", n: "Coffee table", x: "A rugby club raffle book, a vape charger and a bank statement in Owen's name showing an overdraft.", noise: true } }
        ] },
      { id: "bedroom", n: "Bedroom", art: room("#d6d0c5", "#77706a", door(100) + R(500, 300, 700, 130, "#55606a") + R(1400, 120, 360, 300, "#8a7a66") + R(1900, 300, 200, 120, "#5a4a3a")),
        spots: [
          { r: [80, 100, 210, 330], go: "hall" },
          { r: [490, 280, 720, 160], dud: "An unmade bed. Nothing under it but a sports bag of dirty washing." },
          { r: [1390, 110, 380, 320], item: { id: "wardrobe", n: "Wardrobe", x: "Work clothes, a rugby jersey, and on the floor a pair of steel cap work boots, size 11. No gumboots.", noise: true } },
          { r: [1890, 290, 220, 140], dud: "A bedside table. A phone charger and a paperback." }
        ] },
      { id: "hall", n: "Hall cupboard", art: room("#e0dbd0", "#7a736a", door(100) + R(900, 100, 600, 320, "#9a8a70") + R(1000, 300, 200, 80, "#c8b08a") + R(1250, 240, 180, 140, "#666")),
        spots: [
          { r: [80, 100, 210, 330], go: "lounge" },
          { r: [990, 290, 220, 100], item: { id: "disks", n: "Shoebox", x: "A shoebox of old floppy disks, labelled in felt pen with game names. Nothing to do with the estate.", noise: true } },
          { r: [1240, 230, 200, 160], dud: "A vacuum cleaner and a broom." }
        ] }
    ]
  },
  NHOME: {
    n: "Nadia Kerr's cottage", short: "Nadia's cottage", owner: "nadia", mins: 90, finish: "NHOME", need: [],
    intro: "Nadia's cottage on the valley road. The search warrant covers clothing and footwear worn at the estate, and anything about the gas panel or Martin's death. Look around, open what you want, and photograph anything before you seize it.",
    places: [
      { id: "entry", n: "Front door", art: room("#efe7d6", "#8a7a66", door(160) + '<circle cx="520" cy="190" r="10" fill="#555"/>' + '<ellipse cx="520" cy="230" rx="60" ry="45" fill="#f4f4f2"/>' + R(800, 360, 260, 60, "#6b4a2e") + R(830, 320, 80, 40, "#6a4e2e") + R(940, 320, 80, 40, "#6a4e2e") + win(1500, 400)),
        spots: [
          { r: [130, 100, 230, 330], go: "kitchen" },
          { r: [450, 170, 140, 120], item: { id: "hat", n: "Hat on the hook", x: "A white fur hat on the hook by the door.", noise: true } },
          { r: [790, 300, 280, 130], item: { id: "boots", n: "Boots by the door", x: "Size 7 Ridgeline steel cap work boots, chunky lugged soles, heels worn evenly. No gumboots anywhere by the door.", noise: true } }
        ] },
      { id: "kitchen", n: "Kitchen table", art: room("#e9e2cf", "#9b8b70", door(100) + R(700, 300, 700, 30, "#7a5a3a") + R(720, 330, 30, 90, "#6b4a2e") + R(1350, 330, 30, 90, "#6b4a2e") + R(900, 270, 240, 30, "#d8c9a0") + R(1700, 160, 400, 260, "#cfd6d0")),
        spots: [
          { r: [80, 100, 210, 330], go: "bedroom" },
          { r: [890, 255, 260, 60], item: { id: "letters", n: "Folder on the table", x: "A folder of letters to and from land agents and a lawyer about selling Nadia's share of Kale Estate. The latest, from last week, asks her to confirm a date for a valuation.", noise: true } },
          { r: [1690, 150, 420, 280], dud: "The kitchen bench. A coffee plunger and a bowl of lemons." }
        ] },
      { id: "bedroom", n: "Bedroom", art: room("#dcd6cc", "#7d756b", door(100) + R(500, 300, 700, 130, "#7a8a96") + R(1400, 120, 360, 300, "#a08a6a")),
        spots: [
          { r: [80, 100, 210, 330], go: "entry" },
          { r: [490, 280, 720, 160], dud: "A made bed. Nothing under it but a suitcase, empty." },
          { r: [1390, 110, 380, 320], item: { id: "wardrobe", n: "Wardrobe", x: "Clothes, a good coat, walking shoes. No gumboots.", noise: true } }
        ] }
    ]
  }
};
return { CARS, HOMES };
})();
