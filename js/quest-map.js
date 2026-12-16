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

/* One scene per subject. deco: things scattered beside the trail. */
const QUEST_THEMES = {
  phonics:{name:"Enchanted Forest",  sky:["#d9f5c9","#86cf8e"], blob:"#5fb36d", trail:"#c8955a", edge:"#8a5f33", dash:"#f6e2b8", node:"#ff7eb6", ink:"#fff", deco:["🌳","🍄","🌲","🌸","🦋","🐿️","🌼","🦉"], start:"🚩", goal:"🏰"},
  maths:  {name:"Candy Mountains",   sky:["#ffe3f1","#d6c6ff"], blob:"#ffffff", trail:"#ffffff", edge:"#ff7eb6", dash:"#ff7eb6", node:"#9b5de5", ink:"#fff", deco:["🍭","🧁","⛰️","🍬","🍩","🎈","🍓","🌈"], start:"🚩", goal:"👑"},
  gk:     {name:"Jungle Expedition", sky:["#e2f7c8","#5cb46f"], blob:"#3d9455", trail:"#e2bd78", edge:"#8a6a2c", dash:"#fff4cc", node:"#ff922b", ink:"#fff", deco:["🌴","🦜","🐒","🌺","🐘","🦒","🍌","🐢"], start:"🚩", goal:"🗿"},
  geo:    {name:"Treasure Islands",  sky:["#b5ecff","#3a9ad6"], blob:"#ffffff", trail:"#ffffff", edge:"#2a74ad", dash:"#2a74ad", node:"#ffc300", ink:"#5a3d00", island:"#ffe29a", deco:["⛵","🐬","🐚","🏝️","🐙","🦀","🐳","🌊"], start:"⚓", goal:"💰"},
  sci:    {name:"Space Voyage",      sky:["#16153f","#4a2f8a"], blob:"#ffffff", trail:"#6f63e8", edge:"#2b2370", dash:"#fff59d", node:"#27e0ff", ink:"#0d2b44", deco:["⭐","🪐","☄️","🌙","🛰️","👽","✨","🌍"], start:"🛸", goal:"🚀", dark:true}
};

/* small repeatable random numbers, so a chapter's map looks the same every visit */
function seeded(str){ let h = 2166136261; for(const c of str) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return ()=>{ h = Math.imul(h ^ (h>>>15), 2246822507); h = Math.imul(h ^ (h>>>13), 3266489909); return ((h ^= h>>>16) >>> 0) / 4294967296; }; }

