# The Enquiry: Case 1 clip production pack

This pack is everything needed to turn the Case 1 demo's 697 text clips into AI-face video clips once the demo has been tested and the image and avatar accounts are open. Nothing here has been generated or paid for yet.

## How to use it

1. **Start from the photos.** Each person now has a photo in public/photos/people (added 19 December). Use it as the face reference in the avatar tool; the face prompts below are only for a new or replacement face.
2. **Make one face per person.** Run each face prompt in the image tool. Keep the same seed and the same plain warm grey wall for all seven, so they look like one interview room. Every face is fictional; reject any result that looks like a real, known person.
3. **Set up one voice per person.** Use the voice brief with the avatar tool's voice design, or pick the closest stock New Zealand voice. Record clip 1 first and check it sounds right before doing the rest.
4. **Record in the order shown.** Clips are grouped by mood so the face and voice settings only change when the mood changes. Greetings come first.
5. **Words in brackets are acting, not speech.** "(glances at her lawyer)" is a direction for the face. Only the words outside the brackets are spoken.
6. **Name each file by its clip id**, for example T_GREET.mp4, so the game can find it.

## Clip settings

- **Framing:** head and shoulders, portrait (4:5), eyes about a third down the frame.
- **Length:** the line plus about half a second of the face settling at each end, so clips can be cut together without a jump.
- **Silence clips:** clip ids with SIL in them are what the person adds when the detective stays quiet after an answer. Start them with a second or two of the face holding still before the line.
- **Quality check:** lips match the words, no extra words, the mood reads on the face, and the background stays the same.

## Changes from the Case 1 design

