# The Enquiry

An original AI detective game. This repo holds the playable Case 1 demo, "The Last Pour", as a small web app:

- `public/` is the game itself (plain HTML and JavaScript, no build step).
- `api/sample.js` is a tiny server function. The game sends it each interview question, it asks Claude to pick the right pre-written answer, and it holds your Claude API key so the key is never in the browser or in this repo.
- `public/photos/` is where real scene photos and character faces go. Anything missing keeps the drawn art.

Voice and listening use the phone's own speech, so they cost nothing.

## Run it on your computer

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
git clone https://github.com/Silatron/Enquiry.git
cd Enquiry
npm install
cp .env.example .env      # then open .env and paste your Claude API key
npm start
```

Open http://localhost:3000. The interviews answer once the key is in `.env`. Without a key, everything else in the game still works.

Get an API key from the Claude Console at https://platform.claude.com (Settings, API keys). It's a separate account from your claude.ai login and is billed by use, so it's worth setting a monthly spend limit there.

## Test it on your phone

**Same Wi-Fi, quickest:** run `npm start` on your computer, find the computer's local IP address (for example `192.168.1.20`), and open `http://192.168.1.20:3000` on your phone. The microphone may be blocked on a plain `http` address. Typing still works, and the hosted link below fixes the microphone.

**Hosted link on Vercel (free Hobby plan):**

1. Sign in at https://vercel.com with your GitHub account.
2. Choose **Add New, Project**, and import `Silatron/Enquiry`. Vercel reads `vercel.json`, so leave the build settings as they are.
3. Under **Environment Variables**, add:
   - `ANTHROPIC_API_KEY`: your Claude API key.
   - `ACCESS_CODE`: any word you like. Testers type it once before the interviews work, which stops strangers with the link from spending your key.
4. Choose **Deploy**. You get a link like `https://enquiry-xxxx.vercel.app` to open on your phone.

Every push to `main` updates the link by itself. Branches get their own preview links, so you can test a change before merging it.

## Settings

Set these in `.env` locally, or in Vercel's Environment Variables.

| Name | What it does |
|---|---|
| `ANTHROPIC_API_KEY` | Your Claude API key. Required for the interviews. |
| `ACCESS_CODE` | Code testers must type once. Leave empty for local testing; set it on the hosted site. |
| `ENQUIRY_MODEL` | Which Claude model picks the answers. Default `claude-opus-5-5`. |
| `ENQUIRY_EFFORT` | How hard the model thinks: `low` (default, quickest), `medium` or `high`. |
| `LOG_USAGE` | Set to `1` to print token use for each call in the server log. |

**Cost.** Each interview question makes two calls: a short one that sorts the question (about 1,000 tokens) and one that picks the answer (about 5,000 tokens). On `claude-opus-5-5` that's roughly 3 US cents a question. On `claude-haiku-5-5` it's well under 1 cent, about US$0.05 for a whole case. Try both and keep whichever picks answers well enough.

## Real photos

Drop image files (`.jpg`, `.png`, `.webp`) into these folders, named exactly as below. The game uses a photo when it finds one and keeps the drawing when it doesn't. Refresh the page to see a new photo locally. On Vercel, push the photo and the link updates.

**Faces** go in `public/photos/people/`, cropped to about 10 by 11 (the game's are 500 by 550):

| File name | Person |
|---|---|
| `jordy.jpg` | Jordy Mason |
| `tess.jpg` | Tess Haddon |
| `nadia.jpg` | Nadia Kerr |
| `owen.jpg` | Owen Lisle |
| `callum.jpg` | Callum Haddon |
| `hine.jpg` | Hine Walker |
| `priya.jpg` | Priya Nair |
| `leigh.jpg` | Leigh Morgan |
| `wade.jpg` | Wade Corrigan |
| `grant.jpg` | Grant Whitfield |
| `ben.jpg` | Ben Arlo |
| `martin.jpg` | Martin Kale (shown on the victim card) |

**Detective faces** for the character pick go in `public/photos/detective/`, square (about 200 by 200): `a.jpg` to `d.jpg`, in the order the four detectives are listed.

All eleven people and all four detectives have photos as of 19 December. A still for the winery camera is in `public/photos/evidence/wcam.jpg`; a video saved as `wcam.mp4` there plays on the camera card.

**Scene panoramas** go in `public/photos/scene/`, as wide images of about 3.4 to 1 (for example 2400 by 700):

| File name | Place |
|---|---|
| `ferment.jpg` | Ferment room |
| `corridor.jpg` | Corridor |
| `office.jpg` | Martin's office |
| `grounds.jpg` | Grounds |

The tap spots in each scene are boxes on the 2400 by 700 drawing. With a real photo, the evidence has to sit in the same places, or the boxes in `public/scene.js` (the `r: [x, y, width, height]` values) need moving to match.

## One-file copy with no AI

`npm run single` writes `dist/the-enquiry-case1-offline.html`: the whole game in one HTML file that plays with no server and no API key. It's for handing to other testers (or other AIs) who can't run the server.

In that copy, `public/offline.js` stands in for Claude. It tags questions and picks clips by simple word matching, so every answer is still one of the written clips and the game's own rules still decide what's unlocked. It's much less clever than the real thing: test the case, the rules and the clip lines with it, not how natural the interviews feel. Photos are left out, so the drawn art shows.

## Tests

```bash
npm test
```

This runs every `tests/tNN.js` check against the game in `public/`. `t16.js` is skipped until its saved game, `tests/fixtures/state1.json`, is added.

## Full dialogue script

`docs/case1-full-dialogue.md` lists every line each person can say. After changing lines in `public/data.js` or `public/followups.js`, rebuild it:

```bash
node tools/dialogue-dump.js docs/case1-full-dialogue.md > /tmp/dialogue.md && mv /tmp/dialogue.md docs/case1-full-dialogue.md
```

## Folder layout

```
public/          the game: index.html, app.js, case.js, data.js, followups.js, scene.js
public/claude-shim.js   connects the game to /api/sample instead of claude.ai's built-in Claude
public/photos.js        swaps in real photos where they exist
public/photos/          scene/ and people/ photo folders
api/sample.js    Vercel function that calls Claude
lib/claude.js    the Claude call itself, shared by Vercel and the local server
server.js        local server for npm start
tests/           game checks (npm test)
docs/            clip production pack and the full dialogue script
tools/           photo list builder, dialogue script builder, demo importer, old clip generator
```

`tools/import-demo.js` copies the demo in from another folder while it's still being edited elsewhere (`npm run import-demo -- /path/to/demo`). Once all work happens here, edit `public/` directly.
