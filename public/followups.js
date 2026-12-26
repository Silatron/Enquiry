/* The Enquiry, Case 1: interview topics and follow-up clips.
   Each person's interview is split into topics. Each topic holds the statements they make,
   and each statement has its own follow-up clips: how they know, who else, what exactly.
   A follow-up clip: [id, mood, what it answers, line, need]. need uses the same keys as case.js.
   A follow-up can only play once the statement it follows has been said. */
window.FOLLOW = {
tess: [
  { id: "bbq", n: "The barbecue", pts: [
    { id: "tf_shout", t: "Nadia had a go at Martin about nine", from: ["T_BBQ", "T_FR_FRIDAY", "T_FR_BBQ", "T_PF_WHO_BBQ", "T_PF_BBQ_START"], q: [
      ["T_F_SHOUT_TIME", "calm", "how she knows it was about nine", "(thinks) Martin did his speech about half eight, and it kicked off not long after. So about nine. I wasn't looking at a clock."],
      ["T_F_SHOUT_WHO", "calm", "who else heard it", "Everyone who was still there. We were all round the tables."],
      ["T_F_SHOUT_REACT", "warm", "how Martin reacted", "He just said \"Noted,\" and went and got another beer. That was Martin."],
      ["T_F_SHOUT_WHAT", "calm", "what Nadia was angry about or what the argument was about", "The sale. Martin's been talking to Te Awa about buying the place. Nadia's put nine years into those vines."] ] },
    { id: "tf_mood", t: "Martin was in good spirits until Nadia's outburst", from: ["T_AFTER", "T_SIL_BBQ", "T_FR_FRIDAY", "T_FR_BBQ", "T_PF_WHO_BBQ", "T_PF_BBQ_START"], q: [
      ["T_F_AFTER_MOOD", "warm", "why she said Martin was in a good mood, or what changed his mood", "Before Nadia went off at him he was in great form. After that he went quiet. Kept to himself."] ] },
    // a plain fact she'd just answer, even if she hasn't mentioned the speech yet (T_GREET is always said first)
    { id: "tf_speech", t: "Martin gave a speech at the barbecue", from: ["T_GREET", "T_AFTER", "T_SIL_BBQ", "T_FR_FRIDAY", "T_FR_BBQ", "T_PF_WHO_BBQ", "T_PF_BBQ_START"], q: [
      ["T_F_SPEECH", "warm", "what Martin's speech was about", "Thanking everyone for vintage. He got a bit choked up, actually. Said we were like family."] ] },
    { id: "tf_jordy", t: "Jordy slipped off early", from: ["T_BBQ", "T_FR_FRIDAY", "T_PF_WHO_BBQ", "T_PF_BBQ_START"], q: [
      ["T_F_JORDY_TIME", "calm", "when Jordy left", "Before ten. I noticed because he hadn't helped stack the chairs."],
      ["T_F_JORDY_HOW", "calm", "how she knows he left", "I heard his motorbike go down the drive. You can't miss it."] ] },
    { id: "tf_tidy", t: "She helped tidy up", from: ["T_BBQ", "T_FR_FRIDAY", "T_FR_BBQ", "T_PF_WHO_BBQ", "T_PF_BBQ_START"], q: [
      ["T_F_TIDY", "calm", "what tidying up involved or who helped", "Stacking chairs, bins, putting the leftover food in the chiller. Mostly me by the end."] ] },
    { id: "tf_left", t: "She left about ten past ten", from: ["T_BBQ", "T_L1", "T_FR_FRIDAY", "T_FR_BBQ", "T_F_TIDY"], q: [
      ["T_F_LEFT_HOW", "calm", "how she knows it was ten past ten", "I looked at the clock on the dash as I pulled out. Ten past, or just about."],
      ["T_F_LEFT_MARTIN", "guarded", "where Martin was or what he was doing when she left", "He'd gone up to the house by then. I locked the cellar door and went."],
      ["T_F_LEFT_ROUTE", "calm", "which way she drove", "Down the valley road, same as always. Twenty-five minutes or so."],
      ["T_F_LEFT_PASS", "guarded", "whether she passed anyone or saw anyone on the road", "Not that I noticed. A car or two, maybe. It was dark."] ] }
  ] },
  { id: "home", n: "Getting home", pts: [
    { id: "tf_home", t: "Got home and Callum was heading to bed", from: ["T_AFTER", "T_L1", "T_FR_FRIDAY", "T_F_LEFT_ROUTE", "T_F_LEFT_PASS", "T_F_LEFT_HOW"], q: [
      ["T_F_HOME_TIME", "calm", "what time she got home", "Half ten, roughly."],
      ["T_F_HOME_HOW", "calm", "how she knows what time she got home", "Callum was just going up. He always goes up about half ten."],
      ["T_F_HOME_DID", "evasive", "what she did after getting home", "Watched a bit of telly. Then bed.", { main: [1, 2] }],
      ["T_F_HOME_WATCH", "evasive", "what she watched", "(hesitates) Just whatever was on. I wasn't really watching.", { main: [1, 2] }],
      ["T_F_BED_TIME", "evasive", "what time she went to bed", "I don't know. Late-ish. I wasn't watching the clock.", { main: [1, 2] }],
      ["T_F_BED_LATER", "quiet", "what time she went to bed, once she has admitted going back", "About quarter to one.", { main: [3, 4] }],
      ["T_F_HOME_CALLUM", "calm", "what Callum was doing when she got home or whether they talked", "He was brushing his teeth. We said goodnight, that was about it.", { main: [1, 2] }] ] },
    { id: "tf_dog", t: "She let Biscuit out and Biscuit wandered off", from: ["T_DOG_1"], q: [
      ["T_F_DOG_TIME", "evasive", "when she let the dog out", "Late. I don't know exactly.", { main: [1, 4] }],
      ["T_F_DOG_WHERE", "evasive", "where she found the dog", "(looks at the mug) Down the road a bit. It took a while.", { main: [1, 4] }] ] }
  ] },
  { id: "job", n: "Martin and her job", pts: [
    { id: "tf_job", t: "Four years working for Martin, running events", from: ["T_MARTIN", "T_FR_MARTIN", "T_FR_JOB", "T_ST_JOB"], q: [
      ["T_F_JOB_WHAT", "warm", "what her job involves", "Weddings, functions, the cellar door, bookings and deposits. The after-hours tours too."],
      ["T_F_JOB_REL", "warm", "how she got on with Martin or what their relationship was like", "Really well. He was more a mate than a boss most days. He always backed me with the clients."],
      ["T_F_JOB_TOURS", "calm", "the after-hours tours", "Small groups after hours. I take them through the ferment room and do the gas safety talk. CO2 and all that."],
      ["T_F_JOB_LAST", "guarded", "when she last talked to Martin properly", "At the barbecue. Just work stuff.", { main: [1, 2] }],
      ["T_F_JOB_MOOD", "calm", "how Martin had been lately", "Stressed about the sale, I suppose. Vintage is always mad."] ] },
    { id: "tf_lastwork", t: "Says she and Martin only talked work at the barbecue", from: ["T_F_JOB_LAST"], q: [
      ["T_F_LASTWORK_WHAT", "guarded", "what the work stuff was, or what they talked about at the barbecue", "(shrugs) The Henderson wedding, mostly. Numbers for the marquee. Nothing exciting.", { main: [1, 2] }],
      ["T_F_LASTWORK_HOW", "guarded", "how Martin seemed when they talked, or whether anything was wrong between them", "Tired. A bit short with me, maybe. It was a long night for everyone.", { main: [1, 2] }] ] },
    { id: "tf_team", t: "A small team where everyone mucks in", from: ["T_ST_WORK", "T_ST_JOB", "T_FR_JOB"], q: [
      ["T_F_WORK_TEAM", "warm", "who else works there or who is on the team", "Nadia's the winemaker, Jordy's our cellar hand, Owen helps in the vineyard. Priya does the books from town."] ] }
  ] },
  { id: "life", n: "Tess herself", pts: [
    { id: "tf_me", t: "Lives with her husband Callum and old dog Biscuit", from: ["T_ST_ME", "T_GREET", "T_F_HOME_CALLUM", "T_AFTER", "T_F_HOME_DID"], q: [
      ["T_F_ME_CALLUM", "warm", "who Callum is or what he does", "My husband. He teaches at the primary school in Ashby. He's been amazing this weekend."],
      ["T_F_ME_DOG", "warm", "about Biscuit the dog", "(small smile) She's a spaniel cross. Sleeps most of the day now. She doesn't go far."] ] },
    { id: "tf_text", t: "Keeps expecting a text from Martin", from: ["T_ST_DAY", "T_TEXT_MARTIN", "T_GREET", "T_FR_FRIDAY", "T_FR_MARTIN"], q: [
      ["T_F_DAY_TEXT", "guarded", "when Martin last texted her, or what about", "(glances at her phone) Friday night. Just work stuff. I can't believe that's the last one.", { main: [1, 2] }] ] },
    { id: "tf_wed", t: "Has the Henderson wedding coming up", from: ["T_TAN_WED", "T_SIL_L1", "T_F_LASTWORK_WHAT", "T_FR_JOB", "T_ST_JOB", "T_F_JOB_WHAT"], q: [
      ["T_F_WED_WHAT", "warm", "about the Henderson wedding", "Two hundred guests, a marquee on the top lawn. Biggest one we've ever done. I've been planning it since March."] ] },
    { id: "tf_there", t: "Thinks someone should have been with Martin", from: ["T_ST_WHY"], q: [
      ["T_F_WHY_THERE", "quiet", "why she said someone should have been there", "He was always down there on his own at night in vintage. We used to tell him off about it."] ] }
  ] },
  { id: "cams", n: "The cameras", pts: [
    { id: "tf_cams", t: "Says the back camera has been playing up", from: ["T_CAMS"], q: [
      ["T_F_CAMS_WHO", "guarded", "who looks after the cameras or who was meant to fix the back one", "Martin sorted all that. I think the installer's number's on the office wall.", { main: [1, 3] }],
      ["T_F_CAMS_WHEN", "guarded", "how long the back camera has been playing up", "(shrugs) A while? I don't really look at them.", { main: [1, 3] }] ] }
  ] },
  { id: "back", n: "Going back to the estate", pts: [
    { id: "tf_nohelp", t: "Says Martin slipped but was fine when she left", from: ["T_L4"], q: [
      ["T_F_NOHELP", "broken", "why she didn't call for help or an ambulance, or why she left him", "(voice cracks) Because he was fine! He was up, he was swearing at me. If I'd thought for one second he was hurt..."] ] } ] },
  { id: "phone", n: "Her phone", pts: [
    { id: "tf_newph", t: "Says it's a new phone; she lost her old one at the barbecue", from: ["T_PHONE_RESET"], q: [
      ["T_F_NEWPH_WHERE", "guarded", "where or how she lost the old phone", "(shrugs) Somewhere at the barbecue. It'll turn up in a bin bag, probably."],
      ["T_F_NEWPH_GOT", "guarded", "where she got the new phone, or how she got one so early on a Saturday", "I had an old one in the drawer. I just set it up."],
      ["T_F_NEWPH_WHEN", "guarded", "when or why she set it up so early on Saturday", "First thing. I couldn't sleep."],
      ["T_F_NEWPH_REPORT", "guarded", "whether she reported the old phone lost or rang the phone company", "No. Didn't get round to it. It's a phone."] ] } ] },
  { id: "money", n: "The money", pts: [
    { id: "tf_money", t: "She took the deposits and meant to pay them back", from: ["T_MONEY_2"], q: [
      ["T_F_MONEY_HOW", "crumpling", "how she took the money or moved it", "(barely audible) I do the events banking. I moved the deposits across to my company's account. I was always going to move them back."],
      ["T_F_MONEY_WHEN", "quiet", "when she started taking it", "July. It was only meant to be the once, to tide me over."],
      ["T_F_MONEY_WHY", "guarded", "why she took it or what it was for", "(shakes her head) I don't want to go into why. It was wrong. I know that."],
      ["T_F_MONEY_MARTIN", "quiet", "whether Martin knew or what he said about it", "He texted me on Friday night. He wanted it all out in the open on Monday, with Priya there."],
      ["T_F_MONEY_WHO", "quiet", "who else knew she was taking the deposits", "Nobody. I do the events banking. Nobody else looks at it."] ] },
    { id: "tf_book", t: "The deposit book has come up", from: ["T_MONEY_1", "T_MONEY_2", "T_F_DAY_TEXT", "T_L3"], q: [
      ["T_F_MONEY_BOOK", "guarded", "where the deposit book is", "It should be in Martin's desk drawer. That's where he keeps it.", { notShown: "TCAR" }] ] }
  ] },
  { id: "back", n: "Going back that night", pts: [
    { id: "tf_rang", t: "She rang Martin and he didn't answer", from: ["T_L3"], q: [
      ["T_F_RANG_TIME", "quiet", "what time she rang", "Twenty to twelve, about. It'll be on my phone.", { main: [3, 4] }],
      ["T_F_RANG_WHY", "quiet", "why she went back or rang", "I needed to talk to him about work. It couldn't wait till Monday.", { main: [3, 4] }],
      ["T_F_RANG_WHERE", "quiet", "where she was when she rang", "Pulled over on the valley road, near the gate.", { main: [3, 4] }],
      ["T_F_RANG_CALLUM", "quiet", "why she didn't tell Callum she was going back out", "He'd gone to bed. I thought I'd be back before he noticed.", { main: [3, 4] }],
      ["T_F_RANG_DOGLIE", "quiet", "why she told Callum she'd let Biscuit out", "(looks down) I didn't want him knowing I'd gone back out there.", { main: [3, 4] }] ] },
    { id: "tf_gate", t: "She sat at the gate for a bit", from: ["T_L3"], q: [
      ["T_F_GATE_LONG", "quiet", "how long she sat at the gate", "Ten minutes? I don't know. It felt like ages.", { main: [3, 3] }],
      ["T_F_GATE_SEE", "quiet", "what she could see from the gate", "Not much. It was dark. There was a light on down at the winery.", { main: [3, 4] }],
      ["T_F_GATE_IN", "guarded", "whether she put her code in or went in", "I didn't go in.", { main: [3, 3] }] ] },
    { id: "tf_argue", t: "She went in and they argued", from: ["T_L4"], q: [
      ["T_F_ARG_WHAT", "broken", "what they argued about", "Work. Things had got on top of me.", { main: [4, 4] }],
      ["T_F_ARG_WHERE", "broken", "where in the room they were", "By tank 6. He was doing the plunge.", { main: [4, 4] }],
      ["T_F_ARG_SAID", "broken", "what Martin said", "He said \"Monday.\" Just \"Monday.\" Then he was swearing at me.", { main: [4, 4] }],
      ["T_F_ARG_FALL", "broken", "how he fell or what he hit", "He tripped on the plunging tool and went forward. Hit his head on the edge of the platform. The steel bit.", { main: [4, 4] }],
      ["T_F_ARG_AFTER", "broken", "what she did after he fell", "I left. I just went.", { main: [4, 4] }],
      ["T_F_ARG_DOOR", "guarded", "how she left the room or what she did with the door", "I don't remember. I just walked out.", { main: [4, 4] }],
      ["T_F_ARG_OUT", "quiet", "what time she left the estate", "I don't know. Before midnight, I think.", { main: [4, 4] }] ] },
    { id: "tf_lightcar", t: "The one-headlight car was hers", from: ["T_LIGHT_2"], q: [
      ["T_F_LIGHT_LONG", "quiet", "how long the headlight has been out", "A couple of weeks. Callum's been on at me to get it fixed.", { main: [3, 4] }],
      ["T_F_LIGHT_WHERE", "quiet", "where she was driving or why she went back out", "Out to the estate. I told you, I wanted to talk to him.", { main: [3, 3] }],
      ["T_F_LIGHT_WHERE4", "broken", "where she was driving or why she went back out", "Out to the estate, to see Martin. You know that now.", { main: [4, 4] }] ] }
  ] }
],
nadia: [
  { id: "bbq", n: "The barbecue", pts: [
    { id: "nf_salewhy", t: "She was against the sale", from: ["N_GREET", "N_GREET_LAW", "N_BBQ", "N_FR_BBQ", "N_FR_FRIDAY", "N_F_SALE_WHO", "N_F_SALE_WHEN", "N_PF_SALE_WHO", "N_KILL"], q: [
      ["N_F_SALE_WHY", "tight", "why she was so against the sale", "Because a company like that buys the name, trucks the fruit to their own plant and turns this place into a tasting room with a gift shop. Nine years of work, gone in a spreadsheet."],
      ["N_F_SALE_JOB", "dry", "what would have happened to her job if it sold", "They'd have kept me on for a year to make it look good. After that, who knows."],
      ["N_F_SALE_KNEW", "tight", "when she first knew Martin meant to sell", "He told me privately a week before. I thought I'd talked him out of it. Then he stood up and announced it."],
      ["N_F_SALE_MARTIN", "thinking", "what made Martin want to sell, or his reasons for selling", "He said it was a price he'd never see again. (pause) And I think he was tired. He'd carried this place on his own for a long time."] ] },
    { id: "nf_textwhere", t: "She texted Martin after she left", from: ["N_F_TEXT", "N_MPHONE_TEXT"], q: [
      ["N_F_TEXT_WHERE", "quiet", "where she was when she texted him", "In the ute, outside the cottage. I'd only just pulled up. I didn't want to go in still angry."] ] },
    { id: "nf_sale", t: "Martin told everyone he was selling", from: ["N_GREET", "N_GREET_LAW", "N_BBQ", "N_FR_FRIDAY"], q: [
      ["N_F_SALE_WHEN", "tight", "when Martin announced it", "During his speech, about half eight. He said it like it was good news."],
      ["N_F_SALE_WHO", "tight", "who he was selling to", "A bigger outfit. He didn't name them, but we all knew it was one of the big wine companies."] ] },
    { id: "nf_shout", t: "She lost her temper in front of everyone", from: ["N_GREET", "N_GREET_LAW", "N_BBQ", "N_KILL", "N_KILL_2", "N_FR_FRIDAY"], q: [
      ["N_F_SHOUT_WHAT", "ashamed", "what she said exactly", "I said if he sold to a corporate he'd kill everything we built. (closes her eyes) Those words."],
      ["N_F_SHOUT_TIME", "dry", "how she knows what time it was", "Not long after the speech. Nine, maybe. I wasn't checking my watch while I was yelling."],
      ["N_F_SHOUT_REACT", "upset", "how Martin reacted", "He said \"Noted.\" That's what he always said when he was done arguing."] ] },
    { id: "nf_left", t: "She left about twenty to ten", from: ["N_GREET", "N_GREET_LAW", "N_BBQ", "N_LEFT", "N_FR_FRIDAY", "N_FR_FRIDAY_L2"], q: [
      ["N_F_LEFT_HOW", "plain", "how she knows it was twenty to ten", "I looked at the clock in the ute when I got in. Nine-forty. I thought, I'll be home by ten."],
      ["N_F_LEFT_GATE", "plain", "whether she used her gate code", "The gate was open. They held it open for the barbecue."],
      ["N_F_LEFT_WHO", "plain", "who was still there when she left", "Martin, Tess, Jordy, a couple of the casuals. I didn't do a headcount."],
      ["N_F_TEXT", "upset", "whether she was in touch with Martin after she left", "(swallows) I texted him about ten to ten. Said I shouldn't have said it in front of everyone, and I'd be in at nine for the pump-overs. He wrote back, \"Noted. Get some sleep.\" (pause) That was the last thing he said to me."] ] },
    { id: "nf_text", t: "She texted Martin and he replied", from: ["N_F_TEXT"], q: [
      ["N_F_TEXT_SHOW", "upset", "whether the detective can see the texts or the exact times", "(turns her phone round) Nine forty-nine. His reply's nine fifty-two."] ] }
  ] },
  { id: "after", n: "After she left", pts: [
    { id: "nf_oak2", t: "She was at The Oak Room with Ben Arlo", from: ["N_L2", "N_L2_TIMES", "N_FR_FRIDAY_L2"], q: [
      ["N_F_OAK_WHAT", "tired", "what she and Ben talked about", "The job. Head winemaker at Arlo. Money, start date, what I'd have to bring. And Martin, the sale. I was in a state.", { main: [2, 2]}],
      ["N_F_OAK_COURT", "plain", "what she was doing out in the courtyard, or how long she was out there", "Ben smokes, so we went out to the courtyard for most of an hour. Just talking. It's walled in. You can only go back through the bar.", { main: [2, 2]}],
      ["N_F_OAK_PHONE", "plain", "whether she used her phone at the bar or in the courtyard", "Not out there. I texted my sister when I sat down, then it went in my bag. I didn't want to look at it after what I'd said to Martin.", { main: [2, 2]}],
      ["N_F_OAK_PAY", "plain", "who paid at The Oak Room, or how they paid", "Ben paid. He insisted. I didn't argue.", { main: [2, 2]}],
      ["N_F_OAK_COURTWHO", "plain", "whether anyone else saw her in the courtyard", "The bar manager. He brought a drink out to us at some point and came back later for the glasses.", { main: [2, 2]}],
      ["N_F_OAK_KNEW", "quiet", "whether anyone else knew she was meeting Ben", "Only my sister, Ruth. Nobody at the estate. That was the whole point.", { main: [2, 2]}],
      ["N_F_OAK_HOME", "plain", "what time she got home from The Oak Room, or how she got home", "Drove home after last drinks. Home by about quarter to one, straight to bed.", { main: [2, 2]}],
      ["N_F_OAK_DECIDE", "tired", "whether she took the job", "I said I'd think about it. Then Saturday happened. I haven't thought about anything since.", { main: [2, 2]}],
      ["N_F_OAK_WHEN", "plain", "when Ben first approached her about the job", "A coffee a few weeks back. Friday was the first time we talked it through properly.", { main: [2, 2]}],
      ["N_F_OAK_ARRANGE", "plain", "how and when the meeting was arranged", "He texted me on Thursday. Friday after ten, The Oak Room. After the barbecue I nearly didn't go.", { main: [2, 2]}] ] },
    { id: "nf_phonewhy", t: "She won't hand over her phone", from: ["N_PHONE_L1"], q: [
      ["N_F_PHONE_WHY", "guarded", "why she won't hand over her phone, or what she doesn't want seen", "Because there's personal stuff on it that's got nothing to do with Martin. I'd like to keep it that way.", { main: [1, 1]}] ] },
    { id: "nf_home", t: "She went home, had a glass of wine and went to bed", from: ["N_GREET", "N_GREET_LAW", "N_L1", "N_FR_FRIDAY", "N_NEVER_BACK"], q: [
      ["N_F_HOME_TIME", "guarded", "what time she got home", "Just after ten.", { main: [1, 1] }],
      ["N_F_HOME_WHO", "guarded", "whether anyone was with her", "No. I live alone.", { main: [1, 1] }],
      ["N_F_HOME_BED", "guarded", "what time she went to bed", "Late. I don't know. I haven't been sleeping well.", { main: [1, 1] }] ] },
    { id: "nf_oak", t: "She was at The Oak Room with Ben Arlo", from: ["N_L2", "N_L2_TIMES", "N_FR_FRIDAY_L2"], q: [
      ["N_F_OAK_HOW", "plain", "how she knows the times", "The band was packing up when I got in, so after ten. And they call last drinks at half twelve.", { main: [2, 2] }],
      ["N_F_OAK_GOT", "plain", "how she got there", "Drove. I went home first, changed, then drove in.", { main: [2, 2] }],
      ["N_F_OAK_WHO", "plain", "who else saw her there", "The bar staff. Ben, obviously. It was busy for a Friday.", { main: [2, 2] }],
      ["N_F_OAK_DRINK", "dry", "whether she was drinking", "One glass. I was driving.", { main: [2, 2] }],
      ["N_F_OAK_BEN", "tight", "whether Ben can confirm it", "Yes. I'd rather you were discreet about it.", { main: [2, 2] }] ] }
  ] },
  { id: "panel", n: "The gas panel and the ferment room", pts: [
    { id: "nf_cams", t: "The back camera has been dead for weeks", from: ["N_PF_CAMS"], q: [
      ["N_F_CAMS_WHEN", "plain", "when the back camera stopped working", "Middle of March, roughly. It just stopped one day."],
      ["N_F_CAMS_WHO", "plain", "who was meant to get the camera fixed", "Tess deals with the contractors. I'd assumed it was on her list."] ] },
    { id: "nf_lane", t: "Vineyard staff know the top gate on Ridge Road", from: ["N_LANE", "N_F_START_WAY"], q: [
      ["N_F_LANE_LOG", "plain", "whether the top gate logs who comes in, or has a camera", "No. It's a chain and a padlock, not a keypad. No camera either. Nothing's recorded."],
      ["N_F_LANE_USE", "plain", "how often she uses the top gate", "Most mornings in vintage. I come in the top way to look at the blocks before anyone's about."],
      ["N_F_LANE_TIME", "plain", "how long it takes to get to the estate by the top gate, or how far it is from the winery", "From town, round by Ridge Road? A quarter of an hour, maybe a bit more. Then it's a walk down the track past Martin's house to the winery."],
      ["N_F_LANE_FRI", "firm", "whether she used the top gate on Friday night", "No. I didn't go anywhere near the estate after I left."] ] },
    { id: "nf_codes", t: "Only Martin, Tess and she hold the manager code", from: ["N_GREET", "N_GREET_LAW", "N_CODES"], q: [
      ["N_F_CODES_HOW", "plain", "how she knows who holds the code", "Martin set them up himself. He told me who had them when he gave me mine."],
      ["N_F_CODES_SHARE", "plain", "whether anyone shares or passes on codes", "Not that one. Martin would have sacked anyone who passed it on."],
      ["N_F_CODES_TECH", "unsure", "whether there are any other codes, like an installer's", "There was an installer's code when it went in. I think they turned it off at a service, but I couldn't swear to it. You'd have to ask them."] ] },
    { id: "nf_fan", t: "The fan runs day and night in vintage", from: ["N_FAN", "N_PANEL_M"], q: [
      ["N_F_FAN_WHY", "plain", "why the fan matters", "Ferments give off CO2. You can't smell it or see it. Without the fan that room fills up in a few hours."],
      ["N_F_FAN_ALARM", "plain", "what the alarm does", "It sounds when the CO2 gets high. Loud. You'd hear it from the car park."] ] },
    { id: "nf_peg", t: "The door is only pegged when the room is empty", from: ["N_GREET", "N_GREET_LAW", "N_PEG"], q: [
      ["N_F_PEG_WHO", "plain", "who pegs the door", "Whoever's cleaning. Usually Jordy or me."] ] },
    { id: "nf_tours", t: "Tess runs the tours and knows the panel", from: ["N_TOURS"], q: [
      ["N_F_TOURS_HOW", "dry", "how she knows Tess knows the panel", "I've heard her do the talk a dozen times. She shows them the panel and explains the mute."] ] }
  ] },
  { id: "people", n: "Martin and the team", pts: [
    { id: "nf_share", t: "Martin gave her a two percent share", from: ["N_PF_SHARE", "N_NHOME_L1", "N_NHOME_L2"], q: [
      ["N_F_SHARE_WORTH", "dry", "what her share is worth, or whether she'd have been paid out in a sale", "On paper, a couple of hundred thousand, at the price they were talking. I'd rather have had the vineyard."],
      ["N_F_SHARE_SALE", "sharp", "why she'd oppose a sale that would have paid her", "Yes, I'd have been paid out. Think what you like about that. I still didn't want it."] ] },
    { id: "nf_owen", t: "Owen keeps making bad calls", from: ["N_GREET", "N_GREET_LAW", "N_OWEN"], q: [
      ["N_F_OWEN_CALLS", "dry", "what bad calls Owen has made", "Lost his licence last year for drink driving. Owes money round town, so I hear. Martin bailed him out at least once."],
      ["N_F_OWEN_WORK", "fond", "what Owen is like at work", "When he turns up, he works hard. It's the turning up."] ] },
    { id: "nf_martin", t: "Martin was difficult, and she loved working for him", from: ["N_MARTIN", "N_FR_MARTIN"], q: [
      ["N_F_MARTIN_DIFF", "upset", "what she means by difficult", "Stubborn. Wanted things his way. But he backed his people."] ] },
    { id: "nf_books", t: "Martin had been going through the events books", from: ["N_BOOKS"], q: [
      ["N_F_BOOKS_HOW", "plain", "how she knows about the books", "He had them spread over his desk every time I went in. That's not like him. He hates paperwork."],
      ["N_F_BOOKS_TESS", "plain", "how she noticed he barely spoke to Tess", "She brought him a plate and he just nodded. Normally they're thick as thieves."] ] },
    { id: "nf_jordy", t: "Jordy skips plunges", from: ["N_JORDY", "N_ABOUT_JORDY"], q: [
      ["N_F_JORDY_HOW", "dry", "how she caught Jordy or knows he skips", "Twice in the last fortnight. There's a gap in the tablet log and the cap's dry."] ] }
  ] },
  { id: "sat", n: "Saturday and her working day", pts: [
    { id: "nf_sat", t: "Jordy rang her on Saturday morning and she rang Tess", from: ["N_FR_SAT"], q: [
      ["N_F_SAT_WHO", "grieving", "who told her, or who rang her", "Jordy. Just after eight. He'd rung the ambulance and then me."],
      ["N_F_SAT_TESS", "quiet", "how Tess sounded or reacted when she rang her", "Like I'd woken her. She went very quiet, then said she'd have to ring me back."],
      ["N_F_SAT_WHAT", "grieving", "what she did after Jordy rang, or where she went", "Sat in the ute on the road for an hour. Then one of your people told me to go home."] ] },
    { id: "nf_start", t: "She got in at quarter to seven on Friday", from: ["N_GREET", "N_GREET_LAW", "N_PF_FRISTART", "N_PF_SIGNED_IN", "N_FR_DAY"], q: [
      ["N_F_START_WAY", "plain", "how she got in that early, or why the gate has her later", "I came in the top gate off Ridge Road, to walk the Syrah block before anyone was about. Then I went out to town for yeast nutrient and came back through the front gate about eight."] ] },
  ] },
  { id: "phone", n: "Her phone", pts: [
    { id: "nf_nphone", t: "Her phone records show her in town", from: ["N_NPHONE_L2", "N_L2", "N_L2_TIMES", "N_FR_FRIDAY_L2"], q: [
      ["N_F_NPHONE_SMS", "plain", "who she texted at 22:22, or whose the other number is", "My sister, Ruth, in Nelson. I told her I was meeting Ben about a job. She's the only person I told.", { main: [2, 2]}] ] },
  ] }
],
owen: [
  { id: "night", n: "Friday night", pts: [
    { id: "of_game2", t: "He was gaming online with his mates", from: ["O_FRI_L1", "O_L1", "O_FR_FRIDAY_L2", "O_FR_FRIDAY_L3", "O_WENTBACK"], q: [
      ["O_F_GAME_PROOF", "shifty", "whether the game or his mates can show he was online", "(hesitates) Probably. Ask the boys.", { main: [1, 1]}],
      ["O_F_GAME_PROOF2", "plain", "whether the game or his mates can show he was online, once he has admitted going out", "From about eleven, yeah. Ask the boys.", { main: [2, 3]}] ] },
    { id: "of_shed2", t: "He popped out to the shed for his jacket", from: ["O_L2", "O_FR_FRIDAY_L2", "O_CBOWEN_L1"], q: [
      ["O_F_SHED_WHERE", "shifty", "where the jacket was", "On the hook inside the bond shed door. Where I always leave it.", { main: [2, 2]}],
      ["O_F_SHED_JACKET", "shifty", "what jacket, or where the jacket is now", "Black puffer. It's around here somewhere.", { main: [2, 2]}] ] },
    { id: "of_cases2", t: "He took six cases of wine", from: ["O_L3", "O_CASES", "O_FR_FRIDAY_L3"], q: [
      ["O_F_CASES_WHEN", "ashamed", "when he took the wine", "Friday night. I got there about ten past ten.", { main: [3, 3]}],
      ["O_F_CASES_HOW", "ashamed", "how he carried them, or why it took 21 minutes", "One at a time. Six trips to the car in the dark. That's why it took so long.", { main: [3, 3]}],
      ["O_F_CASES_SELL", "ashamed", "who he was going to sell them to", "A guy at the rugby club said he'd take them. Never got that far.", { main: [3, 3]}],
      ["O_F_CASES_HOWKNEW", "plain", "how Martin knew he'd taken them", "Must've got the ping off the gate. He gets a text every time someone comes in after hours. I forgot about that.", { main: [3, 3]}],
      ["O_F_CASES_DEBT", "ashamed", "what the debt is for, or how he got into debt", "Bets. The league, mostly. I borrowed off him to cover it and lost that too.", { main: [3, 3]}],
      ["O_F_CASES_BEFORE", "ashamed", "whether he has stolen from Martin before", "(shakes his head) Never. That was the first time.", { main: [3, 3]}],
      ["O_F_CASES_CAM", "ashamed", "whether he knew the camera wouldn't see him", "Yeah. Everyone knows the front camera only does the yard. That's why I went round the side.", { main: [3, 3]}],
      ["O_F_CASES_BACK", "ashamed", "why he didn't take the wine back on Saturday", "I was going to. Then your lot turned up and said he was dead, and I just panicked.", { main: [3, 3]}],
      ["O_F_CASES_JACKET", "ashamed", "about the jacket, once he has admitted taking the wine", "There was no jacket. I made that up.", { main: [3, 3]}] ] },
    { id: "of_game", t: "He was at his flat gaming online till about one", from: ["O_FRI_L1", "O_L1"], q: [
      ["O_F_GAME_WHO", "casual", "who he was gaming with", "The boys. Same crew every Friday."],
      ["O_F_GAME_WHAT", "casual", "what game", "Just a shooter. We run squads."],
      ["O_F_GAME_HOW", "casual", "how he knows it was about one", "That's when Deano logged off and the rest of us gave up."],
      ["O_F_GAME_START", "shifty", "what time he started gaming", "Early. After tea.", { main: [1, 1] }],
      ["O_F_GAME_START2", "plain", "what time he started gaming, once he has admitted going out", "About eleven, when I got back.", { main: [2, 3] }] ] },
    { id: "of_shed", t: "He popped out to the shed for his jacket", from: ["O_L2", "O_CBOWEN_L1"], q: [
      ["O_F_SHED_WHEN", "shifty", "what time he went out", "About ten, I guess.", { main: [2, 3] }],
      ["O_F_SHED_WHY", "shifty", "why he needed the jacket that night", "It's my good one. I left it there Thursday.", { main: [2, 2] }],
      ["O_F_SHED_KEY", "plain", "how he got into the shed", "I've got a key to the bond shed. Uncle Martin gave me one for the pallets.", { main: [2, 3] }],
      ["O_F_SHED_LONG", "shifty", "how long he was there", "Not long. Ten minutes?", { main: [2, 2] }] ] },
    { id: "of_cases", t: "He took six cases of wine", from: ["O_L3", "O_CASES"], q: [
      ["O_F_CASES_WHAT", "ashamed", "which wine he took", "The 2019 Reserve Syrah. It's the good stuff.", { main: [3, 3] }],
      ["O_F_CASES_MATE", "guarded", "who the mate is", "(shakes his head) I'm not dropping him in it. He's not part of this.", { main: [3, 3] }],
      ["O_F_CASES_OWE", "ashamed", "how much he owes", "Four grand. He wants it now.", { main: [3, 3] }],
      ["O_F_CASES_TIME", "plain", "what time he left the estate", "About half ten. I was home before eleven.", { main: [3, 3] }],
      ["O_F_CASES_SEEN", "ashamed", "whether anyone saw him take them", "(shakes his head) No one. The winery was dark. I didn't think anyone saw me.", { main: [3, 3] }] ] }
  ] },
  { id: "road", n: "What he saw out there", pts: [
    { id: "of_tess2", t: "He passed Tess's car with one headlight", from: ["O_TESS", "O_TESS_WHEN", "O_CBOWEN", "O_CBOWEN_L1"], q: [
      ["O_F_TESS_DIR", "plain", "which way she was heading", "Towards town. Away from the estate."],
      ["O_F_TESS_FAST", "plain", "how fast she was going", "Pretty quick. She was flying, eh."],
      ["O_F_TESS_SURE", "plain", "whether he's sure it was her car", "Pretty sure. Red hatch, one light out. Can't think of anyone else's like that."],
      ["O_F_TESS_WHYSAY", "plain", "why he didn't mention it sooner, or why he rang it in", "Didn't think it mattered. She was going home from the barbecue, wasn't she?"],
      ["O_F_TESS_LATER", "plain", "whether he saw her or her car again later", "Nah. I was home by then."] ] },
    { id: "of_tess", t: "He passed Tess's car with one headlight", from: ["O_TESS", "O_TESS_WHEN", "O_CBOWEN", "O_CBOWEN_L1"], q: [
      ["O_F_TESS_HOW", "plain", "how he knows it was Tess", "Red hatchback, one light out. Everyone at work knows that car. She's been saying she'll fix it for weeks."],
      ["O_F_TESS_WHICH", "plain", "which headlight was out", "The left one. It's been out for ages."],
      ["O_F_TESS_DRIVER", "plain", "whether he could see who was driving", "Not really. Just the car. It was dark."] ] },
    { id: "of_dark", t: "The winery was dark and Martin's house lights were on", from: ["O_DARK"], q: [
      ["O_F_DARK_HOW", "plain", "how he could see the house or where he was standing", "From the shed you can see right up the hill to the house. Kitchen lights were on."],
      ["O_F_DARK_CARS", "plain", "whether there were other cars there", "Not that I saw. The car park was empty."] ] }
  ] },
  { id: "martin", n: "Him and Martin", pts: [
    { id: "of_martin2", t: "He talks about Martin", from: ["O_FR_MARTIN", "O_BAILOUT", "O_ST_JOB"], q: [
      ["O_F_MARTIN_JOB", "rueful", "how he came to work at the estate", "When he paid off my car loan. I had to work it back, and I just never left."],
      ["O_F_MARTIN_SORRY", "quiet", "what he let Martin down over", "Turning up late. Money. The licence. Take your pick."] ] },
    { id: "of_sat2", t: "Police told him on Saturday", from: ["O_FR_SAT"], q: [
      ["O_F_SAT_WHAT", "low", "what he did after the police told him", "Rang Mum. Then sat here. Didn't know what else to do."] ] },
    { id: "of_bail", t: "Martin bailed him out once before", from: ["O_BAILOUT"], q: [
      ["O_F_BAIL_WHEN", "rueful", "when or what for", "Couple of years ago. Car loan. He paid it off and made me work it back."] ] },
    { id: "of_text", t: "He saw Martin's text and didn't reply", from: ["O_TEXT"], q: [
      ["O_F_TEXT_WHAT", "ashamed", "what the text said", "He said he knew I took the Reserve. Bring it back tomorrow or he'd call the police.", { main: [3, 3] }],
      ["O_F_TEXT_WHY", "upset", "why he didn't reply", "(rubs his face) I didn't know what to say. I was going to take it back in the morning.", { main: [3, 3] }] ] }
  ] }
],
jordy: [
  { id: "work", n: "The job and Martin", pts: [
    { id: "jf_shift", t: "Vintage shifts and the night roster", from: ["J_SHIFT", "J_PL_DEF", "PLUNGE_1", "J_FRI", "J_SKIP_BEFORE_1"], q: [
      ["J_F_SH_ROSTER", "plain", "who writes the roster or where it is", "Nadia does it. It's on the wall by the ferment room door, with a pen on a string."],
      ["J_F_SH_LATE", "nervous", "what happens if a night plunge gets missed", "(looks down) Someone does it first thing. Martin gets grumpy, but the wine's usually fine."] ] },
    { id: "jf_mjob", t: "Martin checked every tank and logged it", from: ["J_MJOB", "J_MALONE", "J_SHIFT", "J_FR_MARTIN", "J_ME_MARTIN"], q: [
      ["J_F_MJ_TAB", "plain", "what gets written on the tablet", "Temp, sugar, who did the plunge and when. Everyone's meant to put their bit in."],
      ["J_F_MJ_LATE", "plain", "how late Martin usually worked", "Ten, eleven at night sometimes. His house is just up the hill."] ] },
    { id: "jf_malone", t: "Martin did the tank rounds alone at night", from: ["J_MALONE", "J_CO2", "J_MJOB", "J_F_MJ_LATE"], q: [
      ["J_F_MA_GAS", "plain", "whether people are careful about gas when alone in the ferment room", "Fan on, check the panel. Martin drilled that into me on day one."],
      ["J_F_MA_WHEN", "plain", "when Martin usually did his rounds", "After dinner, I think. I'm not there that late usually."] ] },
    { id: "jf_issues", t: "Nadia and Owen", from: ["J_ISSUES", "J_FR_BBQ", "J_ROW"], q: [
      ["J_F_IS_NADIA", "nervous", "what Nadia said at the barbecue", "Something like he'd kill everything they built if he sold to a corporate. She was really wild."],
      ["J_F_IS_OWEN", "plain", "what Martin sorted out for Owen", "Money stuff, I think. I just heard Martin say he'd bailed him out before. Family stuff, eh."],
      ["J_F_IS_TESS", "plain", "how Martin got on with Tess", "Fine, I think. She runs the events and the cellar door. I don't really see them together."] ] },
    { id: "jf_text", t: "Martin's text on Friday night", from: ["J_COMMS_2", "J_SHOWTEXT", "PLUNGE_2"], q: [
      ["J_F_TX_WHY", "upset", "why he didn't reply to Martin's text", "(looks at the floor) I didn't want to get told off in front of the boys. I was going to sort it Monday."],
      ["J_F_TX_HOW", "quiet", "how he knows what time he read it", "It says on my phone. Read 11:19. I've looked at it a hundred times since."] ] }
  ] },
  { id: "night", n: "Friday night", pts: [
    { id: "jf_skip", t: "He skipped the plunge to go to the pub", from: ["PLUNGE_2", "J_SKIP_WHY", "J_FR_FRIDAY_L2"], q: [
      ["J_F_SKIP_MORN", "upset", "when he was going to do the plunge instead", "First thing Saturday. That's why I went straight to the ferment room.", { plunge: [2, 2]}],
      ["J_F_SKIP_TELL", "upset", "whether he told anyone he skipped it", "No one. I was hoping no one would notice.", { plunge: [2, 2]}] ] },
    { id: "jf_road", t: "He takes the back road over the hill", from: ["J_BACKROAD", "J_SERVO"], q: [
      ["J_F_ROAD_WHY", "plain", "why he goes that way", "Quicker on the bike. It's a bit twisty for cars."] ] },
    { id: "jf_plunge", t: "He did the half nine plunge", from: ["J_FRI", "PLUNGE_1", "ROSTER", "PLUNGE_YN"], q: [
      ["J_F_PL_HOW", "nervous", "how a plunge is done or to walk through it", "You go up on the platform with the tool and push the cap down. Ten minutes, tops.", { plunge: [1, 1] }],
      ["J_F_PL_LOG", "nervous", "whether he logged it on the tablet", "(hesitates) I think so. Maybe I forgot.", { plunge: [1, 1] }],
      ["J_F_PL_TIME", "nervous", "how he knows it was half nine", "It's on the roster. Half nine, tank 6.", { plunge: [1, 1] }] ] },
    { id: "jf_left", t: "He headed off just before ten", from: ["J_FRI", "J_BBQ_ORDER"], q: [
      ["J_F_LEFT_HOW", "plain", "how he knows the time he left", "I looked at my phone when I was putting my helmet on. Ten to, ish."],
      ["J_F_LEFT_WHO", "plain", "who was still there when he left", "Tess was tidying up. Martin had gone up to the house, I think."] ] },
    { id: "jf_pub", t: "He was at The Settler's Arms with the rugby boys", from: ["J_PUB", "J_FR_FRIDAY_L2", "J_BARS", "PLUNGE_2", "J_SKIP_WHY"], q: [
      ["J_F_PUB_WHO", "plain", "who he was with", "The boys from the Ashby seconds. Like six of us."],
      ["J_F_PUB_HOW", "plain", "how he knows the times", "Got there for the end of the league on the telly, and stayed till they kicked us out at half one."],
      ["J_F_PUB_DRINK", "nervous", "how much he drank", "A couple. I was riding, so not heaps."] ] }
  ] },
  { id: "morning", n: "Saturday morning", pts: [
    { id: "jf_after", t: "He sat outside and rang Nadia", from: ["J_FR_AFTER", "J_ALARM", "J_F_CALL_WHAT", "J_F_CALL_WHEN", "DISC_2"], q: [
      ["J_F_AFTER_WHO", "plain", "who else he rang", "Nadia. Then my mum."],
      ["J_F_ALARM_DO", "scared", "what he did when the alarm went off", "Got right back from the door. The lady on the phone said stay out."] ] },
    { id: "jf_arrive", t: "He got in about half seven", from: ["J_MORN_1", "J_MORN_FULL", "J_PF_ARRIVE", "J_ARR_CARS", "DISC_1"], q: [
      ["J_F_ARR_HOW", "plain", "how he knows it was half seven", "I start at half seven. And my phone said 7:29 when I pulled up, cause I thought, sweet, not late."],
      ["J_F_ARR_GATE", "plain", "how he got in through the gate", "My own code. Same as always."],
      ["J_F_ARR_ANYONE", "plain", "whether anyone else was around", "No one. It was dead quiet."],
      ["J_F_ARR_WHY", "plain", "why he went to the ferment room first", "Pump-overs and plunges first thing. Tank 6 needed doing."] ] },
    { id: "jf_door", t: "The ferment room door", from: ["J_MORN_1", "DISC_1", "DISC_3", "J_MORN_FULL", "PEG_LOW", "J_CBJORDY", "J_PEG_D3", "DISC_2", "J_BODY_L1"], q: [
      ["J_F_DOOR_HOW", "nervous", "how he opened the door", "Just pulled it open. It's heavy.", { disc: [1, 2] }],
      ["J_F_DOOR_HOW3", "quiet", "how he opened the door, once he has told you about the peg", "Flicked the peg out and pulled it.", { disc: [3, 3] }],
      ["J_F_DOOR_AIR", "scared", "what it was like inside", "Heavy. Like the air was thick. My chest went tight."],
      ["J_F_DOOR_PEG", "quiet", "what the door or the peg is like, or to tell more about the door, once he has told you about the peg", "Heavy steel door. There's a hasp on the outside and a steel peg on a chain. The peg was through the hasp, so I pulled it out and let it hang.", { disc: [3, 3] }],
      ["J_F_PEG_WHY", "quiet", "why the door isn't usually pegged, or when it gets pegged", "You only peg it when the room's empty, after a clean, so it doesn't swing open. You can't open it from inside when it's pegged. No one would do that with someone in there.", { disc: [3, 3] }],
      ["J_F_PEG_WHO", "plain", "who pegs the door", "Whoever finishes the clean. Me, Nadia, Martin. Anyone who works in there knows how.", { disc: [3, 3] }],
      ["J_F_PEG_TOUCH", "nervous", "whether he touched the peg, or where it is now", "Yeah, I pulled it out with my hand. It's just hanging on its chain.", { disc: [3, 3] }],
      ["J_F_PEG_FRI", "upset", "whether the door was pegged on Friday night, once he has admitted skipping the plunge", "I don't know. I never went down there Friday night. That's the whole thing.", { disc: [3, 3], plunge: [2, 2] }],
      ["J_F_PEG_FRI1", "nervous", "whether the door was pegged on Friday night, while he still says he did the plunge", "(hesitates) It was open. When I... yeah, it was open.", { disc: [3, 3], plunge: [1, 1] }] ] },
    { id: "jf_found", t: "He found Martin", from: ["J_MORN_1", "DISC_1", "DISC_2", "J_MORN_FULL", "DISC_3", "J_BODY_L1", "J_BODY_L2"], q: [
      ["J_F_FOUND_WHERE", "nervous", "where exactly Martin was", "By the door.", { disc: [1, 1] }],
      ["J_F_FOUND_WHERE2", "quiet", "where exactly Martin was, once he has told you he moved him", "Face down by tank 6, near the platform.", { disc: [2, 3] }],
      ["J_F_FOUND_TOOL", "quiet", "whether anything was near Martin", "The plunging tool was on the floor. Like he'd dropped it.", { disc: [2, 3] }],
      ["J_F_FOUND_TOUCH", "nervous", "whether he touched Martin", "(looks away) I checked if he was okay.", { disc: [1, 1] }],
      ["J_F_MOVE_WHERE", "quiet", "where he moved Martin to, or how he moved him", "Out to the doorway, just past the door. I got him under the arms and dragged him, then rolled him onto his back.", { disc: [2, 3] }],
      ["J_F_MOVE_WHY", "upset", "why he moved Martin", "(voice wobbles) I thought if I got him out of the gas he might be okay. I wasn't thinking about anything else.", { disc: [2, 3] }],
      ["J_F_MOVE_HIDE", "upset", "why he didn't say at first that he moved him", "(looks down) I thought I'd wrecked everything. That you'd think it was me.", { disc: [2, 3] }],
      ["J_F_FOUND_FACE", "quiet", "how Martin was lying or what he looked like", "Face down, arms sort of under him. When I rolled him over there was a red mark on his forehead.", { disc: [2, 3] }] ] },
    { id: "jf_fan", t: "He switched the fan on", from: ["DISC_2", "J_MORN_FULL", "J_FAN_L2", "J_PANEL_L2"], q: [
      ["J_F_FAN_WHY", "quiet", "why he switched the fan on", "The screen said the fan was off and the alarm was muted. You don't go in there without the fan.", { disc: [2, 3] }],
      ["J_F_FAN_HOW", "plain", "how the fan is switched on", "Big green button. Anyone can turn it on. Only the code turns it off.", { disc: [2, 3] }],
      ["J_F_FAN_SCREEN", "quiet", "what the panel screen said exactly", "Fan off. Alarm muted. I didn't read the rest.", { disc: [2, 3] }],
      ["J_F_FAN_MUTE", "plain", "how the alarm gets muted or the fan turned off, or who can do it", "You need the manager code for that. The bosses have it. Martin, Nadia, maybe Tess. Not me.", { disc: [2, 3] }],
      ["J_F_FAN_CODE", "quiet", "whether someone must have used the code, or who would turn the fan off", "(nods slowly) Yeah, someone must have. Martin was always on at us about the fan. He'd never turn it off and go in.", { disc: [2, 3] }],
      ["J_F_FAN_TIME", "plain", "what time he switched the fan on", "Just before quarter to eight. Right before I rang.", { disc: [2, 3] }] ] },
    { id: "jf_call", t: "He rang the ambulance", from: ["J_MORN_1", "DISC_1", "J_MORN_FULL", "DISC_2", "DISC_3", "J_FR_AFTER", "J_ALARM", "J_BODY_L1", "J_BODY_L2", "J_F_FOUND_WHERE", "J_PF_ARRIVE"], q: [
      ["J_F_CALL_WHEN", "plain", "what time he rang", "Straight after. Quarter to eight, ish. It'll be on my phone."],
      ["J_F_CALL_WHAT", "scared", "what he said on the call", "That my boss wasn't breathing and I thought it was the gas. They told me to stay out of the room."] ] }
  ] },
  { id: "codes", n: "Work and codes", pts: [
    { id: "jf_code", t: "He has his own gate code", from: ["CODE", "J_PF_CODE", "J_TESS_CODE", "J_GATE"], q: [
      ["J_F_CODE_SINCE", "plain", "how long he has had his own code", "Since I started in February. Never lost it."] ] }
  ] }
],
callum: [
  { id: "night", n: "Friday night", pts: [
    { id: "cf_bed", t: "He went to bed about half ten", from: ["C_NIGHT_0", "C_NIGHT"], q: [
      ["C_F_BED_HOW", "plain", "how he knows it was half ten", "The late news was finishing as I went up. I'm usually in bed by then."],
      ["C_F_BED_TESS", "plain", "whether Tess was home when he went to bed", "She'd just come in. She said goodnight and said she'd watch a bit of TV."],
      ["C_F_BED_TV", "plain", "whether he heard the TV", "For a bit, yes. Then I was asleep."] ] },
    { id: "cf_woke", t: "He woke about quarter to one and Tess was freezing", from: ["C_NIGHT"], q: [
      ["C_F_WOKE_HOW", "thinking", "how he knows it was quarter to one", "I looked at the clock on my side. 12:45. I remember thinking, why's she only coming to bed now."],
      ["C_F_WOKE_COLD", "uneasy", "what he means by freezing", "Her feet and hands were like ice. Like she'd been outside a good while."],
      ["C_F_WOKE_SAID", "plain", "what she said exactly", "That she'd let Biscuit out and Biscuit had wandered off, and she'd had to go and find her."],
      ["C_F_WOKE_CLOTHES", "plain", "what she was wearing", "I didn't see. The light was off."] ] }
  ] },
  { id: "sat", n: "Saturday morning", pts: [
    { id: "cf_boots", t: "Tess was out the back hosing her gumboots", from: ["C_SAT"], q: [
      ["C_F_BOOTS_WHEN", "plain", "what time", "About eight. I was making coffee and saw her through the window."],
      ["C_F_BOOTS_WHICH", "plain", "which boots", "Her work gumboots. The ones she wears at the winery."],
      ["C_F_BOOTS_MUD", "plain", "whether he saw mud on them", "I couldn't see from the kitchen. She said they were muddy from the barbecue."] ] }
  ] },
  { id: "home", n: "The car and the dog", pts: [
    { id: "cf_light", t: "Tess's left headlight has been out a couple of weeks", from: ["C_LIGHT"], q: [
      ["C_F_LIGHT_HOW", "plain", "how he knows the headlight is out", "I noticed when she pulled in one night. I've told her about five times."] ] },
    { id: "cf_bisc", t: "Biscuit is old and deaf and hardly leaves the porch", from: ["C_BISCUIT"], q: [
      ["C_F_BISC_HOW", "plain", "how he knows the dog doesn't wander", "She's fourteen and stone deaf. She sleeps on her mat by the door, and that's her day."] ] }
  ] }
],
hine: [
  { id: "evening", n: "The evening", pts: [
    { id: "hf_ten", t: "A car with both lights turned in about ten past ten", from: ["H_EVENING"], q: [
      ["H_F_TEN_HOW", "warm", "how she knows it was about ten past ten", "The news had just finished, love. I always put the kettle on after the news."],
      ["H_F_TEN_MORE", "warm", "anything else about that car", "No, dear. Just a car turning in with its lights on. They'd had people in and out all night."] ] },
    { id: "hf_one", t: "A car with one headlight turned in at 11:44", from: ["H_EVENING", "H_TIME", "H_CAR"], q: [
      ["H_F_ONE_WHERE", "warm", "where she was when she saw it", "At my front door, letting the cat in. The porch looks right across at the gate."],
      ["H_F_ONE_SIDE", "thinking", "which headlight was out", "Oh, I couldn't say which side, love. Just the one eye."],
      ["H_F_ONE_SPEED", "thinking", "how fast it was going", "Slow. It slowed right down at the gate, like it was waiting."],
      ["H_F_ONE_SOUND", "thinking", "what it sounded like", "A little engine. Not a big rumbly one like the utes."],
      ["H_F_ONE_LIGHTS", "warm", "whether there were lights on at the estate", "There was a light on down at the winery. I thought, they're working late, it's vintage."] ] },
    { id: "hf_out", t: "Some time after midnight she heard a car drive out", from: ["H_EVENING", "H_OUT"], q: [
      ["H_F_OUT_HOW", "thinking", "how she knows it was after midnight", "I'd gone to bed by then, love, and I'm a light sleeper. It was a good while after the cat."],
      ["H_F_OUT_SEE", "thinking", "whether she saw the car leaving", "No, I was in bed. I only heard it."] ] }
  ] },
  { id: "martin", n: "Martin", pts: [
    { id: "hf_martin", t: "Martin was a lovely neighbour", from: ["H_WANDER"], q: [
      ["H_F_MARTIN", "warm", "what Martin was like as a neighbour", "He'd wave every morning on his way down. Fixed my letterbox once and wouldn't take a cent."] ] }
  ] }
],
priya: [
  { id: "found", n: "What she found", pts: [
    { id: "pf_rec", t: "The bookings didn't match the money", from: ["P_ACCOUNT", "P_FIGURES"], q: [
      ["P_F_REC_HOW", "plain", "how she spotted it", "The booking system showed fourteen paid events. The estate's bank account showed no deposits for them. That gap is what I chased.", { flag: "explained" }],
      ["P_F_REC_WHEN", "plain", "when it started", "The first was in July. Then roughly two a month.", { flag: "explained" }],
      ["P_F_REC_PROOF", "careful", "whether she can hand over the records", "With a proper request, yes. I'd want it in writing, for the client's sake.", { flag: "explained" }] ] }
  ] },
  { id: "meeting", n: "Telling Martin", pts: [
    { id: "pf_told", t: "She told Martin on Thursday at about four", from: ["P_WHEN", "P_ACCOUNT", "P_CONFID"], q: [
      ["P_F_TOLD_HOW", "plain", "how she is sure of the day and time", "I had a half-three with another client and went straight to him after. It's in my diary."],
      ["P_F_TOLD_REACT", "plain", "how Martin reacted", "He went pale, then angry. He said he'd deal with it.", { flag: "explained" }],
      ["P_F_TOLD_NEXT", "plain", "what happened next", "He set a meeting for Monday at eight, and said Tess would bring the deposit book.", { flag: "explained" }],
      ["P_F_TOLD_WHO", "plain", "whether anyone else was there", "No. Just the two of us, with the door shut."] ] },
    { id: "pf_tess", t: "Tess handles every booking and deposit", from: ["P_TESS"], q: [
      ["P_F_TESS_HOW", "plain", "how she knows Tess handles them", "Every booking form I've seen has her initials on it. Martin told me himself she ran all of it.", { flag: "explained" }],
      ["P_F_TESS_SAID", "careful", "whether she accused Tess", "No. I said it had to involve her somehow. That's as far as the numbers go.", { flag: "explained" }] ] }
  ] }
],
  leigh: [
  { id: "lfri", n: "Friday night", pts: [
    { id: "l_rang", t: "Martin rang her about eight from the barbecue", from: ["L_FRI", "L_LAST"], q: [
      ["L_F_FRI_SAID", "quiet", "what Martin said on the call", "Just that vintage was nearly done, and he had a couple of things to sort out on Monday and then he'd be free. He didn't say what."],
      ["L_F_FRI_MOOD", "warm", "how he sounded or what mood he was in", "Happy. Tired, but happy. He laughed a lot."],
      ["L_F_FRI_LATER", "plain", "whether she heard from him again that night", "No. Nothing after that. He'd normally text goodnight, but in vintage he'd sometimes forget."] ] } ] },
  { id: "lmoney", n: "Martin's worries", pts: [
    { id: "l_money", t: "Money on the events side didn't add up", from: ["L_WORRY"], q: [
      ["L_F_MONEY_WHAT", "quiet", "what exactly Martin said about the money", "He said the deposits didn't match the bookings. I didn't really understand it, to be honest."],
      ["L_F_MONEY_WHEN", "plain", "when he told her", "About a week ago, on the phone. And Friday he mentioned Monday again, that's all."],
      ["L_F_MONEY_HOW", "plain", "how he found out", "I think he'd been going through the books himself late at night. He said it took him ages to see it."] ] } ] } ]
};
