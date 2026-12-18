/* =============================================================
   LITTLE EXPLORERS QUEST: MEMORY QUEST (General Knowledge)
   Visual memory: each question first shows pictures to study ("study" + "studyMs"), then hides them
   and asks about them. Harder levels show more pictures for less time.
   Add new levels at the END of MEMORY_LEVELS (and their years at the END of LEVEL_YEARS.c18).
   Uses helpers from maths.js (_r, _pick, _sh, _opts) and _uq from geo.js.
   ============================================================= */
const MEM_POOLS = {
  animals:  ["🐶","🐱","🐭","🐰","🦊","🐻","🐼","🐨","🐯","🦁","🐮","🐷","🐸","🐵","🐔","🐧","🦆","🦉","🐴","🦄","🐝","🐛","🦋","🐢","🐙","🦀","🐠","🐬","🐳","🦒","🐘","🦘"],
  food:     ["🍎","🍌","🍇","🍓","🍒","🍑","🍍","🥝","🍉","🍋","🥕","🌽","🥦","🍄","🧀","🥐","🍕","🍔","🍩","🍪","🎂","🍦","🥚","🧁"],
  things:   ["⚽","🏀","🎈","🎁","🧸","🪁","🎨","🎸","🥁","🎺","📚","✏️","✂️","🔑","⏰","☂️","👓","🎩","👑","💎","🔔","🧲","🪀","🛼"],
  travel:   ["🚗","🚕","🚌","🚑","🚒","🚓","🚜","🚲","🛵","🚂","✈️","🚁","🚀","⛵","🚤","🛶","🚠","🛸"],
  nature:   ["🌸","🌻","🌵","🌲","🍀","🍁","🌈","⭐","🌙","☀️","❄️","🔥","🌊","⛄","🌷","🍂","🌴","🪨"]
};
const MEM_COLOURS = [["red","#ff6b6b"],["blue","#4dabf7"],["green","#51cf66"],["yellow","#ffd43b"],["purple","#b197fc"],["orange","#ff922b"],["pink","#f783ac"]];
const _ORD = ["1st","2nd","3rd","4th","5th","6th","7th","8th"], _ORDW = ["first","second","third","fourth","fifth","sixth","seventh","eighth"];
const _memSet = n => { const pool = MEM_POOLS[_pick(Object.keys(MEM_POOLS))]; const s = _sh(pool.slice()); return {shown:s.slice(0,n), unseen:s.slice(n)}; };
const _memRow = (items, size) => `<div class="mstudy" style="font-size:${size||(items.length>6?44:items.length>4?54:64)}px">${items.map(e=>`<span>${e}</span>`).join("")}</div>`;
const _memMs = (ms, n) => ms || Math.max(2500, 1500 + n*900);
const MEM_GEN = {
  /* which of these did you see? */
  seen: (n, ms)=>{ const {shown, unseen} = _memSet(n), ans = _pick(shown);
    return {q:_uq("Which one did you see?", shown.join("")), say:"Which one did you see?", study:_memRow(shown), studyMs:_memMs(ms, n), vis:"", type:"mc", ans, opts:_opts(ans, unseen.slice(0,3)), why:`You saw: ${shown.join(" ")}`, key:"seen"}; },
  /* the same pictures come back with one gone */
  missing: (n, ms)=>{ const {shown, unseen} = _memSet(n), ans = _pick(shown), left = _sh(shown.filter(e=>e!==ans));
    return {q:_uq("One picture is missing. Which one?", shown.join("")), say:"One picture is missing. Which one?", study:_memRow(shown), studyMs:_memMs(ms, n), vis:_memRow(left, 40), type:"mc", ans, opts:_opts(ans, unseen.slice(0,3)), why:`They were: ${shown.join(" ")}`, key:"missing"}; },
  /* remember the order */
  order: (n, ms)=>{ const {shown} = _memSet(n), k = _r(0, n-1), ans = shown[k], wr = _sh(shown.filter(e=>e!==ans)).slice(0,3);
    return {q:_uq(`Which picture was <b>${_ORD[k]}</b> from the left?`, shown.join("")), say:`Which picture was ${_ORDW[k]} from the left?`, study:_memRow(shown.map((e,j)=>`${e}<small>${j+1}</small>`)), studyMs:_memMs(ms, n)+800, vis:"", type:"mc", ans, opts:_opts(ans, wr), why:`The order was: ${shown.join(" ")}`, key:"order"}; },
  /* how many of one kind */
  count: (kinds, max, ms)=>{ const pool = _sh(MEM_POOLS[_pick(["animals","food","things","nature"])].slice()).slice(0, kinds), c = pool.map(()=>_r(1, max));
    const items = _sh(pool.flatMap((e,j)=>Array(c[j]).fill(e))), k = _r(0, kinds-1);
    return {q:_uq(`How many ${pool[k]} did you see?`, items.join("")), say:"How many of these did you see?", study:_memRow(items, items.length>8?40:52), studyMs:ms || 2500 + items.length*350, vis:`<div class="mvis" style="font-size:56px">${pool[k]}</div>`, type:"num", ans:c[k], why:`There were ${c[k]} ${pool[k]}.`, key:"count"}; },
  /* where was it? (tap the square) */
  grid: (s, m, ms)=>{ const {shown} = _memSet(m), cells = _sh([...Array(s*s).keys()]).slice(0, m), k = _r(0, m-1);
    const g = Array(s*s).fill(""); cells.forEach((c,j)=>g[c] = shown[j]);
    return {q:_uq(`Where was the ${shown[k]}? Tap the square.`, cells.join(",")), say:"Where was it? Tap the square.", study:`<div class="mgrid study" style="--gs:${s}">${g.map(e=>`<span>${e}</span>`).join("")}</div>`, studyMs:_memMs(ms, m+1), vis:"", type:"mc", grid:s, ans:String(cells[k]), opts:[...Array(s*s).keys()].map(String), why:`It was in square ${cells[k]+1}.`, key:"grid"}; },
  /* what colour was behind it? */
  colour: (n, ms)=>{ const {shown} = _memSet(n), cols = _sh(MEM_COLOURS.slice()).slice(0, n), k = _r(0, n-1), ans = cols[k][0];
    const wr = _sh(MEM_COLOURS.map(c=>c[0]).filter(c=>c!==ans)).slice(0,3);
    return {q:_uq(`What colour was behind the ${shown[k]}?`, shown.join("")+cols.map(c=>c[0]).join("")), say:"What colour was behind it?", study:`<div class="mstudy cards">${shown.map((e,j)=>`<span style="background:${cols[j][1]}">${e}</span>`).join("")}</div>`, studyMs:_memMs(ms, n)+500, vis:`<div class="mvis" style="font-size:56px">${shown[k]}</div>`, type:"mc", ans, opts:_opts(ans, wr), why:`The ${shown[k]} was on ${ans}.`, key:"colour"}; }
};
const MEMORY_LEVELS = [
  {name:"Look and remember", n:8, gens:[["seen",3,5000]]},
  {name:"What's missing?", n:8, gens:[["missing",3,5000],["seen",4]]},
  {name:"Remember the order", n:8, gens:[["order",3],["seen",4]]},
  {name:"Where was it?", n:8, gens:[["grid",3,1,4000],["grid",3,2]]},
  {name:"Count and remember", n:8, gens:[["count",2,4],["missing",4]]},
  {name:"Bigger memory", gens:[["seen",5],["missing",5],["order",4]]},
  {name:"Order challenge", gens:[["order",5],["grid",3,2]]},
  {name:"Colour memory", gens:[["colour",3],["colour",4],["count",3,4]]},
  {name:"Grid master", gens:[["grid",4,2],["grid",4,3],["colour",4]]},
  {name:"Super memory", gens:[["missing",6],["order",6],["count",3,5],["colour",5]]},
  {name:"Memory champion", n:12, gens:[["missing",7,3500],["order",7,4500],["grid",4,3,3500],["colour",6,4000],["count",4,5,4000]]}
];
const MEM_LABEL = {seen:"Remembering what you saw", missing:"Spotting what's missing", order:"Remembering the order", count:"Counting from memory", grid:"Remembering where things were", colour:"Remembering colours"};
