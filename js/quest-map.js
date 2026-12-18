/* =============================================================
   QUEST MAPS AND STARS
   Each chapter's levels are stops on a trail across a scene that
   belongs to its subject. A level earns 1 to 5 stars.
   ============================================================= */
const MAX_STARS = 5;
/* 5 = every answer right first time. 2 or more passes the level and opens the next one.
   hi and mid are each chapter's old "3 stars" and "2 stars" marks, so passing is as hard as before. */
function starsFor(ratio, hi=0.8, mid=0.5){
  if(ratio >= 0.999) return 5;
  if(ratio > hi) return 4;
  if(ratio > (hi+mid)/2) return 3;
  if(ratio > mid) return 2;
  return 1;
}
const STAR_WORDS = ["", "Nice try! Have another go.", "Good work!", "Great job!", "Amazing!", "Perfect! Every answer right!"];
const starRow = (n, size=22) => `<span class="starrow" style="font-size:${size}px" aria-label="${n} of ${MAX_STARS} stars">${"★".repeat(n)}<span class="off">${"★".repeat(Math.max(0, MAX_STARS-n))}</span></span>`;

/* One scene per subtopic. deco: things scattered beside the trail. */
const QUEST_THEMES = {
  // phonics
  c1: {name:"Alphabet Garden",   sky:["#fff4d6","#b8e6a0"], blob:"#7cc96d", trail:"#f4d58d", edge:"#b08a3a", dash:"#ffffff", node:"#ff6b9d", ink:"#fff", deco:["🔤","🌷","✏️","🌼","🔡","🌻","🐞","🅰️"], start:"🚩", goal:"🏰", trav:"🐝"},
  c2: {name:"Music Meadow",      sky:["#e6f7ff","#b6e3b0"], blob:"#ffffff", trail:"#ffe8a3", edge:"#d4a72c", dash:"#ffffff", node:"#4dabf7", ink:"#fff", deco:["🎵","🎶","🥁","🎺","🎸","🎹","🐦","🎷"], start:"🚩", goal:"🎤", trav:"🎶"},
  c3: {name:"Wizard School",     sky:["#2e2366","#7b55c9"], blob:"#ffffff", trail:"#c9a8ff", edge:"#4b2f99", dash:"#fff59d", node:"#ffd43b", ink:"#4b2f00", deco:["📜","🪄","🦉","⭐","🔮","🕯️","📚","✨"], start:"🚪", goal:"🧙", trav:"🦉", dark:true},
  c8: {name:"Rocket Launch",     sky:["#141a4f","#3c4fb3"], blob:"#ffffff", trail:"#ffffff", edge:"#3d5afe", dash:"#ff922b", node:"#ff6b6b", ink:"#fff", deco:["📚","🚀","🌙","⭐","☁️","🛰️","📖","🪐"], start:"🏁", goal:"🪐", trav:"🚀", dark:true},
  c4: {name:"Art Gallery",       sky:["#fff8ef","#ffe0f0"], blob:["#ffb3c7","#a5d8ff","#ffe066","#b2f2bb","#d0bfff"], trail:"#ffffff", edge:"#9b5de5", dash:"#ff922b", node:"#ff922b", ink:"#fff", deco:["🖼️","🎨","🖍️","🖌️","🌈","✏️","🧸","🌟"], start:"🚩", goal:"🏆", trav:"🖌️"},
  c5: {name:"Mystery Town",      sky:["#26324f","#55617f"], blob:"#ffffff", trail:"#e9d8a6", edge:"#7a6a3a", dash:"#ffffff", node:"#2ec4b6", ink:"#0d2b2a", deco:["🔍","🕵️","🐾","🏠","🌙","🔦","🏚️","🐈‍⬛"], start:"🚩", goal:"🗝️", trav:"🔦", dark:true},
  // maths
  c15:{name:"Times Table Towers", sky:["#fff0f6","#d0bfff"], blob:"#ffffff", trail:"#ffe066", edge:"#c99a00", dash:"#ffffff", node:"#e64980", ink:"#fff", deco:["🏰","🎈","⭐","✖️","🧮","🎪","🎠","🎡"], start:"🚩", goal:"👑", trav:"🎈", tex:"nums"},
  c16:{name:"Story Castle", sky:["#fdf3e1","#f7c6a3"], blob:"#ffffff", trail:"#e9d5b7", edge:"#9c6b3c", dash:"#ffffff", node:"#7048e8", ink:"#fff", deco:["📜","🪶","📚","✒️","🏰","🐉","🖋️","📖"], start:"🚩", goal:"🏰", trav:"🪶"},
  c17:{name:"Outback Road Trip", sky:["#ffe8cc","#f08c4a"], blob:"#e8590c", trail:"#f6d7a7", edge:"#8a4b1f", dash:"#ffffff", node:"#2b8a3e", ink:"#fff", deco:["🦘","🐨","🌵","🪨","🚙","🦎","🌞","🐪"], start:"🚩", goal:"🏕️", trav:"🚙"},
  c7: {name:"Number Land",       sky:["#e7f5ff","#cfe0ff"], blob:"#ffffff", trail:"#ffffff", edge:"#4dabf7", dash:"#ff922b", node:"#4c6ef5", ink:"#fff", deco:["1️⃣","2️⃣","3️⃣","➕","➖","✖️","🧮","📐","🔢","🔟"], start:"🚩", goal:"💯", trav:"🎈", tex:"nums"},
  // general knowledge
  c9: {name:"Clock Tower Town",  sky:["#ffe8b3","#8d9be0"], blob:"#ffffff", trail:"#f1e3c6", edge:"#8d6e4c", dash:"#ffffff", node:"#ff922b", ink:"#fff", deco:["🕰️","⏰","☀️","🌙","🏘️","⌛","🌇","📅"], start:"🚩", goal:"🕰️", trav:"⌛"},
  c10:{name:"Jungle Expedition", sky:["#e2f7c8","#5cb46f"], blob:"#3d9455", trail:"#e2bd78", edge:"#8a6a2c", dash:"#fff4cc", node:"#ff922b", ink:"#fff", deco:["🌴","🦜","🐒","🌺","🐘","🦒","🍌","🐢"], start:"🚩", goal:"🗿", trav:"🦜"},
  c18:{name:"Memory Palace", sky:["#f3e8ff","#a5b4fc"], blob:"#ffffff", trail:"#fde68a", edge:"#7c3aed", dash:"#ffffff", node:"#7c3aed", ink:"#fff", deco:["🧠","👀","🃏","🧩","🔮","💭","🗝️","🪄"], start:"🚪", goal:"👑", trav:"🦉"},
  // geography
  c11:{name:"Treasure Islands",  sky:["#b5ecff","#3a9ad6"], blob:"#ffffff", trail:"#ffffff", edge:"#2a74ad", dash:"#2a74ad", node:"#ffc300", ink:"#5a3d00", island:"#ffe29a", deco:["⛵","🐬","🐚","🏝️","🐙","🦀","🐳","🌊"], start:"⚓", goal:"💰", trav:"⛵"},
  c12:{name:"World Train Journey", sky:["#d8f3ff","#ffe9c7"], blob:"#ffffff", trail:"#a1887f", edge:"#5d4037", dash:"#3e2723", dashArr:"3 7", node:"#e03131", ink:"#fff", deco:["🗼","🗽","🏯","🕌","🗿","✈️","🏔️","🌉"], start:"🚉", goal:"🌍", trav:"🚂"},
  // science
  c13:{name:"Secret Garden",     sky:["#e8ffe0","#9fdc8f"], blob:"#5fb36d", trail:"#d7b98a", edge:"#8a6a3c", dash:"#ffffff", node:"#51cf66", ink:"#fff", deco:["🌱","🐛","🦋","🌻","🐌","🍄","🐞","🌷"], start:"🚩", goal:"🌳", trav:"🦋"},
  c14:{name:"Space Voyage",      sky:["#16153f","#4a2f8a"], blob:"#ffffff", trail:"#6f63e8", edge:"#2b2370", dash:"#fff59d", node:"#27e0ff", ink:"#0d2b44", deco:["⭐","🪐","☄️","🌙","🛰️","👽","✨","🌍"], start:"🛸", goal:"🚀", trav:"🌠", dark:true}
};
/* every subtopic has its own scene; the subject's first scene is the fallback */
const themeFor = ch => QUEST_THEMES[ch] || QUEST_THEMES[(SUBJECTS.find(sj=>sj.chs.includes(ch))||SUBJECTS[0]).chs[0]] || QUEST_THEMES.c1;

