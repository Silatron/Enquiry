/* The Enquiry: opening sequence.
   A short scrolling text that frames the case and how the game plays, then fades into the distance.
   Quiet original music is made here in code (no audio files, nothing to pay for). Always skippable.
   window.Opening.play(onDone) shows it; onDone runs when it ends or is skipped. */
(function () {
  const TEXT = {
    title: "THE ENQUIRY",
    sub: "Case 1: The Last Pour",
    paras: [
      "It is harvest season in the Ashby Valley. Early on a cold Saturday morning, the owner of a family winery is found dead in his own ferment room.",
      "The first call says it looks like an accident. Whether that holds is now down to you.",
      "You are the detective on call. Nobody will tell you where to look, who to speak to or what to ask. Every lead is one you find yourself.",
      "People will talk to you. Good questions get good answers. Careless ones get less, or nothing at all.",
      "When you think you know what happened, put your case file to your supervisor. If it holds up, it goes to the prosecutor, and someone is charged. Get it wrong, and his death may go unpunished."
    ]
  };
  const CRAWL_SECONDS = 62;

  const css = `
.op{position:fixed;inset:0;z-index:80;background:#05060a;color:#e9e1cf;overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;font-family:Manrope,system-ui,sans-serif;transition:opacity 1.4s ease}
.op.out{opacity:0}
.op-stars{position:absolute;left:0;top:0;width:1px;height:1px;pointer-events:none}
.op-bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity 2.5s ease;pointer-events:none}
.op-bg.on{opacity:.75}
.op-cold{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;background:#000;z-index:2;opacity:1;transition:opacity .8s ease}
.op-cold.out{opacity:0}
.op-shade{position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 50% 60%,rgba(5,6,10,.15),rgba(5,6,10,.7) 75%),linear-gradient(rgba(5,6,10,.55),rgba(5,6,10,.1) 45%,rgba(5,6,10,.5))}
.op-start{position:relative;text-align:center;padding:24px;max-width:520px;transition:opacity 1.2s ease}
.op-start .op-pre{color:#9cc3d5;font-size:15px;letter-spacing:.04em;margin:0 0 28px;opacity:.9}
.op-start h1{font-size:clamp(30px,8vw,54px);letter-spacing:.32em;margin:0 0 6px;font-weight:800;color:#d9b36a}
.op-start p.op-sub{margin:0 0 34px;color:#cbbf9f;letter-spacing:.08em}
.op-begin{font:inherit;font-size:17px;padding:12px 28px;border-radius:999px;border:1px solid #d9b36a;background:transparent;color:#f3e6c4;cursor:pointer;min-height:48px}
.op-begin:focus-visible,.op-skip:focus-visible{outline:2px solid #9cc3d5;outline-offset:3px}
.op-skip{position:absolute;right:calc(14px + env(safe-area-inset-right));bottom:calc(14px + env(safe-area-inset-bottom));z-index:3;font:inherit;font-size:15px;padding:10px 18px;border-radius:999px;border:1px solid rgba(233,225,207,.35);background:rgba(5,6,10,.6);color:#e9e1cf;cursor:pointer;min-height:44px}
.op-stage{position:absolute;inset:0;perspective:360px;perspective-origin:50% 20%;display:none}
.op-stage.on{display:block}
.op-crawl{position:absolute;left:50%;width:min(86vw,560px);top:100%;transform-origin:50% 100%;transform:translateX(-50%) rotateX(24deg);text-align:center;color:#e9d9a8;font-size:clamp(19px,5vw,27px);line-height:1.55;font-weight:600}
.op-crawl h2{font-size:1.5em;letter-spacing:.28em;margin:0 0 .15em;color:#d9b36a}
.op-crawl .op-csub{letter-spacing:.1em;margin:0 0 1.6em;color:#cbbf9f;font-weight:500}
.op-crawl p{margin:0 0 1.2em;text-align:justify;hyphens:auto}
.op-stage::after{content:"";position:absolute;left:0;right:0;top:0;height:40%;background:linear-gradient(rgba(5,6,10,.95) 6%,rgba(5,6,10,0));pointer-events:none}
@media (prefers-reduced-motion:no-preference){
 .op-stage.on .op-crawl{animation:opcrawl ${CRAWL_SECONDS}s linear forwards}
 @keyframes opcrawl{from{top:100%}to{top:-260%}}
}
@media (prefers-reduced-motion:reduce){
 .op-stage{perspective:none;overflow-y:auto}
 .op-crawl{position:relative;top:auto;left:auto;transform:none;margin:60px auto 90px;font-size:18px}
 .op-stage::after{display:none}
}`;

  /* ---------- music: a slow, quiet minor pad with a soft low pulse, made in Web Audio ---------- */
  let ac = null, master = null, timer = null, voice = null;
  const NARRATION = "media/opening/narration.mp3", BACKDROP = "media/opening/background.mp4", COLD_OPEN = "media/opening/cold-open.mp4";
  // the narration, when the recorded file is there; the music sits lower under it
  function startNarration() {
    try {
      const a = new Audio(NARRATION); a.preload = "auto"; a.volume = 1;
      a.onplaying = () => { if (ac && master) { const t = ac.currentTime; master.gain.cancelScheduledValues(t); master.gain.setValueAtTime(master.gain.value, t); master.gain.linearRampToValueAtTime(0.055, t + 2); } };
      a.onerror = () => {};
      setTimeout(() => { const p = a.play(); if (p && p.catch) p.catch(() => {}); }, 2200);
      voice = a;
    } catch (e) { voice = null; }
  }
  function stopNarration() { if (voice) { try { voice.pause(); } catch (e) {} voice = null; } }
  function startMusic() {
    try {
      ac = new (window.AudioContext || window.webkitAudioContext)();
      master = ac.createGain(); master.gain.value = 0;
      const lp = ac.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 900; lp.Q.value = 0.3;
      // a short made-up room so the notes hang in the air
      const len = Math.floor(ac.sampleRate * 3.2), ir = ac.createBuffer(2, len, ac.sampleRate);
      for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6); }
      const verb = ac.createConvolver(); verb.buffer = ir;
      const wet = ac.createGain(); wet.gain.value = 0.55;
      lp.connect(master); lp.connect(verb); verb.connect(wet); wet.connect(master); master.connect(ac.destination);
      // faintly heard: fade in over 6 seconds to a low level
      master.gain.linearRampToValueAtTime(0.0001, ac.currentTime + 0.05);
      master.gain.linearRampToValueAtTime(0.09, ac.currentTime + 6);
      const hz = m => 440 * Math.pow(2, (m - 69) / 12);
      // A minor, F major, D minor, E (sus then major): unhurried, a little uneasy
      const CHORDS = [[45, 57, 60, 64], [41, 57, 60, 65], [38, 57, 62, 65], [40, 56, 59, 64]];
      const BAR = 7.5;
      let next = ac.currentTime + 0.1, n = 0;
      const voice = (f, t, dur, type, g) => {
        const o = ac.createOscillator(); o.type = type; o.frequency.value = f; o.detune.value = (Math.random() - 0.5) * 8;
        const v = ac.createGain(); v.gain.value = 0;
        v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(g, t + dur * 0.35); v.gain.linearRampToValueAtTime(0, t + dur);
        o.connect(v); v.connect(lp); o.start(t); o.stop(t + dur + 0.1);
      };
      const schedule = () => {
        while (next < ac.currentTime + 2 * BAR) {
          const ch = CHORDS[n % CHORDS.length];
          voice(hz(ch[0] - 12), next, BAR * 1.1, "sine", 0.32);          // low drone
          for (const m of ch.slice(1)) voice(hz(m), next, BAR * 1.15, "triangle", 0.07);
          // a single high note, now and then, like a distant bell
          if (n % 2 === 1) voice(hz(ch[3] + 12), next + BAR * 0.5, 3.2, "sine", 0.05);
          // soft heartbeat pulse
          for (let b = 0; b < 4; b++) voice(hz(ch[0] - 12), next + b * (BAR / 4), 0.9, "sine", 0.12);
          next += BAR; n++;
        }
      };
      schedule(); timer = setInterval(schedule, 2000);
    } catch (e) { ac = null; }
  }
  function stopMusic(fade) {
    if (!ac) return;
    const a = ac, t = a.currentTime;
    try { master.gain.cancelScheduledValues(t); master.gain.setValueAtTime(master.gain.value, t); master.gain.linearRampToValueAtTime(0, t + (fade || 1.5)); } catch (e) {}
    clearInterval(timer); timer = null;
    setTimeout(() => { try { a.close(); } catch (e) {} }, ((fade || 1.5) + 0.3) * 1000);
    ac = null;
  }

  /* ---------- a few faint stars: one tiny dot repeated by box-shadow ---------- */
  function stars(d) {
    const s = [];
    for (let i = 0; i < 140; i++) s.push((Math.random() * 100).toFixed(2) + "vw " + (Math.random() * 100).toFixed(2) + "vh 0 " + (Math.random() < 0.85 ? 0 : 0.6).toFixed(1) + "px rgba(233,225,207," + (0.15 + Math.random() * 0.5).toFixed(2) + ")");
    d.style.boxShadow = s.join(",");
  }

  let active = null;
  function play(onDone) {
    if (active) return active;
    if (!document.getElementById("op-css")) { const st = document.createElement("style"); st.id = "op-css"; st.textContent = css; document.head.append(st); }
    const root = document.createElement("div"); root.className = "op"; root.setAttribute("role", "dialog"); root.setAttribute("aria-modal", "true"); root.setAttribute("aria-label", "Opening");
    const sky = document.createElement("div"); sky.className = "op-stars"; sky.setAttribute("aria-hidden", "true"); root.append(sky);
    stars(sky);
    // the night vineyard behind the text: muted, looping; if it can't load, the stars stay
    const bg = document.createElement("video"); bg.className = "op-bg"; bg.muted = true; bg.defaultMuted = true; bg.loop = true; bg.playsInline = true; bg.autoplay = true; bg.preload = "auto";
    bg.setAttribute("muted", ""); bg.setAttribute("playsinline", ""); bg.setAttribute("aria-hidden", "true");
    bg.onloadeddata = () => bg.classList.add("on"); bg.onerror = () => bg.remove(); bg.src = BACKDROP;
    try { const p = bg.play && bg.play(); if (p && p.catch) p.catch(() => {}); } catch (e) {}
    const shade = document.createElement("div"); shade.className = "op-shade"; shade.setAttribute("aria-hidden", "true");
    root.append(bg, shade);
    const start = document.createElement("div"); start.className = "op-start";
    start.innerHTML = '<p class="op-pre">Ashby Valley. Saturday, 07:46.</p><h1></h1><p class="op-sub"></p>';
    start.querySelector("h1").textContent = TEXT.title; start.querySelector(".op-sub").textContent = TEXT.sub;
    const begin = document.createElement("button"); begin.type = "button"; begin.className = "op-begin"; begin.textContent = "Begin"; start.append(begin);
    const stage = document.createElement("div"); stage.className = "op-stage";
    const crawl = document.createElement("div"); crawl.className = "op-crawl";
    const h2 = document.createElement("h2"); h2.textContent = TEXT.title; const cs = document.createElement("div"); cs.className = "op-csub"; cs.textContent = TEXT.sub;
    crawl.append(h2, cs); for (const p of TEXT.paras) { const e = document.createElement("p"); e.textContent = p; crawl.append(e); }
    stage.append(crawl);
    const skip = document.createElement("button"); skip.type = "button"; skip.className = "op-skip"; skip.textContent = "Skip";
    root.append(start, stage, skip); document.body.append(root);
    let ended = false, endTimer = null;
    const finish = (fast) => {
      if (ended) return; ended = true; clearTimeout(endTimer); stopMusic(fast ? 0.6 : 2.5); stopNarration();
      root.classList.add("out"); document.removeEventListener("keydown", onKey);
      setTimeout(() => { root.remove(); active = null; if (onDone) onDone(); }, fast ? 450 : 1500);
    };
    const onKey = e => { if (e.key === "Escape") finish(true); };
    document.addEventListener("keydown", onKey);
    skip.onclick = () => finish(true);
    const crawlNow = () => {
      if (ended) return;
      startMusic(); startNarration();
      start.style.opacity = "0";
      setTimeout(() => { start.remove(); stage.classList.add("on"); const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; skip.textContent = reduce ? "Start the case" : "Skip"; if (!reduce) endTimer = setTimeout(() => finish(false), (CRAWL_SECONDS - 4) * 1000); }, 1200);
    };
    // the cold open plays first, with its own sound, when the clip is there; then the scrolling text
    begin.onclick = () => {
      let done = false;
      const v = document.createElement("video"); v.className = "op-cold"; v.playsInline = true; v.setAttribute("playsinline", ""); v.preload = "auto";
      const next = () => { if (done) return; done = true; v.classList.add("out"); setTimeout(() => v.remove(), 900); crawlNow(); };
      v.onended = next; v.onerror = () => { done = true; v.remove(); crawlNow(); };
      v.src = COLD_OPEN; root.insertBefore(v, skip);
      start.style.opacity = "0";
      try { const p = v.play(); if (p && p.catch) p.catch(() => { if (!done) { done = true; v.remove(); crawlNow(); } }); } catch (e) { done = true; v.remove(); crawlNow(); }
      v.onloadeddata = () => { v.dataset.ok = "1"; };
      setTimeout(() => { if (!done && !v.dataset.ok) { done = true; v.remove(); crawlNow(); } }, 4000); // no clip yet: straight to the text
    };
    setTimeout(() => { try { begin.focus(); } catch (e) {} }, 50);
    active = { finish };
    return active;
  }
  window.Opening = { play, get active() { return !!active; }, text: TEXT };
})();
