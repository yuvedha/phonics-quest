/* =============================================================
   EXTRA LEVELS
   When a child finishes every level for their school year in a subtopic (2+ stars each),
   a grown-up can add harder "extra levels" on the spot (behind the PIN).
   - Generated subtopics (maths, science, geography…): each extra level mixes the hardest part of
     this year with the next school year's questions. Later extra levels reach further into next year
     and have more questions. Year 6 gets the hardest of its own year.
   - Fixed-list subtopics (phonics, reading…): extra levels are the next school year's levels in order,
     then the hardest of this year's levels.
   Progress: p.extra[ch] = how many extra levels were added, p.xdone[ch][k] = stars on extra level k.
   ============================================================= */
const XGEN = {};          // ch -> LEVELS, for generated subtopics (filled in by genChapter)
const XPACK = 5;          // levels added each time a grown-up taps "add"
let XRUN = null;          // the extra level being played: {ch, k, level}

const nextYearId = y => { const i = YEARS.findIndex(x=>x.id===y); return i>=0 && i<YEARS.length-1 ? YEARS[i+1].id : null; };
function nextLevels(p, ch){
  const ny = p && p.year && nextYearId(p.year), t = LEVEL_YEARS[ch];
  if(!ny || !t || CH[ch].daily) return [];
  const mine = yearLevels(p, ch);
  return Array.from({length:CH[ch].max}, (_,i)=>i+1).filter(lv=>(t[lv-1]||"").includes(ny) && !mine.includes(lv));
}
const yearDone = (p, ch) => { const L = yearLevels(p, ch); return !CH[ch].daily && L.length > 0 && L.every(lv=>(p.done[ch][lv]||0) >= 2); };
const xCount = (p, ch) => (p.extra && p.extra[ch]) || 0;
const xStars = (p, ch, k) => (p.xdone && p.xdone[ch] && p.xdone[ch][k]) || 0;
const xOpen = (p, ch, k) => yearDone(p, ch) && k >= 1 && k <= xCount(p, ch) && (k === 1 || xStars(p, ch, k-1) >= 2);
/* the extra level to play next, or 0 if every added extra level has 2+ stars */
function xNext(p, ch){ for(let k=1;k<=xCount(p, ch);k++) if(xStars(p, ch, k) < 2) return xOpen(p, ch, k) ? k : 0; return 0; }

