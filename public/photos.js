/* The Enquiry: real photos.
   Drop image files into public/photos/scene/ and public/photos/people/ (see the README).
   When a photo exists it is used; when it doesn't, the game keeps its drawn art.
   This file runs after scene.js and before app.js, and changes none of the game's own files. */
(() => {
  const F = window.PHOTO_FILES || { scene: {}, people: {} };
  const scene = F.scene || {}, people = F.people || {};

  // Scene panoramas: the game already shows place.img when it is set.
  const A = window.SCENEART;
  if (A && A.places) for (const p of A.places) if (scene[p.id]) p.img = scene[p.id];
  // Close-up photos for single things, named <spot id>-close (for example body-close.jpg).
  if (A) { A.close = A.close || {}; for (const k in scene) { const m = k.match(/^(.+)-close$/); if (m) A.close[m[1]] = scene[k]; } }

  // Faces in the interview room: swap the drawn face for the photo, keeping id="face"
  // so the game's talking glow still works.
  const C = window.CASE, nameToKey = {};
  if (C && C.PEOPLE) for (const k in C.PEOPLE) nameToKey[C.PEOPLE[k].n] = k;
  const style = document.createElement("style");
  style.textContent = "img.face.photo{object-fit:cover;aspect-ratio:200/220;background:#222;transition:box-shadow .2s}img.face.photo.talking{box-shadow:0 0 0 4px rgba(255,255,255,.55),0 6px 24px rgba(0,0,0,.25)}";
  document.head.appendChild(style);

  function swap(box) {
    const svg = box.querySelector("svg#face");
    if (!svg) return;
    const name = (svg.getAttribute("aria-label") || "").replace(/, placeholder face$/, "");
    const key = nameToKey[name];
    const src = key && people[key];
    if (!src) return;
    const img = document.createElement("img");
    img.className = "face photo" + (svg.classList.contains("talking") ? " talking" : "");
    img.id = "face"; img.alt = name; img.src = src;
    // A talking-face video may already be playing in its place: keep the photo hidden until it ends.
    if (svg.style.display === "none" || box.querySelector("video.clip")) img.style.display = "none";
    img.onerror = () => { if (img.parentNode) img.replaceWith(svg); }; // fall back to the drawing
    svg.replaceWith(img);
  }
  function watch() {
    const box = document.getElementById("faceBox");
    if (!box || !Object.keys(people).length) return;
    new MutationObserver(() => swap(box)).observe(box, { childList: true });
    swap(box);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", watch); else watch();
})();
