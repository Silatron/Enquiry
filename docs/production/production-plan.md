# The Enquiry, Case 1: production plan for voices, talking faces and CCTV

Written 19 December 2026. Nothing has been generated or paid for. Every account and every spend is Steve's.

## The short version

- **Voices:** ElevenLabs, model Eleven v3, one designed New Zealand voice per person. The mood of each line goes in as an audio tag like `[guarded]`, so the acting comes from the voice.
- **Talking faces:** HeyGen photo avatar from the portraits already in the game, driven by the ElevenLabs audio (uploaded audio costs no extra in HeyGen). One long video per person, cut back into clips by our own tool, so the face never changes between clips and HeyGen doesn't round every 5-second clip up to a whole credit.
- **CCTV:** Kling 3.0 image-to-video with a **start frame and an end frame taken from the same fixed still of each camera**, so the yard or road can't drift. Kling draws no text: our tool adds the camera name and a ticking clock afterwards, plus the CCTV look (frame rate drop, grain, black and white at night). This fixes the two things that went wrong with Gemini: the wrong people and vehicles (Kling locks them with reference images it calls Elements) and the made-up timestamp.
- **Pilot first:** Tess's first 12 lines plus two CCTV shots (Martin walking in at 23:01, and the one-headlight hatchback at the service station at 22:12). On free plans it costs nothing; Kling's cheapest plan (US$10) makes the CCTV part quicker.
- **Full run, one-off:** about **US$117 to US$146 (NZ$215 to NZ$270)** for all 697 clips and the 27 site and service station shots. Nothing runs per player: the clips are files the game plays.

## What has to be made

| Item | Count | Size |
|---|---|---|
| Talking clips (11 people) | 697 | 38,168 spoken characters, about 50 minutes of speech, about 62 minutes of video with half a second either side of each line |
| Radio intro (voice only) | 10 lines | Comms dispatcher (woman) and patrol officer (man) |
| Winery camera (CAM-01, plus the CAM-02 "VIDEO LOSS" card) | 9 shots | about 55 seconds |
| Service station camera | 19 shots | about 95 seconds |
| Phase 2: bar cameras | 8 shots | about 45 seconds |
| Phase 2, optional: Leigh's apartment cameras | 3 shots | about 15 seconds |

Per person: Tess 110 clips (8.9 min), Nadia 83 (7.6), Owen 83 (6.2), Jordy 113 (11.9), Callum 50 (4.0), Hine 48 (4.1), Priya 47 (4.3), Leigh 50 (5.8), Wade 41 (3.5), Grant 36 (2.9), Ben 36 (2.9). The full list with the text to send to ElevenLabs is in `clip-list.csv`.

## Tools and prices

Prices checked on 19 December 2026. NZ dollars use NZ$1 = US$0.5398 (Google Finance, 11 December 2026), so US$1 is about NZ$1.85.

### Voices: ElevenLabs