function questMapSVG(ch, n, p){
  const th = QUEST_THEMES[subjectOf(ch)] || QUEST_THEMES.phonics, cur = todayLevel(p, ch), rnd = seeded(ch);
  const W = 360, TOP = 130, GAP = 118, H = TOP + (n-1)*GAP + 170, f = v=>v.toFixed(1);
  const xAt = i => W/2 + 96*Math.sin(i*1.05 + 0.4);
  const pts = Array.from({length:n}, (_,i)=>[xAt(i), TOP + i*GAP]);
  const all = [[W/2 - 40, 46], ...pts, [W/2, H - 62]];
  let d = `M${f(all[0][0])} ${f(all[0][1])}`;
  for(let i=0; i<all.length-1; i++){
    const p0 = all[i-1]||all[i], p1 = all[i], p2 = all[i+1], p3 = all[i+2]||p2;
    d += ` C${f(p1[0]+(p2[0]-p0[0])/6)} ${f(p1[1]+(p2[1]-p0[1])/6)} ${f(p2[0]-(p3[0]-p1[0])/6)} ${f(p2[1]-(p3[1]-p1[1])/6)} ${f(p2[0])} ${f(p2[1])}`;
  }
  let s = `<svg class="qsvg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${th.name} map for ${esc(CH[ch].name)}">
    <defs><linearGradient id="qsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${th.sky[0]}"/><stop offset="1" stop-color="${th.sky[1]}"/></linearGradient></defs>
    <rect width="${W}" height="${H}" fill="url(#qsky)"/>`;
  // scenery texture
  if(th.dark) s += Array.from({length:Math.round(H/9)},()=>`<circle cx="${f(rnd()*W)}" cy="${f(rnd()*H)}" r="${f(.6+rnd()*1.6)}" fill="#fff" opacity="${f(.35+rnd()*.6)}"/>`).join("");
  else if(th.island) s += Array.from({length:Math.round(H/40)},()=>{ const x = rnd()*W, y = rnd()*H; return `<path d="M${f(x)} ${f(y)} q8 -6 16 0 t16 0" stroke="#fff" stroke-width="2.4" fill="none" opacity=".45" stroke-linecap="round"/>`; }).join("");
  else s += Array.from({length:Math.round(H/70)},()=>`<ellipse cx="${f(rnd()*W)}" cy="${f(rnd()*H)}" rx="${f(30+rnd()*50)}" ry="${f(14+rnd()*18)}" fill="${th.blob}" opacity=".22"/>`).join("");
  if(th.island) s += pts.map(([x,y])=>`<ellipse cx="${f(x)}" cy="${f(y+8)}" rx="58" ry="32" fill="${th.island}"/><ellipse cx="${f(x)}" cy="${f(y+8)}" rx="58" ry="32" fill="none" stroke="#fff" stroke-width="3" opacity=".6"/>`).join("");
  // scenery beside the trail, on whichever side has room
  for(let i=-1; i<=n; i++){
    const y = TOP + i*GAP, px = xAt(Math.max(0,i));
    [[-34,0],[22,1]].forEach(([dy,k])=>{
      const left = px > W/2, lo = left ? 18 : px+70, hi = left ? px-70 : W-18;
      if(hi - lo < 10 || y+dy < 20 || y+dy > H-20) return;
      const em = th.deco[Math.floor(rnd()*th.deco.length)], sz = 26 + Math.round(rnd()*14);
      s += T(f(lo + rnd()*(hi-lo)), f(y+dy+k*8), sz, em, 'opacity=".95"');
    });
  }
  // the trail
  s += `<path d="${d}" stroke="${th.edge}" stroke-width="26" fill="none" stroke-linecap="round" opacity=".55"/><path d="${d}" stroke="${th.trail}" stroke-width="18" fill="none" stroke-linecap="round"/><path d="${d}" stroke="${th.dash}" stroke-width="3.5" fill="none" stroke-dasharray="2 12" stroke-linecap="round"/>`;
  // start and goal
  const allDone = pts.every((_,i)=>(p.done[ch][i+1]||0) >= 2);
  s += `<g>${T(all[0][0], all[0][1]+14, 40, th.start)}<text x="${all[0][0]+30}" y="${all[0][1]+8}" font-size="17" font-weight="900" fill="${th.dark?"#fff":"#3b2a5a"}">Start</text></g>`;
  const g = all[all.length-1];
  s += `<g class="${allDone?"qgoal-done":""}">${allDone?`<circle cx="${g[0]}" cy="${g[1]-10}" r="44" fill="#fff59d" opacity=".55"/>`:""}${T(g[0], g[1]+12, 62, th.goal, allDone?"":'opacity=".55"')}<text x="${g[0]}" y="${g[1]+44}" font-size="16" font-weight="900" text-anchor="middle" fill="${th.dark?"#fff":"#3b2a5a"}">${allDone?"Quest complete!":"Quest goal"}</text></g>`;
  // level stops
  pts.forEach(([x,y],i)=>{
    const lv = i+1, st = p.done[ch][lv]||0, locked = lv > cur, isCur = lv === cur;
    const fill = locked ? "#c9c7d6" : th.node, ink = locked ? "#7d7a92" : th.ink;
    s += `<g class="qnode ${isCur?"qcur":""} ${locked?"qlocked":""}" data-lv="${lv}" role="button" tabindex="0" aria-label="Level ${lv}${locked?", locked":`, ${st} of ${MAX_STARS} stars`}">`;
    s += `<ellipse cx="${f(x)}" cy="${f(y+31)}" rx="26" ry="7" fill="#000" opacity=".18"/>`;
    if(isCur) s += `<circle class="qring" cx="${f(x)}" cy="${f(y)}" r="38" fill="none" stroke="#ffd84d" stroke-width="6"/>`;
    s += `<circle cx="${f(x)}" cy="${f(y)}" r="30" fill="${fill}" stroke="#fff" stroke-width="5"/><ellipse cx="${f(x-8)}" cy="${f(y-12)}" rx="12" ry="6" fill="#fff" opacity=".3"/>`;
    s += locked ? T(f(x), f(y+9), 24, "🔒") : `<text x="${f(x)}" y="${f(y+9)}" font-size="26" font-weight="900" text-anchor="middle" fill="${ink}">${lv}</text>`;
    if(!locked) s += [-2,-1,0,1,2].map(k=>{ const on = k+3 <= st; return `<polygon points="${_star(x+k*15, y+47-k*k*1.8, 7.6, 3.4)}" fill="${on?"#ffc300":"#fff"}" fill-opacity="${on?1:.6}" stroke="${on?"#b8860b":"#0003"}" stroke-width="1.2"/>`; }).join("");
    s += `</g>`;
  });
  // the player stands on today's level
  if(cur >= 1 && cur <= n){
    const [x,y] = pts[cur-1], ax = x > W/2 ? x-98 : x+40;
    s += `<g class="qme" pointer-events="none"><rect x="${f(ax-4)}" y="${f(y-74)}" width="66" height="70" rx="14" fill="#fff"/><path d="M${f(x > W/2 ? ax+62 : ax-4)} ${f(y-30)} L${f(x > W/2 ? ax+74 : ax-16)} ${f(y-14)} L${f(x > W/2 ? ax+62 : ax-4)} ${f(y-18)}Z" fill="#fff"/><g transform="translate(${f(ax)} ${f(y-70)})">${avatarSVG(p, 58)}</g></g>`;
  }
  return s + `</svg>`;
}