/* the hardest part of this year's trail: its last third (at least 2 levels) */
const hardLevels = (p, ch) => { const L = yearLevels(p, ch); return L.slice(-Math.max(2, Math.ceil(L.length/3))); };
function extraSpec(p, ch, k){
  const LEVELS = XGEN[ch], uniq = gs => { const seen = new Set(); return gs.filter(g=>{ const s = JSON.stringify(g); if(seen.has(s)) return false; seen.add(s); return true; }); };
  const gensOf = lvs => uniq(lvs.flatMap(lv=>(LEVELS[lv-1] && LEVELS[lv-1].gens) || []));
  const nl = nextLevels(p, ch), a = gensOf(hardLevels(p, ch)), b = gensOf(nl.slice(0, Math.min(nl.length, 2 + k*2)));
  const share = b.length ? Math.min(0.85, 0.35 + 0.1*k) : 0, n = Math.min(15, 9 + k);
  const gens = Array.from({length:n}, ()=>{ const from = (Math.random() < share || !a.length) ? b : a; return from[Math.floor(Math.random()*from.length)]; });
  return {name:`Extra level ${k}`, n, gens};
}
function playExtra(ch, k){
  const p = P(); if(!xOpen(p, ch, k)) return MENU[ch]();
  backTo = ()=>MENU[ch]();
  if(XGEN[ch]){ const spec = extraSpec(p, ch, k); XRUN = {ch, k, level:spec}; return RUN[ch](spec); }
  const nl = nextLevels(p, ch), hard = hardLevels(p, ch);
  const lv = nl[k-1] || hard[(k - nl.length - 1) % hard.length];
  XRUN = {ch, k, level:lv}; RUN[ch](lv);
}
/* grown-up adds a pack of extra levels to this subtopic, or to every finished subtopic */
function addExtraLevels(ch, after, pinDone){
  (pinDone ? f=>f() : f=>askPin("Add more levels", f))(()=>{
    const p = P(), done = activeChs(p).filter(c=>yearDone(p, c)), others = done.filter(c=>c!==ch);
    showModal(`<h2>➕ Add harder levels</h2><p style="font-size:18px">${esc(p.name)} finished every ${yearInfo(p.year) ? yearInfo(p.year).name : ""} level in <b>${CH[ch].icon} ${CH[ch].name}</b>.<br>Extra levels mix the hardest questions with ${nextYearId(p.year) ? "next year's" : "more challenging"} questions, and get harder as they go.</p>
      ${lowLevels(p, ch).length ? `<p style="font-size:16px;background:#fff8d6;border-radius:12px;padding:8px">💡 ${lowLevels(p, ch).length} level${lowLevels(p, ch).length>1?"s have":" has"} fewer than ${LOW_STARS} stars. You could ask ${esc(p.name)} to replay ${lowLevels(p, ch).length>1?"those":"it"} first (they're shown on the map).</p>` : ""}
      <div class="row"><button class="ok" id="xOne">Add ${XPACK} levels to ${esc(CH[ch].name)}</button>${others.length ? `<button class="alt" id="xAll">Add ${XPACK} to every finished topic (${done.length})</button>` : ""}<button class="ghost" id="xNo">Cancel</button></div>`, m=>{
        const add = list => { p.extra = p.extra || {}; list.forEach(c=>{ p.extra[c] = xCount(p, c) + XPACK; }); saveDB(); sndWin(); closeModal(); if(after) after(); };
        m.querySelector("#xOne").onclick = ()=>add([ch]);
        const al = m.querySelector("#xAll"); if(al) al.onclick = ()=>add(done);
        m.querySelector("#xNo").onclick = closeModal;
      });
  });
}
/* this year's levels with fewer than 4 of 5 stars, lowest first (worth replaying before adding new levels) */
const LOW_STARS = 4;
const lowLevels = (p, ch) => yearLevels(p, ch).filter(lv=>(p.done[ch][lv]||0) < LOW_STARS).sort((a,b)=>(p.done[ch][a]||0)-(p.done[ch][b]||0) || a-b);
/* the card on the quest map once this year's trail is finished */
function extraCard(p, ch){
  if(!yearDone(p, ch)) return "";
  const n = xCount(p, ch), nx = xNext(p, ch), low = lowLevels(p, ch);
  const lowTiles = low.slice(0, 5).map(lv=>`<button class="xlv low" data-relv="${lv}" aria-label="Level ${levelPos(p, ch, lv)}, ${p.done[ch][lv]||0} stars"><b>Level ${levelPos(p, ch, lv)}</b>${starRow(p.done[ch][lv]||0,11)}</button>`).join("");
  const tiles = Array.from({length:n}, (_,i)=>{ const k = i+1, open = xOpen(p, ch, k), st = xStars(p, ch, k);
    return `<button class="xlv ${k===nx?"cur":""} ${open?"":"locked"}" data-xk="${k}" ${open?"":"disabled"} aria-label="Extra level ${k}${open?"":", locked"}"><b>${open?"⭐":"🔒"} ${k}</b>${open?starRow(st,11):""}</button>`; }).join("");
  const need = !n || !nx, ask = need && !low.length;
  return `<div class="card xcard"><h2>🏆 Quest complete!</h2>
    ${low.length ? `<p style="font-size:19px;margin:4px 0 8px"><b>💪 Get more stars!</b> Play ${low.length > 1 ? "these levels" : "this level"} again and aim for ${LOW_STARS} or 5 stars${need ? " before you ask for new levels" : ""}.</p><div class="xlvs">${lowTiles}</div>${low.length > 5 ? `<p style="font-size:15px;margin:6px 0 0">…and ${low.length-5} more on the map.</p>` : ""}` : ""}
    ${n ? `<p style="font-size:17px;margin:12px 0 8px">⭐ Extra levels: harder questions, a few more each time.</p><div class="xlvs">${tiles}</div>` : ""}
    ${ask ? `<p style="font-size:19px;margin:10px 0 4px"><b>${n ? "You finished all the extra levels! " : "Super stars everywhere! "}Ask a grown-up to add more levels.</b></p>` : ""}
    <div style="margin-top:8px"><button class="${ask?"ok":"small ghost"}" id="xAdd">👩‍👧 Grown-up: add more levels</button></div></div>`;
}
function bindExtraCard(ch){
  $$("[data-xk]").forEach(b=>b.onclick=()=>playExtra(ch, +b.dataset.xk));
  $$("[data-relv]").forEach(b=>b.onclick=()=>{ XRUN = null; backTo = ()=>MENU[ch](); RUN[ch](+b.dataset.relv); });
  const a = $("#xAdd"); if(a) a.onclick = ()=>addExtraLevels(ch, ()=>MENU[ch]());
}
/* finish screen for an extra level */
function extraFinish(ch, k, run, ratio, hi, mid){
  const stars = starsFor(ratio, hi, mid), bonus = 15 + stars*4, p = P();
  addPoints(bonus);
  p.xdone = p.xdone || {}; p.xdone[ch] = p.xdone[ch] || {};
  const before = xNext(p, ch);
  p.xdone[ch][k] = Math.max(stars, xStars(p, ch, k));
  const notes = recordLevelDone(ch, 0, stars, k), nx = xNext(p, ch);
  if(stars >= 2 && nx && nx !== before) notes.push(`🔓 Extra level ${nx} unlocked!`);
  if(!nx && stars >= 2) notes.push("🏆 All extra levels done! Ask a grown-up to add more.");
  if(stars < 2) notes.push(`Try extra level ${k} again to open the next one. You can do it!`);
  sndWin(); confetti();
  view(`<div class="card"><h1>🎉 Extra level ${k} complete! 🎉</h1><div>${avatarSVG(p,230,"cheer")}</div>
    <div>${starRow(stars,52)}</div><p style="font-size:22px;margin:4px 0"><b>${STAR_WORDS[stars]}</b></p>
    <p style="font-size:24px">You earned <b>${run.pts+bonus} ⭐</b> (${bonus} bonus!)</p>
    ${notes.map(n=>`<div class="pill">${n}</div>`).join("")}
    <div><button class="ok" id="next">${nx && nx !== k ? `Extra level ${nx} ▶` : nx ? "Play again" : "🗺️ Map"}</button><button id="shop">👗 Visit the shop</button><button class="ghost" id="menu">🗺️ Map</button><button class="ghost" id="hm">🏠 Home</button></div></div>`, ()=>{
      $("#next").onclick = ()=> nx ? playExtra(ch, nx) : MENU[ch]();
      $("#shop").onclick = closet; $("#menu").onclick = MENU[ch]; $("#hm").onclick = home;
    });
}