- **Why:** Eleven v3 takes emotion tags such as `[whispers]`, `[sighs]` or a mood word, which suits 30 moods for Tess alone ([ElevenLabs, Audio Tags in v3](https://elevenlabs.io/blog/v3-audiotags)). ElevenLabs has a page on New Zealand accents and its voice library has about 31 New Zealand English voices to audition, including young men like "Kiwi Mikey" and "Nelson Dun" (listing at [json2video](https://json2video.com/ai-voices/languages/english/new-zealand/)). For people the library doesn't fit, such as Hine at 67, Voice Design makes a voice from a written description; the descriptions are in `voices.json`.
- **Price:** Creator plan US$22 a month, US$11 the first month, 275,000 characters on Multilingual v2 or v3 ([ElevenLabs API pricing](https://elevenlabs.io/pricing/api)). A third-party summary gives Creator as 121,000 credits ([eesel](https://eesel.ai/blog/elevenlabs-pricing)); either way the whole case is about 45,000 characters with the mood tags, so one month covers it with room for two takes of every line. The free plan is 10,000 credits and non-commercial, which is fine for the pilot but has to be redone on a paid plan before release.
- **Accent check:** the pilot is the check. If a voice drifts Australian or American, try a library NZ voice instead of a designed one.

### Talking faces: HeyGen (kept, with a newer avatar model)

- **Why:** HeyGen makes a talking video from one photo and lets you upload the audio. Its help page says "Voice, voice speed, 9:16 format, 1080p and uploaded audio add no charge" and that videos are "billed by actual length in seconds, rounded up to a whole credit" ([HeyGen, how to use credits](https://help.heygen.com/en/articles/15126059-how-to-use-credits-on-heygen)). Its newest model, Avatar 6, works from one photo, takes uploaded audio and lets you prompt expressions ([HeyGen Avatar 6](https://www.heygen.com/models/heygen-avatar-6)).
- **Credits per minute** ([HeyGen credit pricing](https://help.heygen.com/en/articles/15125761-heygen-credit-based-pricing-plans-subscriptions-explained)): Avatar IV photo 16, Avatar 6 Turbo 20, Avatar V 48, Avatar 6 Pro 40 (not on Creator).
- **Plans** ([HeyGen pricing](https://www.heygen.com/en-au/pricing)): Free, 3 watermarked videos a month up to 1 minute, Avatar 6 included. Creator US$29 a month, 600 credits, 1080p, videos up to 30 minutes, unused credits roll over one month. Pro from US$49, 1,000 credits, 4K.
- **This case:** about 62 minutes of video. Batched by person that's about 1,000 credits on Avatar IV or 1,250 on Avatar 6 Turbo, plus about 20% for retakes. Uploaded clip by clip it would be about 1,550 on Avatar 6 Turbo, because each short clip rounds up. **Cost: Creator for 2 months (US$58) on Avatar IV, or 3 months (US$87) on Avatar 6 Turbo.** The pilot makes the same Tess lines on both so you can pick by eye.
- **Checked and not picked:** Hedra Character-3 at 6 credits a second for 720p ([Hedra plans](https://www.hedra.com/plans)) would need about 22,000 credits, roughly US$150 or more. D-ID animates any photo but reviews rate its lip sync below HeyGen's ([dev.to review, edited 14 Dec](https://dev.to/techsifted/best-ai-avatar-generators-2026-tested-and-ranked-5en7)).

### CCTV: Kling 3.0

- **Why:** Kling Video 3.0 supports "Start & End Frames-to-Video", Elements built from "2-4 reference images" to "lock specific elements of the frame", clips of 3 to 15 seconds, and a "No Native Audio" mode ([Kling 3.0 user guide](https://kling.ai/quickstart/klingai-video-3-model-user-guide)). Using the same camera still as both ends of each clip pins the background; Elements pin Martin, Jordy and each vehicle.
- **Price** ([eesel Kling pricing guide, edited 29 Nov 2026](https://www.eesel.ai/en/blog/kling-ai-pricing)): Standard US$10 a month, 660 credits; Pro US$37, 3,000 credits; free tier about 66 credits a day that expire daily. Video 3.0 with no audio at 720p is 6 credits a second, so a 5-second shot is 30 credits. 720p is plenty: the tool shrinks it to CCTV size anyway.
- **This case:** 27 site and service station shots, about 150 seconds. At three takes each that's about 2,700 credits, so **Kling Pro for one month (US$37)** covers it, and also covers the bar cameras if takes average two.
- **Gemini:** not used, as you said. The yard still that's already in the game came from your Gemini clip and is a good fixed plate, so it stays as the starting point for CAM-01.

### Totals

| | Pilot | Full run |
|---|---|---|
| ElevenLabs | Free | US$22 (US$11 first month) |
| HeyGen | Free (watermarked) | US$58 to US$87 |
| Kling | Free daily credits, or US$10 | US$37 |
| **Total** | **US$0 to US$10 (up to NZ$19)** | **US$117 to US$146 (about NZ$215 to NZ$270)** |

## Order of work

Steve's steps are marked **(you)**. Everything else I do from the files you send back.

### Pilot

1. **(you)** Open free accounts at ElevenLabs, HeyGen and Kling. Kling Standard (US$10) only if you want the CCTV pilot done in one sitting.
2. **(you) Tess's voice, about 10 minutes.** ElevenLabs > Voices > Create > Voice Design. Paste Tess's description from `voices.json`, generate, play the three previews, save the best as "Tess". Then Text to Speech, model Eleven v3, and make the 12 lines in the pilot table below one at a time, downloading each as its clip id (T_GREET.mp3 and so on). If you'd rather script it, `node tools/voices.js --person tess --first 12` does all 12 from your PC once your key is in `.env` and the voice id is in `voices.json`.
3. **(you)** Send me the 12 mp3s (attach them in this chat). I put them in `public/clips/tess/`, and the game plays them straight away with her photo, before any face work.
4. **(me)** `node tools/heygen-batch.js tess --first 12` joins them into one audio file with a cue sheet.
5. **(you) Tess's face, about 10 minutes.** HeyGen > Avatars > Create avatar > Photo. Upload `public/photos/people/tess.jpg`. Create a video with that avatar, set the script to **Upload audio** and use the joined file. Pick **Avatar 6 Turbo**, portrait or square, no captions, no music, no background change. Paste the motion prompt below. Generate, download the mp4. Then make the same video once more on **Avatar IV** to compare (free plan: that's 2 of your 3 free videos).
6. **(me)** `node tools/split-clips.js` cuts each video into 12 head-and-shoulders clips in `public/clips/tess/`. The game plays them in the interview room in place of the photo.
7. **(you) Two CCTV shots in Kling,** using the prompts under "Pilot shots" below: W07 (Martin walks in at 23:01) and S07 (the one-headlight hatchback at 22:12). Send me the raw mp4s.
8. **(me)** `node tools/cctv-finish.js` adds the camera name, ticking clock and CCTV look, and drops them into the game: W07 plays on the winery camera card, S07 on its frame in the service station review job.
9. **(you)** Play it and decide.

### Full run (after your yes to the spend)

1. Voices for everyone: design the other 10 voices plus the two radio voices; then `node tools/voices.js --all` (about 45,000 characters).
2. Faces in this order, suspects first because they carry the most clips: Tess, Nadia, Owen, Jordy, then Callum, Hine, Priya, Leigh, Wade, Grant, Ben. One HeyGen video per part (each part under 5 minutes, so a bad take means redoing 5 minutes).
3. CCTV: the rest of CAM-01 (W01 to W08), then the service station (S01 to S19). Phase 2 later: bars (B01 to B08), then Leigh's cameras if wanted.
4. Radio: the 10 lines by hand in ElevenLabs, saved as `public/clips/radio/RADIO_01.mp3` to `RADIO_10.mp3`. The game plays them in place of the phone voice.

## File names the game loads

The game now picks these up by itself (added to the repo with this plan): drop a file in, refresh, it plays. A line with no file still uses the phone's or Claude's voice, so you can fill clips in as they're made.

| What | Where | Example |
|---|---|---|
| Talking clip (face and voice) | `public/clips/<person>/<CLIP_ID>.mp4` | `public/clips/tess/T_GREET.mp4` |
| Voice only (before the face is done) | `public/clips/<person>/<CLIP_ID>.mp3` | `public/clips/tess/T_GREET.mp3` |
| Radio intro | `public/clips/radio/RADIO_01.mp3` ... `RADIO_10.mp3` | |
| Winery camera reel (evidence card) | `public/photos/evidence/wcam.mp4` | built by cctv-finish |
| Service station reel (evidence card) | `public/photos/evidence/servo.mp4` | built by cctv-finish |
| One service station frame (review job) | `public/photos/evidence/servo-<day><time>.mp4` | `servo-fri2212.mp4` |
| One bar frame (review job) | `public/photos/evidence/bars-<day><time>.mp4` | `bars-fri2220.mp4` |
| Raw Kling clips (not in the game) | `production/cctv/raw/<SHOT>.mp4` | `S07.mp4`, or `W07a.mp4` + `W07b.mp4` to join |
| HeyGen audio and videos (not in the game) | `production/heygen/<person>-part1.mp3 / .mp4` | |

Person keys: tess, nadia, owen, jordy, callum, hine, priya, leigh, wade, grant, ben. Clip ids are the ones in `clip-list.csv` and the clip pack.

Size: 697 clips at 480x600 come to about 200 MB. That's fine in the repo and on Vercel for testing; for a public release the clips would be better on file storage, which can wait.

## Pilot: Tess's 12 lines

Paste each line as it is, tags included. Words in square brackets are acting directions the v3 voice performs, not words it says.

| Clip | Text for ElevenLabs v3 |
|---|---|
| T_GREET | [shaken] Hi. Sorry, I've barely slept. Can I get you a tea or anything? |
| T_GREET_LAW | [guarded] I've had some advice. I'll listen to what you've got. |
| T_BBQ | [warm] It was a nice night, mostly. The whole team was there. Then about nine Nadia had a go at Martin in front of everyone: "You sell this place to a corporate and you'll kill everything we built." It went pretty quiet after that. Jordy slipped off early, I helped tidy up, and I left about ten past ten. |
| T_AFTER | [evasive] Nothing, really. I drove home, Callum was heading to bed, I went to bed. [pause] Martin was in such a good mood earlier, you know. Before all that. |
| T_MARTIN | [tearful] He was so good to work for. Four years. He trusted me with the whole events side. |
| T_STEER_N | [confiding] You heard what Nadia said to him. |
| T_STEER_O | [confiding] Owen's always short of money. Martin bailed him out before. |
| T_HELPS | [guarded] I wouldn't be surprised. |
| T_L1 | [calm] I left about ten past ten, went home, went to bed. |
| T_L2 | [thrown] That'll be Jordy. He uses my code, he lost his. |
| T_L3 | [quiet] I just wanted to talk to him. I rang, he didn't answer, I sat at the gate for a bit and went home. |
| T_L4 | [broken] [quietly] [long pause] All right. I went in. We argued, he slipped and hit his head. He was swearing at me when I left. He was fine. |

**Voice settings to start from:** Stability "Natural" (the middle setting in v3). If the mood tags come out too theatrical, move toward "Robust"; if every line sounds the same, move toward "Creative".

**HeyGen motion prompt for Tess:** Seated at her kitchen table, tired after a sleepless night. Small natural head movements and blinks, eyes mostly just off camera as if talking to a detective across the table. No hand gestures, no big smiles. Expressions follow the voice: worried, guarded, briefly tearful.

**Quality check for each clip:** lips match the words, no extra words, the mood reads on her face, the background doesn't change, and her face still looks like the photo in the game.

## CCTV shot list

Clock times are what the camera overlay shows. All dates are Friday 27 and Saturday 28 March 2026. Directions on the service station camera (the clean modern NZ forecourt still, camera looking across the road): New Zealand drives on the left, so toward town is left to right in the FAR lane (beside the fence), and toward the estate is right to left in the NEAR lane (beside the forecourt). Every car is a right-hand-drive NZ car and must stay in its own lane for the whole clip. On the red hatchback the dead lamp is its own left (passenger side) headlight: going toward town that side faces away from the camera, so the camera sees the lit right-hand lamp.

### Winery CAM-01 (front yard and roller door) and CAM-02

Night shots on CAM-01 are black and white infrared, like the still already in the game.

| Shot | Clock | Length | Must show | Must match |
|---|---|---|---|---|
| W01 | Fri 16:59:05 | 10 s | Martin's white Kale Estate ute pulls up at the roller door; he gets out and carries a cardboard box inside. Daylight, colour. | Martin, his ute |
| W02 | Fri 17:06:20 | 5 s | He drives the ute out of frame up the drive toward the house. | his ute |
| W03 (optional) | Fri 19:42:10 | 5 s | Barbecue: a dozen people with drinks in the yard at dusk, far away, nobody recognisable. | none |
| ~~W04~~ | ~~Fri 21:39:12~~ | | Dropped 20 Dec: staff park in different spots, so Nadia's ute isn't on the yard camera. Her leaving is on the service station camera at 21:47. | Nadia's ute |
| W05 | Fri 21:54:40 | 4 s | A motorbike, one headlight, rides out down the drive. | Jordy's bike |
| W06 | Fri 22:04:30 | 5 s | A small hatchback reverses from beside the shed and drives out; only one front lamp lit. | Tess's car |
| **W07** | **Fri 23:01:00** | **10 s** | **Martin walks down the drive alone with a torch and a glass of red, unlocks the shed's side door, goes in. Door shuts. Nobody else.** | **Martin** |
| W08 | Sat 07:32:10 | 6 s | A motorbike rides up and stops by the roller door; the young rider in work gear gets off. Grey dawn light. | Jordy, his bike |
| W09 | (CAM-02) | 3 s | "VIDEO LOSS" on blue. Made by the tool, no AI. | none |

Nothing else moves on CAM-01 between 23:01 and 07:32, so there are no clips for that stretch. Tess's arrival at 23:41 and Owen's at 22:10 are on the side track, out of view, so they aren't filmed.

### Service station camera

| Shot | Clock | Direction | Must show | Must match |
|---|---|---|---|---|
| S01 | Fri 16:52:31 | to estate | White double-cab ute with Kale Estate signwriting on the door. Daylight. | Martin's ute |
| S02 | Fri 17:18:02 | to estate | Four ordinary cars in a row. Daylight. | none |
| S03 | Fri 19:15:40 | to town | Milk tanker. Dusk. | tanker |
| S04 | Fri 21:47:18 | to town | Plain white single-cab ute. | Nadia's ute |
| S05 | Fri 22:01:09 | to town | Small blue hatchback, both lamps on. | blue hatch |
| S06 | Fri 22:03:44 | to estate | Older silver sedan. | Owen's car |
| **S07** | **Fri 22:12:26** | **to town** | **Small red hatchback, only one front lamp lit.** | **Tess's car** |
| S08 | Fri 22:38:51 | to town | The silver sedan, sitting low at the back. | Owen's car |
| S09 | Fri 22:51:03 | to estate | Dark 4WD ute, dog box on the deck, roof light bar (off). | Wade's Hilux |
| S10 | Fri 23:02:37 | to town | A motorbike, rider in a dark jacket. | another bike, not Jordy's |
| S11 | Fri 23:12:15 | to estate | Light-coloured car, glare hides the make. | ambiguous car |
| S12 | Fri 23:29:48 | to town | The same light-coloured car back. | ambiguous car |
| **S13** | **Fri 23:34:22** | **to estate** | **The red hatchback, one front lamp lit.** | **Tess's car** |
| **S14** | **Sat 00:15:07** | **to town** | **The red hatchback, one front lamp lit.** | **Tess's car** |
| S15 | Sat 01:20:33 | to estate | Taxi with a roof sign. | taxi |
| S16 | Sat 01:57:12 | to town | The dark 4WD with dog box and light bar. | Wade's Hilux |
| S17 | Sat 06:40:05 | to estate | Milk tanker, before dawn. | tanker |
| S18 | Sat 07:24:41 | to estate | The small blue hatchback, early light. | blue hatch |
| S19 | Sat 07:58:19 | to estate | Police patrol car, blue and yellow checks, lights on. | patrol car |

Times sit 7 minutes from the gate log (for example Tess out of the gate 22:05, past the camera 22:12; back past the camera 23:34, in the gate 23:41).

### Phase 2

Bars: B01 Oak Room 21:58 couple at the bar; B02 Settler's Arms 22:15 Jordy and two friends walk in; B03 Oak Room 22:20 Nadia sits with Ben in a booth; B04 Settler's 23:10 scuffle by the pool table, Jordy stays out of it; B05 Oak Room 23:20 Nadia and Ben out the back door; B06 Oak Room 00:12 Nadia back in, Ben a moment later; B07 Oak Room 00:30 they leave together; B08 Settler's 01:30 Jordy leaves. Elements: Nadia's, Ben's and Jordy's portraits.

Leigh's apartment (optional): garage 18:31 grey Corolla in; lobby 21:14 food delivery at the door; garage Sat 09:02 car out.

The full list, with the times the tool stamps, is in `cctv-shots.json`.

## Reference images to make once (Kling Image or any image tool)

Make these before any video. Each becomes an Element so every shot uses the same person or vehicle. No brand badges, no readable number plates.

1. **CAM-01 night plate.** Start from `plates/cam01-night-plate.png` (the game's yard still with the text removed). Prompt: *Same security camera frame, same angle and lighting, black and white infrared night image. Sharpen it to 1920x1080. Add a plain steel personnel door into the shed's side wall just right of the roller door, closed, with a small light above it. No text, no timestamp, no people, no vehicles.* Keep this as the plate for every night shot.
2. **CAM-01 day plate.** From the night plate: *Same camera, same framing, late afternoon in autumn, low warm sun, full colour, roller door closed, empty yard. No text.*
3. **Martin, full length.** From `public/photos/people/martin.jpg`: *The same man, full length, standing, navy puffer vest over a checked work shirt, dark jeans, brown work boots, holding a small torch. Plain background. Photoreal.* Make a front view and a back three-quarter view. Element "Martin" = his portrait plus these two.
4. **Tess's car.** *A small, older red five-door hatchback, slightly faded paint, no badges. Night, seen from the front three-quarter. Its right headlight (driver's side) is on. Its left headlight (passenger side) is completely dark and dead. No number plate visible.* Make one daylight view and one night view. Check the dark lamp every time; it's the clue.
5. **Martin's ute.** *White double-cab ute, generic, no badges, a simple green vine-leaf logo and the words "Kale Estate" painted on the front door.* (If the words come out garbled, leave them; the CCTV is too low-res to read them.)
6. **Nadia's ute.** *Plain white single-cab work ute, no signwriting, a toolbox on the deck.*
7. **Owen's car.** *Older silver four-door sedan, a bit tired, no badges.*
8. **Wade's Hilux.** *Dark green 4WD single-cab ute, aluminium dog box on the deck, LED light bar on the roof, bull bar, no badges.*
9. **Jordy's motorbike.** *Small road trail motorbike, black and orange, one round headlight.* With Jordy's portrait for W08.
10. **Service station plate.** Text prompt: *Security camera still, high on a pole at the edge of a small rural New Zealand service station at night, looking straight across a two-lane country road. Wide lens. Bottom edge: the end of a lit forecourt and one fuel pump, unbranded. The road runs left to right across the middle of the frame with a white centre line and gravel verges; dark paddocks and a post-and-wire fence beyond, a line of poplars, hills faint against the sky. Orange forecourt light spills onto the near verge. No vehicles, no people, no text, no logos.* Then a day version and a dusk version from it: *same frame, same camera position, afternoon / dusk*.

## Pilot shots, ready to paste

Settings for every CCTV clip in Kling: Video 3.0, 720p, **No Native Audio**, single shot (Multi-Shot off), 16:9.

Negative prompt for every shot: *camera movement, zoom, pan, shake, handheld, cut, edit, text, timestamp, watermark, logo, subtitles, lens flare, extra people, extra vehicles, cinematic grading, slow motion.*

### W07: Martin walks in at 23:01

Made in two parts so the door and yard stay exact.

**W07a**, 5 s. Start frame: the CAM-01 night plate. End frame: make it from the plate in the image tool, *the same frame with Martin (Element) standing at the side door, back to camera, one hand on the handle, a small torch in the other hand and a wine glass*. Element: Martin. Prompt:

> Fixed security camera, completely static. Night, black and white infrared. A man in his late 50s walks down the gravel drive from the back of the frame toward the shed, alone, at an ordinary walking pace, a small torch lit in one hand and a glass of red wine in the other. He stops at the side door and reaches for the handle. Real-time speed. Nothing else moves.

**W07b**, 5 s. Start frame: the end frame of W07a. End frame: the plate with the door shut and a thin line of light under it. Prompt:

> Fixed security camera, completely static. Night, black and white infrared. The man unlocks the side door, opens it, steps inside and the door closes behind him. A thin line of light shows under the door. The yard is empty and still. Real-time speed.

Save as `W07a.mp4` and `W07b.mp4`; the tool joins them.

### S07: the one-headlight hatchback at 22:12

5 s. Element: Tess's car (both views). Start frame: the service station night plate with the car just entering at the right edge (make it in the image tool from the plate and the car Element). End frame: the empty night plate. Prompt:

> Fixed security camera on a pole, completely static. Night on a rural road. A small red hatchback drives from right to left across the frame at about 70 km/h and leaves the frame at the left. Only one of its headlights works: its right headlight is on, its left headlight is dark. Headlight glare blows out the number plate. Orange forecourt light at the bottom of the frame. Real-time speed. No other vehicles.

Check before keeping: only one front lamp lit for the whole clip, the car keeps its shape, nothing else moves. If Kling lights both lamps, try once more with the night car reference as the start frame's car; if it still does, tell me and I'll darken the lamp in the finished clip.

### The other shots

Same pattern. Night vehicle passes: start frame = plate with the vehicle already in its lane on the correct side (left third, far lane, facing right for toward town; right third, near lane, facing left for toward the estate), made as an image edit of the plate so the station never changes, end frame = the empty plate, Element = that vehicle, prompt *Fixed security camera, completely static. [time of day]. A [vehicle] drives from [right to left / left to right] across the frame and leaves the frame. Real-time speed. No other vehicles.* Arrivals on CAM-01 (W01, W08) run the other way: start = empty plate, end = the vehicle parked.

## What the tools do

All in the repo's `tools/` folder. They need Node, and the last three need ffmpeg (I run those in the cloud, so you don't need ffmpeg on your PC).

- `clip-list.js`: every clip with its spoken words and its ElevenLabs v3 text; writes `clip-list.csv`.
- `voices.js`: makes the mp3s with your ElevenLabs key, skipping any that exist. `--dry` shows what it would send and the character count without spending anything.
- `heygen-batch.js`: joins a person's mp3s into parts under 5 minutes, with a cue sheet.
- `split-clips.js`: cuts a HeyGen video back into clips, 4:5 head and shoulders, 480x600.
- `cctv-finish.js`: CCTV look, camera name and ticking clock, per-frame files and the two reels. It's been tried on your Gemini test clip: the clock ticks correctly, and the test shows why raw clips must have no text, because Gemini's own wrong date sits underneath ours.

## Things to check in the case before filming

These came up while listing the shots. None is a mistake in the story, but each is something a careful player could notice on the footage.

1. **CAM-01 is black and white at night,** so it can't show that the hatchback leaving at 22:04 is red. Either the winery camera text says "a small hatchback with one headlight" instead of "a red hatchback", or CAM-01 becomes a colour night camera (then the plate needs remaking in colour). I suggest changing the text; the service station camera still shows the colour.
2. **Jordy's motorbike isn't on the service station camera.** He left at 21:55 for The Settler's Arms in Ashby, so he'd pass the camera about 22:02, but the frames have a blue hatchback at 22:01 and nothing else. Either add "Fri 22:02 motorbike heading toward town", or he takes another road.
3. **The 23:02 motorbike toward town** isn't anyone in the case. That's fine as noise, but a player may take it for Jordy; the frame text could say it's a different bike ("a road bike with a pillion passenger"), or it could go.
4. **Jordy's arrival at 07:32** isn't on the service station camera (07:24 is a blue hatchback). Fine if he lives up the valley; worth one line in his brief.