function levelMenu(ch, rows){
  backTo = ()=>subjectScreen(subjectOf(ch));
  const p = P(), n = rows.length, cur = todayLevel(p, ch), th = QUEST_THEMES[subjectOf(ch)] || QUEST_THEMES.phonics;
  const got = rows.reduce((a,_,i)=>a + (p.done[ch][i+1]||0), 0);
  view(`<div class="card"><h2 style="margin-bottom:2px">${CH[ch].icon} ${CH[ch].name}</h2>
      <div style="font-size:18px"><b>🗺️ ${th.name}</b> · <span class="starrow" style="font-size:20px">★</span> ${got} of ${n*MAX_STARS} stars</div>
      <p style="font-size:16px;margin:6px 0 0">${CH[ch].about} Tap a stop on the trail to play.</p></div>
    <div class="qmap">${questMapSVG(ch, n, p)}</div>`, ()=>{
    const open = lv=>{
      const st = p.done[ch][lv]||0, locked = lv > cur;
      showModal(`<h2 style="margin:0">Level ${lv}${lv===cur?" · Today":""}</h2><div style="font-size:18px;margin:8px 0">${rows[lv-1]}</div>
        ${locked?"":`<div>${starRow(st,34)}</div>`}
        ${locked?`<p style="font-size:18px">🔒 Get 2 or more stars on level ${cur} to open the trail to here.</p><button class="ok" id="mClose">OK</button>`
                :`<button class="ok" id="mPlay">${st?"Play again":"Play"} ▶</button><button class="ghost" id="mClose">Close</button>`}`, m=>{
        m.onclick = e=>{ if(e.target===m) closeModal(); };
        $("#mClose").onclick = closeModal;
        const pl = $("#mPlay"); if(pl) pl.onclick = ()=>{ closeModal(); backTo = ()=>MENU[ch](); RUN[ch](lv); };
      });
    };
    $$(".qnode").forEach(g=>{ g.onclick = ()=>open(+g.dataset.lv); g.onkeydown = e=>{ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); open(+g.dataset.lv); } }; });
    const c = $(".qcur"); if(c && c.scrollIntoView) c.scrollIntoView({block:"center"});
  });
}