/* Things that softly pop in and fade out on each chapter's map, so the map fits the topic */
const CH_FX = {
  c1:["A","b","c","D","e","f","G","h","k","m","?"],
  c2:["sh","ch","🔊","a","oo","th","🎵","ee"],
  c3:["ch","sh","th","wh","ph","ck","ng","qu"],
  c4:["🍎","🐶","🚗","🌞","🐟","🎁","🏠","🐱"],
  c5:["🔍","?","sh","ch","th","?","🕵️"],
  c8:["📖","cat","sun","run","big","✏️","fun"],
  c7:["1","2","3","+","−","=","5","🔺","🟦"],
  c9:["🕐","🕒","🕕","⏰","Mon","Jan","🌞"],
  c10:["❓","💡","🦕","🧠","🌧️","🦘","🪐"],
  c11:["🌍","🌎","🌏","🧭","🌊"],
  c12:["🇦🇺","🇯🇵","🇧🇷","🇰🇪","🇫🇷","🇨🇦","🇮🇳"],
  c13:["🌱","🐛","🦋","🌻","🐣","🍂"],
  c14:["🧲","💡","🔊","🪨","🌈","🔬"],
  c15:["2×","3×","×","=","12","24","36","÷"],
  c16:[".","?","!",",","’","“ ”","ABC"],
  c17:["🦘","🐨","🇦🇺","🌏","🏖️","🪃"],
  c18:["🧠","👀","❓","💭","🃏","🧩"]
};
const FX_INK = ["#ff6b9d","#4dabf7","#9b5de5","#ff922b","#2fb380","#f2b705"];
/* How each kind of scenery moves: always slow and small so it never distracts */
const DECO_MOVE = {"🦋":"drift","🐦":"drift","🦜":"drift","🐬":"drift","🐳":"drift","⛵":"drift","🛰️":"drift","☄️":"drift","🎈":"float","🫧":"float",
  "🎵":"float","🎶":"float","🐝":"drift","🦉":"float","🚀":"float","✈️":"drift","☁️":"drift","🐌":"drift","🐞":"drift","🔮":"twinkle","🕯️":"twinkle","🌸":"sway","🌷":"sway","🌻":"sway","🌼":"sway","🌺":"sway","🌳":"sway","🌲":"sway","🌴":"sway","🍭":"sway","⭐":"twinkle","✨":"twinkle","🌙":"twinkle"};

