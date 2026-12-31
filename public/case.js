/* The Enquiry, Case 1 "The Last Pour": case content for the playable demo.
   Facts come from the v2 design tab of the Case 1 Doc. Hand-written, plain data. */
window.CASE = (() => {
const T = (s, x) => ({ t: s, x });

/* Documents and results. code: evidence code from the v2 list. text: what the player reads.
   brief: what a character is told when the item is put to them. tl: timeline entries. */
const DOCS = {
  /* Online accounts, IP addresses and the estate router (Steve, 31 Dec): providers return account details and login
     addresses, never messages. Most addresses are shared New Zealand mobile or rural roaming ones that lead nowhere;
     the internet company that runs a fixed address can say whose it is. */
  TSOC: { n: "Social media account data: Tess Haddon", src: "Facepage, Snapz and Loopr, under a production order", text: `SOCIAL MEDIA RETURNS - Tess Haddon
Production order served on three providers, after a preservation request. Times are New Zealand time.
Messages, posts and photos are not included. The providers are overseas and release content only through a formal request between governments, which takes months.

FACEPAGE   account "Tess Haddon"
Email t.haddon@nimbus.mail   Verified mobile 021 448 2190   Created May 2009
Fri 12:18  app session              203.0.113.58     port not recorded
Fri 20:34  app session              203.0.113.58     port not recorded
Fri 22:44  app session              198.51.100.214   port not recorded
Fri 23:46  app session              203.0.113.58     port not recorded
Sat 00:21  app session              192.0.2.140      port not recorded
Sat 07:20  login, new device (NV-7) 198.51.100.214   port not recorded

SNAPZ   user tessh_88
Email t.haddon@nimbus.mail   Verified mobile 021 448 2190   Created March 2016
Fri 20:41  app opened               203.0.113.58
Fri 23:35  app opened               198.51.100.7
Sat 07:12  login, new device        198.51.100.214

LOOPR   user @tesshaddon
Email t.haddon@nimbus.mail   Created July 2020
Fri 22:16  app opened               192.0.2.17
Sat 07:15  login, new device        198.51.100.214

The providers don't know who an IP address belongs to. The internet company that runs it may.`, brief: "Records from Facepage, Snapz and Loopr for Tess's accounts: account details and the internet addresses each app was used from, Friday to Saturday. No messages or posts." },
  NSOC: { n: "Social media account data: Nadia Kerr", src: "Facepage, under a production order", text: `SOCIAL MEDIA RETURNS - Nadia Kerr
Production order served on Facepage, after a preservation request. Times are New Zealand time. Messages and posts are not included.
Snapz and Loopr found no account for her name, email or number.

FACEPAGE   account "Nadia Kerr"
Email nadia.kerr@kiwimail.example   Verified mobile 021 774 3920   Created August 2011
Fri 08:31  app session    203.0.113.58     port not recorded
Fri 22:26  app session    203.0.113.201    port not recorded
Sat 00:19  app session    203.0.113.201    port not recorded
Sat 00:52  app session    198.51.100.7     port not recorded
Sat 08:40  app session    198.51.100.7     port not recorded`, brief: "Records from Facepage for Nadia's account: account details and the internet addresses it was used from, Friday to Saturday. No messages or posts." },
  OSOC: { n: "Social media account data: Owen Lisle", src: "Facepage and Loopr, under a production order", text: `SOCIAL MEDIA RETURNS - Owen Lisle
Production order served on Facepage and Loopr, after a preservation request. Times are New Zealand time. Messages, posts and listings are not included.
Snapz found no account for his name, email or number.

FACEPAGE   account "Owen Lisle"
Email owen.lisle94@kiwimail.example   Verified mobile 022 190 6648   Created June 2012
Fri 12:40  app session    198.51.100.7     port not recorded
Fri 22:58  app session    192.0.2.140      port not recorded
Sat 09:15  app session    192.0.2.17       port not recorded

LOOPR   user @owen_l94
Email owen.lisle94@kiwimail.example   Created March 2021
Sat 00:38  app opened     192.0.2.140`, brief: "Records from Facepage and Loopr for Owen's accounts: account details and the internet addresses they were used from. No messages, posts or listings." },
  GSOC: { n: "Social media account data: Grant Whitfield", src: "Facepage, under a production order", text: `SOCIAL MEDIA RETURNS - Grant Whitfield
Production order served on Facepage, after a preservation request. Times are New Zealand time. Messages and posts are not included.
Snapz and Loopr found no account for his name, email or number.

FACEPAGE   account "Grant Whitfield"
Email g.whitfield@tewaawine.example   Verified mobile 021 330 5582   Created January 2010
Fri 13:05  app session    192.0.2.17       port not recorded
Fri 21:52  app session    198.51.100.150   port not recorded
Fri 23:31  app session    198.51.100.150   port not recorded
Sat 07:48  app session    198.51.100.150   port not recorded`, brief: "Records from Facepage for Grant Whitfield's account: account details and the internet addresses it was used from. No messages or posts." },
  IPESTATE: { n: "IP address check: 203.0.113.58", src: "Tui Fibre (internet provider)", text: "Tui Fibre: 203.0.113.58 is a fixed address on a business fibre account, and nobody else uses it. Account holder: Kale Estate Ltd, 1184 Ashby Valley Road. It has been the estate's address since 2019. The estate's office router runs its staff and guest Wi-Fi through it.", brief: "The internet company says 203.0.113.58 is Kale Estate's own fixed internet address, used by the estate's staff and guest Wi-Fi." },
  IPHOME: { n: "IP address check: 198.51.100.214", src: "Tui Fibre (internet provider)", text: "Tui Fibre: 198.51.100.214 is a home fibre address that changes hands from time to time. From Thursday 26 March to Sunday 29 March it was assigned to the account of Callum Haddon, 14 Kowhai Street, Ashby.", brief: "The internet company says 198.51.100.214 was the Haddons' home internet at 14 Kowhai Street that weekend." },
  IPOAK: { n: "IP address check: 203.0.113.201", src: "Tui Fibre (internet provider)", text: "Tui Fibre: 203.0.113.201 is a fixed address on a business fibre account. Account holder: The Oak Room, 22 Main Street, Ashby. It runs the bar's guest Wi-Fi.", brief: "The internet company says 203.0.113.201 is The Oak Room's guest Wi-Fi, in Ashby." },
  IPGRANT: { n: "IP address check: 198.51.100.150", src: "Tui Fibre (internet provider)", text: "Tui Fibre: 198.51.100.150 is a home fibre address that changes hands from time to time. On Friday 27 and Saturday 28 March it was assigned to the account of Grant Whitfield, Ponsonby, Auckland.", brief: "The internet company says 198.51.100.150 was Grant Whitfield's home internet in Auckland that weekend." },
  ROUTER: { n: "Estate router: Wi-Fi device log", src: "Kale Estate office router, downloaded by your team", text: `KALE ESTATE OFFICE ROUTER - Wi-Fi device log - Fri 07:00 to Sat 08:30
Internet address 203.0.113.58 (Tui Fibre). Networks: KaleEstate-Staff (password) and KaleEstate-Guest (open).
A device shows by the name it gives itself, with its hardware (MAC) address.

Day Time   Event   Network            Device name     MAC address
Fri 07:31  JOINED  KaleEstate-Staff   JORDY-PHONE     52:7A:19:C3:0E:88
Fri 07:44  JOINED  KaleEstate-Staff   Martin-phone    3C:A1:5E:72:9B:10
Fri 07:56  JOINED  KaleEstate-Staff   NV-7            8E:2F:61:0B:44:D7
Fri 08:13  JOINED  KaleEstate-Staff   Nadia K         A4:03:D8:6F:21:5C
Fri 17:08 to 18:04  14 devices join KaleEstate-Guest (barbecue guests). All had left by 21:50.
Fri 21:39  LEFT    KaleEstate-Staff   Nadia K         A4:03:D8:6F:21:5C
Fri 21:54  LEFT    KaleEstate-Staff   JORDY-PHONE     52:7A:19:C3:0E:88
Fri 22:04  LEFT    KaleEstate-Staff   NV-7            8E:2F:61:0B:44:D7
Fri 23:43  JOINED  KaleEstate-Staff   NV-7            8E:2F:61:0B:44:D7
Sat 00:06  LEFT    KaleEstate-Staff   NV-7            8E:2F:61:0B:44:D7
Sat 07:31  JOINED  KaleEstate-Staff   JORDY-PHONE     52:7A:19:C3:0E:88

Martin-phone stayed connected from 07:44 Friday to the end of the log. A phone joins by itself when it comes in range of a network it has been on before.`, brief: "The estate router's Wi-Fi log: a phone calling itself NV-7 joined the staff Wi-Fi at 07:56 Friday, left at 22:04, joined again at 23:43 and left at 00:06.", tl: [T("Fri 23:43", "A phone named NV-7 joins the estate staff Wi-Fi"), T("Sat 00:06", "NV-7 leaves the estate staff Wi-Fi")] },
  ROSTER: { n: "Plunge roster", src: "Scene", text: "Roster on the ferment room wall: \"Fri 21:30 plunge: Jordy\".", brief: "The roster on the ferment room wall: \"Fri 21:30 plunge: Jordy\".", tl: [T("Fri 21:30", "Jordy rostered to plunge tank 6")] },
  TABLET: { n: "Tank tablet", src: "Scene", text: "Last entry on the ferment room tablet: \"MK 23:05 T6 Brix 14.2, 28C, plunged\". There is no entry at 21:30.", brief: "Tank tablet log: last entry \"MK 23:05 T6 Brix 14.2, 28C, plunged\". No entry at 21:30.", tl: [T("Fri 23:05", "Martin logs tank 6 on the tablet (alive)"), T("Fri 21:30", "No plunge logged at 21:30")] },
  SHED: { n: "Bond shed gap", src: "Scene", text: "A gap of six cases in the stacked 2019 Reserve Syrah pallets in the bond shed.", brief: "Photo of the bond shed: six cases of 2019 Reserve Syrah missing from the stack.", tl: [] },
  OFFICE: { n: "Martin's office", src: "Scene", text: "Martin's phone on its charger, desk lamp on. A sticky note: \"Deposit book, Mon 8am, Priya\". The top right drawer, labelled \"Events deposits\", is empty. A camera recorder on the shelf: CAM-01 shows the front yard, CAM-02 is black.", brief: "Martin's office: a camera recorder on the shelf (CAM-01 front yard, CAM-02 black); a sticky note \"Deposit book, Mon 8am, Priya\" and the empty drawer labelled \"Events deposits\".", tl: [] },
  DOOR: { n: "Ferment room door", src: "Scene", text: "Heavy steel door. A hasp on the outside with a steel peg on a chain. It can't be latched from inside and has no lock.", brief: "Photo of the ferment room door: a hasp and peg on the outside only.", tl: [] },
  PRINTPHOTO: { n: "Boot print photo", src: "Scene", text: "Partial boot print in the purple lees by tank 6: small, ribbed tread, worn left heel.", brief: "Photo of a partial boot print in the lees by tank 6: small, ribbed tread, worn left heel.", tl: [] },
  BLOOD: { n: "Platform blood", src: "Scene", text: "A small smear of blood on the steel lip of the tank 6 access platform, 1.2 m off the floor.", brief: "Photo of a smear of blood on the lip of the tank 6 platform.", tl: [] },
  SCREEN: { n: "Panel screen", src: "Scene", text: "The corridor gas panel shows its last five events: \"07:50 mute expired\", \"07:42 fan ON manual\" and three CO2 readings. The full log needs a download.", brief: "The gas panel screen: \"07:50 mute expired\", \"07:42 fan ON manual\".", tl: [T("Sat 07:42", "Fan switched on by hand (panel screen)"), T("Sat 07:50", "Alarm mute expired (panel screen)")] },
  PM: { n: "Post-mortem", src: "Pathologist", text: "Cause of death: carbon dioxide asphyxia. Fresh blunt trauma to the front of the head: a straight-edged bruise and split across the forehead from a ledge-like edge about 1 to 1.5 m high, enough to knock him out. It is not the kind of injury a man gets from collapsing to the floor. Fresh grip bruises on both upper arms. Blood alcohol 0.04. Death between 23:30 and 02:00. Lividity shows he died lying face down, so he was moved after death.", brief: "Post-mortem: carbon dioxide asphyxia; blow to the forehead from a ledge-like edge, not from a collapse; fresh grip bruises on both upper arms; death between 23:30 and 02:00; he died face down and was moved later.", tl: [T("Fri 23:30", "Earliest time of death (post-mortem)"), T("Sat 02:00", "Latest time of death (post-mortem)")] },
  PANEL: { n: "Gas panel log", src: "Estate gas panel", text: `KALE ESTATE – WINERY GAS PANEL – FERMENT ROOM – EVENT LOG
Fri 18:00 to Sat 08:00. Floor CO2 sensor, 0.3 m. Alarm set point 1.5%.
Fri 18:00  CO2 floor 0.1%   Fan ON (auto)
Fri 21:00  CO2 floor 0.1%
Fri 23:00  CO2 floor 0.1%
Fri 23:50  MANAGER OVERRIDE: ALARM MUTED 8 H
Fri 23:51  EXTRACTION FAN OFF (MANUAL, MANAGER CODE)
Fri 23:55  CO2 floor 0.2%
Sat 00:00  CO2 floor 0.6%
Sat 00:05  CO2 floor 1.1%
Sat 00:07  CO2 HIGH. Alarm muted, not sounded.
Sat 00:10  CO2 floor 1.7%
Sat 00:15  CO2 floor 2.4%
Sat 00:20  CO2 floor 3.0%
Sat 00:30  CO2 floor 4.7%
Sat 00:45  CO2 floor 8.0%
Sat 01:00  CO2 floor 10.2%
Sat 02:00  CO2 floor 13.8%
Sat 04:00  CO2 floor 15.3%
Sat 07:30  CO2 floor 15.6%
Sat 07:42  EXTRACTION FAN ON (MANUAL)
Sat 07:45  CO2 floor 9.0%
Sat 07:50  ALARM MUTE EXPIRED. ALARM: CO2 HIGH (floor 3.2%)
Sat 07:56  Alarm cleared, level below set point (floor 1.3%)

Estate record sent with it: "Panel manager code holders, this vintage: M. Kale, T. Haddon, N. Kerr." Switching the fan on needs no code; switching it off or muting the alarm does.`, brief: "Gas panel log: 23:50 Friday alarm muted 8 h by manager override; 23:51 extraction fan OFF with the manager code; CO2 rising from 00:00; 07:42 Saturday fan ON by hand; 07:50 mute expired. The log names no one. Estate record: manager code holders this vintage are M. Kale, T. Haddon, N. Kerr.", tl: [T("Fri 23:50", "Alarm muted 8 h with the manager code"), T("Fri 23:51", "Extraction fan switched off with the manager code"), T("Sat 00:20", "Floor CO2 3%"), T("Sat 00:45", "Floor CO2 8%"), T("Sat 07:42", "Fan switched on by hand"), T("Sat 07:50", "Alarm mute expired")] },
  STAFF: { n: "Staff list and sign-in book", src: "Kale Estate office", text: `STAFF ON THE BOOKS
Martin Kale, owner and winemaker
Nadia Kerr, winemaker
Tess Haddon, events and cellar door manager
Jordy Mason, cellar hand (vintage)
Owen Lisle, vineyard hand (part-time)

STAFF SIGN-IN BOOK, FRIDAY
06:48  N. Kerr
07:29  J. Mason
08:02  O. Lisle
09:15  T. Haddon
Nobody signed out. Written across the bottom of the page: "Staff BBQ 5.30, cellar door. All welcome!"`, brief: "Staff list and Friday sign-in book: Nadia Kerr, Jordy Mason, Owen Lisle and Tess Haddon all signed in on Friday morning. Nobody signed out. Staff barbecue from 17:30 at the cellar door.", tl: [] },
  GATE: { n: "Gate log", src: "Estate gate keypad", text: `KALE ESTATE – GATE ACCESS LOG – Thu 00:00 to Sat 08:00
Entry codes are personal to each holder. Exits are logged by sensor.
Thu 07:29  ENTRY  Code 11  J. Mason
Thu 07:58  ENTRY  Code 07  T. Haddon
Thu 08:10  ENTRY  Code 04  N. Kerr
Thu 08:40  ENTRY  Code 09  O. Lisle
Thu 16:32  EXIT   (sensor)
Thu 17:04  EXIT   (sensor)
Thu 17:21  EXIT   (sensor)
Thu 18:02  EXIT   (sensor)
Fri 07:26  ENTRY  Code 11  J. Mason
Fri 07:55  ENTRY  Code 07  T. Haddon
Fri 08:12  ENTRY  Code 04  N. Kerr
Fri 17:00  GATE HELD OPEN (event mode). Entries and exits not logged.
Fri 21:45  GATE CLOSED. Event mode off.
Fri 21:55  EXIT   (sensor)
Fri 22:05  EXIT   (sensor)
Fri 22:10  ENTRY  Code 09  O. Lisle
Fri 22:31  EXIT   (sensor)
Fri 23:41  ENTRY  Code 07  T. Haddon
Sat 00:08  EXIT   (sensor)
Sat 07:31  ENTRY  Code 11  J. Mason
Earlier days available on request (same pattern: Code 11, J. Mason, each weekday morning).`, brief: "Gate keypad log: entries by personal code. Fri 21:55 exit (sensor); 22:05 exit; 22:10 entry code 09 O. Lisle; 22:31 exit; 23:41 entry code 07 T. Haddon; Sat 00:08 exit; Sat 07:31 entry code 11 J. Mason. Jordy uses his own code 11 every weekday morning. Gate held open 17:00 to 21:45 Friday.", tl: [T("Fri 17:00", "Gate held open for the barbecue"), T("Fri 21:45", "Gate closed, exits now by sensor"), T("Fri 21:55", "Exit by sensor"), T("Fri 22:05", "Exit by sensor"), T("Fri 22:10", "Entry, code 09 O. Lisle"), T("Fri 22:31", "Exit by sensor"), T("Fri 23:41", "Entry, code 07 T. Haddon"), T("Sat 00:08", "Exit by sensor"), T("Sat 07:31", "Entry, code 11 J. Mason")] },
  LMAT: { n: "Lab test: floor mat", src: "Forensic lab", text: "The purple-red sludge on the driver's floor mat from Tess Haddon's car is red wine lees: grape skins, seeds and spent yeast from a ferment. It is the same kind of material as the lees sampled from the ferment room floor by tank 6. The lab can't say when it got onto the mat, or tie it to one tank over another, because the estate's red ferments are all the same grape.", brief: "Lab: the sludge on your floor mat is red ferment lees, the same kind as on the ferment room floor. When it got there can't be told.", tl: [] },
  LBULB: { n: "Lab test: headlight bulb", src: "Forensic lab", text: "The left headlight bulb from Tess Haddon's car failed from age and wear. The filament burned through where it had thinned. There's no sign of a knock or a crash. The lab can't say when it failed.", brief: "Lab: your left headlight bulb wore out; no sign of a knock. When it failed can't be told.", tl: [] },
  LTOOL: { n: "Lab test: plunging tool", src: "Forensic lab", text: "The plunging tool from the ferment room floor. Martin Kale's fingerprints and DNA are on the handle, and nobody else's. No blood, hair or tissue anywhere on it, and no damage that fits a blow to someone's head.", brief: "Lab: only Martin's prints and DNA on the plunging tool, and no sign it was used to hit anyone.", tl: [] },
  LBOOT: { n: "Lab test: gumboots", src: "Forensic lab", text: "The scientist compared the green Fieldmaster gumboots seized from Tess Haddon's home with the scene examiner's photo of the boot print in the lees by tank 6. Same size, same ribbed tread pattern, and the same wear on the outside edge of the left heel. The boots have been scrubbed and washed, so nothing from the winery floor is left on them. The scientist's view: the print could have been made by this boot, and the heel wear makes another boot unlikely.", brief: "Lab: the gumboots from Tess's home match the boot print in the lees, down to the worn left heel. Washed clean, so no lees left on them.", tl: [] },
  GLASS: { n: "Lab test: wine glass", src: "Toxicology lab", text: "The glass held red wine, 13.5% alcohol. No drugs, poisons or other substances were found in the wine or on the glass. Only Martin's fingerprints and saliva are on the glass. His blood alcohol of 0.04 fits one or two glasses.", brief: "Lab test: the wine glass held plain red wine with no drugs or poison, and only Martin's prints.", tl: [] },
  PRINTX: { n: "Forensic scene exam", src: "Forensic team", text: "The scene wasn't secured on Day 1. The lees by tank 6 are covered in crew and staff boot prints, so the original print can't be found or matched. Blood on the platform lip is Martin's. Prints on the door peg and the gas panel are smudged and unusable. The wine glass has Martin's prints only.", brief: "Forensic exam: the boot print was trampled before the team arrived and can't be matched; the platform blood is Martin's.", tl: [] },
  PRINTC: { n: "Forensic scene exam", src: "Forensic team", text: "The scene wasn't secured on Day 1, and the lees by tank 6 are now covered in crew and staff boot prints. From your Day 1 photo, the team matched the tread to a women's size 7 Fieldmaster gumboot with a worn left heel. A defence lawyer will say a photo match is weaker than the print itself. Blood on the platform lip is Martin's. Prints on the door peg and the gas panel are smudged and unusable. The wine glass has Martin's prints only.", brief: "Forensic exam: from your photo, the boot print matches a women's size 7 Fieldmaster gumboot with a worn left heel (the print itself was trampled); the platform blood is Martin's.", tl: [] },
  PRINT: { n: "Forensic scene exam", src: "Forensic team", text: "Boot print in the lees: a women's size 7 Fieldmaster gumboot with a worn left heel. Blood on the platform lip is Martin's. Prints on the door peg and the gas panel are smudged and unusable. The wine glass has Martin's prints only.", brief: "Forensic exam: the boot print is a women's size 7 Fieldmaster gumboot with a worn left heel; the platform blood is Martin's.", tl: [] },
  MPHONE: { n: "Martin's phone", src: "Phone download", text: "The phone and tech team downloaded Martin's phone. Look through it yourself: his messages, calls, notes and the estate's gate app.", log: `Texts, word for word:
Fri 21:24 Martin to Grant Whitfield (Te Awa Wine Group): "After tonight it's a no, Grant. I'm not selling. Sorry."
Fri 21:37 Grant Whitfield to Martin: "You'll regret this, Martin. I'm not done with you."
Fri 21:49 Nadia to Martin: "I shouldn't have said that in front of everyone. Still think the sale is wrong. I'll be in at 9 to do the pump-overs."
Fri 21:52 Martin to Nadia: "Noted. Get some sleep."
Fri 21:58 Martin to Tess: "Bring the deposit book Monday 8am. Priya will be there. Don't make me do this the hard way."
Fri 22:03 Tess to Martin: "Please can we talk tonight"
Fri 22:05 Martin to Tess: "No. Monday."
Fri 22:40 Martin to Owen: "I know you took the Reserve. Bring it back tomorrow or I call the police."
Fri 23:06 Martin to Jordy: "Nothing logged on 6 at 9.30. I've done it. We'll talk Monday." Read 23:19, no reply.
Gate alerts: Owen's code 22:10, read 22:36. Tess's code 23:41, unread.
Calls: Fri 20:04 Martin to Leigh Morgan, 5 minutes. Missed call from Tess at 23:38.
Last unlock: 23:07.`, brief: "Martin's phone: 21:24 Martin to Grant Whitfield of Te Awa Wine Group \"After tonight it's a no, Grant. I'm not selling.\"; 21:37 Grant \"You'll regret this, Martin. I'm not done with you.\"; 21:58 Martin to Tess \"Bring the deposit book Monday 8am. Priya will be there. Don't make me do this the hard way.\"; 22:03 Tess \"Please can we talk tonight\"; 22:05 Martin \"No. Monday.\"; 22:40 Martin to Owen \"I know you took the Reserve. Bring it back tomorrow or I call the police.\"; 23:06 Martin to Jordy \"Nothing logged on 6 at 9.30. I've done it. We'll talk Monday.\", read 23:19, no reply; gate alert for Owen's code 22:10, read 22:36; missed call from Tess 23:38; gate alert for Tess's code 23:41, unread; last unlock 23:07.", tl: [T("Fri 21:24", "Martin texts the buyer, Grant Whitfield: not selling"), T("Fri 21:37", "Grant Whitfield: \"You'll regret this\""), T("Fri 21:49", "Nadia texts Martin an apology"), T("Fri 21:58", "Martin texts Tess: bring the deposit book Monday"), T("Fri 22:03", "Tess: \"Please can we talk tonight\""), T("Fri 22:05", "Martin: \"No. Monday.\""), T("Fri 22:36", "Martin reads the gate alert for Owen's code"), T("Fri 22:40", "Martin texts Owen about the Reserve"), T("Fri 23:07", "Martin's last phone unlock (alive)"), T("Fri 23:38", "Missed call from Tess"), T("Fri 23:41", "Gate alert for Tess's code, unread")] },
  DOORKNOCK: { n: "Door-knock", src: "Valley door-knock", text: "VALLEY DOOR-KNOCK - Ashby Valley Road, near the Kale Estate gate. Area enquiry team notebook entries, Saturday.\n\n1171 Ashby Valley Rd (opposite the estate gate). Hine WALKER. Says she saw cars on Friday night and wants to talk to \"whoever's in charge\". Didn't want to give it on the doorstep. Kettle on. Follow up: interview.\n\n1176 Ashby Valley Rd. No answer at 14:10 or 15:30. Card left. Card in the front window: \"Room to let. Would suit a quiet, churchgoing person.\"\n\n1192 Ashby Valley Rd. Mr and Mrs BRENNAN, two houses down from the gate, back onto the estate's boundary. In bed by 23:00. Mrs Brennan woke about 23:20 to a vehicle idling on the road by the estate's back boundary, \"a diesel, I think\". Saw a spotlight sweeping the paddocks for about twenty minutes. Never saw the vehicle or its lights on the road. Went back to sleep. Mr Brennan heard nothing.\n\n1203 Ashby Valley Rd. Mr TUI, retired. Asleep by 21:30, heard nothing. Asked if police had seen his black lab, Harvey, missing since Thursday.\n\n1218 Ashby Valley Rd. Young couple, both on night shift at the hospital Friday. Nothing seen or heard.", brief: "Door-knock: the Brennans heard a vehicle idling by the estate's back boundary about 23:20 Friday and saw a spotlight sweeping the paddocks for about twenty minutes; they never saw the vehicle. Hine Walker, opposite the gate, saw cars that night.", tl: [T("Fri 23:20", "Vehicle idling by the back boundary, spotlight in the paddocks (Brennans)")] },
  SERVO: { n: "Service station camera", src: "Valley service station", text: "Camera on the valley road, 7 minutes from the estate gate. Plates are blown out by glare.\nFri 21:47 plain white ute heading toward town\nFri 22:03 silver sedan heading toward the estate\nFri 22:12 red hatchback, left headlight out, heading toward town\nFri 22:38 silver sedan heading toward town\nFri 22:51 dark 4WD with a dog box and a roof light bar, heading toward the estate\nFri 23:12 light-coloured car, make lost in glare, heading toward the estate\nFri 23:29 light-coloured car, make lost in glare, heading toward town\nFri 23:34 red hatchback, left headlight out, heading toward the estate\nSat 00:15 red hatchback, left headlight out, heading toward town\nSat 01:57 dark 4WD with a dog box and a roof light bar, heading toward town", brief: "Service station camera: a dark 4WD with a dog box and light bar toward the estate at 22:51 and back toward town at 01:57; a plain white ute toward town at 21:47; red hatchback with the left headlight out heading toward the estate at 23:34 and back toward town at 00:15; silver sedan toward the estate 22:03 and back 22:38; a light-coloured car, make lost in glare, toward the estate 23:12 and back 23:29. Plates unreadable.", tl: [T("Fri 21:47", "Plain white ute toward town (camera)"), T("Fri 22:03", "Silver sedan toward the estate (camera)"), T("Fri 22:12", "One-headlight red hatchback toward town (camera)"), T("Fri 22:38", "Silver sedan toward town (camera)"), T("Fri 22:51", "Dark 4WD with a dog box toward the estate (camera)"), T("Fri 23:12", "Light-coloured car toward the estate, glare (camera)"), T("Fri 23:29", "Light-coloured car toward town, glare (camera)"), T("Fri 23:34", "One-headlight red hatchback toward the estate (camera)"), T("Sat 00:15", "One-headlight red hatchback toward town (camera)"), T("Sat 01:57", "Dark 4WD with a dog box toward town (camera)")] },
  BARS: { n: "Town bar cameras", src: "Ashby bar cameras", text: "The Oak Room: Nadia Kerr arrives with a man at 22:20. At 23:20 they both go out the back door to the smoking courtyard, which has no camera. She comes back in at 00:12, he follows a minute later, and she leaves at 00:30. The bar's walls are wartime RAF memorabilia, including a framed gas mask and haversack with the service number still stencilled inside.\nThe Settler's Arms: Jordy Mason with friends, 22:15 to 01:30, on camera the whole time.", brief: "Bar cameras: Nadia at The Oak Room with a man from 22:20, out of view in the smoking courtyard 23:20 to 00:12, leaves 00:30; Jordy at The Settler's Arms 22:15 to 01:30.", tl: [T("Fri 22:15", "Jordy on camera at The Settler's Arms until 01:30"), T("Fri 22:20", "Nadia on camera at The Oak Room"), T("Fri 23:20", "Nadia out of camera view in the courtyard"), T("Sat 00:12", "Nadia back on camera at The Oak Room"), T("Sat 00:30", "Nadia leaves The Oak Room")] },
  MONEY: { n: "Estate bank and booking records", src: "Bank and the estate's booking system", text: `KALE ESTATE - EVENT BOOKINGS, July to February (booking system export)
Booked   Client             Event               Event date  Deposit quoted
08 Jul   Patel              Wedding             14 Feb      NZ$4,000
15 Jul   Morrison           Wedding             21 Mar      NZ$1,500
22 Jul   Ngata              50th birthday       9 Aug       NZ$1,200
29 Jul   Fraser             Wedding             7 Feb       NZ$3,500
05 Aug   Ashby Rotary       Dinner              30 Aug      NZ$900
12 Aug   Liu                Wedding             28 Feb      NZ$3,500
26 Aug   Bayview Dental     Staff party         12 Dec      NZ$2,500
02 Sep   O'Connor           Wedding             17 Jan      NZ$4,000
09 Sep   Henare             Wedding             10 Jan      NZ$4,000
23 Sep   Sutton             Engagement          4 Oct       NZ$2,000
30 Sep   Tane               Christening lunch   19 Oct      NZ$1,500
07 Oct   Ashby Golf Club    Prizegiving         29 Nov      NZ$3,000
21 Oct   Kaur               Wedding             24 Jan      NZ$3,000
04 Nov   McKenzie           Wedding             31 Jan      NZ$2,500
11 Nov   Valley Realty      Christmas party     13 Dec      NZ$1,800
25 Nov   Bishop             Wedding             14 Mar      NZ$3,500
02 Dec   Hohaia             Reunion             3 Jan       NZ$2,700
09 Dec   Tamati & Rose      Wedding             11 Apr      NZ$3,200
16 Dec   Ashby Tennis       Club dinner         21 Feb      NZ$2,500
13 Jan   Wilkins            Wedding             25 Apr      NZ$2,200
27 Jan   Coromandel Tours   Group tasting       7 Mar       NZ$2,000
10 Feb   Reid               Wedding             2 May       NZ$2,000

KALE ESTATE - TRADING ACCOUNT, money in, July to February (bank statement, other items left out by the bank's filter: deposits, transfers in)
02 Jul   Bayside Liquor (wholesale)         NZ$6,840
16 Jul   MORRISON DEP                       NZ$1,500
23 Jul   NGATA 50TH                         NZ$1,200
31 Jul   Bayside Liquor (wholesale)         NZ$5,210
06 Aug   ASHBY ROTARY                       NZ$900
28 Aug   Cellar door EFTPOS (August)        NZ$9,455
03 Sep   OCONNOR WEDDING                    NZ$4,000
30 Sep   Cellar door EFTPOS (September)     NZ$8,120
08 Oct   ASHBY GOLF CLUB                    NZ$3,000
31 Oct   Cellar door EFTPOS (October)       NZ$11,380
26 Nov   BISHOP DEPOSIT                     NZ$3,500
28 Nov   Bayside Liquor (wholesale)         NZ$7,015
17 Dec   ASHBY TENNIS CLUB                  NZ$2,500
31 Dec   Cellar door EFTPOS (December)      NZ$15,960
28 Jan   COROMANDEL TOURS                   NZ$2,000
31 Jan   Cellar door EFTPOS (January)       NZ$14,275
27 Feb   Cellar door EFTPOS (February)      NZ$12,890

MARTIN KALE - PERSONAL ACCOUNTS: nothing unusual. 3 Oct: his NZ$450,000 life policy changed to make Leigh Morgan the only beneficiary.`, brief: "Estate bank and booking records: 22 event bookings since July with the deposit each client was quoted, and the money that came into the estate's trading account over the same months. Martin's personal accounts: on 3 October he made Leigh Morgan the only beneficiary of his NZ$450,000 life policy.", tl: [T("Oct 3", "Martin makes Leigh the only beneficiary of his NZ$450,000 life policy")] },
  TPHONE: { n: "Tess's phone records", src: "Phone company", text: `MOBILE SUBSCRIBER RECORDS - returned under production order
Subscriber: Tess Haddon   Number: 021 448 2190
Handset IMEI 35 209611 482713 4 (every record below)

Day Time   Type   Dir  Other party         Duration  Cell
Thu 17:40   DATA                            14 min    VLY-03
Thu 20:05   VOICE  out  027 309 1146        22 min    ASH-02
Fri 17:40   VOICE  in   021 663 0571        1 min     VLY-03
Fri 20:34   DATA                            3 min     VLY-03
Fri 22:03   SMS    out  021 552 8034                  VLY-03
Fri 22:05   SMS    in   021 552 8034                  VLY-01
Fri 22:44   DATA                            25 min    ASH-02
Fri 23:35   DATA                            1 min     VLY-03
Fri 23:38   VOICE  out  021 552 8034        0 (no answer) VLY-03
Fri 23:52   DATA                            1 min     VLY-03
Sat 00:12   DATA                            1 min     VLY-03
Sat 00:41   DATA                            2 min     ASH-02
Sat 02:00   DATA                            6 min     ASH-02
Sat 06:52   DATA                            9 min     ASH-02
Sat 07:05   DATA                            4 min     ASH-02
Sat 08:31   VOICE  in   021 774 3920        3 min     ASH-02

CELL SITE KEY
ASH-02  Ashby, Kowhai St (east of town centre), sector 2
VLY-01  Ashby Valley Rd, lower valley mast, sector 1 (facing up the valley)
VLY-03  Ridge Rd mast, Ashby Valley, sector 3 (facing north-east, over the valley floor)

Same handset (IMEI 35 209611 482713 4) on every record from Thursday to Saturday.\n\nNumbers the phone team has identified: 021 552 8034 Martin Kale. 021 774 3920 Nadia Kerr. 021 663 0571 Callum Haddon. 027 309 1146 her mother.`, brief: "Your phone records: on the valley cell tower 23:35 to 00:12, a call to Martin at 23:38, and the same handset (IMEI 35 209611 482713 4) used from Thursday through to Saturday.", tl: [T("Fri 23:35", "Tess's phone on the valley tower until 00:12"), T("Fri 23:38", "Tess's phone calls Martin")] },
  TBACK: { n: "Back of Tess's phone (photo)", src: "Your photo, taken while she let you look at the phone", text: "Photo of the back of Tess Haddon's phone. Printed label: Model NV-7, A2219. IMEI 35 209611 482713 4.", brief: "A photo of the label on the back of Tess's phone: IMEI 35 209611 482713 4." },
  TSMUDGE: { n: "Screen of Tess's phone (photo)", src: "Your photo, taken while she let you look at the phone", text: "Photo of Tess Haddon's phone with the screen off, taken at an angle to the light. Faint finger marks, and a greasy swipe trace across the lower part of the glass.", brief: "A photo of the dark screen of Tess's phone, showing finger marks and a swipe trace on the glass." },
  TSIM: { n: "SIM card in Tess's phone (photo)", src: "Your photo, taken while she let you look at the phone", text: "Photo of the SIM card in Tess Haddon's phone. ICCID 89 64 01 0123 4567 8901 2. The phone company can tell you which mobile number this SIM belongs to.", brief: "A photo of the SIM card in Tess's phone: ICCID 89 64 01 0123 4567 8901 2." },
  TNOW: { n: "Tess's phone (handed over in interview)", src: "Looked through in the interview, with her agreement", text: "Tess handed you her phone. Look through it before you give it back.", brief: "Tess let you look through her phone (IMEI 35 209611 482713 4). It was factory reset at 06:52 on Saturday, so it holds nothing from before then; its settings show a cloud backup from Saturday 02:00.", tl: [T("Sat 06:52", "Tess's phone is factory reset")] },
  TLOC: { n: "Tess's cloud account: location history", src: "Nimbus (cloud account provider), under a production order", text: `NIMBUS ACCOUNT EXPORT - account t.haddon - Location history, Fri 17:00 to Sat 09:00
Points come from the phone. Accuracy is how far the real spot could be from the point. Gaps are times the phone saved nothing.

Fri 17:00 to 22:04   Work (Kale Estate)                          within 15 m
Fri 22:05            Leaving Work, driving                       within 40 m
Fri 22:12            Valley Road, by the service station, driving toward Ashby   within 60 m
Fri 22:31            Home (Ashby)                                 within 10 m
Fri 22:31 to 23:14   Home (Ashby)                                 within 10 m
Fri 23:15            Leaving Home, driving                        within 30 m
Fri 23:34            Valley Road, by the service station, driving toward Kale Estate   within 60 m
Fri 23:38            Valley Road, about 400 m before the Kale Estate gate, not moving   within 35 m
Fri 23:41            Kale Estate gate                             within 30 m
Fri 23:44            Kale Estate, behind the winery buildings     within 25 m
Fri 23:47            Kale Estate, winery buildings                within 20 m
Fri 23:52 to 23:57   No data
Fri 23:58            Kale Estate, office end of the winery        within 25 m
Sat 00:06            Kale Estate, behind the winery buildings     within 30 m
Sat 00:08            Kale Estate gate, driving                    within 40 m
Sat 00:15            Valley Road, by the service station, driving toward Ashby   within 60 m
Sat 00:34 to 06:51   Home (Ashby)                                 within 10 m
Sat 06:52            Last point from this phone. Location history turned off.`, brief: "Your cloud account's location history: home from 22:31, out again at 23:15, past the service station at 23:34, the estate gate at 23:41, at the winery buildings from 23:44 to 00:06, back out the gate at 00:08 and home at 00:34.", tl: [T("Fri 23:15", "Tess's phone leaves home (location history)"), T("Fri 23:44", "Tess's phone at the winery buildings until 00:06 (location history)"), T("Sat 00:34", "Tess's phone back home (location history)")] },
  TDL: { n: "Tess's phone: restored backup", src: "Digital forensics unit, from her phone and its cloud backup", text: `The digital forensics unit restored Tess Haddon's phone from her cloud backup of Saturday 02:00, from before it was factory reset at 06:52. Look through it.`, brief: "Your restored phone backup (wiped Sat 06:52): Martin's 21:58 text about the deposit book and Monday, your 22:03 plea to talk that night, his 22:05 'No. Monday.', your unanswered call to him at 23:38, and a banking app with an Ashby Events Ltd account.", tl: [T("Fri 21:58", "Martin texts Tess: bring the deposit book Monday 8am"), T("Fri 22:03", "Tess texts Martin: please can we talk tonight"), T("Fri 22:05", "Martin: No. Monday.")] },
  OPHONE: { n: "Owen's phone records", src: "Phone company", text: `MOBILE SUBSCRIBER RECORDS - returned under production order
Subscriber: Owen Lisle   Number: 022 190 6648
Handset IMEI 35 448120 905317 2 (every record below)

Day Time   Type   Dir  Other party         Duration  Cell
Fri 19:12   DATA                            8 min     ASH-01
Fri 22:12   DATA                            2 min     VLY-03
Fri 22:40   SMS    in   021 552 8034                  VLY-01
Fri 22:50   DATA                            1 h 40 min ASH-01
Sat 00:31   DATA                            2 h 05 min ASH-01
Sat 09:14   DATA                            12 min    ASH-01

CELL SITE KEY
ASH-01  Ashby, Main St water tower, all sectors
VLY-01  Ashby Valley Rd, lower valley mast, sector 1 (facing up the valley)
VLY-03  Ridge Rd mast, Ashby Valley, sector 3 (facing north-east, over the valley floor)\n\nNumbers the phone team has identified: 021 552 8034 Martin Kale.`, brief: "Owen's phone on the town tower from 22:50 onward.", tl: [T("Fri 22:50", "Owen's phone on the town tower from now on")] },
  JPHONE: { n: "Jordy's phone", src: "Phone download, with Jordy Mason's signed consent", text: `Texts with Martin, word for word:
Thu 17:12 Martin to Jordy: "Good work today. You're on the 9.30 plunge on 6 tomorrow, it's on the roster."
Thu 17:20 Jordy to Martin: "Sweet as"
Fri 23:06 Martin to Jordy: "Nothing logged on 6 at 9.30. I've done it. We'll talk Monday." Read 23:19, no reply.
Calls with Martin: none on Friday or Saturday.
Sat 07:44 call to emergency services, 6 minutes.
Photos: six at The Settler's Arms from 22:18 to 01:12. Their location data puts the phone in Ashby town.
No texts or calls with Tess, Nadia or Owen on Friday or Saturday.`, brief: "Jordy's phone: Martin texted him at 23:06 \"Nothing logged on 6 at 9.30. I've done it. We'll talk Monday.\", read 23:19, no reply; six photos at The Settler's Arms 22:18 to 01:12 placing the phone in Ashby town; emergency call 07:44.", tl: [T("Fri 23:06", "Martin texts Jordy: no plunge logged, he's done it"), T("Fri 23:19", "Jordy reads Martin's text at the pub, no reply")] },
  PCODES: { n: "Panel installer's code records", src: "Valley Gas Safety, installer", text: "Codes on the Kale Estate ferment room gas panel:\nManager codes, three live: Martin Kale, Tess Haddon, Nadia Kerr. Issued by Martin in 2023.\nStaff codes: can switch the fan on, can't switch it off or mute the alarm.\nInstaller's technician code: disabled at the yearly service in March. No codes added or reset since.\nThe panel logs that a manager code was used, not whose.", brief: "Installer's records: only three live manager codes (Martin, Tess, Nadia); the technician code was disabled in March; the panel doesn't log whose code.", tl: [] },
  NPHONE: { n: "Nadia's phone records", src: "Phone company", text: `MOBILE SUBSCRIBER RECORDS - returned under production order
Subscriber: Nadia Kerr   Number: 021 774 3920
Handset IMEI 35 356711 220845 9 (every record below)

Day Time   Type   Dir  Other party         Duration  Cell
Fri 21:49   SMS    out  021 552 8034                  VLY-01
Fri 21:52   SMS    in   021 552 8034                  ASH-01
Fri 22:18   DATA                            4 min     ASH-01
Fri 23:02   DATA                            2 min     ASH-01
Sat 00:05   DATA                            3 min     ASH-01
Sat 00:41   DATA                            1 min     ASH-01
Sat 07:52   DATA                            5 min     ASH-01
Sat 08:31   VOICE  out  021 448 2190        3 min     ASH-01

CELL SITE KEY
ASH-01  Ashby, Main St water tower, all sectors
VLY-01  Ashby Valley Rd, lower valley mast, sector 1 (facing up the valley)\n\nNumbers the phone team has identified: 021 552 8034 Martin Kale. 021 448 2190 Tess Haddon.`, brief: "Nadia's phone on the town tower all night.", tl: [] },
  TCAR: { n: "Tess's car exam", src: "Your search of her car", text: "Red hatchback: left headlight bulb blown. Red ferment lees and grape skins on the driver's mat (tank 6 is the only red ferment running). A dark-green handwritten deposit ledger hidden in the spare wheel well.", brief: "Exam of your red hatchback: left headlight bulb blown; red ferment lees on the driver's mat; the dark-green deposit book found in the spare wheel well.", tl: [] },
  TBULB: { n: "Tess's car: left headlight", src: "Your search of her car, photographed and seized", text: "Left headlight bulb of Tess Haddon's red hatchback: dead. The filament is broken and the inside of the bulb is blackened. The right headlight works.", brief: "Your car's left headlight bulb is dead; only the right one works.", tl: [] },
  TLEES: { n: "Tess's car: driver's floor mat", src: "Your search of her car, photographed and seized", text: "Driver's floor mat from Tess Haddon's red hatchback. Dried purple-red sludge pressed into the ridges around the pedals, with grape skins and seeds in it, thickest on the heel side. The lab can say whether it's red ferment lees.", brief: "Your driver's floor mat: purple-red sludge with grape skins and seeds pressed into it around the pedals.", tl: [] },
  TLEDGER: { n: "Deposit book from Tess's car", src: "Your search of her car: wrapped in a supermarket bag under the spare tyre", text: `Dark-green hardback ledger, "EVENTS DEPOSITS" on the cover in marker. Handwritten, one line per booking. A small pencil dot sits in the margin beside some lines.

Booked  Client            Deposit    Paid     By
08 Jul  Patel             4,000      12 Jul   TH  •
15 Jul  Morrison          1,500      16 Jul   TH
22 Jul  Ngata             1,200      23 Jul   MK
29 Jul  Fraser            3,500      02 Aug   TH  •
05 Aug  Ashby Rotary        900      06 Aug   TH
12 Aug  Liu               3,500      15 Aug   TH  •
26 Aug  Bayview Dental    2,500      30 Aug   TH  •
02 Sep  O'Connor          4,000      03 Sep   MK
09 Sep  Henare            4,000      13 Sep   TH  •
23 Sep  Sutton            2,000      25 Sep   TH  •
30 Sep  Tane              1,500      03 Oct   TH  •
07 Oct  Ashby Golf Club   3,000      08 Oct   TH
21 Oct  Kaur              3,000      24 Oct   TH  •
04 Nov  McKenzie          2,500      07 Nov   TH  •
11 Nov  Valley Realty     1,800      14 Nov   TH  •
25 Nov  Bishop            3,500      26 Nov   TH
02 Dec  Hohaia            2,700      05 Dec   TH  •
09 Dec  Tamati & Rose     3,200      12 Dec   TH  •
16 Dec  Ashby Tennis      2,500      17 Dec   MK
13 Jan  Wilkins           2,200      16 Jan   TH  •
27 Jan  Coromandel Tours  2,000      28 Jan   TH
10 Feb  Reid              2,000      13 Feb   TH  •

Every line is marked paid. Nothing written inside the back cover.`, brief: "The estate's deposit book, found wrapped in a bag under the spare tyre in your car: every booking marked paid, with a pencil dot beside fourteen of them.", tl: [] },
  HBANK: { n: "Bank letter from Tess's kitchen", src: "Your search of her home, photographed and seized", text: "A letter from the bank dated 16 March, addressed to Tess and Callum Haddon, 14 Kowhai Street. \"Arrears notice. Your home loan has been in arrears since November. Amount now overdue: NZ$9,640. If this is not paid by 31 March, we will issue a formal notice that could lead to the sale of your home.\" Folded in three, as if it had been opened and put away again.", brief: "The arrears notice from the bank in your kitchen drawer: NZ$9,640 overdue on your home loan, to be paid by 31 March.", tl: [] },
  TBILLS: { n: "Tess: bills like anyone", brief: "Tess says she's got bills like anyone: the mortgage, the power." },
  HBOOTS: { n: "Gumboots from Tess's home", src: "Your search of her home, photographed and seized", text: "A pair of women's green Fieldmaster gumboots, size 7, from the rack by Tess Haddon's back door. Freshly washed and still damp, with no mud on them. Ribbed tread; the left heel is worn down on the outside edge.", brief: "The gumboots from your back door: size 7 Fieldmaster, freshly washed, left heel worn on the outside edge.", tl: [] },
  HSCRIPT: { n: "Tour script from Tess's home", src: "Your search of her home, photographed and seized", text: "Kale Estate winery tour: script for guides. Page 3, \"Ferment room\", highlighted: \"If the fan is ever off, CO2 pools at floor level. A person on the floor can be unconscious in minutes. Never mute the alarm with anyone inside.\"", brief: "The tour script from your spare room, with the ferment room gas safety talk highlighted.", tl: [] },
  TBULBR: { n: "Headlight bulb receipt from Tess's car", src: "Your search of her car, photographed and seized", text: "Receipt from Ashby Auto Parts, the morning after the media release: one headlight bulb, paid in cash. Found in the glove box of Tess Haddon's red hatchback, whose left headlight bulb is brand new.", brief: "A receipt from your glove box: one headlight bulb from Ashby Auto Parts, paid in cash the morning after the police appeal; your left headlight bulb is brand new.", tl: [] },
  OCAR: { n: "Owen's car exam", src: "Vehicle exam", text: "Silver sedan: six cases of 2019 Reserve Syrah in the boot.", brief: "Owen's silver sedan: six cases of 2019 Reserve Syrah in the boot.", tl: [] },
  NCAR: { n: "Nadia's car exam", src: "Vehicle exam", text: "White ute: clean. Nothing from the ferment room. Her work boots are size 7 Ridgeline steel caps, not gumboots.", brief: "Nadia's ute is clean.", tl: [] },
  OHOME: { n: "Search of Owen's home", src: "Search", text: "A rented unit in Ashby town. No wine from the estate. Work boots: size 11 steel caps. No gumboots. Nothing from the ferment room and nothing about Martin. A shoebox of old floppy disks in the hall cupboard.", brief: "Owen's unit: nothing from the estate, no gumboots, nothing linked to Martin.", tl: [] },
  NHOME: { n: "Search of Nadia's home", src: "Search", text: "Nadia's cottage on the valley road. A folder of letters to agents about selling her share of the estate. Work boots: size 7 Ridgeline steel caps. No gumboots. Nothing from the ferment room. A white fur hat on the hook by the door.", brief: "Nadia's cottage: letters about selling her share, steel cap boots, nothing from the ferment room.", tl: [] },
  THOME: { n: "Search of Tess's home", src: "Your search of her home", text: "Size 7 Fieldmaster gumboots, freshly washed, with a worn left heel matching the scene print. A printed tour script with the ferment room gas safety talk: \"If the fan is ever off, CO2 pools at floor level. A person on the floor can be unconscious in minutes. Never mute the alarm with anyone inside.\"", brief: "Found at your home: washed size 7 Fieldmaster gumboots with a worn left heel, and your tour script with the gas safety talk.", tl: [] },
  CB_HINE: { n: "Call from Hine Walker", src: "Phone call to the station, Sun 11:20", text: "Hine Walker, who lives opposite the Kale Estate gate, rang the station. She heard about Martin on the radio and says nobody has been to see her. On Friday night she saw a car with only one headlight turn in at the estate gate at about 23:44 by her oven clock, and heard a car go out a while later. She is happy to give a statement.", brief: "Hine Walker rang in: a car with one headlight turned in at the estate gate at about 23:44 on Friday, by her oven clock.", tl: [T("Fri 23:44", "One-headlight car turns in at the gate (Hine's call)")] },
  MCAR: { n: "Bank printout from Martin's ute", src: "Vehicle exam, Martin's ute", text: "Folded in the glovebox: the accountant's printout of the events bookings, printed Thursday. Fourteen bookings are highlighted in yellow. Beside them, in Priya Nair's writing: \"Deposit not in estate a/c. Client paid Ashby Events Ltd.\" and a total, NZ$38,400. At the top, in Martin's handwriting: \"Ask about these Mon.\"", brief: "Printout in Martin's ute: 14 bookings highlighted, the accountant's note that the clients paid Ashby Events Ltd, not the estate, NZ$38,400; Martin wrote \"Ask about these Mon.\"", tl: [] },
  CB_NADIA: { n: "Call from Nadia Kerr", src: "Phone call to the enquiry, Sun 15:10", text: "Nadia Kerr rang back. She says she forgot to mention something when you spoke: only the manager code can switch off the ferment room fan or mute the gas alarm, and only three people hold it: Martin, Tess Haddon and herself. Staff codes can't do either.", brief: "Nadia rang back: only Martin, Tess and she hold the manager code that can switch off the fan or mute the alarm.", tl: [] },
  CB_OWEN: { n: "Call from Owen Lisle", src: "Phone call to the enquiry, Sun 18:30", text: "Owen Lisle rang, wanting it on record. He says that on Friday, just before 22:10, near the estate gate, he passed Tess Haddon's red hatchback coming the other way. It only had one headlight.", brief: "Owen rang: he passed Tess's red hatchback with one headlight near the gate just before 22:10 on Friday.", tl: [T("Fri 22:07", "Owen passes Tess's one-headlight car near the gate (his call)")] },
  CB_PRIYA: { n: "Call from Priya Nair", src: "Phone call to the station, Mon 09:05", text: "Priya Nair, the estate's accountant, rang. She had a meeting booked with Martin at 8 this morning about the event deposit book. On Thursday afternoon she told him that event deposits had been paid into an account that isn't the estate's. She'd rather not say more on the phone and is happy to come in.", brief: "Priya Nair rang: on Thursday she told Martin event deposits were going into an account that isn't the estate's; they were due to meet at 8 on Monday about the deposit book.", tl: [T("Thu 16:00", "Priya tells Martin deposits went to another account (her call)")] },
  CB_JORDY: { n: "Call from Jordy Mason", src: "Phone call to the enquiry, Mon 10:40", text: "Jordy Mason rang. He says he's been lying awake over something he didn't mention: when he got to the ferment room on Saturday morning, the door was pegged shut from the outside. He pulled the peg out to get in. He didn't think it mattered at the time.", brief: "Jordy rang: the ferment room door was pegged shut from the outside when he got there on Saturday morning.", tl: [] },
  CS_1: { n: "Crime Stoppers tip", src: "Crime Stoppers, anonymous, Sat 18:20", text: "An anonymous caller says Martin Kale owed money to a gang over drugs and \"they sorted him out\". No names, no other details.", brief: "Anonymous tip: Martin owed a gang money over drugs.", tl: [] },
  CS_2: { n: "Crime Stoppers tip", src: "Crime Stoppers, anonymous, Sun 13:15", text: "An anonymous caller says the gas alarm at Kale Estate has been faulty for months and staff were told to ignore it.", brief: "Anonymous tip: the gas alarm had been faulty for months.", tl: [] },
  CS_3: { n: "Crime Stoppers tip", src: "Crime Stoppers, anonymous, Sun 19:40", text: "An anonymous caller says a man in a dark hoodie was walking along Ashby Valley Road at about 3 am on Saturday, heading away from town.", brief: "Anonymous tip: a man in a dark hoodie on the valley road about 3 am Saturday.", tl: [] },
  CS_4: { n: "Crime Stoppers tip", src: "Crime Stoppers, anonymous, Mon 08:10", text: "An anonymous caller who drives Ashby Valley Road to a late shift says that on Friday night, around midnight, a small red car with only one headlight pulled out of the Kale Estate drive in front of them and headed toward town. They didn't see the driver or the plate.", brief: "Anonymous tip: a small red car with one headlight pulled out of the estate drive around midnight on Friday.", tl: [] },
  CS_5: { n: "Crime Stoppers tip", src: "Crime Stoppers, anonymous, Mon 12:30", text: "An anonymous caller says Owen Lisle has been selling cases of Kale Estate wine cheap at the Ashby rugby club.", brief: "Anonymous tip: Owen has been selling estate wine cheap.", tl: [] },
  CS_6: { n: "Crime Stoppers tip", src: "Crime Stoppers, anonymous, Mon 16:00", text: "An anonymous caller says Martin Kale was in a row with a neighbour over water rights and the neighbour \"threatened him\". The caller won't say which neighbour.", brief: "Anonymous tip: a neighbour threatened Martin over water rights.", tl: [] },
  WCAM: { n: "Winery camera footage", src: "Estate camera recorder, downloaded by the installer", text: `CAM-01, front yard and main roller door. Records on movement only. It doesn't cover the side track that runs off the drive to the bond shed and the rear loading door.
Fri 16:59  Martin's white ute pulls up at the roller door. He carries a box inside, then drives up to the house at 17:06.
Fri 17:12 to 21:58  Barbecue guests and staff in the yard (38 clips). Staff park wherever there's room, so not every car comes into view. Leaving on camera: a motorbike 21:54, a red hatchback 22:04.
Fri 23:01  Martin walks down from the house with a torch and a glass of red, unlocks the front door and goes in alone.
No more movement until Sat 07:32: a motorbike pulls up.
CAM-02, rear loading door by the ferment room corridor: VIDEO LOSS since Sat 14 Mar 09:12.
Recorder notes field: "Rear cam out - TH to ring installer".`, brief: "Winery camera: CAM-01 (front yard) shows Martin walking in alone at 23:01 with a torch and a glass of red, and no more movement until a motorbike at 07:32; it doesn't cover the side track to the bond shed and the rear loading door. CAM-02 (rear loading door) has had no picture since 14 March; recorder note \"Rear cam out - TH to ring installer\".", tl: [T("Fri 16:59", "Martin's ute back at the winery (winery camera)"), T("Fri 22:04", "Red hatchback leaves the yard (winery camera)"), T("Fri 23:01", "Martin walks into the winery alone (winery camera)"), T("Sat 07:32", "Motorbike pulls up in the yard (winery camera)")] },
  WCAMX: { n: "Winery camera footage", src: "Estate camera recorder, downloaded by the installer", text: `The recorder keeps about 48 hours and records over itself. By the time the installer downloaded it, Friday night was gone. The earliest clip left is Sunday 17:20.
CAM-01 covers the front yard and main roller door, on movement only, but not the side track to the bond shed and the rear loading door.
CAM-02, rear loading door by the ferment room corridor: VIDEO LOSS since Sat 14 Mar 09:12.
Recorder notes field: "Rear cam out - TH to ring installer".`, brief: "Winery camera: Friday night was recorded over before it was downloaded. CAM-02 (rear loading door) has had no picture since 14 March; recorder note \"Rear cam out - TH to ring installer\".", tl: [] },
  CLIENTS: { n: "Event clients' payment records", src: "The team, from the clients", text: "The team rang the 14 clients whose deposits never reached the estate's account. All 14 paid by bank transfer to account 06-0581-0347712-00, in the name \"Ashby Events\", as their invoice said. The invoices look like the estate's own, with the Kale Estate logo, and were emailed from events@kaleestate.co.nz. Three clients forwarded the emails; each is signed \"Tess, Events & Cellar Door\".", brief: "Event clients' payment records: the 14 clients whose deposits never reached the estate paid account 06-0581-0347712-00, \"Ashby Events\", on estate-style invoices emailed from the events address and signed \"Tess\".", tl: [] },
  COMPANY: { n: "Companies Office: Ashby Events Ltd", src: "Companies Office register", text: "Ashby Events Ltd. Registered 2 July 2025. Sole director and shareholder: Tess Haddon. Registered office and address for service: 14 Kowhai Street, Ashby. No annual return filed yet.", brief: "Companies Office: Ashby Events Ltd, registered 2 July 2025; sole director and shareholder Tess Haddon; registered office 14 Kowhai Street, Ashby.", tl: [T("Jul 2", "Ashby Events Ltd registered (Companies Office)")] },
  LPHONE: { n: "Leigh's phone records", src: "Phone company", text: `MOBILE SUBSCRIBER RECORDS - returned under production order
Subscriber: Leigh Morgan   Number: 021 908 4417
Handset IMEI 35 351120 774609 1 (every record below)

Day Time   Type   Dir  Other party         Duration  Cell
Fri 17:50   DATA                            6 min     CTY-04
Fri 20:04   VOICE  in   021 552 8034        5 min     CTY-04
Fri 21:30   SMS    out  027 448 1102                  CTY-04
Fri 22:56   SMS    in   027 448 1102                  CTY-04
Sat 07:10   DATA                            3 min     CTY-04
Sat 08:45   DATA                            1 min     CTY-04

CELL SITE KEY
CTY-04  City centre, Harbour St rooftop, sector 4

Every record from 17:50 Friday to 08:45 Saturday is on the same city cell. 027 448 1102 is registered to her sister.\n\nNumbers the phone team has identified: 021 552 8034 Martin Kale.`, brief: "Leigh's phone records: on the city centre tower from 17:50 Friday to 08:45 Saturday, never in the valley; Martin rang her at 20:04 for 5 minutes; texts with her sister until 22:56.", tl: [T("Fri 22:56", "Leigh's last text of the night, from the city (her phone records)")] },
  LCAM: { n: "Leigh's apartment cameras", src: "Harbour Street Apartments, building manager", text: "Garage camera: Leigh Morgan's grey Corolla comes in at 18:31 Friday and doesn't move until 09:02 Saturday. The garage has one way in and out, and it's on camera. Lobby camera: she takes a food delivery at the front door at 21:14. Her door fob isn't used again until 08:58 Saturday.", brief: "Leigh's apartment cameras: her car in the garage from 18:31 Friday to 09:02 Saturday; she takes a food delivery at 21:14; her fob isn't used again until 08:58.", tl: [T("Fri 21:14", "Leigh takes a food delivery at her city apartment (camera)")] },
  GPHONE: { n: "Grant Whitfield's phone records", src: "Phone company", text: `MOBILE SUBSCRIBER RECORDS - returned under production order
Subscriber: Grant Whitfield   Number: 021 330 5582
Handset IMEI 35 352001 116430 8 (every record below)

Day Time   Type   Dir  Other party         Duration  Cell
Fri 17:30   DATA                            3 min     AKL-12
Fri 21:37   SMS    out  021 552 8034                  AKL-15
Fri 21:41   VOICE  out  09 377 2201         18 min    AKL-15
Sat 07:15   DATA                            10 min    AKL-15
Sat 09:45   DATA                            2 min     AKL-12

CELL SITE KEY
AKL-12  Auckland CBD, Queen St rooftop, sector 2
AKL-15  Auckland CBD, Victoria St West rooftop, sector 1

09 377 2201 is Te Awa Wine Group's head office line, put through to his manager's mobile. No other contact with Martin's number.`, brief: "Grant Whitfield's phone records: on central Auckland towers from 17:30 Friday to 09:45 Saturday; texted Martin at 21:37, then rang his manager for 18 minutes.", tl: [T("Fri 21:41", "Grant Whitfield rings his manager from Auckland (phone records)")] },
  GTRAVEL: { n: "Grant Whitfield's travel", src: "Airline and hotel", text: "Grant Whitfield flew from the regional airport to Auckland at 16:10 Friday. The hotel checked him in at 18:05. His room key was used at 22:15 and 23:52. He checked out at 09:40 Saturday and flew to Wellington at 12:30.", brief: "Grant Whitfield's travel: flew to Auckland 16:10 Friday; hotel check-in 18:05; room key used 22:15 and 23:52; checked out 09:40 Saturday.", tl: [T("Fri 23:52", "Grant Whitfield's hotel room key used in Auckland")] },
  HUNT: { n: "Night shooting permit", src: "Regional council", text: "Wade Corrigan holds a council permit for night shooting of rabbits and possums on the Tuck farm, which backs onto Kale Estate. He rang the council's permit line at 22:59 Friday to start and at 01:49 Saturday to finish, from the farm's back gate. His vehicle on the permit: dark green Hilux with a dog box and roof light bar. The Tuck farm has no gate or track into the estate. The boundary is a deer fence.", brief: "Night shooting permit: Wade Corrigan, rabbits and possums on the Tuck farm behind the estate, 22:59 Friday to 01:49 Saturday; dark green Hilux with a dog box and light bar; no gate or track from the farm into the estate, deer fence on the boundary.", tl: [T("Fri 22:59", "Wade Corrigan starts night shooting on the Tuck farm (permit line)"), T("Sat 01:49", "Wade Corrigan finishes shooting (permit line)")] },
  LICENCE: { n: "Licence check", src: "Driver records", text: "Tess Haddon: disqualified from driving since 2 December (speeding).\nOwen Lisle: disqualified from driving since October (drink driving).\nNadia Kerr, Jordy Mason: licences current.", brief: "", tl: [] }
};

/* Statement codes made from interview notes. The board shows them as the person's account. */
const STATE = {
  TRESET: { n: "Tess's phone: wiped Saturday morning", brief: "Tess let you look at her phone. It was factory reset at 06:52 on Saturday and holds nothing from before then." },
  TBOOK: { n: "Tess: doesn't know how the book got there", brief: "Shown the deposit book found in your car, you said you don't know how it got there." },
  TLEFTOUT: { n: "Tess: left headlight out", brief: "You said your car's left headlight has been out for a couple of weeks." },
  TTAKE: { n: "Tess: agreed to her phone being taken", brief: "You agreed to the police taking your phone away to be examined." },
  TIMEI: { n: "Tess: no more about the phone", brief: "Shown that the phone records have the same handset on Friday night and Saturday, you said you had nothing more to say about the phone." },
  TNEWPH: { n: "Tess: it's a new phone", brief: "Tess says her phone is new: she lost her old one at the barbecue and set this one up on Saturday morning." },
  TMKNEW: { n: "Tess: Martin knew about the account", brief: "Tess says the events account was above board and Martin knew about it." },
  WNIGHT: { n: "Wade: on the farm boundary", brief: "Wade Corrigan says he was shooting on the Tuck farm boundary from just before 23:00 to nearly 02:00 and never crossed the deer fence into the estate." },
  WCAR: { n: "Wade: one-headlight car to the back of the winery", brief: "Wade Corrigan saw a small car with one headlight come up the side track behind the winery about 23:45 and go round the back by the loading door, lights off; it left the same way just after midnight." },
  GNIGHT: { n: "Grant: in Auckland", brief: "Grant Whitfield says he was in Auckland on Friday night and his text meant the price, not a threat." },
  GTHU: { n: "Grant: staff matter before signing", brief: "Grant Whitfield says that on Thursday Martin wanted to sort out a staff matter on the events side before he signed." },
  BNADIA: { n: "Ben: with Nadia all night", brief: "Ben Arlo says Nadia was with him at The Oak Room from about 22:20 to 00:30, including the courtyard, which has no way out except back through the bar." },
  HINE: { n: "Hine's account", brief: "Your neighbour across the road saw a car with one headlight turn in at the gate at about 23:44." },
  CALLUM: { n: "Callum's account", brief: "Callum says you got into bed at about 00:45, freezing, and said you'd let Biscuit out." },
  PEG: { n: "Jordy: door was pegged", brief: "Jordy says the ferment room door was pegged shut from outside when he arrived." },
  JACCT: { n: "Jordy: fan and moving Martin", brief: "Jordy says he switched the fan on and dragged Martin from tank 6 to the doorway." },
  NCODES: { n: "Nadia: who holds the code", brief: "Nadia says only Martin, Tess and she hold the manager code." },
  TTALK: { n: "Nadia: Tess gives the gas talk", brief: "Nadia says you give the gas safety talk on the tours and know the panel well." },
  NBAR: { n: "Nadia: at The Oak Room", brief: "Nadia says she was at The Oak Room with Ben Arlo from about 22:20 to 00:30." },
  OSAW: { n: "Owen: passed Tess's car", brief: "Owen says he passed your car with one headlight on the valley road just before 22:10." },
  OTHEFT: { n: "Owen: took the wine", brief: "Owen admits taking six cases of Reserve to pay off a debt." },
  PRIYA: { n: "Priya's account", brief: "The accountant traced 14 deposits, NZ$38,400, to Ashby Events Ltd and told Martin on Thursday." },
  CLIGHT: { n: "Callum: headlight out", brief: "Callum says your left headlight has been out for two weeks." },
  CBOOTS: { n: "Callum: hosing gumboots", brief: "Callum says you were hosing your gumboots on Saturday morning." },
  TADMIT: { n: "Tess: went in, argued", brief: "" },
  TMONEY: { n: "Tess: admits the money", brief: "" },
  TLIGHT: { n: "Tess: the car was hers", brief: "" },
  TL1: { n: "Tess version 1", brief: "" }, TL2: { n: "Tess version 2", brief: "" }, TL3: { n: "Tess version 3", brief: "" }
};

/* Scene walkthrough. pin: the board item it gives. unlock: people unlocked. */
const SCENE = [
  { id: "body", n: "Body", x: "Martin Kale lies face up on the floor just inside the ferment room door, arms by his sides.", gone: "Martin's body went to the mortuary after the Day 1 scene exam. The scene examiner's photos show him face up on the floor just inside the door, arms by his sides.", head: "A swollen, split bruise runs across his forehead. One edge of it is straight. His face and the front of his neck look darker and blotchy, while the backs of his hands are pale." },
  { id: "platform", n: "Tank 6 platform", x: "A small smear of blood on the steel lip of the access platform, 1.2 m off the floor.", pin: "BLOOD" },
  { id: "lees", n: "Lees by tank 6", x: "A partial boot print in the purple grape sediment: small, ribbed tread, worn left heel.", pin: "PRINTPHOTO" },
  { id: "tool", n: "Plunging tool", x: "Lying on the floor 2 m from tank 6. He was working when something stopped him.", exhibit: 1 },
  { id: "door", n: "Ferment room door", x: "Heavy steel door with a hasp on the outside and a steel peg hanging on a chain. It can't be latched from inside.", pin: "DOOR" },
  { id: "panel", n: "Corridor gas panel", x: "The screen shows \"07:50 mute expired\", \"07:42 fan ON manual\" and three CO2 readings. The full log needs a download.", pin: "SCREEN" },
  { id: "tablet", n: "Tank tablet", x: "Last entry \"MK 23:05 T6 Brix 14.2, 28C, plunged\". Nothing at 21:30.", pin: "TABLET" },
  { id: "roster", n: "Roster on the wall", x: "\"Fri 21:30 plunge: Jordy\".", pin: "ROSTER" },
  { id: "glass", n: "Wine glass", x: "A glass of red wine on the bench, about half full. Nobody has touched it since the crew arrived.", exhibit: 1 },
  { id: "office", n: "Martin's desk", x: "Desk lamp on. Sticky note on the monitor: \"Deposit book, Mon 8am, Priya\". The top right drawer, labelled \"Events deposits\", is empty. On the shelf behind the desk, a small camera recorder shows two tiles: CAM-01, the front yard, and CAM-02, black.", pin: "OFFICE", unlock: "priya" },
  { id: "mphone", n: "Martin's phone", x: "Martin's phone, on its charger at the end of the desk. The lock screen shows one missed call at 23:38 and asks for a 6-digit PIN.", exhibit: 1, seize: 1 },
  { id: "diary", n: "Desk diary", x: "Martin's desk diary for this year. Inside the front cover, in his handwriting: \"New phone PIN: month and year of our first vintage.\"" },
  { id: "vphoto", n: "Framed photo", x: "A framed photo of Martin and a small crew around the first bins of grapes. The brass plate reads \"Our first vintage\". No date on it." },
  { id: "shed", n: "Bond shed", x: "A gap of six cases in the 2019 Reserve Syrah stack.", pin: "SHED" },
  { id: "cellar", n: "Cellar door", x: "The barbecue is cleaned up and the bins are full. By the tasting room door, a slate sign: \"Kale Estate. Family grown since our first vintage, March 2011.\"" },
  { id: "house", n: "Martin's house", x: "Unlocked. The bed hasn't been slept in." },
  { id: "carpark", n: "Car park", x: "Coarse gravel. No usable tyre marks." },
  { id: "yardcam", n: "Camera on the main shed", x: "A small white security camera under the roof edge, just left of the roller door. It points down at the yard and the roller door, and a cable runs up into the eave. Whatever it records goes somewhere on site." }
];

/* Lines of enquiry. h: team hours. d: delay in hours. ap: needs duty boss approval. who: for per-person orders. */
/* Data sessions on phone records carry the address the phone was given (Steve, 31 Dec): on the rural shared mast
   it's the roaming network's shared address, elsewhere one of the phone company's shared mobile addresses. Both lead nowhere. */
for (const k of ["TPHONE", "OPHONE", "NPHONE", "LPHONE", "GPHONE"]) {
  const d = DOCS[k]; if (!d || typeof d.text !== "string") continue; let n = 0;
  d.text = d.text.replace(/^(Day Time .*Cell)$/m, "$1      Address (data)").replace(/^(\w{3} \d\d:\d\d\s+DATA\s.*?\s)([A-Z]{3}-\d\d)\s*$/gm, (m0, a, cell) => a + cell + "      " + (cell === "VLY-03" ? "198.51.100.7" : ["192.0.2.17", "192.0.2.140", "192.0.2.63"][n++ % 3]));
  if (n || /198\.51\.100\.7/.test(d.text)) d.text = d.text.replace(/(\nCELL SITE KEY)/, "\nData addresses are shared ones: the phone company keeps no source ports, so an address alone doesn't lead back to one phone.\n$1");
}
const ENQ = [
  { id: "PM", n: "Post-mortem", h: 0, d: 18, auto: 1, why: "Booked automatically when you open the enquiry." },
  { id: "PANEL", n: "Gas panel log download", h: 2, d: 6 },
  { id: "GATE", n: "Gate keypad log", h: 1, d: 4 },
  { id: "PCODES", n: "Panel installer's code records", h: 1, d: 24 },
  { id: "PRINT", n: "Forensic scene exam", h: 6, d: 24 },
  { id: "GLASS", n: "Lab test: wine glass", h: 2, d: 30 },
  { id: "LBOOT", n: "Lab test: gumboots", h: 2, d: 30 },
  { id: "LMAT", n: "Lab test: floor mat", h: 2, d: 30 },
  { id: "LBULB", n: "Lab test: headlight bulb", h: 2, d: 30 },
  { id: "LTOOL", n: "Lab test: plunging tool", h: 2, d: 30 },
  { id: "MPHONE", n: "Martin's phone download", h: 4, d: 54, dPin: 6 },
  { id: "DOORKNOCK", n: "Door-knock the valley", h: 4, d: 8 },
  { id: "SERVO", n: "Service station camera", h: 3, d: 20 },
  { id: "BARS", n: "Town bar cameras", h: 3, d: 20 },
  { id: "MONEY", n: "Estate bank and booking records", h: 3, d: 12 },
  { id: "CLIENTS", n: "Event clients' payment records", h: 3, d: 12 },
  { id: "COMPANY", n: "Companies Office check", h: 0, d: 1 },
  { id: "TPHONE", n: "Phone records: Tess", h: 3, d: 24, ap: "phone", who: "tess" },
  { id: "OPHONE", n: "Phone records: Owen", h: 3, d: 24, ap: "phone", who: "owen" },
  { id: "JPHONE", n: "Jordy's phone download", h: 2, d: 5, who: "jordy" },
  { id: "TDL", n: "Tess's phone: seize it and restore her cloud backup", h: 4, d: 30, ap: "device", who: "tess" },
  { id: "TLOC", n: "Cloud account export: Tess's location history", h: 2, d: 36, ap: "phone", who: "tess" },
  { id: "NPHONE", n: "Phone records: Nadia", h: 3, d: 24, ap: "phone", who: "nadia" },
  { id: "TCAR", n: "Vehicle exam: Tess's hatchback", h: 2, d: 10, ap: "car", who: "tess" },
  { id: "OCAR", n: "Vehicle exam: Owen's sedan", h: 2, d: 10, ap: "car", who: "owen" },
  { id: "NCAR", n: "Vehicle exam: Nadia's ute", h: 2, d: 10, ap: "car", who: "nadia" },
  { id: "THOME", n: "Search of Tess's home", h: 4, d: 10, ap: "search", who: "tess" },
  { id: "OHOME", n: "Search of Owen's home", h: 4, d: 10, ap: "search", who: "owen" },
  { id: "NHOME", n: "Search of Nadia's home", h: 4, d: 10, ap: "search", who: "nadia" },
  { id: "WCAM", n: "Winery camera footage", h: 2, d: 6 },
  { id: "LPHONE", n: "Phone records: Leigh", h: 3, d: 24, ap: "phone", who: "leigh" },
  { id: "LCAM", n: "Leigh's apartment cameras", h: 2, d: 20 },
  { id: "GPHONE", n: "Phone records: Grant Whitfield", h: 3, d: 24, ap: "phone", who: "grant" },
  { id: "GTRAVEL", n: "Travel check: Grant Whitfield", h: 1, d: 12 },
  { id: "HUNT", n: "Permit check: night shooting", h: 1, d: 4 },
  { id: "LICENCE", n: "Licence check", h: 0, d: 0, why: "Free and instant." },
  { id: "STAFF", n: "Staff list and sign-in book", h: 1, d: 1 },
  { id: "TSOC", n: "Social media account data: Tess", h: 2, d: 48, ap: "phone", who: "tess" },
  { id: "NSOC", n: "Social media account data: Nadia", h: 2, d: 48, ap: "phone", who: "nadia" },
  { id: "OSOC", n: "Social media account data: Owen", h: 2, d: 48, ap: "phone", who: "owen" },
  { id: "GSOC", n: "Social media account data: Grant Whitfield", h: 2, d: 48, ap: "phone", who: "grant" },
  { id: "IPESTATE", n: "IP address check: 203.0.113.58", h: 1, d: 12 },
  { id: "IPHOME", n: "IP address check: 198.51.100.214", h: 1, d: 12 },
  { id: "IPOAK", n: "IP address check: 203.0.113.201", h: 1, d: 12 },
  { id: "IPGRANT", n: "IP address check: 198.51.100.150", h: 1, d: 12 },
  { id: "ROUTER", n: "Estate router: Wi-Fi device log", h: 1, d: 4 }
];

/* Duty boss grounds: which board codes count toward each approval. */
const GROUNDS = {
  phone: {
    tess: ["GATE", "PANEL", "PCODES", "HINE", "CB_HINE", "CB_OWEN", "CALLUM", "MPHONE", "TL2", "TL3", "TLIGHT", "OSAW", "TADMIT", "SERVO"],
    owen: ["GATE", "MPHONE", "SHED", "OTHEFT", "OL2"],
    nadia: ["PANEL", "NCODES", "CB_NADIA", "PCODES", "BARS", "NBAR"],
    leigh: ["MONEY"],
    grant: ["MPHONE"]
  },
  car: {
    tess: ["GATE", "HINE", "CB_HINE", "CB_OWEN", "OSAW", "CLIGHT", "TL3", "TLIGHT", "TADMIT", "SERVO", "TLOC"],
    owen: ["GATE", "MPHONE", "OTHEFT", "OL2"],
    nadia: ["NLEFT", "NCODES", "CB_NADIA", "PCODES", "PANEL"]
  },
  device: { tess: ["TRESET", "TNEWPH", "TIMEI", "TTAKE", "GATE", "PANEL", "PCODES", "HINE", "CB_HINE", "CB_OWEN", "CALLUM", "MPHONE", "TPHONE", "TL2", "TL3", "TLIGHT", "OSAW", "TADMIT", "SERVO"] },
  warrant: ["OFFICE", "BLOOD", "PRINTPHOTO", "TABLET", "SCREEN", "DOOR", "ROSTER", "PM", "PANEL", "GATE"],
  search: {
    tess: ["GATE", "TPHONE", "MPHONE", "HINE", "CB_HINE", "CB_PRIYA", "CB_OWEN", "SERVO", "PRINT", "PRINTPHOTO", "TCAR", "MONEY", "MCAR", "CLIENTS", "COMPANY", "PRIYA", "CALLUM", "CBOOTS", "OSAW", "TLIGHT", "TADMIT"],
    owen: ["GATE", "MPHONE", "SHED", "OTHEFT", "OCAR", "OL2"],
    nadia: ["PANEL", "NCODES", "CB_NADIA", "PCODES", "NLEFT", "NBAR"]
  }
};
/* A home search also needs a reason to think what you're after is at that address. */
const NEXUS = {
  tess: ["PRINT", "PRINTPHOTO", "CBOOTS", "TCAR", "MPHONE", "MONEY", "MCAR", "CLIENTS", "COMPANY"],
  owen: ["SHED", "OTHEFT", "MPHONE"],
  nadia: ["NCODES", "CB_NADIA"]
};

/* Hidden timeline for the debrief. codes: what would have shown it. */
const TRUTH = [
  ["Thu 16:00", "Priya tells Martin 14 deposits (NZ$38,400) went to Ashby Events Ltd. He prints the list and leaves it in his ute.", ["PRIYA", "MONEY", "CLIENTS", "COMPANY", "CB_PRIYA", "MCAR"]],
  ["Fri 21:00", "Nadia shouts at Martin over the sale in front of everyone.", ["NKILL"]],
  ["Fri 21:30", "Jordy skips his tank 6 plunge.", ["TABLET", "ROSTER"]],
  ["Fri 21:40", "Nadia leaves (gate held open).", ["NLEFT"]],
  ["Fri 21:55", "Jordy leaves for The Settler's Arms.", ["GATE", "BARS"]],
  ["Fri 21:58", "Martin texts Tess to bring the deposit book on Monday.", ["MPHONE"]],
  ["Fri 22:05", "Tess leaves; home by 22:31.", ["GATE", "SERVO"]],
  ["Fri 22:10", "Owen comes in on his code and takes six cases of Reserve. Out at 22:31.", ["GATE", "SHED", "OTHEFT", "OCAR"]],
  ["Fri 22:40", "Martin texts Owen: bring it back or I call the police.", ["MPHONE"]],
  ["Fri 23:01", "Martin walks into the winery alone for his rounds.", ["WCAM"]],
  ["Fri 23:05", "Martin logs tank 6. Last phone unlock 23:07.", ["TABLET", "MPHONE"]],
  ["Fri 23:15", "Tess drives back without telling Callum.", ["TPHONE", "SERVO"]],
  ["Fri 23:38", "Tess rings Martin from the road. No answer.", ["MPHONE", "TPHONE"]],
  ["Fri 23:41", "Tess comes in on her code, takes the side track and parks by the rear loading door, where the camera is down. Hine and Wade Corrigan see the one-eyed car.", ["GATE", "HINE", "CB_HINE", "WCAR", "WCAM"]],
  ["Fri 23:46", "They argue. She grabs his arms and shoves him away. He stumbles over the plunging tool, pitches forward and hits his forehead on the platform lip. He falls face down.", ["PM", "BLOOD", "PRINT", "TADMIT"]],
  ["Fri 23:50", "She mutes the alarm and switches off the fan with her manager code.", ["PANEL", "NCODES", "CB_NADIA", "PCODES", "TTALK", "THOME"]],
  ["Fri 23:53", "She pegs the door from outside.", ["PEG", "CB_JORDY"]],
  ["Fri 23:58", "She takes the deposit book from his drawer.", ["OFFICE", "TCAR"]],
  ["Sat 00:08", "She leaves. Home 00:34; into bed 00:45, telling Callum she let the dog out.", ["GATE", "SERVO", "CALLUM"]],
  ["Sat 00:45", "Martin dies of CO2 between 00:30 and 01:00.", ["PM", "PANEL"]],
  ["Sat 07:31", "Jordy arrives, unpegs the door, switches the fan on, drags Martin out.", ["JACCT", "PEG", "CB_JORDY", "SCREEN"]],
  ["Sat 08:00", "Tess washes her gumboots.", ["CBOOTS", "THOME"]]
];

/* Information that comes in on its own: call-backs from people whose key point you didn't ask about, and Crime Stoppers tips.
   at: minutes from Day 1 00:00 (Day 1 is Saturday). */
const D2 = 1440, D3 = 2880;
const INTEL = [
  { id: "CS_1", at: 18 * 60 + 20, kind: "tip" },
  { id: "CS_2", at: D2 + 13 * 60 + 15, kind: "tip" },
  { id: "CB_HINE", at: D2 + 11 * 60 + 20, kind: "call", who: "hine" },
  { id: "CB_NADIA", at: D2 + 15 * 60 + 10, kind: "call", who: "nadia" },
  { id: "CB_OWEN", at: D2 + 18 * 60 + 30, kind: "call", who: "owen" },
  { id: "CS_3", at: D2 + 19 * 60 + 40, kind: "tip" },
  { id: "CS_4", at: D3 + 8 * 60 + 10, kind: "tip" },
  { id: "CB_PRIYA", at: D3 + 9 * 60 + 5, kind: "call", who: "priya" },
  { id: "CB_JORDY", at: D3 + 10 * 60 + 40, kind: "call", who: "jordy" },
  { id: "CS_5", at: D3 + 12 * 60 + 30, kind: "tip" },
  { id: "CS_6", at: D3 + 16 * 60, kind: "tip" }
];
/* Morning briefings. The duty boss gives you a job of your own for the day (no team hours, but it takes your time). */
const BRIEFINGS = [{ id: "BR2", at: D2 + 8 * 60, order: ["CCTV_SERVO", "CCTV_BARS", "VEH_MARTIN"] }, { id: "BR3", at: D3 + 8 * 60, order: ["VEH_MARTIN", "CCTV_SERVO", "CCTV_BARS"] }];
const JOBS = {
  CCTV_SERVO: { n: "Review the valley service station camera", kind: "cctv", code: "SERVO", mins: 120,
    ask: "The service station on the valley road has handed over its camera footage. Go through Friday 16:00 to Saturday 08:00. Track Martin's ute, and anything else heading to or from the estate. Flag what matters.",
    note: "The camera is 7 minutes from the estate gate and faces the road: traffic heading up the valley toward the estate crosses the picture right to left, and traffic heading toward Ashby town crosses left to right. Glare blows out the plates, so go by the vehicles.",
    look: { "Fri 16:52": { v: "ute", c: "#f2f2ee", dir: "estate", sign: 1 }, "Fri 17:18": { v: "convoy", dir: "estate" }, "Fri 19:15": { v: "tanker", c: "#d9d9d9", dir: "town" }, "Fri 21:47": { v: "ute", c: "#f2f2ee", dir: "town" }, "Fri 22:01": { v: "hatch", c: "#2f5d9c", dir: "town" }, "Fri 22:03": { v: "sedan", c: "#a7adb3", dir: "estate" }, "Fri 22:12": { v: "hatch", c: "#b3261e", dir: "town", l: 1 }, "Fri 22:38": { v: "sedan", c: "#a7adb3", dir: "town" }, "Fri 22:51": { v: "4wd", c: "#2b2f33", dir: "estate", bar: 1 }, "Fri 23:02": { v: "bike", c: "#333", dir: "town" }, "Fri 23:12": { v: "sedan", c: "#e8e2cf", dir: "estate", glare: 1 }, "Fri 23:29": { v: "sedan", c: "#e8e2cf", dir: "town", glare: 1 }, "Fri 23:34": { v: "hatch", c: "#b3261e", dir: "estate", l: 1 }, "Sat 00:15": { v: "hatch", c: "#b3261e", dir: "town", l: 1 }, "Sat 01:20": { v: "sedan", c: "#f3f0e8", dir: "estate", taxi: 1 }, "Sat 01:57": { v: "4wd", c: "#2b2f33", dir: "town", bar: 1 }, "Sat 06:40": { v: "tanker", c: "#d9d9d9", dir: "estate" }, "Sat 07:24": { v: "hatch", c: "#2f5d9c", dir: "estate" }, "Sat 07:58": { v: "sedan", c: "#f4f4f4", dir: "estate", police: 1 } },
    frames: [
      ["Fri 16:52", "White ute with \"Kale Estate\" signwriting on the door, heading toward the estate.", "martin"],
      ["Fri 17:18", "Four cars in a row heading toward the estate, a minute apart."],
      ["Fri 19:15", "Milk tanker heading toward town."],
      ["Fri 21:47", "Plain white ute heading toward town."],
      ["Fri 22:01", "Small blue hatchback heading toward town."],
      ["Fri 22:03", "Silver sedan heading toward the estate.", "key"],
      ["Fri 22:12", "Red hatchback, left headlight out, heading toward town.", "key"],
      ["Fri 22:38", "Silver sedan heading toward town.", "key"],
      ["Fri 22:51", "Dark 4WD with a dog box on the deck and a roof light bar, heading toward the estate.", "lead"],
      ["Fri 23:02", "Motorbike heading toward town."],
      ["Fri 23:12", "Light-coloured car heading toward the estate. Glare hides the make."],
      ["Fri 23:29", "Light-coloured car heading toward town. Glare hides the make."],
      ["Fri 23:34", "Red hatchback, left headlight out, heading toward the estate.", "must"],
      ["Sat 00:15", "Red hatchback, left headlight out, heading toward town.", "must"],
      ["Sat 01:20", "Taxi heading up the valley."],
      ["Sat 01:57", "Dark 4WD with a dog box and roof light bar, heading toward town.", "lead"],
      ["Sat 06:40", "Milk tanker heading up the valley."],
      ["Sat 07:24", "Small blue hatchback heading toward the estate."],
      ["Sat 07:58", "Patrol car with lights on heading toward the estate."]
    ] },
  CCTV_BARS: { n: "Review the town bar cameras", kind: "cctv", code: "BARS", mins: 120,
    ask: "Two bars in Ashby have handed over Friday night's footage. Check who from the estate was there, and when they came and went.",
    note: "Times are from each bar's own system. Compare faces with the people on your board.",
    look: { "Fri 21:58": { cam: "oak", who: ["?", "?"] }, "Fri 22:15": { cam: "settlers", who: ["jordy", "?", "?"], door: "in" }, "Fri 22:20": { cam: "oak", who: ["nadia", "ben"], door: "in" }, "Fri 23:10": { cam: "settlers", who: ["?", "?", "?", "jordy"], scuffle: 1 }, "Fri 23:20": { cam: "oak", who: ["nadia", "ben"], door: "back" }, "Sat 00:12": { cam: "oak", who: ["nadia"], door: "back" }, "Sat 00:30": { cam: "oak", who: ["nadia", "ben"], door: "out" }, "Sat 01:30": { cam: "settlers", who: ["jordy", "?", "?"], door: "out" } },
    frames: [
      ["Fri 21:58", "The Oak Room: a couple at the bar, neither from the estate."],
      ["Fri 22:15", "The Settler's Arms: Jordy Mason walks in with two friends.", "must"],
      ["Fri 22:20", "The Oak Room: Nadia Kerr arrives and sits with a man in a booth.", "must"],
      ["Fri 23:10", "The Settler's Arms: a fight starts near the pool table. Jordy isn't in it."],
      ["Fri 23:20", "The Oak Room: Nadia and the man go out the back door to the smoking courtyard. No camera covers it.", "key"],
      ["Sat 00:12", "The Oak Room: Nadia comes back in from the courtyard. The man follows a minute later.", "key"],
      ["Sat 00:30", "The Oak Room: Nadia and the man leave together.", "key"],
      ["Sat 01:30", "The Settler's Arms: Jordy leaves with his friends.", "key"]
    ] },
  VEH_MARTIN: { n: "Examine Martin's ute", kind: "vehicle", mins: 90,
    ask: "Martin's white ute is parked up at the house. Do a vehicle exam: when it last moved, and anything inside that matters.",
    spots: [
      ["outside", "Outside", "Parked beside the house. Dew on the windscreen, undisturbed. Bonnet stone cold."],
      ["diary", "Logbook in the door pocket", "The estate's vehicle logbook. Last entry, in Martin's writing: \"Fri. Town, parts. 62 km.\" Odometer matches it."],
      ["cab", "Cab", "Phone charger, sunglasses, a hi-vis vest. Tidy. Nothing out of place."],
      ["glovebox", "Glovebox", "A folded bank printout with yellow highlighter on it.", "MCAR"],
      ["tray", "Tray", "Irrigation fittings, a coil of black pipe and a spade. Nothing from the winery."]
    ] },
  VEH_ATTEND: { n: "Attend a vehicle exam", kind: "attend", mins: 120 }
};
/* The teams on the operation, and which kinds of request each one works. */
const TEAMS = [
  { id: "scene", n: "Scene and forensic team", does: "Scene exam, post-mortem, lab tests, vehicle exams", types: ["lab", "forensic", "vehicle"], ids: ["PM"] },
  { id: "area", n: "Area enquiry team", does: "Door-knocks and canvassing", types: ["knock"] },
  { id: "cctv", n: "CCTV team", does: "Finding and viewing camera footage", types: ["cam"] },
  { id: "phone", n: "Phone and tech team", does: "Phone records, downloads, online accounts, system logs", types: ["phonerec", "download", "cloud", "logs"] },
  { id: "finance", n: "Financial team", does: "Bank and company records", types: ["finance"] },
  { id: "search", n: "Search team", does: "Search warrants", types: ["search"] },
  { id: "intel", n: "Intel desk", does: "Records checks, Crime Stoppers, calls from the public", types: ["check"] }
];

/* The case file parts and what the reviewer checks.
   src: list of sources; each source is a list of codes any one of which satisfies it. */
const PARTS = [
  { id: "notacc", n: "How he died", q: "What shows how Martin died, and that it wasn't an accident?", src: [["PM"], ["PANEL"]], fail: "Nothing here proves this wasn't an accident." },
  { id: "time", n: "When it happened", q: "What narrows down when it happened?", src: [["PANEL"], ["TABLET", "MPHONE", "JPHONE", "WCAM"]], fail: "Your time window is only the post-mortem's. Narrow it." },
  { id: "who", n: "How it was done", q: "How was it done, and who had the means to do it that way?", src: [["PANEL"], ["NCODES", "CB_NADIA", "PCODES"]], fail: "You haven't shown how it was done, or who could have done it that way." },
  { id: "present", acc: 1, n: "{who} had the opportunity", q: "What puts {who} there at the time?", src: [["GATE", "TLOC"], ["MPHONE", "TPHONE", "SERVO", "HINE", "CB_HINE", "TCAR", "LMAT", "OSAW", "CB_OWEN", "CLIGHT", "TLIGHT", "WCAR", "TLOC", "ROUTER", "IPESTATE", "TDUMP"]], fail: "Nothing independent puts your suspect there at the time." },
  { id: "inside", acc: 1, n: "{who} linked to the act", q: "What links {who} to the act itself, not just the place?", src: [["PRINT", "TCAR+TADMIT"], ["THOME", "LBOOT", "TCAR", "TADMIT"]], fail: "Being on the property isn't the same as doing it." },
  { id: "motive", acc: 1, n: "Motive", q: "Why would {who} do it?", src: [["COMPANY", "TMONEY", "CLIENTS"], ["MPHONE", "TCAR", "MCAR", "HBANK"]], fail: "Why would they?" },
  { id: "intent", acc: 1, opt: "Optional, needed for murder.", n: "Intent", q: "What shows {who} meant Martin to die, or knew he would?", src: [["PEG", "CB_JORDY", "THOME+PANEL"]], fail: "" },
  { id: "lies", acc: 1, opt: "Optional.", n: "{who}'s accounts", q: "Each version {who} gave, and which you accept", src: [["TL1", "TL2", "TL3", "TADMIT"]], fail: "Which of their accounts do you accept, and why?" },
  { id: "tess", rule: "tess", n: "Tess ruled out", q: "Why it wasn't Tess", src: [["NONE"]], fail: "" },
  { id: "owen", rule: "owen", n: "Owen ruled out", q: "Why it wasn't Owen", src: [["GATE", "SERVO", "OPHONE"], ["TABLET", "MPHONE", "JPHONE", "WCAM"]], fail: "Owen was there, lied and had a reason. You haven't dealt with him." },
  { id: "nadia", rule: "nadia", n: "Nadia ruled out", q: "Why it wasn't Nadia", src: [["BARS", "NBAR", "BNADIA", "IPOAK"], ["NPHONE", "SERVO"]], fail: "Nadia lied about her night. Where was she?" },
  { id: "jordy", rule: "jordy", n: "Jordy ruled out", q: "Why it wasn't Jordy", src: [["BARS", "GATE"], ["JACCT", "PANEL+PM"]], fail: "Jordy found him and has questions to answer. You haven't dealt with him." },
  { id: "leigh", rule: "leigh", n: "Leigh ruled out", q: "Why it wasn't Leigh", src: [["LPHONE"], ["LCAM"]], fail: "Leigh gains NZ$450,000 from his death. Where was she?" },
  { id: "grant", rule: "grant", rn: "Grant Whitfield", n: "Grant Whitfield ruled out", q: "Why it wasn't Grant Whitfield", src: [["GPHONE", "GNIGHT", "IPGRANT"], ["GTRAVEL"]], fail: "The buyer told Martin he'd regret it, hours before he died. Where was he?" },
  { id: "hunter", rule: "hunter", rn: "The 4WD with the spotlight", n: "The spotlight on the boundary ruled out", q: "Who was out on the boundary with a spotlight, and why it wasn't them", src: [["HUNT", "WNIGHT"], ["GATE"]], fail: "Someone was on the back boundary with a spotlight that night. Who, and could they have got in?" },
  { id: "callum", rule: "callum", n: "Callum ruled out", q: "Why it wasn't Callum", src: [["NONE"]], fail: "" }
];

/* Interview notes. Each clip can offer points; a point becomes evidence once followed up.
   [id, text, code (optional), time (optional, for the timeline)] */
const POINTS = {
  W_NIGHT: [["w_night", "Wade: shooting on the Tuck farm boundary from just before 23:00 to nearly 02:00, with his dog", "WNIGHT"]],
  W_FENCE: [["w_fence", "Wade: deer fence all along; no gate from the farm into the estate; never crossed it", "WNIGHT"]],
  W_PERMIT: [["w_permit", "Wade: rings the council line at the start and finish of a shoot", "WNIGHT"]],
  W_CAR: [["w_car", "Wade: a small car with one headlight came up the side track behind the winery about 23:45; lights off round the back", "WCAR", "Fri 23:45"]],
  W_CAR_OUT: [["w_out", "Wade: the same one-headlight car went back out just after midnight", "WCAR", "Sat 00:05"]],
  W_F_CAR_WHERE: [["w_where", "Wade: the car stopped round the back by the loading door, not in the front yard", "WCAR"]],
  G_NIGHT: [["g_night", "Grant: in Auckland Friday night; rang his boss after Martin's text", "GNIGHT"]],
  G_TEXT: [["g_text", "Grant: \"you'll regret this\" meant the price, not a threat", "GNIGHT"]],
  G_THU: [["g_thu", "Grant: on Thursday Martin wanted to sort out a staff matter on the events side before signing", "GTHU", "Thu"]],
  B_NIGHT: [["b_night", "Ben: with Nadia at The Oak Room from about 22:20 to 00:30", "BNADIA", "Fri 22:20"]],
  B_COURT: [["b_court", "Ben: in the courtyard with Nadia the whole time from about 23:20", "BNADIA", "Fri 23:20"]],
  B_F_COURT_HOW: [["b_walls", "Ben: the courtyard's only way out is back through the bar", "BNADIA"]],
  T_BBQ: [["t_left", "Tess: left the barbecue about 22:10", "TL1", "Fri 22:10"], ["t_nadia", "Tess: Nadia shouted at Martin about 21:00", "NKILL"]],
  T_FR_FRIDAY: [["t_left", "Tess: left the barbecue about 22:10", "TL1", "Fri 22:10"], ["t_nadia", "Tess: Nadia shouted at Martin about 21:00", "NKILL"], ["t_v1", "Tess: drove home and went to bed (version 1)", "TL1"]],
  T_FR_BBQ: [["t_nadia", "Tess: Nadia shouted at Martin about 21:00", "NKILL"]],
  T_AFTER: [["t_v1", "Tess: drove home and went to bed (version 1)", "TL1"]],
  T_L1: [["t_v1", "Tess: drove home and went to bed (version 1)", "TL1"]],
  T_L2: [["t_v2", "Tess: says Jordy used her code (version 2)", "TL2"]],
  T_L3: [["t_v3", "Tess: rang Martin, sat at the gate, went home (version 3)", "TL3"]],
  T_SIL_L3: [["t_drove", "Tess: drove back out to the estate", "TL3"]],
  T_L4: [["t_v4", "Tess: went in, they argued, he slipped (version 4)", "TADMIT"]],
  T_PM: [["t_grab", "Tess: grabbed his arms to make him listen", "TADMIT"]],
  T_PANEL: [["t_panel", "Tess: knows nothing about the fan, Nadia has the code"]],
  T_PANEL_L4: [["t_panel4", "Tess: doesn't remember touching anything in the ferment room"]],
  T_PF_OWN_MONEY: [["t_bills", "Tess: bills like anyone, the mortgage and the power", "TBILLS"]],
  T_MONEY_1: [["t_mknew", "Tess: the events account was above board and Martin knew about it", "TMKNEW"]],
  T_MONEY_2: [["t_money", "Tess: admits the money, meant to pay it back", "TMONEY"]],
  T_SIL_MONEY: [["t_priya", "Tess: knew Priya would be at Monday's meeting", "TMONEY"]],
  T_SIL_AFTER: [["t_monday", "Tess: Martin was stressed about Monday"]],
  T_DOG_1: [["t_dog", "Tess: let Biscuit out and she wandered"]],
  T_DOG_2: [["t_dog2", "Tess: can't explain the dog story"]],
  T_LIGHT_2: [["t_light", "Tess: the one-headlight car was hers", "TLIGHT"]],
  N_BBQ: [["n_left", "Nadia: left about 21:40", "NLEFT", "Fri 21:40"], ["n_kill", "Nadia: regrets what she said to Martin", "NKILL"]],
  N_LEFT: [["n_left", "Nadia: left about 21:40", "NLEFT", "Fri 21:40"]],
  N_L1: [["n_v1", "Nadia: went home and to bed (version 1)", "NL1"]],
  N_L2: [["n_bar", "Nadia: at The Oak Room with Ben Arlo, job offer", "NBAR"]],
  N_L2_TIMES: [["n_bartimes", "Nadia: at the bar about 22:20 to 00:30", "NBAR", "Fri 22:20"]],
  N_CODES: [["n_codes", "Nadia: only Martin, Tess and she hold the manager code", "NCODES"]],
  N_FAN: [["n_fan", "Nadia: only the manager code turns the fan off or mutes, for 8 h", "NCODES"]],
  N_PANEL_M: [["n_never", "Nadia: Martin would never mute the alarm with himself inside"]],
  N_PEG: [["n_peg", "Nadia: the door is only pegged when the room is empty"]],
  N_TOURS: [["n_tours", "Nadia: Tess gives the gas safety talk on tours", "TTALK"]],
  N_JORDY: [["n_jordy", "Nadia: Jordy has skipped plunges before"]],
  N_BOOKS: [["n_books", "Nadia: Martin was going through the events books all week"]],
  N_PRINT: [["n_steel", "Nadia: wears steel caps, not gumboots"]],
  O_FRI_L1: [["o_v1", "Owen: home gaming all night (version 1)", "OL1"]],
  O_L1: [["o_v1", "Owen: home gaming all night (version 1)", "OL1"]],
  O_L2: [["o_v2", "Owen: popped out for his jacket from the shed (version 2)", "OL2"]],
  O_SIL_L2: [["o_shed", "Owen: went straight to the shed", "OL2"]],
  O_L3: [["o_theft", "Owen: took six cases of Reserve to sell, to pay a mate he owes", "OTHEFT"]],
  O_CASES: [["o_cases", "Owen: the cases are still in his boot", "OTHEFT"]],
  O_TEXT: [["o_text", "Owen: saw Martin's 22:40 text at home"]],
  O_DARK: [["o_dark", "Owen: winery dark, lights on at Martin's house"]],
  O_TESS: [["o_saw", "Owen: passed Tess's car with one headlight", "OSAW"]],
  O_TESS_WHEN: [["o_sawwhen", "Owen: passed her just before 22:10 near the gate", "OSAW", "Fri 22:07"]],
  O_SIL_TESS: [["o_flying", "Owen: Tess was driving fast"]],
  O_JOB: [["o_job", "Owen: part-time vineyard hand, 3 or 4 days a week"]],
  O_CONTACT: [["o_contact", "Owen: Martin mostly texts him about jobs"]],
  O_LAST_L1: [["o_last", "Owen: last heard from Martin Thursday, about irrigation"]],
  O_NOMARTIN: [["o_nomartin", "Owen: never saw or touched Martin on Friday night"]],
  O_ROSTER: [["o_roster", "Owen: not on the plunge roster, works in the vines"]],
  O_SHOES: [["o_boots", "Owen: size 10 work boots"]],
  O_PRINT: [["o_print", "Owen: the print is too small to be his"]],
  O_CARSEARCH: [["o_carnerves", "Owen: nervous when asked about his car"]],
  O_BAILOUT: [["o_bail", "Owen: Martin bailed him out before"]],
  J_FRI: [["j_said", "Jordy: says he did the 21:30 plunge"], ["j_left", "Jordy: left just before ten"]],
  PLUNGE_1: [["j_said", "Jordy: says he did the 21:30 plunge"]],
  PLUNGE_YN: [["j_said", "Jordy: says he did the 21:30 plunge"]],
  PLUNGE_2: [["j_skip", "Jordy: skipped the 21:30 plunge, went to the pub"]],
  J_PUB: [["j_pub", "Jordy: Settler's Arms about 22:15 to 01:30", null, "Fri 22:15"]],
  J_MORN_1: [["j_arrive", "Jordy: got in about 07:30", null, "Sat 07:31"], ["j_shut", "Jordy: door was shut, Martin by the door"]],
  DISC_1: [["j_shut", "Jordy: door was shut, Martin by the door"]],
  J_SIL_MORN: [["j_air", "Jordy: room felt heavy, hard to breathe"]],
  J_SIL_PLUNGE: [["j_morning", "Jordy: meant to do the plunge in the morning"]],
  DISC_2: [["j_fan", "Jordy: switched the fan on, dragged Martin from tank 6", "JACCT", "Sat 07:42"]],
  DISC_3: [["j_peg", "Jordy: door was pegged from outside", "PEG"]],
  PEG_YES: [["j_peg", "Jordy: door was pegged from outside", "PEG"]],
  J_MORN_FULL: [["j_peg", "Jordy: door was pegged from outside", "PEG"], ["j_fan", "Jordy: switched the fan on, dragged Martin from tank 6", "JACCT", "Sat 07:42"], ["j_cold", "Jordy: Martin was cold"]],
  J_COLD: [["j_cold", "Jordy: Martin was cold"]],
  J_COMMS: [["j_comms", "Jordy: he and Martin mostly texted about work"]],
  L_FRI: [["l_rang", "Leigh: Martin rang her about 20:00 Friday from the barbecue, in a good mood", null, "Fri 20:00"]],
  L_LAST: [["l_rang", "Leigh: Martin rang her about 20:00 Friday from the barbecue, in a good mood", null, "Fri 20:00"]],
  L_POLICY: [["l_policy", "Leigh: knew Martin made her the only beneficiary of his life policy in October; says she didn't ask him to"]],
  L_SAFETY: [["l_safety", "Leigh: Martin would never go into the ferment room with the fan off"]],
  L_HEALTH: [["l_health", "Leigh: Martin was fit, no health problems or medication"]],
  L_WORRY: [["l_money", "Leigh: Martin said event money didn't add up and he was seeing Priya Monday"]],
  L_WHO: [["l_trust", "Leigh: Martin said it was someone he trusted, wouldn't name them"]],
  L_SALE: [["l_sale", "Leigh: Martin was leaning toward selling; Nadia was against it"]],
  L_OWEN: [["l_owen", "Leigh: Martin once caught Owen taking wine and let it go"]],
  J_LASTSAW: [["j_lastsaw", "Jordy: last talked to Martin at the barbecue on Friday"]],
  J_LASTTEXT_1: [["j_lasttext", "Jordy: last texted Martin on Thursday about the roster"]],
  J_MOFF: [["j_moff", "Jordy: Martin was quiet at the barbecue"]],
  J_COMMS_2: [["j_text", "Jordy: Martin texted him about 23:06 about the plunge, read it at the pub", null, "Fri 23:06"]],
  J_PHONE_YES: [["j_consent", "Jordy: agreed to let you download his phone"]],
  T_PHONE_YES: [["t_reset", "Tess: let you look at her phone; it was factory reset at 06:52 on Saturday", "TRESET", "Sat 06:52"]],
  T_PHONE_RESET: [["t_newphone", "Tess: says it's a new phone; she lost her old one at the barbecue", "TNEWPH"]],
  T_BOOK_1: [["t_book", "Tess: says she doesn't know how the deposit book got into her car", "TBOOK"]],
  T_PF_LIGHT: [["t_leftout", "Tess: her left headlight has been out for a couple of weeks", "TLEFTOUT"]],
  T_PHONE_TAKE_YES: [["t_take", "Tess: agrees to her phone being taken for examination", "TTAKE"]],
  T_PHONE_IMEI: [["t_imei", "Tess: shown it's the same handset, she won't say more about the phone", "TIMEI"]],
  J_PHONE_NO: [["j_declined", "Jordy: declined to let you download his phone"]],
  J_SHIFT: [["j_shift", "Jordy: vintage shifts start 07:30, night plunges go on the roster"]],
  J_MJOB: [["j_mjob", "Jordy: Martin checked every tank and logged it on the tablet"]],
  J_MALONE: [["j_malone", "Jordy: Martin did the tank rounds alone at night"]],
  J_ISSUES: [["j_nadia", "Jordy: Nadia had a go at Martin about the sale at the barbecue", "NKILL"], ["j_owen", "Jordy: Martin was always sorting out Owen's problems"]],
  NOSEE: [["j_nosee", "Jordy: saw no one Friday night or Saturday morning"]],
  CODE: [["j_code", "Jordy: has his own gate code"]],
  C_NIGHT: [["c_045", "Callum: woke about 00:45, Tess freezing, said she let Biscuit out", "CALLUM", "Sat 00:45"]],
  C_SAT: [["c_boots", "Callum: Tess hosing her gumboots Saturday morning", "CBOOTS"]],
  C_LIGHT: [["c_light", "Callum: Tess's left headlight out two weeks", "CLIGHT"]],
  C_BISCUIT: [["c_dog", "Callum: Biscuit is 14, deaf, never leaves the porch"]],
  C_DOG: [["c_odd", "Callum: thought the dog story was strange"]],
  C_HOME: [["c_home", "Callum: believes Tess was home"]],
  H_EVENING: [["h_oneeye", "Hine: one-headlight car turned in at 23:44 by her oven clock", "HINE", "Fri 23:44"], ["h_2210", "Hine: car with both lights turned in about 22:10"], ["h_out", "Hine: heard a car leave after midnight"]],
  H_CAR: [["h_oneeye", "Hine: one-headlight car turned in at 23:44 by her oven clock", "HINE", "Fri 23:44"]],
  H_TIME: [["h_oneeye", "Hine: one-headlight car turned in at 23:44 by her oven clock", "HINE", "Fri 23:44"]],
  H_OUT: [["h_out", "Hine: heard a car leave after midnight"]],
  P_ACCOUNT: [["p_money", "Priya: 14 deposits, NZ$38,400, to Ashby Events Ltd", "PRIYA"], ["p_told", "Priya: told Martin Thursday about 16:00", "PRIYA", "Thu 16:00"], ["p_meet", "Priya: Monday 8am meeting, Tess to bring the deposit book", "PRIYA"]],
  P_FIGURES: [["p_money", "Priya: 14 deposits, NZ$38,400, to Ashby Events Ltd", "PRIYA"]],
  P_WHEN: [["p_told", "Priya: told Martin Thursday about 16:00", "PRIYA", "Thu 16:00"]],
  P_TESS: [["p_tess", "Priya: Tess handles every deposit"]],
  P_BOOK: [["p_book", "Priya: the deposit book is the handwritten record"]],
  P_MONEY: [["p_match", "Priya: the records match what she found", "PRIYA"]]
};

/* People. face: placeholder face settings. lay: lie counters. cur: clip for each layer. */
const PEOPLE = {
  jordy: { n: "Jordy Mason", short: "Jordy", role: "Cellar hand, 22. Found Martin.", kind: "witness", g: "m", voice: "buttery", rate: 1.04, pitch: 1.05, plim: 2, ends: "day", start: 1, free: 1,
    face: { skin: "#e8b994", hair: "#6b4528", style: "spiky", shirt: "#2f3d52", freckles: 1 },
    lay: { plunge: 2, disc: 3 }, cur: { plunge: { 1: "PLUNGE_1", 2: "PLUNGE_2" }, disc: { 1: "DISC_1", 2: "DISC_2", 3: "DISC_3" } },
    up: { PLUNGE_2: { plunge: 2 }, DISC_2: { disc: 2 }, DISC_3: { disc: 3 }, J_MORN_FULL: { disc: 3 }, PEG_YES: { disc: 3 } },
    need: { J_FRI: { plunge: [1, 1] }, PLUNGE_1: { plunge: [1, 1] }, ROSTER: { plunge: [1, 1] }, PLUNGE_YN: { plunge: [1, 1] }, J_PUB: { plunge: [2, 2] }, J_MORN_1: { disc: [1, 1] }, DISC_1: { disc: [1, 1] }, DISC_3: { rap: 2 }, J_MORN_FULL: { rap: 2 }, PEG_YES: { rap: 2 }, PEG_LOW: { rapMax: 1 }, J_COLD: { disc: [2, 3] }, J_COMMS: { plunge: [1, 1] }, J_LASTTEXT_1: { plunge: [1, 1] }, J_COMMS_2: { plunge: [2, 2] }, J_PHONE_YES: { rap: 1 }, J_PHONE_NO: { rapMax: 0 }, J_AGREE_1: { rapMax: 1 }, J_AGREE_2: { rapMax: 1 } },
    down: { DISC_3: "PEG_LOW", PEG_YES: "PEG_LOW", J_MORN_FULL: "J_MORN_1", J_PUB: "PLUNGE_1" },
    ids: { greet: "GREET", curt: "CURT", press: ["PRESS_1", "PRESS_2"], improper: ["J_IMPROPER"], yes: ["YES"], no: ["NO"], caut: ["J_CAUT_REACT", "J_CAUT_REACT_2"] },
    intro: "Jordy is in the cellar door tasting room, still in his work gear. He hasn't stopped shaking." },
  tess: { n: "Tess Haddon", short: "Tess", role: "Events and cellar door manager, 36.", kind: "suspect", g: "f", voice: "airy", rate: 1, pitch: 1.05, plim: 2, ends: "lawyer", start: 1, free: 1, driving: "disqualified since 2 December (speeding)",
    face: { skin: "#eac3a2", hair: "#8a5a2b", style: "long", shirt: "#7a2f45", earrings: 1 },
    lay: { main: 4 }, cur: { main: { 1: "T_L1", 2: "T_L2", 3: "T_L3", 4: "T_L4_AGAIN" } },
    up: { T_L2: { main: 2 }, T_L3: { main: 3 }, T_L4: { main: 4 } },
    need: { T_FR_FRIDAY: { main: [1, 1] }, T_PHONE_RESET: { played: "T_PHONE_YES" }, T_CAUT_EXPLAIN: { caut: true }, T_PHONE_SIGN: { played: "T_PHONE_YES" }, T_PHONE_SIM: { played: "T_PHONE_YES" }, T_DOG_WHY: { played: "T_DOG_1", main: [1, 2] }, T_NOHELP_DENY: { main: [1, 3] }, T_PHONE_CONSENT_OK: { played: "T_PHONE_YES" }, T_PHONE_WITHDRAW: { flag: "phone_lent", flagNot: "phone_taken" }, T_PHONE_IMEI: { played: "T_PHONE_RESET", shown: "TPHONE" }, T_PHONE_TAKE_YES: { played: "T_PHONE_YES", rap: 2, flagNot: "phone_withdrawn" }, T_PHONE_TAKE_NO: { played: "T_PHONE_YES", rapMaxOr: [1, "phone_withdrawn"] }, T_PF_FERM: { main: [1, 3] }, T_PF_LIGHT: { notShown: "SERVO" }, T_WHO_ISSUES: { rapMax: 1 }, T_BOOK_1: { shown: "TCAR" }, T_PANEL: { main: [1, 3] }, T_PANEL_L4: { main: [4, 4] }, T_AFTER: { main: [1, 2] }, T_L1: { main: [1, 1] }, T_STEER_N: { rap: 2 }, T_STEER_O: { rap: 2 }, T_L4_AGAIN: { main: [4, 4] }, T_PM: { main: [4, 4] }, T_LIGHT_1: { main: [1, 2] }, T_LIGHT_2: { main: [3, 4] }, T_MONEY_2: { shown: "MPHONE", shownAny: ["MONEY", "MCAR", "CLIENTS", "COMPANY", "TDL"] }, T_BOOK_2: { played: "T_BOOK_1" }, T_DOG_2: { played: "T_DOG_1" } },
    down: { T_PM: "T_PM_EARLY", T_LIGHT_2: "T_LIGHT_1", T_LIGHT_1: "T_LIGHT_2", T_MONEY_2: "T_MONEY_1", T_BOOK_2: "T_BOOK_1", T_AFTER: "T_L3" },
    ids: { greet: "T_GREET", greetLaw: "T_GREET_LAW", curt: "T_CURT", press: ["T_P1", "T_P2"], improper: ["T_IMPROPER"], yes: ["T_YES", "T_YES_2"], no: ["T_NO", "T_NO_2"], nc: ["T_NC_1", "T_NC_2", "T_NC_3"], caut: ["T_CAUT_REACT"], pretext: ["T_PRETEXT_1", "T_PRETEXT_2"], lawyer: "T_CAUT_LAW" },
    cautionAt: { main: 2 },
    // How she talks: a short pause before answering, the odd "um" (more once she's nervous), and one habit of
    // drifting off topic when asked about after she left. Each person gets their own mix.
    then: { T_PHONE_IMEI: "T_PHONE_WITHDRAW" },
    twins: { T_FR_FRIDAY: ["T_BBQ", "T_L1", "T_AFTER"], T_FR_BBQ: ["T_BBQ"], T_FR_MARTIN: ["T_MARTIN"], T_FR_JOB: ["T_ST_JOB", "T_ST_WORK"], T_PF_SAT: [], T_PF_DAYS: [], T_PF_HOME: [] },
    habits: { idle: ["T_IDLE_1", "T_IDLE_2"], pause: [350, 900], um: 0.15, umNervous: 0.45, ums: ["T_UM_1", "T_UM_2", "T_UM_3", "T_UM_4"], tangent: { on: "T_AFTER", line: "T_TAN_WED", cutIn: "T_TAN_BACK_1", left: "T_TAN_BACK_2" }, rambles: ["T_RAM_1", "T_RAM_2", "T_RAM_3", "T_RAM_4", "T_RAM_5", "T_RAM_6"] },
    intro: "Tess is at the kitchen table at home in Ashby, both hands round a mug." },
  nadia: { n: "Nadia Kerr", short: "Nadia", role: "Winemaker, 44, nine years at the estate.", kind: "suspect", g: "f", voice: "glassy", rate: 1.02, pitch: .95, plim: 2, ends: "lawyer", start: 1, free: 1,
    face: { skin: "#d9a27f", hair: "#2b2320", style: "bob", shirt: "#3d5a3a" },
    lay: { main: 2 }, cur: { main: { 1: "N_L1", 2: "N_L2" } },
    up: { N_L2: { main: 2 } },
    need: { N_KILL_2: { played: "N_KILL", main: [2, 2] }, N_L1: { main: [1, 1] }, N_ACCUSED: { main: [1, 1] }, N_L2_TIMES: { main: [2, 2] }, N_L2_WHY: { main: [2, 2] }, N_BOOKS: { rap: 2 }, N_ST_DAY_2: { played: "N_ST_DAY" }, N_FR_FRIDAY: { main: [1, 1] }, N_FR_FRIDAY_L2: { main: [2, 2] }, N_PF_HOWDIED: { notShown: "PANEL" }, N_ABOUT_BEN: { main: [1, 1] }, N_ABOUT_BEN_L2: { main: [2, 2] }, N_PHONE_L1: { main: [1, 1] }, N_PHONE_L2: { main: [2, 2] }, N_ACCUSED_2: { main: [2, 2] }, N_SERVO_UTE: { shown: "SERVO" }, N_MPHONE_TEXT: { shown: "MPHONE" }, N_NOSALE: { shownAny: ["MPHONE", "GPHONE"] }, N_NHOME_L1: { shown: "NHOME", main: [1, 1] }, N_NHOME_L2: { shown: "NHOME", main: [2, 2] }, N_NCAR: { shown: "NCAR" }, N_PCODES: { shown: "PCODES" }, N_TABLET: { shown: "TABLET" }, N_GATE_NONE: { shown: "GATE" }, N_CAUT_EXPLAIN: { caut: true }, N_NPHONE_L2: { shown: "NPHONE", main: [2, 2] }, N_TESS_MARTIN_0: { rapMax: 1 } },
    down: { N_L2_TIMES: "N_L1", N_L2_WHY: "N_L1", N_FR_FRIDAY_L2: "N_FR_FRIDAY", N_FR_FRIDAY: "N_FR_FRIDAY_L2", N_ABOUT_BEN_L2: "N_ABOUT_BEN", N_ABOUT_BEN: "N_ABOUT_BEN_L2", N_PHONE_L2: "N_PHONE_L1", N_PHONE_L1: "N_PHONE_L2", N_ACCUSED: "N_ACCUSED_2", N_ACCUSED_2: "N_ACCUSED", N_NHOME_L1: "N_NHOME_L2", N_NHOME_L2: "N_NHOME_L1", N_BOOKS: "N_TESS_MARTIN_0" },
    ids: { greet: "N_GREET", greetLaw: "N_GREET_LAW", curt: "N_CURT", press: ["N_P1", "N_P2"], improper: ["N_THREAT", "N_DEAL"], yes: ["N_YES", "N_YES_2"], no: ["N_NO", "N_NO_2"], nc: ["N_LAW_1", "N_LAW_2"], caut: ["N_CAUT_REACT"] },
    twins: { N_FR_FRIDAY: ["N_BBQ", "N_L1", "N_LEFT"], N_FR_FRIDAY_L2: ["N_BBQ", "N_L2", "N_LEFT", "N_L2_TIMES"], N_FR_BBQ: ["N_BBQ"], N_FR_MARTIN: ["N_MARTIN"], N_FR_JOB: ["N_ST_JOB"] },
    intro: "Nadia meets you in the barrel hall, arms folded, eyes red." },
  owen: { n: "Owen Lisle", short: "Owen", role: "Martin's nephew, 31, part-time vineyard hand.", kind: "suspect", g: "m", voice: "rounded", rate: 1, pitch: .9, plim: 3, ends: "walk", start: 1, free: 1, driving: "disqualified since October (drink driving)",
    face: { skin: "#d6a07a", hair: "#3b2a1e", style: "messy", shirt: "#4b5b2a", stubble: 1 },
    lay: { main: 3 }, cur: { main: { 1: "O_L1", 2: "O_L2", 3: "O_L3" } },
    up: { O_L2: { main: 2 }, O_L3: { main: 3 }, O_CBOWEN_L1: { main: 2 } },
    need: { O_FRI_L1: { main: [1, 1] }, O_L1: { main: [1, 1] }, O_SERVO: { main: [1, 1] }, O_DARK: { main: [2, 3] }, O_TESS: { main: [2, 3] }, O_ROOM: { main: [2, 3] }, O_CASES: { main: [3, 3] }, O_TEXT: { main: [3, 3] }, O_TESS_WHEN: { played: "O_TESS" }, O_LAST_L1: { main: [1, 2] }, O_CARSEARCH: { main: [1, 2] }, O_ST_DAY_2: { played: "O_ST_DAY" }, O_FR_FRIDAY_L2: { main: [2, 2] }, O_FR_FRIDAY_L3: { main: [3, 3] }, O_PF_BBQ_WHY: { rapMax: 1 }, O_PF_BBQ_WHY2: { rap: 2 }, O_PF_LOAN_0: { rapMax: 1 }, O_PF_LOAN: { rap: 2 }, O_DRIVE_L1: { main: [1, 1] }, O_DRIVE_L2: { main: [2, 3] }, O_PF_TOPGATE_FRI: { main: [2, 3] }, O_PF_OWN_MONEY: { main: [1, 2] }, O_PF_MONEY_L3: { main: [3, 3] }, O_CARSEARCH_L3: { main: [3, 3] }, O_PF_PARK: { main: [2, 3] }, O_PF_LEFTHOME: { main: [2, 3] }, O_PF_ALONE: { main: [2, 3] }, O_WENTBACK: { main: [2, 3] }, O_LAST_L3: { main: [3, 3] }, O_PHONE_L1: { main: [1, 2] }, O_PHONE_L3: { main: [3, 3] }, O_OPHONE_L1: { main: [1, 1] }, O_OPHONE_L2: { main: [2, 3] }, O_SERVO_L2: { shown: "SERVO", main: [2, 3] }, O_GATE_L2: { shown: "GATE", main: [2, 2] }, O_GAP_L2: { main: [2, 2] }, O_SHED_L1: { shown: "SHED", main: [1, 1] }, O_CBOWEN: { shown: "CB_OWEN", main: [2, 3] }, O_WCAM_L1: { shown: "WCAM", main: [1, 1] }, O_WCAM_L2: { shown: "WCAM", main: [2, 3] }, O_OHOME: { shown: "OHOME" }, O_CS5_L1: { main: [1, 2] }, O_CS5_L3: { main: [3, 3] }, O_PANEL_LOG: { shown: "PANEL" }, O_ACCUSED_L2: { main: [2, 2] }, O_ACCUSED_L3: { main: [3, 3] }, O_MOTIVE: { main: [3, 3] }, O_WHYLIE_L2: { main: [2, 2] }, O_WHYLIE_L3: { main: [3, 3] }, O_CAUT_EXPLAIN: { caut: true }, O_CBOWEN_L1: { shown: "CB_OWEN" }, O_ANYONE_KNOWS: { main: [3, 3] } },
    down: { O_DARK: "O_L1", O_TESS: "O_NOSEE", O_ROOM: "O_L1", O_CASES: "O_L2", O_TEXT: "O_L2", O_TESS_WHEN: "O_NOSEE", O_DRIVE_L1: "O_DRIVE_L2", O_DRIVE_L2: "O_DRIVE_L1", O_PHONE_L1: "O_PHONE_L3", O_PHONE_L3: "O_PHONE_L1", O_OPHONE_L1: "O_OPHONE_L2", O_OPHONE_L2: "O_OPHONE_L1", O_CARSEARCH: "O_CARSEARCH_L3", O_CARSEARCH_L3: "O_CARSEARCH", O_CS5_L1: "O_CS5_L3", O_CS5_L3: "O_CS5_L1", O_WCAM_L1: "O_WCAM_L2", O_WCAM_L2: "O_WCAM_L1", O_PF_OWN_MONEY: "O_PF_MONEY_L3", O_PF_MONEY_L3: "O_PF_OWN_MONEY", O_LAST_L1: "O_LAST_L3", O_LAST_L3: "O_LAST_L1", O_ACCUSED_L2: "O_ACCUSED_L3", O_ACCUSED_L3: "O_ACCUSED_L2", O_WHYLIE_L2: "O_WHYLIE_L3", O_WHYLIE_L3: "O_WHYLIE_L2", O_PF_BBQ_WHY2: "O_PF_BBQ_WHY", O_PF_LOAN: "O_PF_LOAN_0", O_FR_FRIDAY_L2: "O_FR_FRIDAY_L3", O_FR_FRIDAY_L3: "O_FR_FRIDAY_L2" },
    ids: { greet: "O_GREET", curt: "O_CURT", press: ["O_P1", "O_P2_1", "O_P3"], sulky: ["O_P2_1", "O_P2_2", "O_P2_3"], improper: ["O_IMPROPER"], yes: ["O_YES", "O_YES_2"], no: ["O_NO", "O_NO_2"], caut: ["O_CAUT_REACT"], pretext: ["O_PRETEXT_1", "O_PRETEXT_2"], lawyer: "O_CAUT_LAW" },
    cautionAt: { main: 3 },
    twins: { O_CBOWEN_L1: ["O_L2", "O_TESS"], O_FR_FRIDAY_L3: ["O_L3"], O_FR_FRIDAY_L2: ["O_L2"], O_FR_DAY: ["O_PF_FRISTART", "O_PF_LEFTWORK"] },
    intro: "Owen answers the door of his flat in Ashby in a hoodie. He looks like he hasn't slept." },
  callum: { n: "Callum Haddon", short: "Callum", role: "Tess's husband, 40, primary teacher.", kind: "witness", g: "m", voice: "rounded", rate: .97, pitch: .85, plim: 2, ends: "day", start: 1,
    face: { skin: "#f0c8a8", hair: "#5a4632", style: "neat", shirt: "#35506e", glasses: 1 },
    lay: {}, cur: {}, up: {},
    need: { C_F_CAR_SAT: { played: "C_LIGHT" }, C_NIGHT_0: { rapMax: 0 }, C_NIGHT: { rap: 1, flagNot: "protective" }, C_SAT: { rap: 2, flagNot: "protective" }, C_AFTER: { flag: "gave045" }, C_DOG: { played: "C_NIGHT" } },
    down: { C_NIGHT: "C_PROTECT", C_SAT: "C_PROTECT" },
    ids: { greet: "C_GREET", curt: "C_CURT", press: ["C_P1", "C_P2"], improper: ["C_IMPROPER"], yes: ["C_YES", "C_YES_2"], no: ["C_NO", "C_NO_2"], caut: ["C_WHAT_1"] },
    intro: "Callum sits on the edge of the couch in the Haddons' lounge, tidy and polite. Tess is out." },
  hine: { n: "Hine Walker", short: "Hine", role: "Neighbour across the road, 67.", kind: "witness", g: "f", voice: "airy", rate: .95, pitch: 1.1, plim: 2, ends: "polite", start: 0,
    face: { skin: "#c98f6a", hair: "#cfcac4", style: "bun", shirt: "#8a5a8a" },
    lay: {}, cur: {}, up: {},
    need: { H_WANDER: { rapMax: 0 }, H_EVENING: { rap: 1 } },
    down: { H_EVENING: "H_WANDER" },
    ids: { greet: "H_GREET", curt: "H_CURT", press: ["H_P1", "H_P2"], improper: ["H_IMPROPER"], yes: ["H_YES", "H_YES_2"], no: ["H_NO", "H_NO_2"], caut: ["H_WHAT_1"] },
    intro: "Hine's kitchen smells of baking. A cat watches from the windowsill. The oven clock glows on the wall." },
  priya: { n: "Priya Nair", short: "Priya", role: "Estate's outside accountant, 50.", kind: "witness", g: "f", voice: "glassy", rate: 1, pitch: 1, plim: 2, ends: "polite", start: 0,
    face: { skin: "#b98262", hair: "#1e1a1a", style: "pulled", shirt: "#2a4a5a", glasses: 1 },
    lay: {}, cur: {}, up: {},
    need: { P_F_BOOK_CASH: { played: "P_BOOK" }, P_ACCOUNT: { flag: "explained" }, P_BOOK: { flag: "explained" }, P_TESS: { flag: "explained" }, P_FIGURES: { flag: "explained" }, P_WHEN: { flag: "explained" }, P_DIRECTOR: { flag: "explained" }, P_WHO: { flag: "explained" } },
    down: { P_ACCOUNT: "P_CONFID", P_BOOK: "P_CONFID", P_TESS: "P_CONFID", P_FIGURES: "P_CONFID", P_WHEN: "P_CONFID" },
    ids: { greet: "P_GREET", curt: "P_CURT", press: ["P_P1", "P_P2"], improper: ["P_IMPROPER"], yes: ["P_YES", "P_YES_2"], no: ["P_NO", "P_NO_2"], caut: ["P_WHAT_1"] },
    intro: "Priya meets you in a small office at Nair & Co, a closed folder squared on the desk." },
  leigh: { n: "Leigh Morgan", short: "Leigh", role: "Martin's partner of four years, 52, lives in the city.", kind: "witness", g: "f", voice: "airy", rate: .97, pitch: .95, plim: 2, ends: "polite", start: 1,
    face: { skin: "#e8c4a8", hair: "#7a6a5a", style: "pulled", shirt: "#4a5a6a" },
    lay: {}, cur: {}, up: {},
    need: { L_F_POLICY_TOLD: { played: "L_POLICY" }, L_F_NIGHT_SISTER: { played: "L_NIGHT" }, L_WORRY_0: { rapMax: 0 }, L_WORRY: { rap: 1 }, L_WHO: { played: "L_WORRY" } },
    down: { L_WORRY: "L_WORRY_0" },
    ids: { greet: "L_GREET", curt: "L_CURT", press: ["L_P1", "L_P2"], improper: ["L_IMPROPER"], yes: ["L_YES", "L_YES_2"], no: ["L_NO", "L_NO_2"], caut: ["L_WHAT_1"] },
    intro: "Leigh's flat in the city, an hour from the estate. Police told her this morning. A cup of tea sits untouched in front of her." },
  wade: { n: "Wade Corrigan", short: "Wade", role: "Pest controller with a night shooting permit on the farm behind the estate, 47.", kind: "witness", g: "m", voice: "rounded", rate: .98, pitch: .9, plim: 2, ends: "polite", start: 0,
    face: { skin: "#d6a27e", hair: "#5a4a3a", style: "messy", shirt: "#3d4a2f", stubble: 1 },
    lay: {}, cur: {}, up: {},
    need: { W_F_PERM_START: { played: "W_NIGHT" }, W_F_PERM_END: { played: "W_NIGHT" }, W_F_FENCE_DIST: { played: "W_NIGHT" }, W_F_CAR_SURE: { played: "W_CAR" }, W_F_CAR_VIEW: { played: "W_CAR" }, W_CAR_0: { rapMax: 0 }, W_CAR: { rap: 1 }, W_CAR_OUT: { played: "W_CAR" }, W_F_CAR_KIND: { played: "W_CAR" }, W_F_CAR_WHERE: { played: "W_CAR" }, W_F_CAR_TIME: { played: "W_CAR" }, W_F_CAR_WHO: { played: "W_CAR" } },
    down: { W_CAR: "W_CAR_0" },
    ids: { greet: "W_GREET", curt: "W_CURT", press: ["W_P1", "W_P2"], improper: ["W_IMPROPER"], yes: ["W_YES", "W_YES_2"], no: ["W_NO", "W_NO_2"], caut: ["W_WHAT_1"] },
    intro: "Wade meets you at the Tuck farm's back gate, his Hilux parked on the track, a dog watching from the dog box." },
  grant: { n: "Grant Whitfield", short: "Grant", role: "Acquisitions manager, Te Awa Wine Group, 49. On a video call from Auckland.", kind: "witness", g: "m", voice: "glassy", rate: 1, pitch: .95, plim: 2, ends: "polite", start: 0,
    face: { skin: "#e8c4a8", hair: "#3a3a3a", style: "neat", shirt: "#2a3a5a" },
    lay: {}, cur: {}, up: {},
    need: { G_F_TEXT_TIME: { played: "G_TEXT" }, G_F_TEXT_REPLY: { played: "G_TEXT" }, G_F_THU_WHO: { played: "G_THU" }, G_F_THU_MOOD: { played: "G_THU" }, G_F_NIGHT_PROOF: { played: "G_NIGHT" }, G_THU_0: { rapMax: 0 }, G_THU: { rap: 1 } },
    down: { G_THU: "G_THU_0" },
    ids: { greet: "G_GREET", curt: "G_CURT", press: ["G_P1", "G_P2"], improper: ["G_IMPROPER"], yes: ["G_YES", "G_YES_2"], no: ["G_NO", "G_NO_2"], caut: ["G_WHAT_1"] },
    intro: "Grant Whitfield is on a video call from an Auckland office, a harbour view behind him." },
  ben: { n: "Ben Arlo", short: "Ben", role: "Owner and winemaker, Arlo Wines, Ashby, 51.", kind: "witness", g: "m", voice: "rounded", rate: 1, pitch: .95, plim: 2, ends: "polite", start: 1,
    face: { skin: "#c9946c", hair: "#8a8a8a", style: "short", shirt: "#5a3a2a", stubble: 1 },
    lay: {}, cur: {}, up: {},
    need: { B_F_NIGHT_HOW: { played: "B_NIGHT" }, B_F_NIGHT_UTE: { played: "B_NIGHT" }, B_F_COURT_WHO: { played: "B_COURT" }, B_F_COURT_PHONE: { played: "B_COURT" }, B_F_JOB_WHEN: { played: "B_JOB" }, B_F_COURT_HOW: { played: "B_COURT" } },
    down: {},
    ids: { greet: "B_GREET", curt: "B_CURT", press: ["B_P1", "B_P2"], improper: ["B_IMPROPER"], yes: ["B_YES", "B_YES_2"], no: ["B_NO", "B_NO_2"], caut: ["B_WHAT_1"] },
    intro: "Ben Arlo's winery shed in Ashby, barrels stacked to the roof. He's been topping up." }
};

const FACTS = `FIXED FACTS (never contradict)
Martin Kale, 58, owner of Kale Estate in the fictional Ashby Valley, divorced, lives alone in the house 300 m up the hill. His partner of four years, Leigh Morgan, lives in the city an hour away and was at home there on Friday night. Found dead in the ferment room on Saturday morning in vintage (late March). Tank 6 is Syrah, the only red ferment running.
Staff barbecue at the cellar door Friday 17:30 to about 22:00. Tess Haddon, 36, events and cellar door manager: red hatchback with the left headlight out for about two weeks, size 7 Fieldmaster gumboots, married to Callum, old deaf dog Biscuit, lives in Ashby 26 minutes away, holds a gate code and the manager code, runs after-hours ferment room tours with a gas safety talk. Nadia Kerr, 44, winemaker 9 years: white ute, size 7 Ridgeline steel caps, gate code and manager code. Owen Lisle, 31, Martin's nephew, part-time vineyard hand: silver sedan, size 10 boots, gate code, no manager code. Jordy Mason, 22, cellar hand: motorbike, size 11 boots, own gate code, no manager code. Callum Haddon, 40, primary teacher. Hine Walker, 67, lives opposite the gate. Priya Nair, 50, Nair & Co accountants in Ashby.
The gas panel is in the corridor outside the ferment room. Anyone can switch the fan on. Only the manager code switches it off or mutes the alarm; a mute lasts 8 hours. Only Martin, Tess and Nadia hold that code. In vintage the fan runs day and night. The panel log records that a manager code was used, not whose.
The ferment room door is steel with a hasp and peg on the outside only; it cannot be pegged from inside and has no lock. It is only pegged when the room is empty for cleaning.
The gate uses personal codes for entry and logs every entry. On Friday it was held open 17:00 to 21:45; after that cars leave by an exit sensor that logs the time but not whose car. The Oak Room and The Settler's Arms are bars in Ashby. The valley service station is 7 minutes from the gate. Two cell towers: Ashby town and the valley. Friday night was dry and clear, 8 degrees at midnight.
The winery has two cameras on a recorder in Martin's office: CAM-01 covers the front yard and main roller door only; CAM-02 on the rear loading door by the ferment room corridor has had no picture since 14 March. A side track runs off the drive to the bond shed and the rear loading door, out of CAM-01's view. The recorder keeps about 48 hours.
Others outside the estate: Grant Whitfield, 49, acquisitions manager at Te Awa Wine Group, the would-be buyer, was in Auckland on Friday night. Wade Corrigan, 47, holds a council permit to shoot rabbits and possums at night on the Tuck farm behind the estate; there's a deer fence and no gate between them. Ben Arlo, 51, owner of Arlo Wines in Ashby, met Nadia at The Oak Room. Martin's NZ$450,000 life policy names Leigh as the only beneficiary since 3 October. The event deposits went to Ashby Events Ltd, whose sole director is Tess.
Nobody saw the shove, the panel or the peg. Characters know only their own brief and learn what the detective has found only when it is shown or told to them.`;

// Real contradictions, checked only at the debrief. Never shown during play.
const CLASHES = [
  { a: ["TMKNEW"], b: ["MPHONE", "MCAR", "CLIENTS", "COMPANY", "PRIYA", "CB_PRIYA"], n: "Tess said Martin knew about the events account, but on Friday night he told her to bring the deposit book to a meeting with the accountant, and the clients' money went to her own company." },
  { a: ["TL1"], b: ["GATE", "HINE", "CB_HINE", "SERVO", "CALLUM", "TPHONE", "MPHONE", "TLOC"], n: "Tess said she drove home and went to bed, but the gate, the cameras, the phones, Hine and Callum put her back at the estate around midnight." },
  { a: ["TBILLS"], b: ["HBANK"], n: "Tess said her bills were the same as anyone's, but the bank had written to say her home loan was months behind, with NZ$9,640 to find by 31 March." },
  { a: ["TNEWPH"], b: ["TPHONE"], n: "Tess said she lost her old phone at the barbecue and set up a new one on Saturday, but the phone records show the same handset (same IMEI) on Friday night and Saturday morning." },
  { a: ["TL2"], b: ["BARS"], n: "Tess said Jordy used her gate code, but the bar cameras have Jordy in town all night." },
  { a: ["OL1"], b: ["GATE", "SERVO", "SHED", "OCAR", "OTHEFT"], n: "Owen said he was home gaming all night, but his code opened the gate at 22:10 and the Reserve turned up in his boot." },
  { a: ["NL1"], b: ["BARS"], n: "Nadia said she went home to bed, but the bar cameras have her at The Oak Room until 00:30." }
];
/* Red herrings: leads that look strong until the right enquiry rules them out. raise: what brings each one to the player. */
const HERRINGS = {
  leigh: { raise: ["MONEY"] },
  grant: { raise: ["MPHONE"] },
  hunter: { raise: ["DOORKNOCK", "SERVO"] }
};
return { HERRINGS, DOCS, STATE, SCENE, ENQ, GROUNDS, NEXUS, TRUTH, PARTS, POINTS, PEOPLE, FACTS, INTEL, TEAMS, BRIEFINGS, JOBS, CLASHES };
})();
