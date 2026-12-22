/* The Enquiry, Case 1: phones the player can look through themselves.
   Each phone is what its screen would show: apps on the home screen, message threads, calls,
   notes and settings. Nothing is summarised: the player opens things and reads them.
   App names are made up (no real brands). */
window.PHONES = {
  /* Tess hands her phone over in the interview. It was factory reset at 06:52 on Saturday,
     so it holds only what came in after that. Settings shows the cloud backup. */
  tess_now: {
    owner: "Tess Haddon", live: true, time: "11:20", wallpaper: "#3b4a6b", photo: "photos/phone/biscuit.jpg",
    apps: [
      { id: "messages", n: "Messages", icon: "💬", colour: "#2e9d5b" },
      { id: "calls", n: "Phone", icon: "📞", colour: "#2e7d32" },
      { id: "photos", n: "Photos", icon: "🖼️", colour: "#e0a030" },
      { id: "notes", n: "Notes", icon: "📝", colour: "#d4a017" },
      { id: "clock", n: "Clock", icon: "⏰", colour: "#222", stub: ["Alarms", "No alarms"] },
      { id: "calc", n: "Calculator", icon: "🧮", colour: "#ff9500", stub: ["0"] },
      { id: "weather", n: "Weather", icon: "⛅", colour: "#3a8dde", stub: ["Ashby", "19°  Partly cloudy", "High 23°  Low 11°"] },
      { id: "camera", n: "Camera", icon: "📷", colour: "#444", stub: ["The camera opens to a dark lens. Nothing to see."] },
      { id: "maps", n: "Maps", icon: "🗺️", colour: "#34a853", stub: ["Recent", "No recent places"] },
      { id: "store", n: "App Market", icon: "🛍️", colour: "#1e88e5", stub: ["Updates", "All apps are up to date"] },
      { id: "music", n: "Tunes", icon: "🎵", colour: "#e91e63", stub: ["Library", "No music on this phone"] },
      { id: "settings", n: "Settings", icon: "⚙️", colour: "#6b7280" }
    ],
    messages: [
      { with: "Nadia", msgs: [
        { at: "Sat 08:24", from: "them", t: "Tess are you up? Call me. It's about Martin." },
        { at: "Sat 08:40", from: "them", t: "I'm so sorry. Don't come in. The police have closed the estate." } ] },
      { with: "Mum", msgs: [
        { at: "Sat 09:41", from: "them", t: "Just heard about Martin from Aunty Jan. Are you ok love? Ring me." },
        { at: "Sat 10:15", from: "me", t: "I'm ok. Can't really talk. Will ring tonight x" } ] },
      { with: "Priya Nair", msgs: [
        { at: "Sat 10:47", from: "them", t: "Tess, I've just heard. I'm so sorry. Can you call me when you're up to it? There are a couple of things we need to talk about." } ] },
      { with: "Callum", msgs: [
        { at: "Sat 12:10", from: "them", t: "Getting milk. Need anything else?" },
        { at: "Sat 12:11", from: "me", t: "No x" } ] },
      { with: "Sophie Henderson", msgs: [
        { at: "Sat 13:05", from: "them", t: "Hi Tess! Just checking in about the marquee numbers for the 10th 😊 no rush!" } ] }
    ],
    calls: [
      { at: "Sat 08:31", who: "Nadia", dir: "in", len: "3 min" },
      { at: "Sat 09:40", who: "Mum", dir: "missed", len: "" },
      { at: "Sat 19:02", who: "Mum", dir: "out", len: "11 min" }
    ],
    photos: [],
    notes: [],
    settings: [
      ["Phone name", "Tess's phone"],
      ["Software", "Up to date"],
      ["IMEI", "35 209611 482713 4"],
      ["Last reset", "Erase all content and settings, Saturday 12 December, 06:52"],
      ["Cloud account", "t.haddon (signed in)"],
      ["Cloud backup", "On. Last backup: Saturday 12 December, 02:00"]
    ]
  },

  /* The digital forensics unit restores the phone from that 02:00 Saturday backup. */
  tess_restored: {
    owner: "Tess Haddon", label: "Tess Haddon's phone, restored from her cloud backup", time: "02:00", wallpaper: "#5a2a3e", photo: "photos/phone/biscuit.jpg",
    apps: [
      { id: "messages", n: "Messages", icon: "💬", colour: "#2e9d5b" },
      { id: "calls", n: "Phone", icon: "📞", colour: "#2e7d32" },
      { id: "bank", n: "Harbour Bank", icon: "🏦", colour: "#1d4e89" },
      { id: "notes", n: "Notes", icon: "📝", colour: "#d4a017" },
      { id: "photos", n: "Photos", icon: "🖼️", colour: "#e0a030" },
      { id: "clock", n: "Clock", icon: "⏰", colour: "#222", stub: ["Alarms", "06:30  Tue to Fri  Work"] },
      { id: "calc", n: "Calculator", icon: "🧮", colour: "#ff9500", stub: ["0"] },
      { id: "weather", n: "Weather", icon: "⛅", colour: "#3a8dde", stub: ["Ashby", "14°  Clear", "High 24°  Low 9°"] },
      { id: "camera", n: "Camera", icon: "📷", colour: "#444", stub: ["The camera opens to a dark lens. Nothing to see."] },
      { id: "maps", n: "Maps", icon: "🗺️", colour: "#34a853", stub: ["Recent", "Kale Estate", "Ashby supermarket"] },
      { id: "store", n: "App Market", icon: "🛍️", colour: "#1e88e5", stub: ["Updates", "All apps are up to date"] },
      { id: "music", n: "Tunes", icon: "🎵", colour: "#e91e63", stub: ["Library", "Recently played: Summer Mix"] },
      { id: "settings", n: "Settings", icon: "⚙️", colour: "#6b7280" }
    ],
    messages: [
      { with: "Martin", msgs: [
        { at: "Thu 16:38", from: "them", t: "Can you pop into the office before you head off?" },
        { at: "Thu 16:39", from: "me", t: "Sorry already left! First thing tomorrow?" },
        { at: "Thu 16:52", from: "them", t: "Fine." },
        { at: "Fri 21:58", from: "them", t: "Bring the deposit book Monday 8am. Priya will be there. Don't make me do this the hard way." },
        { at: "Fri 22:03", from: "me", t: "Please can we talk tonight" },
        { at: "Fri 22:05", from: "them", t: "No. Monday." } ] },
      { with: "Callum", msgs: [
        { at: "Fri 17:02", from: "them", t: "Have fun tonight. Don't be late x" },
        { at: "Fri 17:04", from: "me", t: "Won't be. Home by 10 x" } ] },
      { with: "Nadia", msgs: [
        { at: "Fri 14:10", from: "them", t: "Can you grab the chilly bins out of the shed for tonight?" },
        { at: "Fri 14:12", from: "me", t: "On it 👍" } ] },
      { with: "Sophie Henderson", msgs: [
        { at: "Wed 11:20", from: "them", t: "Deposit's gone through! Can you confirm you got it? 😊" },
        { at: "Wed 11:31", from: "me", t: "Got it, thanks Sophie! All sorted. Talk soon about the marquee x" } ] }
    ],
    calls: [
      { at: "Fri 23:38", who: "Martin", dir: "out", len: "No answer" },
            { at: "Thu 16:41", who: "Martin", dir: "missed", len: "" }
    ],
    bank: {
      accounts: [
        { n: "Everyday (T Haddon)", bal: "$412.18", tx: [
          ["Thu", "Transfer from Ashby Events Ltd", "+$2,000.00"],
          ["Tue", "Power bill", "-$212.60"],
          ["Mon", "Ashby Fresh supermarket", "-$186.40"] ] },
        { n: "Ashby Events Ltd", bal: "$1,206.40", tx: [
          ["Thu", "Transfer to Everyday (T Haddon)", "-$2,000.00"],
          ["Sep", "O'CONNOR  wedding deposit", "+$4,000.00"],
          ["2 wks ago", "Transfer to Everyday (T Haddon)", "-$3,500.00"],
          ["Sep", "SUTTON  engagement deposit", "+$2,000.00"],
          ["Aug", "LIU M  wedding deposit", "+$3,500.00"] ] }
      ]
    },
    photos: [],
    notes: [
      { title: "Henderson wedding", at: "Wed", t: "200 guests. Marquee Tues 8th. Ring caterer re numbers!! Sophie wants the long tables." },
      { title: "To do", at: "Mon", t: "Ring installer about back camera (still down since March)\nOrder more tasting glasses\nRoster for Easter weekend" },
      { title: "", at: "Thu", t: "pay back by Xmas\n38.4" }
    ],
    settings: [
      ["Phone name", "Tess's phone"],
      ["Restored by", "Digital forensics unit, from the cloud backup of Saturday 12 December, 02:00"],
      ["Cloud account", "t.haddon"]
    ]
  }
};