/* small repeatable random numbers, so a chapter's map looks the same every visit */
function seeded(str){ let h = 2166136261; for(const c of str) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return ()=>{ h = Math.imul(h ^ (h>>>15), 2246822507); h = Math.imul(h ^ (h>>>13), 3266489909); return ((h ^= h>>>16) >>> 0) / 4294967296; }; }

/* L: the level numbers on this part of the trail (one island), in order.
   isl: {off: number of the first stop - 1, first, last, idx, total, allL} */
function questMapSVG(ch, L, p, wide, isl){
  isl = isl || {off:0, first:true, last:true, idx:0, total:1, allL:L};
  const n = L.length, th = themeFor(ch), cur = todayLevel(p, ch), rnd = seeded(ch + (isl.idx ? "#"+isl.idx : ""));
  const f = v=>v.toFixed(1);
  let W, H, TOP = 130, GAP = 118, pts, all, xAt;
  if(!wide){
    /* phone: one tall trail that winds down the screen */
    W = 360; H = TOP + (n-1)*GAP + 170;
    xAt = i => W/2 + 96*Math.sin(i*1.05 + 0.4);
    pts = Array.from({length:n}, (_,i)=>[xAt(i), TOP + i*GAP]);
    all = [[W/2 - 40, 46], ...pts, [W/2, H - 62]];
  } else {
    /* laptop and wide screens: the trail runs left to right in rows, turning at the ends */
    const cols = Math.min(6, n), rows = Math.ceil(n/cols), RG = 200, X0 = 110, SX = cols > 1 ? (1000 - 2*X0)/(cols-1) : 0;
    W = 1000; TOP = 150; H = TOP + (rows-1)*RG + 190;
    pts = Array.from({length:n}, (_,i)=>{ const r = Math.floor(i/cols), c = i % cols, cc = r%2 ? cols-1-c : c; return [X0 + cc*SX, TOP + r*RG + 26*Math.sin(c*1.4 + r)]; });
    all = [[X0 - 60, 60]];
    pts.forEach((q,i)=>{ all.push(q); const r = Math.floor(i/cols); if(i % cols === cols-1 && i < n-1) all.push([r%2 ? 40 : W-40, TOP + r*RG + RG/2]); });
    const last = pts[n-1], lr = Math.floor((n-1)/cols), dir = lr%2 ? -1 : 1, gx = last[0] + dir*Math.min(150, SX*.8 || 150);
    all.push(gx > 60 && gx < W-60 ? [gx, last[1] + 8] : [last[0], last[1] + 120]);
    if(all[all.length-1][1] > H - 70) H = all[all.length-1][1] + 70;
  }
  /* free spot finder for scenery on the wide map: keeps clear of the trail and stops */
  const trailPts = [];
  all.forEach((q,i)=>{ trailPts.push(q); if(all[i+1]) for(let t=1;t<4;t++) trailPts.push([q[0]+(all[i+1][0]-q[0])*t/4, q[1]+(all[i+1][1]-q[1])*t/4]); });
  const placed = [];
  const freeSpot = (gap)=>{ for(let k=0;k<30;k++){ const x = 24 + rnd()*(W-48), y = 30 + rnd()*(H-60); if(trailPts.every(([a,b])=>Math.hypot(a-x,b-y) > gap) && placed.every(([a,b])=>Math.hypot(a-x,b-y) > 64)){ placed.push([x,y]); return [x,y]; } } return null; };
  let d = `M${f(all[0][0])} ${f(all[0][1])}`;
  for(let i=0; i<all.length-1; i++){
    const p0 = all[i-1]||all[i], p1 = all[i], p2 = all[i+1], p3 = all[i+2]||p2;
    d += ` C${f(p1[0]+(p2[0]-p0[0])/6)} ${f(p1[1]+(p2[1]-p0[1])/6)} ${f(p2[0]-(p3[0]-p1[0])/6)} ${f(p2[1]-(p3[1]-p1[1])/6)} ${f(p2[0])} ${f(p2[1])}`;
  }
  let s = `<svg class="qsvg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${th.name} map for ${esc(CH[ch].name)}">
    <defs><linearGradient id="qsky${ch}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${th.sky[0]}"/><stop offset="1" stop-color="${th.sky[1]}"/></linearGradient></defs>
    <rect width="${W}" height="${H}" fill="url(#qsky${ch})"/>`;
  // scenery texture
  if(th.dark) s += Array.from({length:Math.round(W/360*H/9)},()=>`<circle cx="${f(rnd()*W)}" cy="${f(rnd()*H)}" r="${f(.6+rnd()*1.6)}" fill="#fff" opacity="${f(.35+rnd()*.6)}"/>`).join("");
  else if(th.island) s += Array.from({length:Math.round(W/360*H/40)},()=>{ const x = rnd()*W, y = rnd()*H; return `<path d="M${f(x)} ${f(y)} q8 -6 16 0 t16 0" stroke="#fff" stroke-width="2.4" fill="none" opacity=".45" stroke-linecap="round"/>`; }).join("");
  else if(th.tex==="nums") s += Array.from({length:Math.round(W/360*H/55)},()=>`<text x="${f(rnd()*W)}" y="${f(rnd()*H)}" font-size="${f(54+rnd()*60)}" font-weight="900" text-anchor="middle" fill="${th.node}" opacity=".08" class="qd qd-float" style="animation-delay:-${f(rnd()*12)}s;animation-duration:${f(14+rnd()*8)}s">${"0123456789+−×÷="[Math.floor(rnd()*15)]}</text>`).join("");
  else s += Array.from({length:Math.round(W/360*H/70)},()=>`<ellipse cx="${f(rnd()*W)}" cy="${f(rnd()*H)}" rx="${f(30+rnd()*50)}" ry="${f(14+rnd()*18)}" fill="${Array.isArray(th.blob) ? th.blob[Math.floor(rnd()*th.blob.length)] : th.blob}" opacity="${Array.isArray(th.blob)?".35":".22"}"/>`).join("");
  if(th.island) s += pts.map(([x,y])=>`<ellipse cx="${f(x)}" cy="${f(y+8)}" rx="58" ry="32" fill="${th.island}"/><ellipse cx="${f(x)}" cy="${f(y+8)}" rx="58" ry="32" fill="none" stroke="#fff" stroke-width="3" opacity=".6"/>`).join("");
  // scenery beside the trail, on whichever side has room
  const decoAt = (x,y)=>{ const em = th.deco[Math.floor(rnd()*th.deco.length)], sz = 26 + Math.round(rnd()*14), mv = DECO_MOVE[em] || "float";
    return T(f(x), f(y), sz, em, `class="qd qd-${mv}" opacity=".95" style="animation-delay:-${f(rnd()*12)}s;animation-duration:${f(10+rnd()*8)}s"`); };
  if(wide) for(let k=0; k<Math.round(W*H/24000); k++){ const q = freeSpot(70); if(q) s += decoAt(q[0], q[1]+10); }
  else for(let i=-1; i<=n; i++){
    const y = TOP + i*GAP, px = xAt(Math.max(0,i));
    [[-34,0],[22,1]].forEach(([dy,k])=>{
      const left = px > W/2, lo = left ? 18 : px+70, hi = left ? px-70 : W-18;
      if(hi - lo < 10 || y+dy < 20 || y+dy > H-20) return;
      s += decoAt(lo + rnd()*(hi-lo), y+dy+k*8);
    });
  }
  // the trail
  s += `<path d="${d}" stroke="${th.edge}" stroke-width="26" fill="none" stroke-linecap="round" opacity=".55"/><path d="${d}" stroke="${th.trail}" stroke-width="18" fill="none" stroke-linecap="round"/><path d="${d}" stroke="${th.dash}" stroke-width="3.5" fill="none" stroke-dasharray="${th.dashArr||"2 12"}" stroke-linecap="round"/>`;
  // a few topic things that slowly appear and fade away (about one for every two stops)
  const fx = CH_FX[ch] || [];
  const popAt = (x,y,i)=>{ const t = fx[Math.floor(rnd()*fx.length)], emoji = /\p{Extended_Pictographic}|\p{Regional_Indicator}/u.test(t);
    const st = `class="qpop" style="animation-delay:-${f(rnd()*14)}s;animation-duration:${f(12+rnd()*6)}s"`;
    return emoji ? T(f(x), f(y), 30, t, st)
                 : `<text x="${f(x)}" y="${f(y)}" font-size="${t.length>2?24:34}" font-weight="900" text-anchor="middle" fill="${FX_INK[i % FX_INK.length]}" stroke="#fff" stroke-width="4" paint-order="stroke" ${st}>${t}</text>`; };
  if(wide && fx.length) for(let i=0; i<Math.ceil(n/2); i++){ const q = freeSpot(60); if(q) s += popAt(q[0], q[1], i); }
  else for(let i=0; fx.length && i<n; i+=2){
    const y = TOP + i*GAP + GAP/2, px = (xAt(i)+xAt(i+1))/2, left = px > W/2, lo = left ? 22 : px+52, hi = left ? px-52 : W-22;
    if(hi - lo < 8 || y > H-90) continue;
    s += popAt(lo + rnd()*(hi-lo), y, i/2);
  }
  // a traveller that drifts very slowly along the trail
  s += `<g class="qtrav" opacity=".9">${T(0, 9, 26, th.trav||"✨")}<animateMotion dur="${Math.round(30 + n*5)}s" repeatCount="indefinite" path="${d}"/></g>`;
  // start and goal
  const allDone = isl.allL.every(lv=>(p.done[ch][lv]||0) >= 2), ink2 = th.dark?"#fff":"#3b2a5a";
  s += `<g>${T(all[0][0], all[0][1]+14, 40, isl.first ? th.start : "🏝️")}<text x="${all[0][0]+30}" y="${all[0][1]+8}" font-size="17" font-weight="900" fill="${ink2}">${isl.first ? "Start" : `Island ${isl.idx+1}`}</text></g>`;
  const g = all[all.length-1];
  if(isl.last) s += `<g class="${allDone?"qgoal-done":""}">${allDone?`<circle cx="${g[0]}" cy="${g[1]-10}" r="44" fill="#fff59d" opacity=".55"/>`:""}${T(g[0], g[1]+12, 62, th.goal, allDone?"":'opacity=".55"')}<text x="${g[0]}" y="${g[1]+44}" font-size="16" font-weight="900" text-anchor="middle" fill="${ink2}">${allDone?"Quest complete!":"Quest goal"}</text></g>`;
  else s += `<g class="qnext" data-isle="${isl.idx+1}" role="button" tabindex="0" style="cursor:pointer">${T(g[0], g[1]+12, 52, "🏝️")}<text x="${g[0]}" y="${g[1]+44}" font-size="16" font-weight="900" text-anchor="middle" fill="${ink2}">Island ${isl.idx+2} ➜</text></g>`;
  // the player's face, drawn once and stamped on every finished stop
  s += `<defs><clipPath id="qfaceclip${ch}"><circle cx="15" cy="16" r="15"/></clipPath><g id="qface${ch}"><g clip-path="url(#qfaceclip${ch})">${avatarSVG(p, 30)}</g></g></defs>`;
  // level stops
  pts.forEach(([x,y],i)=>{
    const lv = L[i], st = p.done[ch][lv]||0, locked = !isOpen(p, ch, lv), isCur = lv === cur;
    const fill = locked ? "#c9c7d6" : th.node, ink = locked ? "#7d7a92" : th.ink;
    const fin = st >= 2 && !isCur, R = fin ? 22 : 30, k1 = R/30;   // finished stops are drawn smaller
    s += `<g class="qnode ${isCur?"qcur":""} ${locked?"qlocked":""} ${fin?"qfin":""}" data-lv="${lv}" role="button" tabindex="0" aria-label="Level ${isl.off+i+1}${locked?", locked":`, ${st} of ${MAX_STARS} stars`}${fin?", finished":""}">`;
    s += `<ellipse cx="${f(x)}" cy="${f(y+R+1)}" rx="${f(26*k1)}" ry="${f(7*k1)}" fill="#000" opacity=".18"/>`;
    if(isCur) s += `<circle class="qring" cx="${f(x)}" cy="${f(y)}" r="38" fill="none" stroke="#ffd84d" stroke-width="6"/>`;
    s += `<circle cx="${f(x)}" cy="${f(y)}" r="${R}" fill="${fill}" stroke="#fff" stroke-width="${fin?4:5}"/><ellipse cx="${f(x-8*k1)}" cy="${f(y-12*k1)}" rx="${f(12*k1)}" ry="${f(6*k1)}" fill="#fff" opacity=".3"/>`;
    s += locked ? T(f(x), f(y+9), 24, "🔒") : `<text x="${f(x)}" y="${f(y+9*k1)}" font-size="${f(26*k1)}" font-weight="900" text-anchor="middle" fill="${ink}">${isl.off+i+1}</text>`;
    if(!locked) s += [-2,-1,0,1,2].map(k=>{ const on = k+3 <= st, sp = fin ? 12 : 15; return `<polygon points="${_star(x+k*sp, y+R+17-k*k*1.8*k1, 7.6*k1, 3.4*k1)}" fill="${on?"#ffc300":"#fff"}" fill-opacity="${on?1:.6}" stroke="${on?"#b8860b":"#0003"}" stroke-width="1.2"/>`; }).join("");
    if(fin) s += `<g pointer-events="none"><circle cx="${f(x+21)}" cy="${f(y-19)}" r="17" fill="#fff"/><use href="#qface${ch}" x="${f(x+6)}" y="${f(y-35)}"/><circle cx="${f(x+21)}" cy="${f(y-19)}" r="16" fill="none" stroke="${th.node}" stroke-width="2.4"/></g>`;
    s += `</g>`;
  });
  // the player stands on today's level
  if(L.includes(cur)){
    const [x,y] = pts[L.indexOf(cur)], ax = x > W/2 ? x-98 : x+40;
    if(wide) s += `<g class="qme" pointer-events="none"><rect x="${f(x-37)}" y="${f(y-122)}" width="74" height="74" rx="16" fill="#fff"/><path d="M${f(x-9)} ${f(y-49)} L${f(x)} ${f(y-38)} L${f(x+9)} ${f(y-49)}Z" fill="#fff"/><g transform="translate(${f(x-33)} ${f(y-118)})">${avatarSVG(p, 66)}</g></g>`;
    else s += `<g class="qme" pointer-events="none"><rect x="${f(ax-4)}" y="${f(y-74)}" width="66" height="70" rx="14" fill="#fff"/><path d="M${f(x > W/2 ? ax+62 : ax-4)} ${f(y-30)} L${f(x > W/2 ? ax+74 : ax-16)} ${f(y-14)} L${f(x > W/2 ? ax+62 : ax-4)} ${f(y-18)}Z" fill="#fff"/><g transform="translate(${f(ax)} ${f(y-70)})">${avatarSVG(p, 58)}</g></g>`;
  }
  return s + `</svg>`;
}

