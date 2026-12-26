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
    intro: "Owen Lisle's silver sedan is in the police vehicle bay under the duty boss's authority. The scene examiner is with you. Search it however you like. Photograph anything where it lies before you seize it.",
    finish: "OCAR", need: ["OCAR"],
    places: [
      { id: "outside", n: "Outside", zone: "outside", x: "An old silver sedan. A dent in the rear bumper, a cracked tail light lens taped over. Both headlights work.", items: [
        { id: "dent", n: "Dented bumper", x: "An old dent with rust in it. Not recent.", noise: true }] },
      { id: "front", n: "Front seats", zone: "front", x: "Energy drink cans in the footwells and a gaming headset on the passenger seat.",
        acts: [["Look under the driver's seat", "udrv"], ["Check the door pockets", "pockets"]], items: [
        { id: "cans", n: "Energy drink cans", x: "Five empty energy drink cans.", noise: true },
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
    intro: "Nadia Kerr's white ute is in the police vehicle bay under the duty boss's authority. The scene examiner is with you. Search it however you like. Photograph anything where it lies before you seize it.",
    finish: "NCAR", need: [],
    places: [
      { id: "outside", n: "Outside", zone: "outside", x: "A white work ute with a steel tray. Both headlights work. Mud on the tyres.", items: [] },
      { id: "front", n: "Cab", zone: "front", x: "A tidy cab. A clipboard on the passenger seat and sunglasses on the dash.",
        acts: [["Look under the seat", "useat"], ["Check the door pockets", "pockets"]], items: [
        { id: "clip", n: "Clipboard", x: "A clipboard of ferment readings in Nadia's writing: sugar and temperature for each tank, twice a day. The last line is Friday 17:40, tank 6, 15.1 Brix, 27C.", noise: true },
        { id: "hydro", n: "Hydrometer", x: "A glass hydrometer in a plastic tube.", noise: true }] },
      { id: "useat", n: "Under the seat", under: "front", x: "The bench seat tips forward.", items: [
        { id: "canister", n: "Small gas canister", x: "A small canister labelled ARGON, for a wine preserver: it squirts a layer of gas into an opened bottle to keep the wine fresh. Every winery has one.", noise: true },
        { id: "torch", n: "Torch", x: "A heavy work torch. It works.", noise: true }] },
      { id: "pockets", n: "Door pockets", under: "front", x: "Both door pockets.", items: [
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
    intro: "Martin's white ute is parked up at the house. Do a vehicle exam: when it last moved, and anything inside that matters.",
    need: [],
    places: [
      { id: "outside", n: "Outside", zone: "outside", x: "Parked nose-in by the house. Dew on the windscreen, undisturbed. Bonnet stone cold. \"Kale Estate\" signwriting on the doors.", items: [] },
      { id: "diary", n: "Logbook in the door pocket", zone: "front", x: "The estate's vehicle logbook. Last entry, in Martin's writing: \"Fri. Town, parts. 62 km.\" Odometer matches it.", items: [] },
      { id: "cab", n: "Cab", zone: "console", x: "Phone charger, sunglasses, a hi-vis vest. Tidy. Nothing out of place.", items: [] },
      { id: "glovebox", n: "Glovebox", zone: "glove", x: "Registration papers, a tyre gauge, and a folded bank printout with yellow highlighter on it.", items: [
        { id: "printout", n: "Folded bank printout", x: "The accountant's printout of the events bookings, printed Thursday, with yellow highlighter and handwriting on it.", code: "MCAR", read: "MCAR" }] },
      { id: "tray", n: "Tray", zone: "back", x: "Irrigation fittings and a spade. Nothing from the winery.", items: [] }
    ]
  })
};
return { CARS };
})();
