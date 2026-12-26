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
      { id: "maps", n: "Maps", icon: "🗺️", colour: "#34a853", acct: { user: "t.haddon", email: "t\u2022\u2022\u2022\u2022@nimbus.mail", since: "2014", signedIn: "Saturday 07:05", privacy: [["Location history", "Off"], ["Web and app activity", "Off"]] },
        maps: { home: "", work: "", recent: [], timeline: "Location history is off. Places you go aren't being saved." } },
      { id: "mail", n: "Mailbox", icon: "✉️", colour: "#2563eb", badge: "3", acct: { user: "Tess Haddon", email: "t.haddon@nimbus.mail", since: "2011", signedIn: "Saturday 07:05", privacy: [["Load remote images", "On"], ["Read receipts", "Off"]] } },
      { id: "store", n: "App Market", icon: "🛍️", colour: "#1e88e5", stub: ["Updates", "All apps are up to date"] },
      { id: "snapz", acct: { user: "tessh_88", email: "t\u2022\u2022\u2022\u2022@nimbus.mail", mobile: "Verified", since: "March 2016", signedIn: "Saturday 07:12", privacy: [["Who can contact me", "Friends"], ["See my location", "Ghost mode"], ["Who can view my story", "Friends"]] }, n: "Snapz", icon: "👻", colour: "#f5c518", badge: "1", tabs: ["Chats"], empty: "No chats", feed: [
        { who: "Kirsty", t: "New snap", at: "Sat 18:40", snap: "thinking of you babe xx 🤍 here if you need anything", img: "photos/phone/kirsty-candle.jpg" },
        { who: "Callum", t: "New snap", at: "Sat 16:22", snap: "out cold 😂", img: "photos/phone/biscuit.jpg" },
        { who: "Kirsty", t: "Sent you a snap · Opened", at: "Sat 11:06" },
        { who: "Jordy", t: "Chat · Opened", at: "Sat 09:14" } ] },
      { id: "loopr", acct: { user: "@tesshaddon", email: "t\u2022\u2022\u2022\u2022@nimbus.mail", since: "July 2020", signedIn: "Saturday 07:15", privacy: [["Private account", "Off"], ["Watch history", "On"], ["Liked videos", "Only me"]] }, n: "Loopr", icon: "🎬", colour: "#111", tabs: ["For you", "Watch history"], empty: "No videos watched", feed: [
        { who: "Watch history", t: "9 videos: dogs, recipes, a wedding dance", at: "Sat 21:05" } ] },
      { id: "facepage", acct: { user: "Tess Haddon", email: "t\u2022\u2022\u2022\u2022@nimbus.mail", mobile: "Verified", since: "May 2009", signedIn: "Saturday 07:20", privacy: [["Who can see your posts", "Friends"], ["Location history", "Off"], ["Face recognition", "Off"]] }, n: "Facepage", icon: "👥", colour: "#3b5ccc", tabs: ["Feed", "Notifications", "Market"], empty: "Nothing in your feed yet", feed: [
        { who: "Ashby Community Noticeboard", t: "Anyone know why there are police cars up at Kale Estate? Hope everyone's ok. · 63 comments", at: "Sat 10:12" },
        { who: "Notifications", t: "11 friends posted about Martin Kale", at: "Sat 13:40" },
        { who: "Sophie Henderson", t: "Counting down to the big day! 💍 · tagged Kale Estate", at: "Sat 14:02" },
        { who: "Market · Saved", t: "Marquee fairy lights, 20 m string · $120 · Ashby", at: "Sat 16:50" } ] },
      { id: "puzzle", n: "Wordgrid", icon: "🧩", colour: "#7b5ea7", stub: ["Daily puzzle", "Sign in to bring back your progress"] },
      { id: "music", n: "Tunes", icon: "🎵", colour: "#e91e63", stub: ["Library", "No music on this phone"] },
      { id: "settings", n: "Settings", icon: "⚙️", colour: "#6b7280" }
    ],
    mail: [
      { from: "Nimbus", addr: "no-reply@nimbus.mail", at: "Sat 07:05", sub: "New sign-in to your Nimbus account", body: "Hi Tess,\n\nYour Nimbus account was just signed in to on a new device.\n\nDevice: NV-7\nWhen: Saturday 12 December, 07:05\nWhere: near Ashby\n\nIf this was you, you don't need to do anything. If it wasn't, secure your account now.\n\nThe Nimbus Accounts team" },
      { from: "Kiwa Mobile", addr: "hello@kiwa.mobile", at: "Sat 07:02", sub: "Welcome to Kiwa: your SIM is ready", body: "Kia ora Tess,\n\nThanks for choosing Kiwa. Your new SIM is active. Your first bill will arrive on the 1st.\n\nNeed a hand? Reply to this email or call 0800 KIWA.\n\nNga mihi,\nThe Kiwa team" },
      { from: "Facepage", addr: "security@facepage.example", at: "Sat 07:20", sub: "A new device logged in", unread: 1, body: "Hi Tess,\n\nWe noticed a login from a new device: NV-7, Saturday 07:20.\n\nIf this was you, you can ignore this email." },
      { from: "Sophie Henderson", addr: "sophie.h@nimbus.mail", at: "Sat 13:20", sub: "Re: Seating plan v3", unread: 1, body: "Hi Tess,\n\nSo sorry to bother you today of all days, I just heard about Martin. Please don't worry about any of this until you're ready.\n\nWhenever you get a chance: Mum wants Uncle Dave moved away from the speakers, that's all.\n\nThinking of you all.\nSophie x" },
      { from: "Ashby Weekly", addr: "news@ashbyweekly.example", at: "Sat 06:30", sub: "This week in the valley: market day, road works on Ashby Valley Rd", body: "Saturday market is on at the domain, 8am to 1pm.\n\nRoad works on Ashby Valley Road from Monday, expect short delays near the service station.\n\nLost something? Our noticeboard is free for readers." },
      { from: "Tasting Room Supplies", addr: "orders@trsupplies.example", at: "Sat 15:41", sub: "Your quote for 48 tasting glasses", unread: 1, body: "Hi Tess,\n\nThanks for your enquiry. Please find our quote for 48 stemmed tasting glasses below. Valid for 30 days.\n\n48 x tasting glass, 215 ml: $182.40 + GST\n\nCheers,\nRaewyn" }
    ],
    messages: [
      { with: "Kiwa Mobile", msgs: [
        { at: "Sat 07:01", from: "them", t: "Kia ora! Your SIM is active and ready to go. Reply BAL for your balance or visit the Kiwa app." } ] },
      { with: "Nimbus", msgs: [
        { at: "Sat 06:58", from: "them", t: "Nimbus: your sign-in code is 381 204. Don't share this code with anyone." } ] },
      { with: "Snapz", msgs: [
        { at: "Sat 07:11", from: "them", t: "Snapz code: 557 019. Happy snapping!" } ] },
      { with: "Facepage", msgs: [
        { at: "Sat 07:19", from: "them", t: "702 488 is your Facepage confirmation code." } ] },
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
        { at: "Sat 12:11", from: "me", t: "No x" },
        { at: "Sat 16:20", from: "them", t: "Took Biscuit round the block. She's knackered, lying on the deck like a queen" } ] },
      { with: "Sophie Henderson", msgs: [
        { at: "Sat 13:05", from: "them", t: "Hi Tess! Just checking in about the marquee numbers for the 10th 😊 no rush!" } ] },
      { with: "Kale Estate crew", msgs: [
        { at: "Sat 09:02", from: "Jordy", t: "is it true?? someone said martin" },
        { at: "Sat 09:15", from: "Owen", t: "Can't believe it. Nadia what happened" },
        { at: "Sat 09:30", from: "Nadia", t: "Police have asked us all to stay away from the estate today. Please don't post anything online. I'll let you know more when I can." },
        { at: "Sat 09:31", from: "Jordy", t: "ok 💔" } ] },
      { with: "Kirsty", msgs: [
        { at: "Sat 11:02", from: "them", t: "Just saw it on the news. Thinking of you. Want me to come over?" },
        { at: "Sat 11:40", from: "me", t: "Maybe tomorrow. Thanks Kirst x" } ] },
      { with: "Ashby Vet Clinic", msgs: [
        { at: "Sat 09:00", from: "them", t: "Reminder: Biscuit is due for her check-up on Tue 15 Dec at 10:00am. Reply Y to confirm or call us to change." } ] }
    ],
    calls: [
      { at: "Sat 08:31", who: "Nadia", dir: "in", len: "3 min" },
      { at: "Sat 09:40", who: "Mum", dir: "missed", len: "" },
      { at: "Sat 11:45", who: "Kirsty", dir: "in", len: "14 min" },
      { at: "Sat 15:30", who: "Callum", dir: "out", len: "2 min" },
      { at: "Sat 17:15", who: "Priya Nair", dir: "missed", len: "" },
      { at: "Sat 19:02", who: "Mum", dir: "out", len: "11 min" }
    ],
    photos: [
      { src: "photos/phone/biscuit.jpg", at: "Sat 16:41", cap: "" }
    ],
    notes: [
      { title: "Shopping", at: "Sat", t: "Milk\nDog roll\nBread\nTissues" }
    ],
    pages: [
      { n: "Nimbus account", locked: true, rows: [["Name", "Tess Haddon"], ["Email", "t.haddon@nimbus.mail"], ["Recovery phone", "This phone"], ["Two-step sign-in", "On. Codes are texted to this phone"], ["Backup", "On. Last backup: Saturday 12 December, 02:00"], ["Location history", "Off. Turned off Saturday 12 December, 06:52"]] },
      { n: "Backup", rows: [["Cloud account", "t.haddon (signed in)"], ["Cloud backup", "On. Last backup: Saturday 12 December, 02:00"]] },
      { n: "Wi-Fi", rows: [["Wi-Fi", "On"], ["Connected to", "HADDON-HOME"], ["Saved networks", "HADDON-HOME, KaleEstate-Staff"]] },
      { n: "Mobile network", rows: [["Network", "4G"], ["My number", "Unknown"], ["SIM", "Inserted"], ["Roaming", "Off"]] },
      { n: "Battery", rows: [["Battery", "41%"], ["Power saving", "On below 50%. Screen dims after 30 seconds"]] },
      { n: "Screen lock", rows: [["Lock type", "Pattern"], ["Make pattern visible", "On"]] },
      { n: "About phone", rows: [["Phone name", "Tess's phone"], ["Model", "NV-7"], ["Software", "Up to date"], ["IMEI", "35 209611 482713 4"]] }
    ],
    settings: [
      ["Phone name", "Tess's phone"],
      ["Software", "Up to date"],
      ["IMEI", "35 209611 482713 4"],
      ["Last reset", "Erase all content and settings, Saturday 12 December, 06:52"],
      ["Cloud account", "t.haddon (signed in)"],
      ["Cloud backup", "On. Last backup: Saturday 12 December, 02:00"],
      ["Location history", "Off"]
    ]
  },

  /* The digital forensics unit restores the phone from that 02:00 Saturday backup. */
  /* Martin's own phone, downloaded by the phone and tech team. A snapshot of the phone as it was found:
     nothing summarised, the player opens the apps and reads. Matches the MPHONE download word for word. */
  martin: {
    owner: "Martin Kale", label: "Martin Kale's phone, downloaded", time: "07:46", wallpaper: "#2f4a3a",
    apps: [
      { id: "messages", n: "Messages", icon: "💬", colour: "#2e9d5b", badge: "1" },
      { id: "calls", n: "Phone", icon: "📞", colour: "#2e7d32", badge: "1" },
      { id: "gate", n: "GateKeeper", icon: "🚧", colour: "#c77d14", badge: "1", tabs: ["Kale Estate gate"], empty: "No alerts", feed: [
        { who: "Kale Estate gate", t: "Code 07 (T. Haddon) opened the gate · Unread", at: "Fri 23:41" },
        { who: "Kale Estate gate", t: "Code 09 (O. Lisle) opened the gate · Read 22:36", at: "Fri 22:10" },
        { who: "Kale Estate gate", t: "Event mode off. The gate is closed", at: "Fri 21:45" },
        { who: "Kale Estate gate", t: "Event mode on. The gate is held open", at: "Fri 17:00" },
        { who: "Kale Estate gate", t: "Code 04 (N. Kerr) opened the gate · Read 08:20", at: "Fri 08:12" },
        { who: "Kale Estate gate", t: "Code 07 (T. Haddon) opened the gate · Read 08:20", at: "Fri 07:55" },
        { who: "Kale Estate gate", t: "Code 11 (J. Mason) opened the gate · Read 08:20", at: "Fri 07:26" } ] },
      { id: "notes", n: "Notes", icon: "📝", colour: "#d4a017" },
      { id: "clock", n: "Clock", icon: "⏰", colour: "#222", stub: ["Alarms", "05:45  Every day  Vintage"] },
      { id: "weather", n: "Weather", icon: "⛅", colour: "#3a8dde", stub: ["Ashby Valley", "Frost risk: low", "High 24°  Low 9°"] },
      { id: "calc", n: "Calculator", icon: "🧮", colour: "#ff9500", stub: ["14.2"] },
      { id: "camera", n: "Camera", icon: "📷", colour: "#444", stub: ["The camera opens to a dark lens. Nothing to see."] },
      { id: "settings", n: "Settings", icon: "⚙️", colour: "#6b7280" }
    ],
    messages: [
      { with: "Tess", msgs: [
        { at: "Thu 16:38", from: "me", t: "Can you pop into the office before you head off?" },
        { at: "Thu 16:39", from: "them", t: "Sorry already left! First thing tomorrow?" },
        { at: "Thu 16:52", from: "me", t: "Fine." },
        { at: "Fri 21:58", from: "me", t: "Bring the deposit book Monday 8am. Priya will be there. Don't make me do this the hard way." },
        { at: "Fri 22:03", from: "them", t: "Please can we talk tonight" },
        { at: "Fri 22:05", from: "me", t: "No. Monday." } ] },
      { with: "Owen", msgs: [
        { at: "Wed 07:15", from: "them", t: "running late sorry be there by 9" },
        { at: "Fri 22:40", from: "me", t: "I know you took the Reserve. Bring it back tomorrow or I call the police." } ] },
      { with: "Jordy", msgs: [
        { at: "Thu 17:12", from: "me", t: "Good work today. You're on the 9.30 plunge on 6 tomorrow, it's on the roster." },
        { at: "Thu 17:20", from: "them", t: "Sweet as" },
        { at: "Fri 23:06", from: "me", t: "Nothing logged on 6 at 9.30. I've done it. We'll talk Monday.", read: "Read 23:19" } ] },
      { with: "Nadia", msgs: [
        { at: "Fri 21:49", from: "them", t: "I shouldn't have said that in front of everyone. Still think the sale is wrong. I'll be in at 9 to do the pump-overs." },
        { at: "Fri 21:52", from: "me", t: "Noted. Get some sleep." } ] },
      { with: "Grant Whitfield (Te Awa)", msgs: [
        { at: "Thu 10:02", from: "them", t: "Good to see you yesterday Martin. Board is keen. Can we sign Monday?" },
        { at: "Thu 10:30", from: "me", t: "One thing to sort on the events side first. Will let you know." },
        { at: "Fri 21:24", from: "me", t: "After tonight it's a no, Grant. I'm not selling. Sorry." },
        { at: "Fri 21:37", from: "them", t: "You'll regret this, Martin. I'm not done with you." } ] },
      { with: "Priya Nair", msgs: [
        { at: "Thu 16:24", from: "me", t: "Thanks for today. Mon 8am in my office. Bring everything." },
        { at: "Thu 16:26", from: "them", t: "Will do. You've got the printout. I'll bring the statements." } ] },
      { with: "Leigh ❤️", msgs: [
        { at: "Fri 17:58", from: "them", t: "Have a good night with the crew. Call me later?" },
        { at: "Fri 18:01", from: "me", t: "Will do x" } ] }
    ],
    calls: [
      { at: "Fri 23:38", who: "Tess", dir: "missed", len: "" },
      { at: "Fri 20:04", who: "Leigh ❤️", dir: "out", len: "5 min" },
      { at: "Thu 15:40", who: "Priya Nair", dir: "in", len: "4 min" }
    ],
    notes: [
      { title: "Vintage", at: "Fri", t: "T6 Syrah going well, plunge 3x a day\nT4 T5 sealed\nBond: count Reserve after vintage" }
    ],
    settings: [
      ["Phone name", "Martin's phone"],
      ["Last unlocked", "Friday 23:07"],
      ["Downloaded by", "Phone and tech team, from the phone seized in Martin's office"]
    ]
  },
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
      { id: "maps", n: "Maps", icon: "🗺️", colour: "#34a853", acct: { user: "t.haddon", email: "t\u2022\u2022\u2022\u2022@nimbus.mail", since: "2014", signedIn: "Since August", privacy: [["Location history", "On"], ["Web and app activity", "On"]] },
        maps: { home: "Home", work: "Kale Estate", recent: [["Ashby supermarket", "Thu"], ["Kale Estate", "Wed"], ["Ashby Party Hire", "Tue"], ["Henderson farm, Ridge Road", "Mon"]], timeline: "Location history is on. Your timeline is saved to your Nimbus account. Sign in on the web to see it." } },
      { id: "mail", n: "Mailbox", icon: "✉️", colour: "#2563eb", acct: { user: "Tess Haddon", email: "t.haddon@nimbus.mail", since: "2011", signedIn: "Since August", privacy: [["Load remote images", "On"], ["Read receipts", "Off"]] } },
      { id: "store", n: "App Market", icon: "🛍️", colour: "#1e88e5", stub: ["Updates", "All apps are up to date"] },
      { id: "snapz", acct: { user: "tessh_88", email: "t\u2022\u2022\u2022\u2022@nimbus.mail", mobile: "Verified", since: "March 2016", signedIn: "Since August", privacy: [["Who can contact me", "Friends"], ["See my location", "Ghost mode"], ["Who can view my story", "Friends"]] }, n: "Snapz", icon: "👻", colour: "#f5c518", tabs: ["Chats", "Map"], empty: "No chats", feed: [
        { who: "Kale Estate crew", t: "You sent a video: Martin's speech 🎤 · Opened by 4", at: "Fri 20:34" },
        { who: "Kirsty", t: "Sent you a snap · Opened", at: "Fri 18:22" },
        { who: "Callum", t: "Chat · Opened", at: "Fri 17:05" },
        { who: "Map", t: "Ghost mode is on. Friends can't see your location.", at: "" } ] },
      { id: "loopr", acct: { user: "@tesshaddon", email: "t\u2022\u2022\u2022\u2022@nimbus.mail", since: "July 2020", signedIn: "Since August", privacy: [["Private account", "Off"], ["Watch history", "On"], ["Liked videos", "Only me"]] }, n: "Loopr", icon: "🎬", colour: "#111", tabs: ["For you", "Watch history"], empty: "No videos watched", feed: [
        { who: "Watch history", t: "11 videos: dogs, recipes, home renovation", at: "Fri 22:44 to 23:09" },
        { who: "Watch history", t: "4 videos: wedding table settings", at: "Thu 21:30" },
        { who: "Watch history", t: "Car show highlights: a tan '68 Beetle, full restore", at: "Wed 20:12" } ] },
      { id: "facepage", acct: { user: "Tess Haddon", email: "t\u2022\u2022\u2022\u2022@nimbus.mail", mobile: "Verified", since: "May 2009", signedIn: "Since August", privacy: [["Who can see your posts", "Friends"], ["Location history", "Off"], ["Face recognition", "Off"]] }, n: "Facepage", icon: "👥", colour: "#3b5ccc", tabs: ["Feed", "Your posts", "Market"], empty: "Nothing in your feed yet", feed: [
        { who: "Your post", t: "Last pick done! 🍇 Team barbecue tonight at the cellar door · 23 likes", at: "Fri 17:48" },
        { who: "Kale Estate", t: "Vintage is in. Thank you to our amazing crew! 🍷 · 41 likes", at: "Fri 12:30" },
        { who: "Market · Saved", t: "Marquee fairy lights, 20 m string · $120 · Ashby", at: "Thu 21:52" },
        { who: "Sponsored", t: "Find relatives you never knew you had. Family-tree DNA kit, 40% off this week", at: "Thu 08:15" },
        { who: "Ashby Times", t: "Colt pistol once owned by a US president to go under the hammer", at: "Wed 07:30" },
        { who: "Ashby Events Ltd (page)", t: "Page you manage · No posts yet", at: "" } ] },
      { id: "puzzle", n: "Wordgrid", icon: "🧩", colour: "#7b5ea7", stub: ["Daily puzzle · solved Friday", "Streak 46 days", "Best score 340"] },
      { id: "music", n: "Tunes", icon: "🎵", colour: "#e91e63", stub: ["Library", "Recently played: Summer Mix"] },
      { id: "settings", n: "Settings", icon: "⚙️", colour: "#6b7280" }
    ],
    mail: [
      { from: "Nimbus", addr: "no-reply@nimbus.mail", at: "Sat 02:00", sub: "Your backup is complete", body: "Your phone was backed up to Nimbus at 02:00.\n\nPhotos, messages, notes and settings are included." },
      { from: "Sophie Henderson", addr: "sophie.h@nimbus.mail", at: "Fri 16:12", sub: "Seating plan v3", body: "Hi Tess,\n\nHere's v3! Long tables like we talked about. Can you check it fits the marquee?\n\nSophie x" },
      { from: "Ashby Party Hire", addr: "bookings@ashbypartyhire.example", at: "Thu 11:05", sub: "Marquee booking confirmed: Tues 8th", body: "Hi Tess,\n\nConfirming the 12 x 24 m marquee for delivery Tuesday 8th, set-up by 2pm.\n\nThanks,\nGav" },
      { from: "Kale Estate (shared calendar)", addr: "calendar@nimbus.mail", at: "Wed 09:00", sub: "Reminder: end-of-vintage barbecue, Fri 5.30pm", body: "Staff barbecue at the cellar door, Friday 5.30pm. All welcome!" },
      { from: "Wordgrid", addr: "hello@wordgrid.example", at: "Tue 08:00", sub: "46 days in a row! 🔥", body: "Keep your streak going: today's puzzle is ready." }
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
        { at: "Wed 11:31", from: "me", t: "Got it, thanks Sophie! All sorted. Talk soon about the marquee x" } ] },
      { with: "Kale Estate crew", msgs: [
        { at: "Fri 09:12", from: "Nadia", t: "BBQ tonight from 5:30 at the cellar door. Last pick is done 🍇 bring a plate if you want, Martin's doing the meat" },
        { at: "Fri 09:20", from: "Owen", t: "🙌" },
        { at: "Fri 09:41", from: "me", t: "I'm doing salads and dessert, don't bring more pav Jordy 😂" },
        { at: "Fri 09:45", from: "Jordy", t: "no promises" } ] },
      { with: "Mum", msgs: [
        { at: "Thu 19:30", from: "them", t: "Are you and Callum still coming for Christmas lunch? Bring Biscuit x" },
        { at: "Thu 20:02", from: "me", t: "Yes we'll be there. Might be a bit late, busy week x" } ] },
      { with: "Kirsty", msgs: [
        { at: "Wed 18:05", from: "them", t: "Drinks Saturday?? I need a catch up" },
        { at: "Wed 18:40", from: "me", t: "Can't this weekend, work stuff. Soon though!" } ] }
    ],
    calls: [
      { at: "Fri 23:38", who: "Martin", dir: "out", len: "No answer" },
      { at: "Fri 17:40", who: "Callum", dir: "in", len: "1 min" },
      { at: "Thu 20:05", who: "Mum", dir: "out", len: "22 min" },
      { at: "Thu 16:41", who: "Martin", dir: "missed", len: "" },
      { at: "Wed 10:02", who: "Sophie Henderson", dir: "in", len: "6 min" }
    ],
    bank: {
      accounts: [
        { n: "Everyday (T Haddon)", bal: "$412.18", tx: [
          ["Thu", "Transfer from Ashby Events Ltd", "+$2,000.00"],
          ["Tue", "Power bill", "-$212.60"],
          ["Mon", "Ashby Fresh supermarket", "-$186.40"] ] },
        { n: "Ashby Events Ltd", bal: "$1,206.40", tx: [
          ["Thu", "Transfer to Everyday (T Haddon)", "-$2,000.00"],
          ["Sep", "HENARE  wedding deposit", "+$4,000.00"],
          ["2 wks ago", "Transfer to Everyday (T Haddon)", "-$3,500.00"],
          ["Sep", "SUTTON  engagement deposit", "+$2,000.00"],
          ["Aug", "LIU M  wedding deposit", "+$3,500.00"] ] }
      ]
    },
    photos: [
      { src: "photos/phone/biscuit-couch.jpg", at: "Wed", cap: "" },
      { src: "photos/phone/callum.jpg", at: "Tue", cap: "" },
      { src: "photos/phone/house-car.jpg", at: "Mon", cap: "" },
      { src: "photos/phone/biscuit-river.jpg", at: "Sun", cap: "" },
      { src: "photos/phone/house.jpg", at: "Sun", cap: "" }
    ],
    notes: [
      { title: "Henderson wedding", at: "Wed", t: "200 guests. Marquee Tues 8th. Ring caterer re numbers!! Sophie wants the long tables." },
      { title: "To do", at: "Mon", t: "Ring installer about back camera (still down since March)\nOrder more tasting glasses\nRoster for New Year weekend" },
      { title: "", at: "Thu", t: "pay back by Xmas\n38.4" }
    ],
    settings: [
      ["Phone name", "Tess's phone"],
      ["Restored by", "Digital forensics unit, from the cloud backup of Saturday 12 December, 02:00"],
      ["Cloud account", "t.haddon (Nimbus)"],
      ["Location history", "On. Saved to your Nimbus account"]
    ]
  }
};