Clips marked (new) were added for the demo so every witness has one more "I can't recall" and one "I didn't notice" stock answer. Everything else matches the Clip scripts tab in [The Enquiry: Case 1 design](https://claude.ai/artifact/5xTeKinCJ5dz1fGQ1EjVW8).

## Clip count

Counted from the game files on 19 December, main clips and follow-up clips together. The per-person sections below were written as clips were added, so the latest additions are in the dated sections at the end.

| Person | Clips |
|---|---|
| Tess Haddon | 110 |
| Nadia Kerr | 83 |
| Owen Lisle | 83 |
| Jordy Mason | 113 |
| Callum Haddon | 50 |
| Hine Walker | 48 |
| Priya Nair | 47 |
| Leigh Morgan | 50 |
| Wade Corrigan | 41 |
| Grant Whitfield | 36 |
| Ben Arlo | 36 |
| **Total** | **697** |

Plus the 10 radio lines, which are audio only.

## Tess Haddon

Events and cellar door manager, 36. 59 clips.

**Face prompt:** Photoreal head-and-shoulders portrait of a fictional New Zealand woman, 36, friendly and well put together, shoulder-length light brown hair, small earrings, burgundy work shirt with a small winery logo, soft indoor light, plain warm grey wall behind, looking just off camera, natural skin, no makeup glamour. Tired eyes, as if she slept badly.

**Voice brief:** New Zealand accent, mid-30s woman. Warm, quick and helpful on the surface, a customer-service smoothness. Under pressure the warmth goes thin and careful, with small pauses before facts. Never sounds like a villain.

**Moods to set up, in this order:** shaken, guarded, warm, evasive, tearful, confiding, calm, thrown, quiet, broken, defensive, brisk, crumpling, cold, steady, very quiet, dismissive, resigned, indignant, frightened, flat, stiff, annoyed, apologetic, uneasy, tired, puzzled, tense, confused, sharp.

| # | Clip | Mood | Line | Plays when |
|---|---|---|---|---|
| 1 | T_GREET | shaken | (sits, both hands round a mug) Hi. Sorry, I've barely slept. Can I get you a tea or anything? | First line, no lawyer |
| 2 | T_GREET_LAW | guarded | (glances at her lawyer) I've had some advice. I'll listen to what you've got. | First line, lawyer present |
| 3 | T_HELPS | guarded | (shrugs) I wouldn't be surprised. | A leading question that helps her, like "Was Owen around?" |
| 4 | T_PM_EARLY | guarded | (shakes her head) I don't know anything about that. I wasn't in there. | PM put before layer 4 |
| 5 | T_CAUT_PROC | guarded | Fine. I understand. Ask what you want. | Goes on after the caution |
| 6 | T_NOTSURE_3 | guarded | I couldn't say for certain. | Stock |
| 7 | T_BBQ | warm | (wraps her hands round the mug) It was a nice night, mostly. The whole team was there. Then about nine Nadia had a go at Martin in front of everyone: "You sell this place to a corporate and you'll kill everything we built." It went pretty quiet after that. Jordy slipped off early, I helped tidy up, and I left about ten past ten. | Open question about the barbecue, any layer |
| 8 | T_AFTER | evasive | (looks away) Nothing, really. I drove home, Callum was heading to bed, I went to bed. (pause) Martin was in such a good mood earlier, you know. Before all that. | Open question about after she left, layers 1 and 2. Short answer and drift back is the tell |
| 9 | T_MARTIN | tearful | (eyes fill) He was so good to work for. Four years. He trusted me with the whole events side. | Open question about Martin or her job |
| 10 | T_STEER_N | confiding | (lowers her voice) You heard what Nadia said to him. | Rapport 2 or more, asked who might have wanted to hurt Martin |
| 11 | T_STEER_O | confiding | Owen's always short of money. Martin bailed him out before. | Rapport 2 or more, asked about Owen or who else was around |
| 12 | T_L1 | calm | I left about ten past ten, went home, went to bed. | Asked when she left or where she went, layer 1 |
| 13 | T_YES | calm | Yes. | Closed question her layer answers yes |
| 14 | T_YES_2 | calm | Yeah, I did. | Same, second version |
| 15 | T_NO | calm | No. | Closed question her layer answers no |
| 16 | T_NO_2 | calm | No, I didn't. | Same, second version |
| 17 | T_DIDNT_1 | calm | I didn't really notice, to be honest. | Stock |
| 18 | T_L2 | thrown | (frowns at the page) That'll be Jordy. He uses my code, he lost his. | GATE put at layer 1, moves to layer 2 |
| 19 | T_BOOK_1 | thrown | I don't know how that got there. | TCAR deposit book, first time |
| 20 | T_L3 | quiet | (quietly) I just wanted to talk to him. I rang, he didn't answer, I sat at the gate for a bit and went home. | Layer 2 breaks: Jordy's own code shown or said, MPHONE or TPHONE |
| 21 | T_SIL_L3 | quiet | (exhales) I shouldn't have even driven back out there. | Silence extension after T_L3 |
| 22 | T_L4 | broken | (long pause, then very quiet) All right. I went in. We argued, he slipped and hit his head. He was swearing at me when I left. He was fine. | Layer 3 breaks: GATE in and out times, TCAR lees, or PRINT with THOME |
| 23 | T_L4_AGAIN | broken | He was fine when I left. He was swearing at me. | Asked again about how Martin was when she left, layer 4 |
| 24 | T_PM | broken | I grabbed his arms to make him listen. He pulled away and slipped. | PM grip bruises, layer 4 |
| 25 | T_SIL_MONEY | broken | (voice drops) I didn't think he'd actually bring Priya in on Monday. | Silence extension after T_MONEY_2 |
| 26 | T_PANEL | defensive | I don't know anything about the fan. Nadia has the code too. | PANEL, layers 1 to 3 |
| 27 | T_MONEY_1 | brisk | It's the events account. Martin knew about it. | MONEY before MPHONE |
| 28 | T_MONEY_2 | crumpling | (her face crumples) I was going to pay it back. I would have paid every cent back. | MONEY with MPHONE |
| 29 | T_BOOK_2 | cold | No comment. | Deposit book raised again |
| 30 | T_CAUT_LAW | cold | Then I want a lawyer before I say anything else. | Asks for a lawyer |
| 31 | T_DOG_1 | steady | I let Biscuit out, she wandered off. | CALLUM put |
| 32 | T_DOG_2 | very quiet | (silent for a long moment) She did that night. | Detective points out Biscuit is old, deaf and never leaves the porch |
| 33 | T_LIGHT_1 | dismissive | Lots of cars have a headlight out. | SERVO or HINE before layer 3 |
| 34 | T_LIGHT_2 | resigned | (nods slowly) Yes. That was me. | SERVO or HINE at layer 3 or later |
| 35 | T_P1 | indignant | Are you seriously saying I did something to Martin? | Pressure 1 |
| 36 | T_P2 | frightened | (stands) Do I need a lawyer? I'd like to stop now. | Pressure 2, interview ends, lawyer present from then on |
| 37 | T_NC_1 | flat | No comment. | Lawyer present and no evidence put, or after an evidence dump |
| 38 | T_NC_2 | flat | (glances at her lawyer) No comment. | Same, second version |
| 39 | T_NC_3 | flat | (looks at the table) No comment. | Same, third version |
| 40 | T_IMPROPER | stiff | (stiffens) I don't think you're allowed to say that to me. | Threat or promise, raises IMPROPER |
| 41 | T_CURT | annoyed | (puts the mug down) Can I actually tell you, or is it just yes or no today? | Third or later closed question in a row |
| 42 | T_DUNNO_1 | apologetic | I don't know, sorry. | Stock: outside what she knows |
| 43 | T_DUNNO_2 | apologetic | (shakes her head) I honestly don't know. | Same |
| 44 | T_DUNNO_3 | apologetic | I couldn't tell you. | Same |
| 45 | T_NOTSURE_1 | uneasy | I'm not sure. | Stock: unsure or vague question |
| 46 | T_NOTSURE_2 | uneasy | I'm not sure, to be honest. | Same |
| 47 | T_NOREM_1 | uneasy | I don't remember. | Stock: a detail she wouldn't have noticed |
| 48 | T_NOREM_2 | uneasy | (rubs her forehead) I really don't remember. | Same |
| 49 | T_NOREM_3 | uneasy | I don't remember that, sorry. | Same |
| 50 | T_SIL_AFTER | uneasy | (looks down at her mug) I just hated seeing him so stressed about Monday. | Silence extension after T_AFTER |
| 51 | T_NOREM_4 | uneasy | I honestly can't recall that detail. | Stock |
| 52 | T_TOLD_1 | tired | I've already told you that. | Stock: same question again |
| 53 | T_TOLD_2 | tired | Like I said before. | Same |
| 54 | T_NOREM_5 | tired | It's all a bit blurry, sorry. | Stock |
| 55 | T_WHAT_1 | puzzled | Sorry, what do you mean? | Stock: unclear question |
| 56 | T_WHAT_2 | puzzled | I'm not sure what you're asking. | Same |
| 57 | T_CAUT_REACT | tense | (straightens up) You're cautioning me? Seriously? | Caution given |
| 58 | T_PRETEXT_1 | confused | You pulled me over for my licence. Why are we talking about Martin? | Driving arrest pretext: First question about Martin |
| 59 | T_PRETEXT_2 | sharp | Hold on, you didn't caution me for that. I'm done talking. | Driving arrest pretext: Pushed again with no caution for the death |

## Nadia Kerr

Winemaker, 44, nine years at the estate. 49 clips.

**Face prompt:** Photoreal head-and-shoulders portrait of a fictional New Zealand woman, 44, winemaker, dark hair in a practical bob, weathered outdoor skin, dark green work fleece, direct steady gaze, faint frown lines, plain warm grey wall behind, soft indoor light. Looks grieving and short on patience.

**Voice brief:** New Zealand accent, mid-40s woman. Low, direct and dry. Grief comes out as anger. Short sentences, little filler. Softens only when talking about the wines or Martin.

**Moods to set up, in this order:** grieving, cold, tight, plain, firm, precise, certain, matter of fact, dry, puzzled, fond, guarded, embarrassed, ashamed, sharp, still, flat, hard, impatient, blunt.

| # | Clip | Mood | Line | Plays when |
|---|---|---|---|---|
| 1 | N_GREET | grieving | (arms folded, eyes red) Hello. Ask what you need to ask. | First line, no lawyer |
| 2 | N_GREET_LAW | cold | (beside her lawyer) I'll answer what I'm advised to. | First line, lawyer present |
| 3 | N_MARTIN | grieving | (looks out the window) He was difficult. I loved working for him. Nine years. | Open question about Martin |
| 4 | N_ROOM | grieving | I don't know what happened in that room. I wish I did. | Asked what she thinks happened |
| 5 | N_P1 | cold | I loved this place. Don't you dare. | Pressure 1 |
| 6 | N_P2 | cold | I want a lawyer. (stops talking) | Pressure 2, interview ends, lawyer present from then on |
| 7 | N_BBQ | tight | (jaw tight) Martin told us he was selling to a bigger company. I lost my temper and said something I regret, in front of everyone. I left about twenty to ten. | Open question about the barbecue, any layer |
| 8 | N_LEFT | plain | About twenty to ten. | Asked when she left the estate |
| 9 | N_OWEN_WHERE | plain | I've no idea where Owen was that night. | Asked if Owen was around |
| 10 | N_L2_TIMES | plain | About twenty past ten till half past twelve. Then home to bed. | Asked for times, layer 2 |
| 11 | N_YES | plain | Yes. | Closed question her layer answers yes |
| 12 | N_YES_2 | plain | That's right. | Same, second version |
| 13 | N_NO | plain | No. | Closed question her layer answers no |
| 14 | N_NO_2 | plain | No, I didn't. | Same, second version |
| 15 | N_DUNNO_1 | plain | I don't know. | Stock |
| 16 | N_DUNNO_3 | plain | I couldn't tell you. | Stock |
| 17 | N_NOTSURE_1 | plain | I'm not sure. | Stock |
| 18 | N_NOTSURE_2 | plain | Not sure, sorry. | Stock |
| 19 | N_NOREM_1 | plain | I don't remember. | Stock |
| 20 | N_NOREM_2 | plain | I can't remember that. | Stock |
| 21 | N_NOREM_3 (new) | plain | Couldn't tell you. Wasn't paying attention to that. | Stock answer |
| 22 | N_NEVER_BACK | firm | I never went back to the estate. Not that night. | Asked if she went back, any layer |
| 23 | N_WRONG_1 | firm | No, that's not right. | Leading question with a wrong detail |
| 24 | N_WRONG_2 | firm | That's not what I said. | Same, second version |
| 25 | N_CODES | precise | Martin, Tess and me. Nobody else has the manager code. | Asked who holds the panel code |
| 26 | N_FAN | precise | In vintage the fan runs day and night. Anyone can switch it on. Only the manager code turns it off or mutes the alarm, and a mute lasts eight hours. | Asked how the fan or alarm works |
| 27 | N_PANEL_M | certain | Martin would never mute that alarm with himself in the room. He was religious about it. | PANEL put, or asked if Martin could have muted it |
| 28 | N_PEG | certain | You only peg that door when the room's empty, for cleaning. You can't open it from inside. Nobody pegs it with someone in there. | Asked about the peg or the door |
| 29 | N_TOURS | matter of fact | Tess runs the after-hours tours and gives the gas talk. She could recite it in her sleep. She knows that panel as well as I do. | Asked who else knows the panel, or about Tess and the tours |
| 30 | N_JORDY | dry | Jordy skips plunges. I've caught him twice this vintage. | Asked about Jordy or the plunge roster |
| 31 | N_DUNNO_2 | dry | No idea. | Stock |
| 32 | N_DIDNT_1 (new) | dry | Didn't notice, sorry. | Stock answer |
| 33 | N_BOOKS | puzzled | Martin had been going through the events books all week. He barely spoke to Tess at the barbecue. I don't know why. | Open question about Martin's week or Tess, rapport 2 |
| 34 | N_OWEN | fond | Owen's a good kid who keeps making bad calls. | Asked about Owen |
| 35 | N_L1 | guarded | I went home, had a glass of wine and went to bed. | Asked where she went after leaving, layer 1 |
| 36 | N_L2 | embarrassed | (exhales, looks away) I was at The Oak Room with Ben Arlo from Arlo Wines. He offered me a job. I didn't want anyone to know. | BARS put, or rapport 3 with the detective explaining they need to rule her out |
| 37 | N_KILL | embarrassed | (colours) It's a figure of speech. I was angry about the sale. | Her "you'll kill" line put to her |
| 38 | N_L2_WHY | ashamed | My contract says I can't work for a competitor for a year after I leave. And with Martin gone it feels disloyal. I don't want his family or the crew hearing about it. | Asked why she lied, layer 2 |
| 39 | N_PRINT | sharp | I wear steel caps, not gumboots. Check them. | PRINT put |
| 40 | N_CURT | sharp | Are you going to let me actually explain, or is it yes and no all day? | Third or later closed question in a row |
| 41 | N_PANEL_NAME | still | (goes very still) I can see how that looks. My code's on that list. But I wasn't there. | PANEL with her name on the code list |
| 42 | N_LAW_1 | flat | No comment. | Lawyer present, no evidence put |
| 43 | N_LAW_2 | flat | I've been advised not to answer that. | Same, second version |
| 44 | N_THREAT | hard | Are you threatening me? | Threat, raises IMPROPER |
| 45 | N_DEAL | hard | Don't offer me deals. Just ask your questions. | Promise or deal, raises IMPROPER |
| 46 | N_TOLD_1 | impatient | I've already answered that. | Stock |
| 47 | N_TOLD_2 | impatient | Same answer as before. | Stock |
| 48 | N_WHAT_1 | blunt | What do you mean? | Stock |
| 49 | N_WHAT_2 | blunt | You'll have to be more specific. | Stock |

## Owen Lisle

Martin's nephew, 31, part-time vineyard hand. 49 clips.

**Face prompt:** Photoreal head-and-shoulders portrait of a fictional New Zealand man, 31, vineyard hand, messy dark brown hair, light stubble, olive work shirt with dirt on the collar, slightly slumped, plain warm grey wall behind, soft indoor light. Likeable face that looks a bit worried.

**Voice brief:** New Zealand accent, early-30s man. Easy-going and a bit sorry for himself. Talks fast when nervous, mumbles when ashamed, goes sulky and flat when pushed.

**Moods to set up, in this order:** low, shifty, plain, sheepish, puzzled, firm, defensive, dismissive, crying, ashamed, loud, sulky, angry, wary, fed up, confused, nervous, casual, panicked, defeated, frustrated.

| # | Clip | Mood | Line | Plays when |
|---|---|---|---|---|
| 1 | O_GREET | low | (slumps into the chair) Yeah, hey. I still can't believe it, eh. | First line |
| 2 | O_FRI_L1 | shifty | (shrugs) Nothing much. I was at my flat all night, gaming online with the boys till about one. Didn't go anywhere. | Open question about Friday night, layer 1 |
| 3 | O_NOREM_3 | shifty | Can't recall, mate. Wasn't really thinking about it. | Stock |
| 4 | O_DARK | plain | The winery was all dark. Lights were on up at Uncle Martin's house, that's it. | Asked what he saw at the estate, layer 2 or later |
| 5 | O_TESS | plain | Passed Tess going the other way, one headlight. She wants to get that fixed. | Asked what he saw on the way or "Did you see anyone?", layer 2 or later |
| 6 | O_NOSEE | plain | Didn't see Nadia. Didn't see Jordy either. | Asked about Nadia or Jordy that night |
| 7 | O_PANEL | plain | I don't have the gas code. Never touched that panel. | Asked about the panel or the fan |
| 8 | O_YES | plain | Yeah. | Closed question his layer answers yes |
| 9 | O_YES_2 | plain | Yeah, eh. | Same, second version |
| 10 | O_NO | plain | Nah. | Closed question his layer answers no |
| 11 | O_NO_2 | plain | Nah, I didn't. | Same, second version |
| 12 | O_DUNNO_1 | plain | Dunno, sorry. | Stock |
| 13 | O_DUNNO_2 | plain | No idea, eh. | Stock |
| 14 | O_DUNNO_3 | plain | I don't know, man. | Stock |
| 15 | O_NOTSURE_1 | plain | Not sure, eh. | Stock |
| 16 | O_NOTSURE_2 | plain | I'm not really sure. | Stock |
| 17 | O_NOREM_1 | plain | Can't remember. | Stock |
| 18 | O_NOREM_2 | plain | I don't remember, honestly. | Stock |
| 19 | O_NOREM_4 | plain | No idea, honestly. Blank. | Stock |
| 20 | O_DIDNT_1 | plain | Didn't notice, sorry. | Stock |
| 21 | O_TESS_WHEN | plain | Just after ten, I reckon. On the valley road, a minute or two from the gate. | Asked when or where he passed Tess, after O_TESS |
| 22 | O_BAILOUT | sheepish | (sighs) He bailed me out once before. He was sick of it. Fair enough, too. | Open question about him and Martin |
| 23 | O_L2 | sheepish | (rubs the back of his neck) Okay, I popped out to grab my jacket from the shed. In and out. | GATE or MPHONE at layer 1 |
| 24 | O_NOTSURE_3 | sheepish | Not really sure on that one. | Stock |
| 25 | O_NOMONEY | puzzled | I just work in the vineyard. I don't know anything about the events side. | Asked about money or events |
| 26 | O_ROOM | firm | I never went near the ferment room. | Asked if he went in the ferment room, layer 2 or later |
| 27 | O_L1 | defensive | I wasn't out there Friday. I was home on the computer all night. | Asked where he was, layer 1 |
| 28 | O_SERVO | dismissive | Heaps of people drive silver cars. | SERVO alone at layer 1 |
| 29 | O_L3 | crying | (eyes welling) I took six cases. I owe a mate money. I was going to sell them. | MPHONE, OCAR, or SHED with GATE at layer 2; at rapport 2, GATE alone once the 21 minutes is pointed out calmly |
| 30 | O_CASES | ashamed | They're still in my boot. I haven't sold any. | Asked where the cases are, layer 3 |
| 31 | O_TEXT | ashamed | I saw his text when I got home. I didn't reply. | Asked about Martin's 22:40 text, layer 3 |
| 32 | O_P1 | loud | This is rubbish, he was my uncle. | Pressure 1 |
| 33 | O_P2_1 | sulky | Whatever. | Pressure 2, every answer for the rest of the interview |
| 34 | O_P2_2 | sulky | Nah. | Same |
| 35 | O_P2_3 | sulky | Dunno. | Same |
| 36 | O_P3 | angry | (stands) Am I under arrest? No? Then I'm going. | Pressure 3, interview ends |
| 37 | O_PRETEXT_2 | angry | You can't do that, eh. I'm not saying anything else. | Driving arrest pretext: Pushed again with no caution for the death |
| 38 | O_IMPROPER | wary | (looks up) Is that even allowed? | Threat or promise, raises IMPROPER |
| 39 | O_CAUT_LAW | wary | Look, if you're going there, I want a lawyer. | Asks for a lawyer |
| 40 | O_CURT | fed up | Can I just tell you what happened instead of all these yes or no ones? | Third or later closed question in a row |
| 41 | O_TOLD_1 | fed up | I already told you. | Stock |
| 42 | O_TOLD_2 | fed up | Like I said before. | Stock |
| 43 | O_WHAT_1 | confused | Wait, what do you mean? | Stock |
| 44 | O_WHAT_2 | confused | Huh? | Stock |
| 45 | O_SIL_L2 | nervous | (scratches neck) I didn't even go near the winery, just straight to the shed. | Silence extension after O_L2 |
| 46 | O_SIL_TESS | casual | (shrugs) She was flying, too. Almost missed me. | Silence extension after O_TESS |
| 47 | O_CAUT_REACT | panicked | (sits back hard) Oh man... you're reading me my rights? | Caution given |
| 48 | O_CAUT_PROC | defeated | Yeah, okay, I understand. I took the wine, not anything else. | Goes on after the caution |
| 49 | O_PRETEXT_1 | frustrated | Bro, you got me for driving disqualified, not this. | Driving arrest pretext: First question about Martin |

## Jordy Mason

Cellar hand, 22. Found Martin. 47 clips.

**Face prompt:** Photoreal head-and-shoulders portrait of a fictional New Zealand young man, 22, cellar hand, short spiky light brown hair, freckles, navy hoodie, young and nervous, plain warm grey wall behind, soft indoor light. Looks shaken, like he found something awful this morning.

**Voice brief:** New Zealand accent, 22-year-old man. Young, earnest, a bit breathless. Trails off when scared of getting in trouble. Sounds younger when upset.

**Moods to set up, in this order:** scared, guarded, upset, calm, alarmed, guilty, shaky, plain.

| # | Clip | Mood | Line | Plays when |
|---|---|---|---|---|
| 1 | GREET | scared | (nods, wipes his hands on his jeans) Yeah, hi. Sorry, I'm still pretty shaken up. | First line (in test) |
| 2 | J_MORN_1 | scared | (fidgets) I got in about half seven and went down to the ferment room. The door was shut. I opened it and he was just there, by the door. I rang the ambulance. | Open question about the morning, rapport 0 or 1, discovery layer 1 |
| 3 | DISC_1 | scared | The door was shut. I opened it and he was just there, by the door. I rang the ambulance. | Asked about finding Martin, discovery layer 1 |
| 4 | PRESS_1 | scared | (shaking his head) I didn't do anything to him. | Pressure 1 (in test) |
| 5 | J_AGREE_1 | scared | Yeah... yeah, I think so. | Leading question with a small detail, rapport 0 or 1. LED. Never the peg, fan or panel code |
| 6 | J_AGREE_2 | scared | (nods quickly) Yeah, probably. | Same, second version. LED |
| 7 | NOTSURE | scared | (shrugs) I'm not sure, eh. | Stock |
| 8 | J_NOTSURE_2 | scared | I'm not really sure, sorry. | Stock |
| 9 | WHATMEAN | scared | Sorry, what do you mean? | Stock |
| 10 | J_WHAT_2 | scared | Sorry, I don't get what you mean. | Stock |
| 11 | J_CAUT_LAW | scared | I don't know what to say. I want to ring my mum first. | After the caution, rapport 0 or 1 |
| 12 | J_NOREM_3 | scared | I can't recall, sorry, it was all happening pretty fast. | Stock |
| 13 | J_FRI | guarded | I was on the half nine plunge. Did that, everything was sweet, then I headed off just before ten. | Open question about Friday night, plunge layer 1 |
| 14 | PLUNGE_1 | guarded | Yeah, I did the half nine plunge. Everything was sweet. | Asked about the plunge, plunge layer 1 |
| 15 | ROSTER | guarded | Yeah, that's my name on it. Half nine, tank 6. | Shown the roster, plunge layer 1 |
| 16 | PEG_LOW | guarded | It was just shut. | Asked straight out if the door was pegged, below rapport 2 |
| 17 | PEG_YES | guarded | Yeah, it was. | Asked straight out at rapport 2 or more. LED |
| 18 | CODE | guarded | Why would I? I've got my own code. | Asked if he used Tess's or anyone's code |
| 19 | PANEL | guarded | I don't have the panel code. Never have. | Asked about the panel code |
| 20 | YES | guarded | Yeah. | Closed question his layer answers yes |
| 21 | NO | guarded | Nah. | Closed question his layer answers no |
| 22 | PLUNGE_YN | guarded | Yeah, I did. | "Did you do the 21:30 plunge?", plunge layer 1 |
| 23 | LOCKED_NO | guarded | No. | "Was the door locked?" |
| 24 | CURT | guarded | Look, are you going to let me explain or just fire questions at me? | Third or later closed question in a row (Steve's line) |
| 25 | DUNNO | guarded | I don't know, sorry. | Stock |
| 26 | J_DUNNO_2 | guarded | Nah, no idea, sorry. | Stock |
| 27 | NOREMEMBER | guarded | I don't remember. It's all a bit of a blur. | Stock |
| 28 | J_NOREM_2 | guarded | Can't remember, sorry. | Stock |
| 29 | TOLD | guarded | I already told you that. | Stock |
| 30 | J_TOLD_2 | guarded | I said that before, eh. | Stock |
| 31 | J_NOTSURE_3 | guarded | Couldn't tell you for sure, eh. | Stock |
| 32 | J_PUB | upset | The Settler's Arms with the rugby boys. About quarter past ten till half one, then home to bed. | Asked where he went, plunge layer 2 |
| 33 | PLUNGE_2 | upset | (voice cracks) I didn't do it. I went to the pub. If I'd done it, he wouldn't have been in there. | TABLET, or rapport 2 with "you're not in trouble for skipping a shift" |
| 34 | DISC_2 | upset | (looks at the floor) I switched the fan on. Then I went back in and dragged him out of there. He was by tank 6. | PANEL (07:42 fan on), or rapport 2 with an open question about the morning |
| 35 | J_COLD | upset | (quietly) He was cold. I knew straight away. | Asked how Martin was when he moved him, discovery layer 2 or later |
| 36 | PRESS_2 | upset | Am I in trouble? I want to ring my mum. | Pressure 2, interview ends, back next day at rapport 0 (in test) |
| 37 | J_SIL_PLUNGE | upset | (wipes eyes) I told myself I'd just do it in the morning. | Silence extension after PLUNGE_2 |
| 38 | J_MORN_FULL | calm | (long breath) I got in about half seven and went down to the ferment room. The door was pegged from outside, so I had to flick the peg out. That's weird, eh, it's never pegged with someone in there. The air felt heavy and he was face down by tank 6, so I held my breath and backed out. The screen said the alarm was muted and the fan was off, so I hit the fan on, went back in and dragged him out to the doorway. He was cold. I rang the ambulance. | Open walkthrough of the morning at rapport 2 or more. Gives the whole discovery in one answer and sets the discovery layer to 3 |
| 39 | DISC_3 | calm | I had to flick the peg out. That's weird, eh. It's never pegged with someone in there. | Rapport 2 or more, open question about getting to the door |
| 40 | NOSEE | calm | I didn't see anyone. Not Friday after I left, and not Saturday before the ambulance came. | Asked if he saw anyone |
| 41 | J_IMPROPER | alarmed | (eyes wide) Wait. Can you even say that? | Threat or promise, raises IMPROPER |
| 42 | J_CAUT_REACT | alarmed | (eyes wide) Wait, am I getting arrested? You said I wasn't in trouble. | Caution given, after the player told him he wasn't in trouble |
| 43 | J_CAUT_REACT_2 | alarmed | (eyes wide) Wait, am I getting arrested? | Caution given, nobody said he wasn't in trouble |
| 44 | J_SIL_MORN | guilty | (fidgets, glances up) The room felt really heavy, eh. Hard to breathe. | Silence extension after J_MORN_1 or DISC_1 |
| 45 | J_CAUT_PROC | shaky | Okay... yeah, I get it. I just want to tell you what happened. | Goes on after the caution, rapport 2 or more |
| 46 | J_NOREM_4 | shaky | Nah, I blanked on that. | Stock |
| 47 | J_DIDNT_1 | plain | Didn't pay much attention to that, sorry. | Stock |

## Callum Haddon

Tess's husband, 40, primary teacher. 34 clips.

**Face prompt:** Photoreal head-and-shoulders portrait of a fictional New Zealand man, 40, primary school teacher, neat short brown hair, thin glasses, blue collared shirt, calm and a little formal, plain warm grey wall behind, soft indoor light.

**Voice brief:** New Zealand accent, 40-year-old man. Calm, measured teacher's voice, polite and slightly formal. Defensive of his wife, quiet when something doesn't add up.

**Moods to set up, in this order:** polite, formal, open, mild, fond, quiet, plain, sure, closed, shaken, firm, protective, frowning, patient but firm, patient, puzzled.

| # | Clip | Mood | Line | Plays when |
|---|---|---|---|---|
| 1 | C_GREET | polite | (stands and shakes hands) Callum. Tess's husband. How can I help? | First line |
| 2 | C_NIGHT_0 | formal | (a bit stiff) I went to bed about half ten. Tess said goodnight. That's about it, really. | Open question about the night, rapport 0 |
| 3 | C_NIGHT | open | (thinks) I went to bed about half ten. Tess came in, said goodnight and said she'd watch a bit of TV. I fell asleep. I woke up about quarter to one when she got into bed, and she was freezing. She said she'd let Biscuit out and Biscuit had wandered off. | Open question about the night, rapport 1 or more, before any evidence that Tess was out |
| 4 | C_SAT | open | She was quiet on Saturday morning. She was out the back hosing her gumboots. She said they were muddy from the barbecue. | Open question about Saturday morning, rapport 2 or more |
| 5 | C_LIGHT | mild | The left headlight on her hatchback's been out a couple of weeks. I've been on at her to fix it. | Open question about the car, or asked if anything needs fixing |
| 6 | C_BISCUIT | fond | Biscuit's fourteen and deaf. She hardly ever leaves the porch. | Asked about the dog |
| 7 | C_DOG | quiet | (goes quiet) Yeah. I did think that was strange. | Detective points out calmly that the dog is old and deaf |
| 8 | C_NOTBBQ | plain | I wasn't at the barbecue. I was home. | Asked about the barbecue |
| 9 | C_ASLEEP | plain | I was asleep, I can't tell you that. | Asked about a time he didn't see |
| 10 | C_MONEY | plain | I don't know anything about the business side. | Asked about money or the events account |
| 11 | C_YES | plain | Yes. | Closed, true answer yes |
| 12 | C_YES_2 | plain | That's right. | Same |
| 13 | C_NO | plain | No. | Closed, true answer no |
| 14 | C_NO_2 | plain | No, I don't think so. | Same |
| 15 | C_DUNNO_1 | plain | I don't know. | Stock |
| 16 | C_DUNNO_2 | plain | I'm afraid I don't know. | Stock |
| 17 | C_NOTSURE_1 | plain | I'm not sure. | Stock |
| 18 | C_NOTSURE_2 | plain | I'm not really sure, sorry. | Stock |
| 19 | C_NOREM_1 | plain | I don't remember. | Stock |
| 20 | C_NOREM_2 | plain | I don't remember that, sorry. | Stock |
| 21 | C_NOREM_3 (new) | plain | I honestly can't recall that. | Stock answer |
| 22 | C_DIDNT_1 (new) | plain | I didn't notice, sorry. | Stock answer |
| 23 | C_HOME | sure | Yes, as far as I know. | "Was Tess home all night?" |
| 24 | C_PROTECT | closed | I was asleep. I don't know. | Told Tess was out before he's given the 00:45 account. He won't give it in this interview |
| 25 | C_P2 | closed | (stands) I think we're done here. | Pressure 2, ends, back next day at rapport 0 |
| 26 | C_AFTER | shaken | (quiet, shaken) All I know is what she told me. She said she let Biscuit out. (pause) I think I need to ring a lawyer for her. | Evidence shown after he's given the 00:45 account |
| 27 | C_WHERE | firm | I couldn't tell you. I'd only be guessing. | Asked where Tess went |
| 28 | C_P1 | protective | My wife was home. | Pressure 1, or any suggestion Tess did something |
| 29 | C_IMPROPER | frowning | (frowns) I don't think that's how this is meant to work. | Threat or promise, raises IMPROPER |
| 30 | C_CURT | patient but firm | Would it help if I just told you, rather than yes or no? | Third or later closed question in a row |
| 31 | C_TOLD_1 | patient | I've told you that already. | Stock |
| 32 | C_TOLD_2 | patient | As I said. | Stock |
| 33 | C_WHAT_1 | puzzled | Sorry, what do you mean? | Stock |
| 34 | C_WHAT_2 | puzzled | I'm not quite following. | Stock |

## Hine Walker

Neighbour across the road, 67. 33 clips.

**Face prompt:** Photoreal head-and-shoulders portrait of a fictional New Zealand woman, 67, retired, grey hair in a loose bun, warm open face, purple cardigan, kitchen-table feel, plain warm grey wall behind, soft indoor light. Kind and chatty, eager to help.

**Voice brief:** New Zealand accent, woman in her late 60s. Warm, chatty, rambles a little, says love and goodness. Wants to please, so she agrees easily with a confident question.

**Moods to set up, in this order:** flustered, chatty, settled, careful, sure, cheerful, plain, apologetic, unsure, doubting, taken aback, a little hurt, warm, rueful, puzzled.

| # | Clip | Mood | Line | Plays when |
|---|---|---|---|---|
| 1 | H_GREET | flustered | (beaming, a bit flustered) Come in, come in. I've just made scones. Poor Martin. | First line |
| 2 | H_P1 | flustered | I'm sure it was the oven clock... I think. | Pressure 1 |
| 3 | H_WANDER | chatty | (pours tea) He brought me a bottle every Christmas, you know. Lovely man. And my cat stays out far too late, I'm forever letting her in. | Rapport 0, any open question (until asked about the cars twice) |
| 4 | H_ANY | chatty | Oh, a car or two, they had a do on. | "Did you see anything last night?" |
| 5 | H_EVENING | settled | (settles) Well, there were cars in and out all evening, they had a do on. About ten past ten one turned in at the gate with both lights on. I couldn't tell you what kind. Then at eleven forty-four by my oven clock I was letting the cat in, and a car with one eye turned in. Just the one headlight, smallish, not a truck. Some time after midnight I heard one drive out, but I didn't look. | Open question about the evening, rapport 1 or more |
| 6 | H_CAR | careful | It only had the one eye, one headlight. Smallish, not a truck. I couldn't see the colour in the dark. | "What can you tell me about the car?" |
| 7 | H_TIME | sure | Eleven forty-four by my oven clock. I remember thinking, goodness, nearly midnight. | Asked when she saw the one-headlight car |
| 8 | H_LATE | sure | Yes, I did. | "Did you see any cars turn in late at night?" |
| 9 | H_CLOCK | cheerful | Oh, I've never checked it, love. | Asked if her oven clock is right |
| 10 | H_OUT | plain | Some time after midnight I heard a car drive out. I didn't look. | Asked about cars leaving |
| 11 | H_FOOT | plain | I didn't see anyone walking. Just the cars. | Asked if she saw anyone on foot |
| 12 | H_YES | plain | Yes. | Closed, true answer yes |
| 13 | H_YES_2 | plain | Yes, that's right. | Same |
| 14 | H_NO | plain | No, dear. | Closed, true answer no |
| 15 | H_NO_2 | plain | Oh, no. | Same |
| 16 | H_DRIVER | apologetic | I couldn't see who was driving, dear. It was dark. | Asked who was driving |
| 17 | H_AGREE_1 | unsure | (uncertain) Yes, I think it might have been. | Any leading detail, except a time for the car leaving (H_OUT plays instead). LED, and the detail stays |
| 18 | H_AGREE_2 | unsure | Oh... yes, it could have been, now you say it. | Same, second version. LED |
| 19 | H_P2 | doubting | Maybe it was earlier, I'm not sure now. | Pressure 2. Her time is weak for the rest of the case |
| 20 | H_IMPROPER | taken aback | (taken aback) Oh. I don't think you should be saying that to me. | Threat or promise, raises IMPROPER |
| 21 | H_CURT | a little hurt | Dear, are you going to let me tell you, or just keep firing questions at me? | Third or later closed question in a row |
| 22 | H_DUNNO_1 | warm | Oh, I don't know, love. | Stock |
| 23 | H_DUNNO_2 | warm | I couldn't tell you, dear. | Stock |
| 24 | H_NOTSURE_1 | warm | Hmm, I'm not sure. | Stock |
| 25 | H_NOTSURE_2 | warm | I'm not sure, love. | Stock |
| 26 | H_NOREM_1 | warm | I don't remember, sorry. | Stock |
| 27 | H_TOLD_1 | warm | I've told you that one, dear. | Stock |
| 28 | H_TOLD_2 | warm | Like I said, love. | Stock |
| 29 | H_DIDNT_1 (new) | warm | I didn't notice that, sorry. | Stock answer |
| 30 | H_NOREM_2 | rueful | Oh, my memory's not what it was. | Stock |
| 31 | H_NOREM_3 (new) | rueful | Oh, it's gone, love. I can't recall. | Stock answer |
| 32 | H_WHAT_1 | puzzled | Sorry, love, what do you mean? | Stock |
| 33 | H_WHAT_2 | puzzled | I'm not following you, dear. | Stock |

## Priya Nair

Estate's outside accountant, 50. 33 clips.

**Face prompt:** Photoreal head-and-shoulders portrait of a fictional New Zealand woman, 50, accountant, black hair pulled back, glasses, dark teal blouse, composed and precise, plain warm grey wall behind, soft indoor light. Shocked but professional.

**Voice brief:** New Zealand accent, 50-year-old woman. Precise, careful and professional. Chooses words exactly, gives figures cleanly, guarded about client confidentiality.

**Moods to set up, in this order:** professional, careful, precise, plain, firm, exact, cool, polite, even, patient.

| # | Clip | Mood | Line | Plays when |
|---|---|---|---|---|
| 1 | P_GREET | professional | (shakes hands) Priya Nair. I was very sorry to hear about Martin. | First line |
| 2 | P_CONFID | careful | I need to be careful about client confidentiality. I can confirm I'm the estate's accountant, and that I saw Martin on Thursday. | Any question before the detective explains the death enquiry |
| 3 | P_TESS | careful | Tess handles every event booking and every deposit. I told Martin it had to involve her somehow. | Asked who handles deposits, or about Tess |
| 4 | P_WHO | careful | I can't tell you who did anything to Martin. I only know what the books show. | Asked who she thinks did it |
| 5 | P_NOTSURE_2 | careful | I'm not certain, so I won't guess. | Stock |
| 6 | P_ACCOUNT | precise | (opens a folder) In the quarterly reconciliation, the event bookings didn't match the money in the estate's account. I traced fourteen wedding and event deposits since July, thirty-eight thousand four hundred dollars in all, paid into an account in the name of Ashby Events Ltd, not the estate. I told Martin on Thursday at about four, in his office. He went pale, then angry, and said he'd deal with it. He set up a meeting for Monday at eight and said he'd have Tess bring the deposit book. | Open question after the explanation, rapport 1 or more |
| 7 | P_BOOK | precise | The deposit book is the handwritten record of what each client paid and when. Without it, matching payments to bookings is slow, and some cash deposits can't be proved. | Asked about the deposit book |
| 8 | P_FIGURES | precise | Fourteen deposits. Thirty-eight thousand four hundred dollars. | Asked for the figures |
| 9 | P_WHEN | precise | Thursday, at about four, in his office. | Asked when she told Martin |
| 10 | P_DIRECTOR | plain | I didn't look up who owns Ashby Events Ltd. | Asked who owns the company |
| 11 | P_YES | plain | Yes. | Closed, true answer yes |
| 12 | P_YES_2 | plain | That's correct. | Same |
| 13 | P_NO | plain | No. | Closed, true answer no |
| 14 | P_NO_2 | plain | No, that's not correct. | Same |
| 15 | P_DUNNO_1 | plain | I don't know. | Stock |
| 16 | P_DUNNO_2 | plain | I'm afraid I don't know. | Stock |
| 17 | P_NOTSURE_1 | plain | I'm not sure. | Stock |
| 18 | P_NOREM_1 | plain | I don't recall. | Stock |
| 19 | P_NOREM_2 | plain | I don't recall that, sorry. | Stock |
| 20 | P_NOREM_3 (new) | plain | I can't recall that detail. | Stock answer |
| 21 | P_DIDNT_1 (new) | plain | I didn't notice that, I'm afraid. | Stock answer |
| 22 | P_MONEY | firm | Yes. That matches what I found. | MONEY put |
| 23 | P_FIX_FIG | exact | No. It was fourteen deposits, thirty-eight thousand four hundred dollars. | Wrong figure in a question |
| 24 | P_FIX_DATE | exact | No. I told him on Thursday, at about four. | Wrong day or time for her talk with Martin |
| 25 | P_FIX_MEET | exact | No. The meeting was set for Monday at eight. | Wrong day or time for the meeting |
| 26 | P_P1 | cool | Then please put the request in writing. | Pressure 1. Financial records result delayed to 36 hours |
| 27 | P_IMPROPER | cool | I'd rather you didn't put it that way. I'll help where I properly can. | Threat or promise, raises IMPROPER |
| 28 | P_P2 | polite | (closes her folder) I think we should end the meeting here. Thank you. | Pressure 2, ends |
| 29 | P_WHAT_1 | polite | Could you clarify what you mean? | Stock |
| 30 | P_WHAT_2 | polite | Sorry, what exactly are you asking? | Stock |
| 31 | P_CURT | even | It might be quicker if you let me explain, rather than yes or no. | Third or later closed question in a row |
| 32 | P_TOLD_1 | patient | As I said earlier. | Stock |
| 33 | P_TOLD_2 | patient | I've answered that already. | Stock |


## Follow-up clips

Added on 18 December 2026 so every statement a person makes can be tested. Each one plays only after the person has said the statement it follows up, for example how Jordy knows he got in at half seven. Same face, voice and setting as that person’s main clips. Moods use the same list as the main clips.

### Tess Haddon

**Topic: The barbecue**

| Clip | Mood | Follows up | Line |
|---|---|---|---|
| T_F_SHOUT_TIME | calm | Nadia had a go at Martin about nine: how she knows it was about nine | (thinks) Martin did his speech about half eight, and it kicked off not long after. So about nine. I wasn't looking at a clock. |
| T_F_SHOUT_WHO | calm | Nadia had a go at Martin about nine: who else heard it | Everyone who was still there. We were all round the tables. |
| T_F_SHOUT_REACT | warm | Nadia had a go at Martin about nine: how Martin reacted | He just said "Noted," and went and got another beer. That was Martin. |
| T_F_JORDY_TIME | calm | Jordy slipped off early: when Jordy left | Before ten. I noticed because he hadn't helped stack the chairs. |
| T_F_JORDY_HOW | calm | Jordy slipped off early: how she knows he left | I heard his motorbike go down the drive. You can't miss it. |
| T_F_TIDY | calm | She helped tidy up: what tidying up involved or who helped | Stacking chairs, bins, putting the leftover food in the chiller. Mostly me by the end. |
| T_F_LEFT_HOW | calm | She left about ten past ten: how she knows it was ten past ten | I looked at the clock on the dash as I pulled out. Ten past, or just about. |
| T_F_LEFT_MARTIN | guarded | She left about ten past ten: where Martin was or what he was doing when she left | He'd gone up to the house by then. I locked the cellar door and went. |
| T_F_LEFT_ROUTE | calm | She left about ten past ten: which way she drove | Down the valley road, same as always. Twenty-five minutes or so. |
| T_F_LEFT_PASS | guarded | She left about ten past ten: whether she passed anyone or saw anyone on the road | Not that I noticed. A car or two, maybe. It was dark. |

**Topic: Getting home**

| Clip | Mood | Follows up | Line |
|---|---|---|---|
| T_F_HOME_TIME | calm | Got home and Callum was heading to bed: what time she got home | Half ten, roughly. |
| T_F_HOME_HOW | calm | Got home and Callum was heading to bed: how she knows what time she got home | Callum was just going up. He always goes up about half ten. |
| T_F_HOME_DID | evasive | Got home and Callum was heading to bed: what she did after getting home | Watched a bit of telly. Then bed. |
| T_F_HOME_WATCH | evasive | Got home and Callum was heading to bed: what she watched | (hesitates) Just whatever was on. I wasn't really watching. |
| T_F_BED_TIME | evasive | Got home and Callum was heading to bed: what time she went to bed | I don't know. Late-ish. I wasn't watching the clock. |
| T_F_BED_LATER | quiet | Got home and Callum was heading to bed: what time she went to bed, once she has admitted going back | About quarter to one. |
| T_F_DOG_TIME | evasive | She let Biscuit out and Biscuit wandered off: when she let the dog out | Late. I don't know exactly. |
| T_F_DOG_WHERE | evasive | She let Biscuit out and Biscuit wandered off: where she found the dog | (looks at the mug) Down the road a bit. It took a while. |

**Topic: Martin and her job**

| Clip | Mood | Follows up | Line |
|---|---|---|---|
| T_F_JOB_WHAT | warm | Four years working for Martin, running events: what her job involves | Weddings, functions, the cellar door, bookings and deposits. The after-hours tours too. |
| T_F_JOB_TOURS | calm | Four years working for Martin, running events: the after-hours tours | Small groups after hours. I take them through the ferment room and do the gas safety talk. CO2 and all that. |
| T_F_JOB_LAST | guarded | Four years working for Martin, running events: when she last talked to Martin properly | At the barbecue. Just work stuff. |
| T_F_JOB_MOOD | calm | Four years working for Martin, running events: how Martin had been lately | Stressed about the sale, I suppose. Vintage is always mad. |

**Topic: Going back that night**

| Clip | Mood | Follows up | Line |
|---|---|---|---|
| T_F_RANG_TIME | quiet | She rang Martin and he didn't answer: what time she rang | Twenty to twelve, about. It'll be on my phone. |
| T_F_RANG_WHY | quiet | She rang Martin and he didn't answer: why she went back or rang | I needed to talk to him about work. It couldn't wait till Monday. |
| T_F_RANG_WHERE | quiet | She rang Martin and he didn't answer: where she was when she rang | Pulled over on the valley road, near the gate. |
| T_F_GATE_LONG | quiet | She sat at the gate for a bit: how long she sat at the gate | Ten minutes? I don't know. It felt like ages. |
| T_F_GATE_SEE | quiet | She sat at the gate for a bit: what she could see from the gate | Not much. It was dark. There was a light on down at the winery. |
| T_F_GATE_IN | guarded | She sat at the gate for a bit: whether she put her code in or went in | I didn't go in. |
| T_F_ARG_WHAT | broken | She went in and they argued: what they argued about | Work. Things had got on top of me. |
| T_F_ARG_WHERE | broken | She went in and they argued: where in the room they were | By tank 6. He was doing the plunge. |
| T_F_ARG_SAID | broken | She went in and they argued: what Martin said | He said "Monday." Just "Monday." Then he was swearing at me. |
| T_F_ARG_FALL | broken | She went in and they argued: how he fell or what he hit | He tripped on the plunging tool and went forward. Hit his head on the edge of the platform. The steel bit. |
| T_F_ARG_AFTER | broken | She went in and they argued: what she did after he fell | I left. I just went. |
| T_F_ARG_DOOR | guarded | She went in and they argued: how she left the room or what she did with the door | I don't remember. I just walked out. |
| T_F_ARG_OUT | quiet | She went in and they argued: what time she left the estate | I don't know. Before midnight, I think. |

### Nadia Kerr

**Topic: The barbecue**

| Clip | Mood | Follows up | Line |
|---|---|---|---|
| N_F_SALE_WHEN | tight | Martin told everyone he was selling: when Martin announced it | During his speech, about half eight. He said it like it was good news. |
| N_F_SALE_WHO | tight | Martin told everyone he was selling: who he was selling to | A bigger outfit. He didn't name them, but we all knew it was one of the big wine companies. |
| N_F_SHOUT_WHAT | ashamed | She lost her temper in front of everyone: what she said exactly | I said if he sold to a corporate he'd kill everything we built. (closes her eyes) Those words. |
| N_F_SHOUT_TIME | dry | She lost her temper in front of everyone: how she knows what time it was | Not long after the speech. Nine, maybe. I wasn't checking my watch while I was yelling. |
| N_F_SHOUT_REACT | upset | She lost her temper in front of everyone: how Martin reacted | He said "Noted." That's what he always said when he was done arguing. |
| N_F_LEFT_HOW | plain | She left about twenty to ten: how she knows it was twenty to ten | I looked at the clock in the ute when I got in. Nine-forty. I thought, I'll be home by ten. |
| N_F_LEFT_GATE | plain | She left about twenty to ten: whether she used her gate code | The gate was open. They held it open for the barbecue. |
| N_F_LEFT_WHO | plain | She left about twenty to ten: who was still there when she left | Martin, Tess, Jordy, a couple of the casuals. I didn't do a headcount. |
| N_F_TEXT | upset | She left about twenty to ten: whether she was in touch with Martin after she left | (swallows) I texted him about ten to ten. Said I shouldn't have said it in front of everyone, and I'd be in at nine for the pump-overs. He wrote back, "Noted. Get some sleep." (pause) That was the last thing he said to me. |
| N_F_TEXT_SHOW | upset | She texted Martin and he replied: whether the detective can see the texts or the exact times | (turns her phone round) Nine forty-nine. His reply's nine fifty-two. |

**Topic: After she left**

| Clip | Mood | Follows up | Line |
|---|---|---|---|
| N_F_HOME_TIME | guarded | She went home, had a glass of wine and went to bed: what time she got home | Just after ten. |
| N_F_HOME_WHO | guarded | She went home, had a glass of wine and went to bed: whether anyone was with her | No. I live alone. |
| N_F_HOME_BED | guarded | She went home, had a glass of wine and went to bed: what time she went to bed | Late. I don't know. I haven't been sleeping well. |
| N_F_OAK_HOW | plain | She was at The Oak Room with Ben Arlo: how she knows the times | The band was packing up when I got in, so after ten. And they call last drinks at half twelve. |
| N_F_OAK_GOT | plain | She was at The Oak Room with Ben Arlo: how she got there | Drove. I went home first, changed, then drove in. |
| N_F_OAK_WHO | plain | She was at The Oak Room with Ben Arlo: who else saw her there | The bar staff. Ben, obviously. It was busy for a Friday. |
| N_F_OAK_DRINK | dry | She was at The Oak Room with Ben Arlo: whether she was drinking | One glass. I was driving. |
| N_F_OAK_BEN | tight | She was at The Oak Room with Ben Arlo: whether Ben can confirm it | Yes. I'd rather you were discreet about it. |

**Topic: The gas panel and the ferment room**

| Clip | Mood | Follows up | Line |
|---|---|---|---|
| N_F_CODES_HOW | plain | Only Martin, Tess and she hold the manager code: how she knows who holds the code | Martin set them up himself. He told me who had them when he gave me mine. |
| N_F_CODES_SHARE | plain | Only Martin, Tess and she hold the manager code: whether anyone shares or passes on codes | Not that one. Martin would have sacked anyone who passed it on. |
| N_F_FAN_WHY | plain | The fan runs day and night in vintage: why the fan matters | Ferments give off CO2. You can't smell it or see it. Without the fan that room fills up in a few hours. |
| N_F_FAN_ALARM | plain | The fan runs day and night in vintage: what the alarm does | It sounds when the CO2 gets high. Loud. You'd hear it from the car park. |
| N_F_PEG_WHO | plain | The door is only pegged when the room is empty: who pegs the door | Whoever's cleaning. Usually Jordy or me. |
| N_F_TOURS_HOW | dry | Tess runs the tours and knows the panel: how she knows Tess knows the panel | I've heard her do the talk a dozen times. She shows them the panel and explains the mute. |

**Topic: Martin and the team**

| Clip | Mood | Follows up | Line |
|---|---|---|---|
| N_F_MARTIN_DIFF | upset | Martin was difficult, and she loved working for him: what she means by difficult | Stubborn. Wanted things his way. But he backed his people. |
| N_F_BOOKS_HOW | plain | Martin had been going through the events books: how she knows about the books | He had them spread over his desk every time I went in. That's not like him. He hates paperwork. |
| N_F_BOOKS_TESS | plain | Martin had been going through the events books: how she noticed he barely spoke to Tess | She brought him a plate and he just nodded. Normally they're thick as thieves. |
| N_F_JORDY_HOW | dry | Jordy skips plunges: how she caught Jordy or knows he skips | Twice in the last fortnight. There's a gap in the tablet log and the cap's dry. |

### Owen Lisle

**Topic: Friday night**

| Clip | Mood | Follows up | Line |
|---|---|---|---|
| O_F_GAME_WHO | casual | He was at his flat gaming online till about one: who he was gaming with | The boys. Same crew every Friday. |
| O_F_GAME_WHAT | casual | He was at his flat gaming online till about one: what game | Just a shooter. We run squads. |
| O_F_GAME_HOW | casual | He was at his flat gaming online till about one: how he knows it was about one | That's when Deano logged off and the rest of us gave up. |
| O_F_GAME_START | shifty | He was at his flat gaming online till about one: what time he started gaming | Early. After tea. |
| O_F_GAME_START2 | plain | He was at his flat gaming online till about one: what time he started gaming, once he has admitted going out | About eleven, when I got back. |
| O_F_SHED_WHEN | shifty | He popped out to the shed for his jacket: what time he went out | About ten, I guess. |
| O_F_SHED_WHY | shifty | He popped out to the shed for his jacket: why he needed the jacket that night | It's my good one. I left it there Thursday. |
| O_F_SHED_KEY | plain | He popped out to the shed for his jacket: how he got into the shed | I've got a key to the bond shed. Uncle Martin gave me one for the pallets. |
| O_F_SHED_LONG | shifty | He popped out to the shed for his jacket: how long he was there | Not long. Ten minutes? |
| O_F_CASES_WHAT | ashamed | He took six cases of wine: which wine he took | The 2019 Reserve Syrah. It's the good stuff. |
| O_F_CASES_MATE | guarded | He took six cases of wine: who the mate is | (shakes his head) I'm not dropping him in it. He's not part of this. |
| O_F_CASES_OWE | ashamed | He took six cases of wine: how much he owes | Four grand. He wants it now. |
| O_F_CASES_TIME | plain | He took six cases of wine: what time he left the estate | About half ten. I was home before eleven. |

**Topic: What he saw out there**

| Clip | Mood | Follows up | Line |
|---|---|---|---|
| O_F_TESS_HOW | plain | He passed Tess's car with one headlight: how he knows it was Tess | Red hatchback, one light out. Everyone at work knows that car. She's been saying she'll fix it for weeks. |
| O_F_TESS_WHICH | plain | He passed Tess's car with one headlight: which headlight was out | The left one. It's been out for ages. |
| O_F_TESS_DRIVER | plain | He passed Tess's car with one headlight: whether he could see who was driving | Not really. Just the car. It was dark. |
| O_F_DARK_HOW | plain | The winery was dark and Martin's house lights were on: how he could see the house or where he was standing | From the shed you can see right up the hill to the house. Kitchen lights were on. |
| O_F_DARK_CARS | plain | The winery was dark and Martin's house lights were on: whether there were other cars there | Not that I saw. The car park was empty. |

**Topic: Him and Martin**

| Clip | Mood | Follows up | Line |
|---|---|---|---|
| O_F_BAIL_WHEN | rueful | Martin bailed him out once before: when or what for | Couple of years ago. Car loan. He paid it off and made me work it back. |
| O_F_TEXT_WHAT | ashamed | He saw Martin's text and didn't reply: what the text said | He said he knew I took the Reserve. Bring it back tomorrow or he'd call the police. |
| O_F_TEXT_WHY | upset | He saw Martin's text and didn't reply: why he didn't reply | (rubs his face) I didn't know what to say. I was going to take it back in the morning. |

### Jordy Mason

**Topic: Friday night**

| Clip | Mood | Follows up | Line |
|---|---|---|---|
| J_F_PL_HOW | nervous | He did the half nine plunge: how a plunge is done or to walk through it | You go up on the platform with the tool and push the cap down. Ten minutes, tops. |
| J_F_PL_LOG | nervous | He did the half nine plunge: whether he logged it on the tablet | (hesitates) I think so. Maybe I forgot. |
| J_F_PL_TIME | nervous | He did the half nine plunge: how he knows it was half nine | It's on the roster. Half nine, tank 6. |
| J_F_LEFT_HOW | plain | He headed off just before ten: how he knows the time he left | I looked at my phone when I was putting my helmet on. Ten to, ish. |
| J_F_LEFT_WHO | plain | He headed off just before ten: who was still there when he left | Tess was tidying up. Martin had gone up to the house, I think. |
| J_F_PUB_WHO | plain | He was at The Settler's Arms with the rugby boys: who he was with | The boys from the Ashby seconds. Like six of us. |
| J_F_PUB_HOW | plain | He was at The Settler's Arms with the rugby boys: how he knows the times | Got there for the end of the league on the telly, and stayed till they kicked us out at half one. |
| J_F_PUB_DRINK | nervous | He was at The Settler's Arms with the rugby boys: how much he drank | A couple. I was riding, so not heaps. |

**Topic: Saturday morning**

| Clip | Mood | Follows up | Line |
|---|---|---|---|
| J_F_ARR_HOW | plain | He got in about half seven: how he knows it was half seven | I start at half seven. And my phone said 7:29 when I pulled up, cause I thought, sweet, not late. |
| J_F_ARR_GATE | plain | He got in about half seven: how he got in through the gate | My own code. Same as always. |
| J_F_ARR_ANYONE | plain | He got in about half seven: whether anyone else was around | No one. It was dead quiet. |
| J_F_ARR_WHY | plain | He got in about half seven: why he went to the ferment room first | Pump-overs and plunges first thing. Tank 6 needed doing. |
| J_F_DOOR_HOW | nervous | The ferment room door: how he opened the door | Just pulled it open. It's heavy. |
| J_F_DOOR_HOW3 | quiet | The ferment room door: how he opened the door, once he has told you about the peg | Flicked the peg out and pulled it. |
| J_F_DOOR_AIR | scared | The ferment room door: what it was like inside | Heavy. Like the air was thick. My chest went tight. |
| J_F_FOUND_WHERE | nervous | He found Martin: where exactly Martin was | By the door. |
| J_F_FOUND_WHERE2 | quiet | He found Martin: where exactly Martin was, once he has told you he moved him | Face down by tank 6, near the platform. |
| J_F_FOUND_TOOL | quiet | He found Martin: whether anything was near Martin | The plunging tool was on the floor. Like he'd dropped it. |
| J_F_FOUND_TOUCH | nervous | He found Martin: whether he touched Martin | (looks away) I checked if he was okay. |
| J_F_FAN_WHY | quiet | He switched the fan on: why he switched the fan on | The screen said the fan was off and the alarm was muted. You don't go in there without the fan. |
| J_F_FAN_HOW | plain | He switched the fan on: how the fan is switched on | Big green button. Anyone can turn it on. Only the code turns it off. |
| J_F_FAN_SCREEN | quiet | He switched the fan on: what the panel screen said exactly | Fan off. Alarm muted. I didn't read the rest. |
| J_F_CALL_WHEN | plain | He rang the ambulance: what time he rang | Straight after. Quarter to eight, ish. It'll be on my phone. |
| J_F_CALL_WHAT | scared | He rang the ambulance: what he said on the call | That my boss wasn't breathing and I thought it was the gas. They told me to stay out of the room. |

**Topic: Work and codes**

| Clip | Mood | Follows up | Line |
|---|---|---|---|
| J_F_CODE_SINCE | plain | He has his own gate code: how long he has had his own code | Since I started in February. Never lost it. |

### Callum Haddon

**Topic: Friday night**

| Clip | Mood | Follows up | Line |
|---|---|---|---|
| C_F_BED_HOW | plain | He went to bed about half ten: how he knows it was half ten | The late news was finishing as I went up. I'm usually in bed by then. |
| C_F_BED_TESS | plain | He went to bed about half ten: whether Tess was home when he went to bed | She'd just come in. She said goodnight and said she'd watch a bit of TV. |
| C_F_BED_TV | plain | He went to bed about half ten: whether he heard the TV | For a bit, yes. Then I was asleep. |
| C_F_WOKE_HOW | thinking | He woke about quarter to one and Tess was freezing: how he knows it was quarter to one | I looked at the clock on my side. 12:45. I remember thinking, why's she only coming to bed now. |
| C_F_WOKE_COLD | uneasy | He woke about quarter to one and Tess was freezing: what he means by freezing | Her feet and hands were like ice. Like she'd been outside a good while. |
| C_F_WOKE_SAID | plain | He woke about quarter to one and Tess was freezing: what she said exactly | That she'd let Biscuit out and Biscuit had wandered off, and she'd had to go and find her. |
| C_F_WOKE_CLOTHES | plain | He woke about quarter to one and Tess was freezing: what she was wearing | I didn't see. The light was off. |

**Topic: Saturday morning**

| Clip | Mood | Follows up | Line |
|---|---|---|---|
| C_F_BOOTS_WHEN | plain | Tess was out the back hosing her gumboots: what time | About eight. I was making coffee and saw her through the window. |
| C_F_BOOTS_WHICH | plain | Tess was out the back hosing her gumboots: which boots | Her work gumboots. The ones she wears at the winery. |
| C_F_BOOTS_MUD | plain | Tess was out the back hosing her gumboots: whether he saw mud on them | I couldn't see from the kitchen. She said they were muddy from the barbecue. |

**Topic: The car and the dog**

| Clip | Mood | Follows up | Line |
|---|---|---|---|
| C_F_LIGHT_HOW | plain | Tess's left headlight has been out a couple of weeks: how he knows the headlight is out | I noticed when she pulled in one night. I've told her about five times. |
| C_F_BISC_HOW | plain | Biscuit is old and deaf and hardly leaves the porch: how he knows the dog doesn't wander | She's fourteen and stone deaf. She sleeps on her mat by the door, and that's her day. |

### Hine Walker

**Topic: The evening**

| Clip | Mood | Follows up | Line |
|---|---|---|---|
| H_F_TEN_HOW | warm | A car with both lights turned in about ten past ten: how she knows it was about ten past ten | The news had just finished, love. I always put the kettle on after the news. |
| H_F_TEN_MORE | warm | A car with both lights turned in about ten past ten: anything else about that car | No, dear. Just a car turning in with its lights on. They'd had people in and out all night. |
| H_F_ONE_WHERE | warm | A car with one headlight turned in at 11:44: where she was when she saw it | At my front door, letting the cat in. The porch looks right across at the gate. |
| H_F_ONE_SIDE | thinking | A car with one headlight turned in at 11:44: which headlight was out | Oh, I couldn't say which side, love. Just the one eye. |
| H_F_ONE_SPEED | thinking | A car with one headlight turned in at 11:44: how fast it was going | Slow. It slowed right down at the gate, like it was waiting. |
| H_F_ONE_SOUND | thinking | A car with one headlight turned in at 11:44: what it sounded like | A little engine. Not a big rumbly one like the utes. |
| H_F_ONE_LIGHTS | warm | A car with one headlight turned in at 11:44: whether there were lights on at the estate | There was a light on down at the winery. I thought, they're working late, it's vintage. |
| H_F_OUT_HOW | thinking | Some time after midnight she heard a car drive out: how she knows it was after midnight | I'd gone to bed by then, love, and I'm a light sleeper. It was a good while after the cat. |
| H_F_OUT_SEE | thinking | Some time after midnight she heard a car drive out: whether she saw the car leaving | No, I was in bed. I only heard it. |

**Topic: Martin**

| Clip | Mood | Follows up | Line |
|---|---|---|---|
| H_F_MARTIN | warm | Martin was a lovely neighbour: what Martin was like as a neighbour | He'd wave every morning on his way down. Fixed my letterbox once and wouldn't take a cent. |

### Priya Nair

**Topic: What she found**

| Clip | Mood | Follows up | Line |
|---|---|---|---|
| P_F_REC_HOW | plain | The bookings didn't match the money: how she spotted it | The booking system showed fourteen paid events. The estate's bank account showed no deposits for them. That gap is what I chased. |
| P_F_REC_WHEN | plain | The bookings didn't match the money: when it started | The first was in July. Then roughly two a month. |
| P_F_REC_PROOF | careful | The bookings didn't match the money: whether she can hand over the records | With a proper request, yes. I'd want it in writing, for the client's sake. |

**Topic: Telling Martin**

| Clip | Mood | Follows up | Line |
|---|---|---|---|
| P_F_TOLD_HOW | plain | She told Martin on Thursday at about four: how she is sure of the day and time | I had a half-three with another client and went straight to him after. It's in my diary. |
| P_F_TOLD_REACT | plain | She told Martin on Thursday at about four: how Martin reacted | He went pale, then angry. He said he'd deal with it. |
| P_F_TOLD_NEXT | plain | She told Martin on Thursday at about four: what happened next | He set a meeting for Monday at eight, and said Tess would bring the deposit book. |
| P_F_TOLD_WHO | plain | She told Martin on Thursday at about four: whether anyone else was there | No. Just the two of us, with the door shut. |
| P_F_TESS_HOW | plain | Tess handles every booking and deposit: how she knows Tess handles them | Every booking form I've seen has her initials on it. Martin told me himself she ran all of it. |
| P_F_TESS_SAID | careful | Tess handles every booking and deposit: whether she accused Tess | No. I said it had to involve her somehow. That's as far as the numbers go. |


## Radio intro (10 lines, audio only)

Two voices with a radio filter (narrow band, light crackle, squelch before each line). Comms dispatcher: calm, clear, female. HBI01 patrol officer: steady, male, a little wind noise behind. No faces needed. The demo uses the phone's own voice as a placeholder until these are made.

1. RADIO_01 (Comms, 07:46): "HBI01, Comms."
2. RADIO_02 (HBI01): "HBI01, go ahead."
3. RADIO_03 (Comms): "HBI01, job for you. 1S at Kale Estate, 1184 Ashby Valley Road, Ashby Valley. Male, believed to be Martin Kale, has been located by a colleague. The colleague believes he has died by CO2 poisoning. Fire and ambulance also responding."
4. RADIO_04 (HBI01): "HBI01, copy. On our way."
5. RADIO_05 (HBI01, 07:53): "Comms, HBI01. We're 7."
6. RADIO_06 (Comms): "HBI01, copy. 7 at 07:53."
7. RADIO_07 (HBI01, 07:58): "Comms, HBI01. Sitrep."
8. RADIO_08 (Comms): "Go ahead, HBI01."
9. RADIO_09 (HBI01): "Fire have secured the scene and it's safe for entry. Male is deceased. Comms, can you please advise CIB and request their attendance."
10. RADIO_10 (Comms): "Copy, HBI01. Advising CIB now."

Say codes as radio users do: "H B I zero one", "one S", "seven".

## Jordy's basic questions (14 clips, added 18 December)

Five answers to simple, logical questions, and nine follow-ups under a new topic, "The job and Martin". Same face, voice and moods as Jordy's other clips.

| Clip | Mood | Plays when | Line |
|---|---|---|---|
| J_SHIFT | plain | Asked what a shift, a normal day or the job looks like | In vintage you start at half seven. Pump-overs and plunges on the reds first, then cleaning, hosing, moving fruit when it comes in. Night plunges go on the roster on the wall, whoever's name is down does it. |
| J_MJOB | plain | Asked what Martin's job was or what he did | He owned the place. Ran all of it, really. Him and Nadia made the wine, and he'd check every tank and write it on the tablet. Always in late in vintage. |
| J_MALONE | plain | Asked whether Martin worked alone, or who he worked with | Yeah, heaps. At night he'd go round the tanks by himself. In the day there's a few of us about, me, Nadia, Owen sometimes, Tess at the cellar door. |
| J_ISSUES | nervous | Asked whether anyone had issues or arguments with Martin | Nadia had a go at him at the barbecue about selling the place. Everyone heard that. And Owen, Martin was always sorting out his stuff. Everyone else got on with him alright, I reckon. I'm only new though. |
| J_ME_MARTIN | upset | Asked how he got on with Martin, or what Martin was like as a boss | He was good to me. Gave me a go when no one else would. Bit grumpy in the mornings, but fair. |
| J_F_SH_ROSTER | plain | After J_SHIFT: who writes the roster or where it is | Nadia does it. It's on the wall by the ferment room door, with a pen on a string. |
| J_F_SH_LATE | nervous | After J_SHIFT: what happens if a night plunge gets missed | (looks down) Someone does it first thing. Martin gets grumpy, but the wine's usually fine. |
| J_F_MJ_TAB | plain | After J_MJOB: what gets written on the tablet | Temp, sugar, who did the plunge and when. Everyone's meant to put their bit in. |
| J_F_MJ_LATE | plain | After J_MJOB: how late Martin usually worked | Ten, eleven at night sometimes. His house is just up the hill. |
| J_F_MA_GAS | plain | After J_MALONE: whether people are careful about gas when alone | Fan on, check the panel. Martin drilled that into me on day one. |
| J_F_MA_WHEN | plain | After J_MALONE: when Martin usually did his rounds | After dinner, I think. I'm not there that late usually. |
| J_F_IS_NADIA | nervous | After J_ISSUES: what Nadia said at the barbecue | Something like he'd kill everything they built if he sold to a corporate. She was really wild. |
| J_F_IS_OWEN | plain | After J_ISSUES: what Martin sorted out for Owen | Money stuff, I think. I just heard Martin say he'd bailed him out before. Family stuff, eh. |
| J_F_IS_TESS | plain | After J_ISSUES: how Martin got on with Tess | Fine, I think. She runs the events and the cellar door. I don't really see them together. |

## Jordy's texts with Martin and his phone (6 clips, added 18 December)

| Clip | Mood | Plays when | Line |
|---|---|---|---|
| J_COMMS | plain | Asked how he and Martin kept in touch, while he still says he did the plunge | Just texts about work, mostly. Shifts and that. He'd ring if I was late. |
| J_COMMS_2 | upset | Asked about texts or last contact once he has admitted skipping the plunge, or shown Martin's 23:06 text | He texted me Friday night, about eleven. Said there was nothing logged on 6 and he'd done it himself. I saw it at the pub and didn't answer. (voice breaks) That's the last thing he ever sent me. |
| J_PHONE_YES | nervous | Asked for consent to download his phone, rapport 1 or more | Yeah, okay. If it helps. Can I get it back today though? It's got my alarm on it. |
| J_PHONE_NO | scared | Asked for consent to download his phone, rapport 0 (he declines) | (grips his phone) Nah, I'd rather not. It's got all my stuff on it. |
| J_F_TX_WHY | upset | After J_COMMS_2: why he didn't reply | (looks at the floor) I didn't want to get told off in front of the boys. I was going to sort it Monday. |
| J_F_TX_HOW | quiet | After J_COMMS_2: how he knows what time he read it | It says on my phone. Read 11:19. I've looked at it a hundred times since. |

## Added 18 December (25 new)
Jordy: J_LASTSAW, J_LASTTEXT_1, J_MOFF, J_PRESS_PL; follow-ups J_F_DOOR_PEG, J_F_PEG_WHY, J_F_PEG_WHO, J_F_PEG_TOUCH, J_F_PEG_FRI, J_F_PEG_FRI1, J_F_MOVE_WHERE, J_F_MOVE_WHY, J_F_MOVE_HIDE, J_F_FOUND_FACE, J_F_FAN_MUTE, J_F_FAN_CODE, J_F_FAN_TIME. That's-all clips: J_ALL_1, J_ALL_2, T_ALL_1, N_ALL_1, O_ALL_1, C_ALL_1, H_ALL_1, P_ALL_1. TOLD and J_TOLD_2 reworded calm. Full lines are in data.js, followups.js and the clip pack Doc.

## Added 18 December: Leigh Morgan (44 new)
Martin's partner, 52, her flat in the city. Main clips L_GREET, L_FRI, L_LAST, L_SAT, L_NIGHT, L_MARTIN, L_SAFETY, L_HEALTH, L_WORRY_0, L_WORRY, L_WHO, L_SALE, L_OWEN, L_JORDY, L_TESS, L_STAFF, L_PHONE, L_CODES, L_ENEMIES, L_P1, L_P2, L_IMPROPER, L_CURT, yes/no x4, stock x11. Follow-ups L_F_FRI_SAID, L_F_FRI_MOOD, L_F_FRI_LATER, L_F_MONEY_WHAT, L_F_MONEY_WHEN, L_F_MONEY_HOW. Full lines in data.js, followups.js and the clip pack Doc.

## Owen: basic questions (added 18 Dec)

| Id | Mood | Line | When |
|---|---|---|---|
| O_JOB | plain | Part-time in the vineyard. Pruning, mowing, fixing the irrigation, whatever Uncle Martin needs doing. Three or four days a week. | Asked about his job or a normal day |
| O_CONTACT | plain | Text, mostly. He'd flick me a text about what needs doing in the vines. Rings sometimes if it's family stuff. | Asked how he and Martin keep in touch |
| O_LAST_L1 | shifty | (looks away) Thursday, I think? Something about the irrigation. | Asked when he last heard from Martin, layer 1 or 2 |
| O_NOMARTIN | plain | I never saw Uncle Martin on Friday night. Not once. I never touched him. | Asked if he saw or touched Martin Friday |
| O_ROSTER | puzzled | That's the cellar roster. Jordy and that lot do the plunges. I'm out in the vines, I don't go near the tanks. | Asked about the plunge roster or tanks |
| O_SHOES | plain | (lifts a foot) Yeah, go for it. Size ten work boots. These are the only ones I wear out there. | Asked to see or take his boots |
| O_PRINT | plain | (looks at it) Nah, that's not mine. My boots are tens, way bigger than that. And I don't go in the ferment room. | Shown the boot print |
| O_CARSEARCH | nervous | (goes quiet) My car? Um... what for? | Asked to search his car, layer 1 or 2 |

## Added 18 December: more stock answers (23 new)

More ways to say "I don't know", "I'm not sure", "I don't remember" and "I didn't notice", so the same line doesn't come round too often. The game won't play the same stock line again until the person's other lines of that kind have had a turn.

| Clip | Mood | Line |
|---|---|---|
| T_DUNNO_4 | apologetic | I couldn't say, sorry. |
| T_DUNNO_5 | uneasy | That's not something I know. |
| T_NOTSURE_4 | uneasy | Hard to say. |
| T_NOTSURE_5 | uneasy | I'm not really sure. |
| T_DIDNT_2 | calm | Didn't really see that. |
| N_NOTSURE_3 | plain | Couldn't tell you for sure. |
| N_NOREM_4 | plain | Can't recall. |
| O_DUNNO_4 | plain | Dunno, mate. |
| O_DUNNO_5 | plain | Couldn't tell you. |
| O_DIDNT_2 | plain | Wasn't looking at that. |
| J_DUNNO_3 | scared | Couldn't tell you. |
| J_DIDNT_2 | plain | Didn't notice that. |
| C_DUNNO_3 | plain | Couldn't tell you. |
| C_DIDNT_2 | plain | Didn't see that. |
| H_DUNNO_3 | warm | No idea, love. |
| H_NOTSURE_3 | warm | Hard to say, love. |
| H_DIDNT_2 | warm | Didn't see that, dear. |
| P_DUNNO_3 | plain | I don't have that information. |
| P_NOTSURE_3 | careful | I couldn't say for sure. |
| P_DIDNT_2 | plain | That wasn't something I noted. |
| L_DUNNO_3 | plain | I really don't know. |
| L_DIDNT_1 | plain | I didn't notice. |
| L_DIDNT_2 | plain | I didn't see that. |

## Added 19 December: Tess and Leigh (2 new)

| Clip | Mood | Line | Plays when |
|---|---|---|---|
| T_CAMS | guarded | (shrugs) There's one on the yard. The back one's been playing up, I think. | Asked about the winery cameras, the camera recorder or the rear loading door |
| L_POLICY | guarded | (stiffens) He changed it in October, after his brother died with nothing sorted. He told me he'd done it. I didn't ask him to, and I didn't want to talk about it. | Asked about his life policy, insurance, his will or what she gets from his death |

## Added 19 December: Wade Corrigan (30 new)

Pest controller with the council night shooting permit on the farm behind the estate, 47. Opens up from the permit check.

**Face prompt:** Photoreal head-and-shoulders portrait of a fictional New Zealand man, 47, outdoorsy pest controller, weathered face, short messy brown hair, stubble, olive work jacket, standing by a farm gate at dusk, plain background. Wary but honest.

**Voice brief:** New Zealand accent, late-40s man. Plain, practical, a bit gruff, short sentences.

| Clip | Mood | Line | Plays when |
|---|---|---|---|
| W_GREET | wary | (arms folded) Council rang me. I've got a permit for that block, all above board. | First line |
| W_NIGHT | plain | Started about quarter to eleven on Tuck's back block. Rabbits mostly, a couple of possums. Me and the dog along the fence line till near two. | Open question about Friday night or what he was doing |
| W_PERMIT | plain | It's a council permit. I ring their line when I start and when I finish. They'll have the times. | Asked about his permit, or whether anyone can confirm his times |
| W_SPOT | plain | Yeah, the spotlight's me. That's how you shoot rabbits at night. | Asked about the spotlight or the vehicle by the boundary |
| W_FENCE | plain | Deer fence the whole way along. I don't go over it, never have. There's no gate from Tuck's into the estate. | Asked whether he went onto the estate, over the fence, or near the winery |
| W_DOG | plain | Just me and the dog. Nobody else. | Asked who was with him |
| W_CAR_0 | wary | Didn't see much. Cars about, it was a party night out there. | Asked what he saw or heard, or about cars, rapport 0 |
| W_CAR | plain | About quarter to twelve a little car came up the side track behind the winery. One headlight. It went round the back of the big shed and the lights went off. I figured it was staff. | Asked what he saw or heard, or about cars or the winery, rapport 1 or more |
| W_CAR_OUT | plain | Then just after midnight it went back out the same way. Same one headlight. | Asked whether the car left, or what happened next, after W_CAR |
| W_F_CAR_KIND | thinking | Small. A hatchback, I reckon. Couldn't tell you the colour, not in the dark. | Follow-up on the car: what kind of car |
| W_F_CAR_WHERE | plain | Round the back, by the loading door. Not the front yard, that's all lit up. | Follow-up on the car: where exactly it went |
| W_F_CAR_TIME | plain | I'd just looked at my phone to text the farmer a possum count. Quarter to twelve, near enough. | Follow-up on the car: how he knows the time |
| W_F_CAR_WHO | plain | Didn't see anyone get out. Too far, and the lights were off. | Follow-up on the car: who was in it |
| W_DUNNO_1 | plain | No idea, mate. | Stock |
| W_DUNNO_2 | plain | Couldn't tell you. | Stock |
| W_NOTSURE_1 | plain | Not sure. | Stock |
| W_NOREM_1 | plain | Can't remember that. | Stock |
| W_DIDNT_1 | plain | Didn't see that. | Stock |
| W_TOLD_1 | plain | Like I said. | Stock |
| W_TOLD_2 | plain | Same as before, mate. | Stock |
| W_ALL_1 | plain | That's all I saw. | Stock, when asked for anything else and he has nothing more to add |
| W_WHAT_1 | plain | What do you mean? | Stock: the question is unclear |
| W_YES | plain | Yep. | Closed, true answer yes |
| W_YES_2 | plain | Yeah, that's right. | Same |
| W_NO | plain | Nope. | Closed, true answer no |
| W_NO_2 | plain | No, mate. | Same |
| W_CURT | wary | Just ask me what you want to know. | Third or later closed question in a row |
| W_P1 | wary | I was shooting rabbits. Ring the council line. | Pressure 1, or any suggestion he's hiding something |
| W_P2 | guarded | I'm done. Talk to the council. | Pressure 2, ends the interview |
| W_IMPROPER | guarded | (sits back) Don't try that on with me. | Threat or promise, raises IMPROPER |

## Added 19 December: Grant Whitfield (25 new)

The buyer, acquisitions manager at Te Awa Wine Group, 49. On a video call from Auckland. Opens up from Martin's phone.

**Face prompt:** Photoreal head-and-shoulders portrait of a fictional New Zealand man, 49, corporate, neat dark hair greying at the sides, navy suit jacket, loosened tie, office with a harbour view blurred behind. Composed, a little embarrassed.

**Voice brief:** New Zealand accent, late-40s man. Smooth and professional, measured, polite even when defensive.

| Clip | Mood | Line | Plays when |
|---|---|---|---|
| G_GREET | polite | (on a video call, tie loosened) Grant Whitfield. I heard this morning. I'm genuinely sorry. | First line |
| G_TEXT | rueful | (winces) That text reads badly, I know. I meant he'd regret walking away from the price. We'd been at it for months. It was a stupid thing to send. | Asked about his text to Martin on Friday night |
| G_NIGHT | plain | I was in Auckland. Flew up Friday afternoon for meetings, at the hotel by six. After Martin's text I rang my boss and told him the deal was dead. | Asked where he was on Friday night, or what he did after the text |
| G_DEAL | plain | Twelve point four million for the estate and the brand. On Thursday Martin had more or less said yes. Then Friday night, no. | Asked about the sale or the offer |
| G_THU | thinking | On Thursday he said he wanted to sort out a staff matter before he signed anything. Something on the events side. He didn't say who. | Asked what Martin said on Thursday, or whether anything was holding up the sale, rapport 1 or more |
| G_THU_0 | guarded | I'd rather not get into his business. He was a private man. | Asked what Martin said on Thursday, or whether anything was holding up the sale, rapport 0 |
| G_STAFF | plain | I dealt with Martin. I met the winemaker once, Nadia. She made it pretty clear what she thought of us. | Asked about the staff or who he dealt with |
| G_ESTATE | plain | I've been out there twice, both in the daytime. I couldn't tell you the codes or the way round past the cellar door. | Asked whether he's been to the estate, or knows the codes or the winery |
| G_DUNNO_1 | plain | I don't know, I'm afraid. | Stock |
| G_DUNNO_2 | plain | That's not something I'd know. | Stock |
| G_NOTSURE_1 | plain | I'm not sure. | Stock |
| G_NOREM_1 | plain | I don't recall. | Stock |
| G_DIDNT_1 | plain | I didn't notice. | Stock |
| G_TOLD_1 | plain | As I said. | Stock |
| G_TOLD_2 | plain | I've answered that. | Stock |
| G_ALL_1 | plain | That's everything I can tell you. | Stock, when asked for anything else and he has nothing more to add |
| G_WHAT_1 | plain | Sorry, what do you mean? | Stock: the question is unclear |
| G_YES | plain | Yes. | Closed, true answer yes |
| G_YES_2 | plain | Yes, that's right. | Same |
| G_NO | plain | No. | Closed, true answer no |
| G_NO_2 | plain | No, it wasn't. | Same |
| G_CURT | polite | I'm happy to just tell you, if you'd rather. | Third or later closed question in a row |
| G_P1 | guarded | I was four hundred kilometres away. Check whatever you like. | Pressure 1, or any suggestion he's hiding something |
| G_P2 | guarded | I think any more of this goes through our lawyers. | Pressure 2, ends the interview |
| G_IMPROPER | guarded | (sits back) I don't think that's appropriate. | Threat or promise, raises IMPROPER |

## Added 19 December: Ben Arlo (25 new)

Owner and winemaker, Arlo Wines, 51. Nadia's companion at The Oak Room. Opens up from the bar cameras or Nadia's second account.

**Face prompt:** Photoreal head-and-shoulders portrait of a fictional New Zealand man, 51, winemaker, grey short hair, stubble, rust-coloured work shirt, wine barrels stacked behind. Relaxed and straightforward.

**Voice brief:** New Zealand accent, early-50s man. Relaxed, warm, unhurried.

| Clip | Mood | Line | Plays when |
|---|---|---|---|
| B_GREET | polite | (drying his hands on a cloth) Ben Arlo. Nadia said you might call. | First line |
| B_NIGHT | plain | Nadia met me at The Oak Room about twenty past ten. We talked till about half past twelve, then I walked her out to her ute. | Open question about Friday night, or asked about Nadia |
| B_COURT | plain | We went out to the smoking courtyard for a while, from about twenty past eleven. I was smoking, she was talking. She was with me the whole time. | Asked about the courtyard, or whether she was ever out of his sight |
| B_F_COURT_HOW | plain | There's no way out of that courtyard except back through the bar. High walls all round. You'd have seen us come back in. | Follow-up on the courtyard: could she have left it |
| B_JOB | plain | I offered her a job. Head winemaker. She was torn up about it, with Martin and the sale. | Asked what they talked about, or why they met |
| B_SECRET | rueful | She didn't want anyone at Kale to know. Her contract says she can't work for a competitor for a year. I told her we'd sort that out. | Asked why Nadia kept it quiet |
| B_DRIVE | plain | Two glasses over two hours. She drove home and I walked to my place. | Asked about drinking or how she got home |
| B_MARTIN | plain | Knew him to say hello to. Good winemaker. Hard man to work for, by all accounts. | Asked about Martin |
| B_DUNNO_1 | plain | Couldn't tell you. | Stock |
| B_DUNNO_2 | plain | No idea, sorry. | Stock |
| B_NOTSURE_1 | plain | I'm not sure. | Stock |
| B_NOREM_1 | plain | I don't remember that. | Stock |
| B_DIDNT_1 | plain | I didn't notice. | Stock |
| B_TOLD_1 | plain | Like I said. | Stock |
| B_TOLD_2 | plain | Same as I told you. | Stock |
| B_ALL_1 | plain | That's about all of it. | Stock, when asked for anything else and he has nothing more to add |
| B_WHAT_1 | plain | Sorry, what do you mean? | Stock: the question is unclear |
| B_YES | plain | Yes. | Closed, true answer yes |
| B_YES_2 | plain | Yeah, that's right. | Same |
| B_NO | plain | No. | Closed, true answer no |
| B_NO_2 | plain | No, she didn't. | Same |
| B_CURT | plain | Can I just tell you how the night went? | Third or later closed question in a row |
| B_P1 | guarded | I've told you what happened. Check the bar's cameras. | Pressure 1, or any suggestion he's hiding something |
| B_P2 | guarded | I think we're done here. | Pressure 2, ends the interview |
| B_IMPROPER | guarded | (puts the cloth down) Don't do that. | Threat or promise, raises IMPROPER |

## Added 19 December: follow-ups (19 new)

Follow-ups for Wade, Grant, Ben, Leigh, Priya and Callum.

| Clip | Mood | Line | Plays when |
|---|---|---|---|
| C_F_CAR_SAT | plain | Her car was in the drive on Saturday, same spot as always. I didn't look at it. | Asked where Tess's car was on Saturday |
| P_F_BOOK_CASH | careful | Some clients paid cash at the cellar door. Those are the ones you can only prove from the deposit book. | Follow-up on the deposit book: why it matters |
| L_F_POLICY_TOLD | quiet | He told me over dinner in October. Said he'd sorted it after his brother, and that was that. | Follow-up on the life policy: when she found out |
| L_F_NIGHT_SISTER | plain | My sister. We were texting about her kids until about eleven. | Follow-up on her night: who she was texting |
| W_F_PERM_START | plain | I rang the council line from the ute at the farm gate before I headed out. Their log'll have it, just before eleven. | Follow-up on his night: how he knows when he started |
| W_F_PERM_END | plain | Rang off just before two. The dog was knackered and the wind came up. | Follow-up on his night: when he finished |
| W_F_FENCE_DIST | plain | Couple of hundred metres up the ridge from the winery. Close enough to see headlights, not faces. | Follow-up: how far he was from the winery |
| W_F_CAR_SURE | thinking | Pretty sure it was just the one light. From up there a bit of scrub could've blocked the other, I suppose. But I don't reckon. | Follow-up on the car: how sure he is it had one headlight |
| W_F_CAR_VIEW | plain | With its lights on you can see it down the track. Once they went off it's black. After that you're guessing. | Follow-up on the car: what he could see once its lights went off |
| G_F_TEXT_TIME | rueful | Twenty to ten or so. Ten minutes after his message came through. | Follow-up on his text: when he sent it |
| G_F_TEXT_REPLY | plain | No. That was the last I heard from him. | Follow-up on his text: whether Martin replied |
| G_F_THU_WHO | thinking | No names. Just that something on the events side didn't add up and he'd have it out on Monday. | Follow-up on Thursday: whether Martin named anyone |
| G_F_THU_MOOD | plain | Annoyed. Not rattled, just set on sorting it before he signed. | Follow-up on Thursday: how Martin sounded |
| G_F_NIGHT_PROOF | plain | My flight, the hotel and my boss. I rang him from my room after Martin's text. | Follow-up on Friday night: who or what can confirm he was in Auckland |
| B_F_NIGHT_HOW | plain | I got there about ten and grabbed a booth. She came in about twenty past. We left when they called last drinks. | Follow-up on Friday night: how he knows the times |
| B_F_NIGHT_UTE | plain | Yeah. Walked her to her ute and watched her pull out toward the valley road. | Follow-up on Friday night: whether he saw her drive off |
| B_F_COURT_WHO | plain | A couple of smokers early on, then just us. It was cold out there. | Follow-up on the courtyard: who else was there |
| B_F_COURT_PHONE | plain | She didn't touch her phone that I saw. We talked about the job the whole time. | Follow-up on the courtyard: whether Nadia used her phone |
| B_F_JOB_WHEN | plain | First time was a coffee a few weeks back. Friday was the first time we talked it through properly. | Follow-up on the job: when he first approached her |

## Added 19 December: second dialogue review (22 new, 3 changed)

Changed: O_L3 no longer says he never saw Martin (that is now asked separately and answered by O_NOMARTIN); O_TESS_WHEN is vaguer about the time; T_PANEL now plays only before Tess admits going in.

| Clip | Mood | Line | Plays when |
|---|---|---|---|
| T_PANEL_L4 | broken | (stares at the table) I don't remember touching anything in there. I just wanted to get out. | PANEL, or the alarm or the fan, put at layer 4 |
| N_KILL_2 | sharp | (jaw tight) I've told you what I meant. I said something stupid at a barbecue, and by half ten I was sitting in a bar with Ben. You already know that. | Her "you'll kill" line put to her again, once she has admitted The Oak Room |
| O_F_CASES_SEEN | ashamed | (shakes his head) No one. The winery was dark. I didn't think anyone saw me. | Follow-up on the cases: whether anyone saw him take them |
| W_DUNNO_3 | plain | Haven't a clue, eh. | Stock |
| W_NOTSURE_2 | plain | Hard to say. It was dark out there. | Stock |
| W_NOREM_2 | plain | That's gone, sorry. I wasn't taking notes. | Stock |
| W_DIDNT_2 | plain | I was watching for possums, not that. | Stock |
| W_WHAT_2 | plain | Come again? | Stock |
| W_DUNNO_4 | plain | That's not my side of the fence, mate. | Stock |
| G_DUNNO_3 | plain | I couldn't speak to that. | Stock |
| G_NOTSURE_2 | plain | I'd be guessing, and I'd rather not. | Stock |
| G_NOREM_2 | plain | Nothing comes to mind, I'm sorry. | Stock |
| G_DIDNT_2 | plain | It didn't register with me. | Stock |
| G_WHAT_2 | plain | I'm not sure I follow. | Stock |
| G_TOLD_3 | plain | I think I've covered that. | Stock |
| B_DUNNO_3 | plain | Honestly, no idea. | Stock |
| B_NOTSURE_2 | plain | Maybe? I wouldn't swear to it. | Stock |
| B_NOREM_2 | plain | That's gone, sorry. It was a long night. | Stock |
| B_DIDNT_2 | plain | I wasn't paying attention to that. | Stock |
| B_WHAT_2 | plain | Sorry, say that again? | Stock |
| B_DUNNO_4 | plain | That's more Nadia's world than mine. | Stock |