/* landscape map when there is room for it (laptops, desktop browsers, tablets sideways) */
const wideMap = () => { const a = document.getElementById("app"); return (a ? a.clientWidth : innerWidth) - 24 >= 760; };
let _qResize;
window.addEventListener("resize", ()=>{ clearTimeout(_qResize); _qResize = setTimeout(()=>{
  const m = document.querySelector(".qmap");
  if(m && m.dataset.ch && MENU[m.dataset.ch] && m.classList.contains("wide") !== wideMap() && !document.getElementById("modal")) MENU[m.dataset.ch]();
}, 300); });

/* long trails are split into islands of a few stops, so a small screen only shows a handful at a time */
const ISLE_SEL = {};
function islands(L, wide){
  const per = wide ? 12 : 6; if(L.length <= per + 2) return [L];
  const k = Math.ceil(L.length/per), size = Math.ceil(L.length/k);
  return Array.from({length:k}, (_,i)=>L.slice(i*size, (i+1)*size)).filter(x=>x.length);
}
function levelMenu(ch, rows){
  backTo = ()=>subjectScreen(subjectOf(ch));
  const p = P(), L = yearLevels(p, ch), n = L.length, cur = todayLevel(p, ch), th = themeFor(ch), yi = yearInfo(p.year);
  const parts = islands(L, wideMap()), curIdx = Math.max(0, parts.findIndex(pt=>pt.includes(cur)));
  const idx = Math.min(parts.length-1, ISLE_SEL[ch] != null ? ISLE_SEL[ch] : curIdx), part = parts[idx], off = L.indexOf(part[0]);
  const isleNav = parts.length < 2 ? "" : `<div class="isles" role="tablist">${parts.map((pt,j)=>{
      const done = pt.every(lv=>(p.done[ch][lv]||0)>=2), lock = !isOpen(p, ch, pt[0]), here = pt.includes(cur);
      return `<button class="isle ${j===idx?"on":""}" data-isle="${j}" role="tab" aria-selected="${j===idx}" aria-label="Island ${j+1}${lock?", locked":""}${done?", finished":""}"><span>🏝️ ${j+1}</span><small>${done?"✅":lock?"🔒":here?"📍":"·"}</small></button>`; }).join("")}</div>
    <div class="islelab">Island ${idx+1} of ${parts.length} · levels ${off+1}–${off+part.length}</div>`;
  const got = L.reduce((a,lv)=>a + (p.done[ch][lv]||0), 0);
  view(`<div class="card"><h2 style="margin-bottom:2px">${CH[ch].icon} ${CH[ch].name}</h2>
      <div style="font-size:18px"><b>🗺️ ${th.name}</b> · <span class="starrow" style="font-size:20px">★</span> ${got} of ${n*MAX_STARS} stars${yi?` · 🎒 ${yi.name}`:""}</div>
      <p style="font-size:16px;margin:6px 0 0">${CH[ch].about} Tap a stop on the trail to play.</p></div>
    ${extraCard(p, ch)}${isleNav}<div class="qmap ${wideMap()?"wide":""}" data-ch="${ch}">${questMapSVG(ch, part, p, wideMap(), {off, first:idx===0, last:idx===parts.length-1, idx, total:parts.length, allL:L})}</div>
    ${parts.length > 1 ? `<div class="row">${idx>0?`<button class="ghost" data-isle="${idx-1}">◀ Island ${idx}</button>`:""}${idx<parts.length-1?`<button class="ghost" data-isle="${idx+1}">Island ${idx+2} ▶</button>`:""}</div>` : ""}`, ()=>{
    $$("[data-isle]").forEach(b=>{ const go = ()=>{ ISLE_SEL[ch] = +b.dataset.isle; MENU[ch](); window.scrollTo(0,0); }; b.onclick = go; b.onkeydown = e=>{ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); go(); } }; });
    const open = lv=>{
      const st = p.done[ch][lv]||0, locked = !isOpen(p, ch, lv), pos = L.indexOf(lv)+1;
      showModal(`<h2 style="margin:0">Level ${pos}${lv===cur?" · Today":""}</h2><div style="font-size:18px;margin:8px 0">${rows[lv-1]}</div>
        ${locked?"":`<div>${starRow(st,34)}</div>`}
        ${locked?`<p style="font-size:18px">🔒 Get 2 or more stars on level ${pos-1} to open the trail to here.</p><button class="ok" id="mClose">OK</button>`
                :`<button class="ok" id="mPlay">${st?"Play again":"Play"} ▶</button><button class="ghost" id="mClose">Close</button>`}`, m=>{
        m.onclick = e=>{ if(e.target===m) closeModal(); };
        $("#mClose").onclick = closeModal;
        const pl = $("#mPlay"); if(pl) pl.onclick = ()=>{ closeModal(); XRUN = null; backTo = ()=>MENU[ch](); RUN[ch](lv); };
      });
    };
    $$(".qnode").forEach(g=>{ g.onclick = ()=>open(+g.dataset.lv); g.onkeydown = e=>{ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); open(+g.dataset.lv); } }; });
    bindExtraCard(ch);
    const c = $(".qcur"); if(c && c.scrollIntoView && !yearDone(p, ch)) c.scrollIntoView({block:"center"});
  }, {tab:"learn"});
}
