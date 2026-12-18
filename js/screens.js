/* =============================================================
   PROFILES + AVATAR BUILDER
   ============================================================= */
function profilesScreen(){
  DB.current = null; applyTheme();
  view(`<div class="card"><h1>🌈 Little Explorers Quest</h1><p style="font-size:22px">Who is playing?</p>
    <div class="row">${DB.profiles.map(p=>`<button class="ghost" data-id="${p.id}" style="padding:10px">${avatarSVG(p,100)}<div>${esc(p.name)}</div></button>`).join("")}</div>
    <button class="ok" id="newP">➕ New player</button> <button class="small ghost" id="gAll">👩‍👧 Grown-up corner</button> ${(typeof Cloud!=="undefined" && Cloud.on && !Cloud.user()) ? `<button class="small ghost" id="gCloud">☁️ Sign in to get my progress</button>` : ""}</div>`, ()=>{
      $$("[data-id]").forEach(b=>b.onclick=()=>{ DB.current = b.dataset.id; saveDB(); applyTheme(); home(); });
      $("#newP").onclick = ()=> DB.profiles.length ? askPin("Add a new player", createProfile) : createProfile();
      $("#gAll").onclick = ()=>askPin("Grown-up corner", grownUpAll);
      const gc = $("#gCloud"); if(gc) gc.onclick = ()=>parentGate(()=>cloudSignInScreen("", {mode:"in", back:null}), "Signing in is for grown-ups.");
    }, {bare:true});
}
const optRow = (label,key,arr,cur) => `<div style="margin:8px 0"><b>${label}</b><div class="row">${arr.map(([k,n])=>`<button class="opt ${cur===k?"on":"ghost"}" data-sel="${key}" data-val="${k}">${n}</button>`).join("")}</div></div>`;
const swRow = (label,key,arr,cur) => `<div style="margin:8px 0"><b>${label}</b><div class="row">${arr.map((c,i)=>`<button class="sw ${cur===i?"on":""}" data-k="${key}" data-i="${i}" style="background:${c}"></button>`).join("")}</div></div>`;
function lookEditor(av){
  return optRow("Avatar style","style",STYLES,av.style||"girl") + swRow("Skin","skin",SKIN,av.skin) + optRow("Hair style","hair",hairsFor(av.style),av.hair) + swRow("Hair colour","hairColor",HAIRC,av.hairColor)
       + optRow("Eyes","eyes",EYES,av.eyes) + swRow("Eye colour","eyeColor",EYEC,av.eyeColor) + optRow("Smile","mouth",MOUTHS,av.mouth);
}
function clothesEditor(av){
  const boy = av.style==="boy", d = boy || av.dress==="none";
  const tops = boy ? TOPS.filter(([k])=>k!=="crochet") : TOPS, bots = boy ? BOTTOMS.filter(([k])=>!["skirt","leggings"].includes(k)) : BOTTOMS;
  return (boy ? "" : optRow("Dress or separates?","dress",DRESSES,av.dress))
    + (d ? optRow("Top","topStyle",tops,av.topStyle) + optRow("Bottoms","bottomStyle",bots,av.bottomStyle) : "")
    + swRow(d?"Top colour":"Dress colour","top",TOPC,av.top)
    + ((d||av.dress==="tutu"||av.dress==="party") ? swRow(d?"Bottoms colour":(av.dress==="tutu"?"Tutu colour":"Belt colour"),"bottom",BOTC,av.bottom) : "")
    + swRow("Shoes","shoes",SHOEC,av.shoes);
}
function bindBasics(av, onChange){
  $$("[data-k]").forEach(b=>b.onclick=()=>{ av[b.dataset.k] = +b.dataset.i; onChange(); });
  $$("[data-sel]").forEach(b=>b.onclick=()=>{
    if(b.dataset.sel==="style" && STYLE_PRESETS[b.dataset.val]) Object.assign(av, STYLE_PRESETS[b.dataset.val]);
    else av[b.dataset.sel] = b.dataset.val;
    onChange(); });
}
/* school year buttons: Kindergarten to Year 6, with the usual ages */
const yearPicker = sel => `<div class="yrpick">${YEARS.map(y=>`<button class="yr ${sel===y.id?"on":"ghost"}" data-yr="${y.id}"><b>${y.name}</b><small>age ${y.age}</small></button>`).join("")}</div>`;
const thisYear = () => new Date().getFullYear();
function setYear(p, yr){ p.year = yr; p.yearAt = thisYear(); saveDB(); }
/* asked once for players made before school years, and again each new school year (NSW school years follow the calendar year) */
const YEAR_LATER = new Set();   // players whose new-year question was put off until the next time the app opens
function askYear(p, after){
  const newYear = p.year && (p.yearAt||0) < thisYear();
  const idx = YEARS.findIndex(y=>y.id===p.year), sug = newYear ? (YEARS[Math.min(idx+1, YEARS.length-1)]||{}).id : p.year;
  let sel = sug;
  function draw(){
    view(`<div class="card"><div>${avatarSVG(p,150)}</div>
      <h2>${newYear ? `🎉 Happy new school year, ${esc(p.name)}!` : `🎒 Which school year is ${esc(p.name)} in?`}</h2>
      <p style="font-size:18px;margin:4px 0 10px">${newYear ? `Last year ${esc(p.name)} was in <b>${yearInfo(p.year).name}</b>. Which year are they in now?` : `Grown-ups: pick ${esc(p.name)}'s NSW school year. The levels will match what they learn at school. Stars already earned are kept.`}</p>
      ${yearPicker(sel)}
      <div><button class="ok" id="yGo" ${sel?"":"disabled"}>🔒 Grown-up: confirm</button>${p.year?`<button class="ghost" id="yLater">Not now</button>`:""}</div>
      <p style="font-size:15px;margin:8px 0 0">A grown-up confirms with the PIN. You can change this any time in the Grown-up corner.</p></div>`, ()=>{
        $$("[data-yr]").forEach(b=>b.onclick=()=>{ sel = b.dataset.yr; draw(); });
        $("#yGo").onclick = ()=>{ if(!sel) return; askPin("Confirm the school year", ()=>{ setYear(p, sel); sndWin(); after(); }); };
        const yl = $("#yLater"); if(yl) yl.onclick = ()=>{ YEAR_LATER.add(p.id); after(); };
      }, {bare:true});
  }
  draw();
}
function createProfile(){
  const draft = {name:"", avatar:Object.assign({}, AV_DEFAULT, STYLE_PRESETS.girl), year:""};
  function draw(){
    view(`<div class="card"><h1>✨ Make your player!</h1>
      <div class="closet"><div class="prev" id="prev">${avatarSVG({avatar:draft.avatar, equipped:{bg:"bg0"}}, 250)}</div>
      <div class="opts" style="text-align:left"><p style="margin:0 0 8px;text-align:center"><input type="text" id="nm" maxlength="14" placeholder="Your name" value="${esc(draft.name)}"></p>
      <div style="text-align:center"><b>I am a…</b><div class="row">${STYLES.map(([k,n])=>`<button class="opt ${draft.avatar.style===k?"on":"ghost"}" data-style="${k}">${n}</button>`).join("")}</div></div>
      <div style="text-align:center;margin-top:10px"><b>🎒 My school year</b> <span style="font-size:15px">(grown-ups can help)</span>${yearPicker(draft.year)}</div>
      ${lookEditor(draft.avatar)}<hr style="border:none;border-top:3px dotted #ead9ff">${clothesEditor(draft.avatar)}</div></div>
      <div><button class="ok" id="go">Let's play! ▶</button>${DB.profiles.length?`<button class="ghost" id="cancel">Back</button>`:""}${(!DB.profiles.length && FS.handle)?`<div><button class="small alt" id="fsRest">📂 Restore from my auto-save file</button></div>`:""}${(typeof Cloud!=="undefined" && Cloud.on && !Cloud.user())?`<div><button class="small alt" id="cloudFirst">☁️ Sign in to get my progress</button></div>`:""}</div></div>`, ()=>{
        const cf = $("#cloudFirst"); if(cf) cf.onclick = ()=>parentGate(()=>cloudSignInScreen("", {mode:"in", back:null}), "Signing in is for grown-ups.");
        const fr = $("#fsRest"); if(fr) fr.onclick = ()=>parentGate(fsRestore, "Restoring saved progress is for grown-ups.");
        $("#nm").oninput = e=>{ draft.name = e.target.value; };
        $$("[data-yr]").forEach(b=>b.onclick=()=>{ draft.name = $("#nm").value; draft.year = b.dataset.yr; const y=window.scrollY; draw(); window.scrollTo(0,y); });
        $$("[data-style]").forEach(b=>b.onclick=()=>{ draft.name = $("#nm").value; draft.avatar = Object.assign({}, AV_DEFAULT, STYLE_PRESETS[b.dataset.style]); draw(); });
        bindBasics(draft.avatar, ()=>{ draft.name = $("#nm").value; const y=window.scrollY; draw(); window.scrollTo(0,y); });
        $("#go").onclick = ()=>{
          const name = ($("#nm").value||"").trim();
          if(!name){ $("#nm").focus(); $("#nm").style.borderColor="#e0455f"; return; }
          if(!draft.year){ draft.name = name; draw(); const yp = $(".yrpick"); yp.classList.add("need"); yp.scrollIntoView({block:"center"}); return; }
          const np = newProfile(name, draft.avatar); setYear(np, draft.year); sndWin(); applyTheme(); home();
        };
        const c = $("#cancel"); if(c) c.onclick = profilesScreen;
      }, {bare:true});
  }
  draw();
}

/* =============================================================
   HOME + DAILY QUEST
   ============================================================= */
const c6Ready = p => Object.keys(p.done.c3||{}).some(k=>p.done.c3[k]>=1);
/* ---- School years: each player only sees the levels for their NSW school year (content/years.js) ---- */
function yearLevels(p, ch){
  if(CH[ch].daily) return yearLevels(p, "c3").length ? [1] : [];   // the daily digraph test goes with the digraph lessons
  const all = Array.from({length:CH[ch].max}, (_,i)=>i+1), t = LEVEL_YEARS[ch];
  if(!p || !p.year || !t) return all;
  return all.filter(lv=>(t[lv-1]||"").includes(p.year));
}
/* a level is open if it is the first one for the year, the level before it (in this year) got 2+ stars,
   or it was unlocked earlier (p.prog: by playing before school years came in, or by a grown-up) */
function isOpen(p, ch, lv){
  const L = yearLevels(p, ch), k = L.indexOf(lv);
  return k === 0 || (k > 0 && (lv <= p.prog[ch] || (p.done[ch][L[k-1]]||0) >= 2));
}
/* today's level: the furthest open level on this year's trail */
function todayLevel(p, ch){ const open = yearLevels(p, ch).filter(lv=>isOpen(p, ch, lv)); return open.length ? open[open.length-1] : 1; }
const levelPos = (p, ch, lv) => yearLevels(p, ch).indexOf(lv) + 1;   // "Level 3" on this year's trail
const activeChs = p => CHS.filter(ch=>yearLevels(p, ch).length && (ch!=="c6" || c6Ready(p)));
const subjectChs = (p, sj) => sj.chs.filter(ch=>yearLevels(p, ch).length);
const subjectsFor = p => SUBJECTS.filter(sj=>subjectChs(p, sj).length);
const sjName = (p, sj) => (sj.older && p && "3456".includes(p.year||"K")) ? sj.older : sj.name;   // Years 3-6 see "English"
const SUBJECTS = [
  {id:"phonics", icon:"📖", name:"Phonics & Spelling", older:"English", chs:["c1","c16","c2","c3","c8","c4","c5","c6"]},
  {id:"maths",   icon:"🔢", name:"Maths",              chs:["c7","c15"]},
  {id:"gk",      icon:"🌍", name:"General Knowledge",  chs:["c9","c10","c18"]},
  {id:"geo",     icon:"🗺️", name:"Geography",          chs:["c17","c11","c12"]},
  {id:"sci",     icon:"🔬", name:"Science",            chs:["c13","c14"]}
];
const subjectOf = ch => (SUBJECTS.find(sj=>sj.chs.includes(ch))||SUBJECTS[0]).id;
function subjectScreen(id){
  const p = P(), sj = SUBJECTS.find(x=>x.id===id) || SUBJECTS[0], d = dailyNow(p);
  backTo = home;
  view(`<div class="card"><h2 style="margin-bottom:2px">${sj.icon} ${sjName(p, sj)}</h2>
    <p style="font-size:18px;margin:4px 0 12px">Tap a picture to open its quest map. Finish at least one level today!</p>
    <div class="subtiles">${subjectChs(p, sj).map(ch=>subTile(p, ch, d)).join("")}</div></div>`, ()=>{
    $$("[data-ch]").forEach(b=>b.onclick=()=>openSubtopic(b.dataset.ch, ()=>subjectScreen(sj.id)));
  }, {tab:"learn"});
}
/* the subtopic picture tile, used on subject pages and the Learn tab */
function subTile(p, ch, d){
  const lv = todayLevel(p,ch), done = d.chapters.includes(ch), st = p.done[ch][lv]||0, locked = ch==="c6" && !c6Ready(p);
  const xn = !locked && yearDone(p, ch) ? xNext(p, ch) : -1;
  const line = locked ? "Finish a Digraph Lesson first" : CH[ch].daily ? "A new test every day" : xn > 0 ? `⭐ Extra level ${xn}` : xn === 0 ? (lowLevels(p, ch).length ? "💪 Done! Get more stars" : "🏆 Done! Ask a grown-up for more") : `Level ${levelPos(p,ch,lv)} of ${yearLevels(p,ch).length}`;
  return `<button class="subtile ${done?"done":""} ${locked?"locked":""}" data-ch="${ch}" aria-label="${esc(CH[ch].name)}${locked?", locked":""}">
    <span class="ti" style="background:linear-gradient(160deg,${themeFor(ch).sky[0]},${themeFor(ch).sky[1]})">${CH[ch].icon}${done?`<span class="tdone">✅</span>`:""}${locked?`<span class="tdone">🔒</span>`:""}</span>
    <span class="tn">${CH[ch].name}</span><span class="tl">${line}</span>${!locked && !CH[ch].daily ? starRow(st,16) : ""}</button>`;
}
function openSubtopic(ch, back){
  const p = P();
  if(ch==="c6" && !c6Ready(p)) return showModal(`<h2>🔒 ${CH.c6.name}</h2><p style="font-size:18px">Finish a Digraph Lesson to unlock the daily test.</p><button class="ok" id="mClose">OK</button>`, m=>{ m.onclick = e=>{ if(e.target===m) closeModal(); }; $("#mClose").onclick = closeModal; });
  delete ISLE_SEL[ch];
  if(CH[ch].daily){ backTo = back; return RUN[ch](1); }
  MENU[ch]();
}
/* where to carry on: the subtopic played most recently (for this school year), else the first one */
function continueCh(p){
  const act = activeChs(p).filter(ch=>!CH[ch].daily), log = p.log || [];
  for(let i=log.length-1;i>=0;i--) if(act.includes(log[i].ch)) return log[i].ch;
  return act[0];
}
function home(){
  backTo = null;
  const p = P(); if(!p) return profilesScreen();
  applyTheme();
  if(!p.year || ((p.yearAt||0) < thisYear() && !YEAR_LATER.has(p.id))) return askYear(p, home);
  const d = dailyNow(p), goalDone = d.count >= 1;
  const streak = (p.streak.last===todayStr() || p.streak.last===yesterdayStr()) ? p.streak.n : 0;
  const cc = continueCh(p), clv = cc ? todayLevel(p, cc) : 0, started = (p.log||[]).length > 0, cdone = cc && yearDone(p, cc), cx = cdone ? xNext(p, cc) : 0;
  view(`
    ${FS.state==="needs"?`<div class="card" style="background:#fff8d6"><b>💾 Auto-save is paused.</b> Tap to turn it back on so progress is saved to your file.<div><button class="ok small" id="fsOn">Turn auto-save on</button></div></div>`:""}
    ${needBackup(p)?`<div class="card" style="background:#fff8d6"><b>💾 Time to save a backup of ${esc(p.name)}'s progress!</b> It only takes a moment.<div><button class="ok small" id="bk">Back up now</button><button class="small ghost" id="bklater">Remind me in 2 days</button></div></div>`:""}
    <div class="homegrid"><div>
      <div class="card hhead"><div class="hav" id="av">${avatarSVG(p,120,moodNow)}</div>
        <div class="htxt"><h1>Hi ${esc(p.name)}!</h1>
        <div>${streak?`<span class="pill">🔥 ${streak} day${streak>1?"s":""} in a row</span>`:""}<span class="pill">${goalDone?"✅ Today's goal done!":"🎯 Goal: finish 1 level today"}</span></div></div></div>
      ${cc?`<button class="card cont" id="cont" style="--c1:${themeFor(cc).sky[0]};--c2:${themeFor(cc).sky[1]}">
        <span class="cic">${CH[cc].icon}</span><span class="ctx"><small>${started?"Carry on where you left off":"Start your first quest"}</small><b>${CH[cc].name}</b><span>${cx ? `⭐ Extra level ${cx}` : cdone ? "🏆 Quest complete!" : `Level ${levelPos(p,cc,clv)}`} · 🗺️ ${themeFor(cc).name}</span></span><span class="cgo">▶</span></button>`:""}
    </div>
    <div class="card"><h2>🗓️ Today's Quest</h2>
      <p style="margin-top:0;font-size:18px">Pick a subject. Finish at least one level today!</p>
      <div class="subjgrid">${subjectsFor(p).map(sj=>{ const act = sj.chs.filter(c=>activeChs(p).includes(c)), dn = act.filter(c=>d.chapters.includes(c)).length;
        return `<button class="subj ${dn&&dn===act.length?"alldone":""}" data-subj="${sj.id}"><span class="si">${sj.icon}</span><span class="sn">${sjName(p, sj)}</span><span class="ss">${dn} of ${act.length} done today ${dn===act.length&&act.length?"✅":""}</span></button>`; }).join("")}</div>
    </div></div>`, ()=>{
    $("#av").onclick = meScreen;
    const c = $("#cont"); if(c) c.onclick = ()=>{ XRUN = null; if(cx) return playExtra(cc, cx); if(cdone) return MENU[cc](); backTo = ()=>MENU[cc](); RUN[cc](clv); };
    $$("[data-subj]").forEach(b=>b.onclick=()=>subjectScreen(b.dataset.subj));
    const fo = $("#fsOn"); if(fo) fo.onclick = async()=>{ await fsAllow(); home(); };
    const bk = $("#bk"); if(bk) bk.onclick = ()=>{ askPin("Save a backup", ()=>{ downloadBackup(); home(); }); };
    const bl = $("#bklater"); if(bl) bl.onclick = ()=>{ p.snoozeUntil = addDaysStr(2); saveDB(); home(); };
  }, {tab:"home"});
}
/* Learn tab: every subject and its subtopics on one page */
function learnScreen(){
  backTo = null;
  const p = P(); if(!p) return profilesScreen();
  const d = dailyNow(p);
  view(subjectsFor(p).map(sj=>`<div class="card"><h2 style="margin:0 0 8px;text-align:left">${sj.icon} ${sjName(p, sj)}</h2>
      <div class="subtiles mini">${subjectChs(p, sj).map(ch=>subTile(p, ch, d)).join("")}</div></div>`).join(""), ()=>{
    $$("[data-ch]").forEach(b=>b.onclick=()=>openSubtopic(b.dataset.ch, learnScreen));
  }, {tab:"learn"});
}
/* Me tab: my avatar, my progress, switch player and the grown-up corner */
function meScreen(){
  backTo = null;
  const p = P(); if(!p) return profilesScreen();
  const streak = (p.streak.last===todayStr() || p.streak.last===yesterdayStr()) ? p.streak.n : 0;
  const nextItem = ITEMS.filter(i=>!p.owned.includes(i.id) && i.cost>0).sort((a,b)=>a.cost-b.cost)[0];
  const lv = activeChs(p).reduce((a,ch)=>a + yearLevels(p,ch).filter(k=>(p.done[ch][k]||0)>=1).length, 0), yi = yearInfo(p.year);
  view(`<div class="card"><div id="meav" style="cursor:pointer">${avatarSVG(p,200,moodNow)}</div>
      <h1 style="margin:4px 0">${esc(p.name)}</h1>${yi?`<div class="pill">🎒 ${yi.name}</div>`:""}
      <div class="row rtiles"><div class="rt"><div class="rn">⭐ ${p.points}</div><div>stars</div></div><div class="rt"><div class="rn">🔥 ${streak}</div><div>day streak</div></div><div class="rt"><div class="rn">✅ ${lv}</div><div>levels done</div></div></div>
      ${nextItem?`<p style="font-size:18px;margin:8px 0 4px">Saving up for <b>${nextItem.icon} ${nextItem.name}</b>: ${Math.max(0,nextItem.cost-p.points)} ⭐ to go</p>
        <div class="bar" style="max-width:360px;margin:0 auto"><div style="width:${Math.min(100,p.points/nextItem.cost*100)}%"></div></div>`:`<p>You own everything! 🏆</p>`}
      <button class="ok" id="meShop">👗 My Avatar &amp; Shop</button></div>
    <div class="card"><div class="row"><button class="ghost" id="meSwitch">👥 Switch player</button><button class="ghost" id="meGrown">👩‍👧 Grown-up corner</button></div></div>`, ()=>{
    $("#meav").onclick = $("#meShop").onclick = closet;
    $("#meSwitch").onclick = ()=>{ backTo = null; profilesScreen(); };
    $("#meGrown").onclick = grownUp;
  }, {tab:"me"});
}

/* =============================================================
   CLOSET + SHOP
   ============================================================= */
let closetTab = "look";
function shopGrid(slot, pack){
  const p = P(), req = slot==="bg"||slot==="theme";
  return `<div class="grid">${ITEMS.filter(i=>i.slot===slot && (pack ? i.pack===pack : !i.pack) && itemFits(i, p.avatar)).map(it=>{
    const own = p.owned.includes(it.id), on = p.equipped[slot]===it.id, can = p.points>=it.cost;
    return `<div class="item">${it.slot==="theme"?`<div style="font-size:42px">${it.icon}</div>`:`<div class="thumb">${itemThumb(it, p.avatar.style)}</div>`}<div>${it.name}</div>
      ${own ? `<button class="small ${on?"alt":"ok"}" data-eq="${it.id}">${on?(req?"In use":"Take off"):"Use it"}</button>`
            : `<button class="small" data-buy="${it.id}" ${can?"":"disabled"}>⭐ ${it.cost}</button>${can?"":`<div style="font-size:14px">${it.cost-p.points} more to go</div>`}`}</div>`;
  }).join("")}</div>`;
}
function closet(){
  const p = P();
  const tabs = CLOSET_TABS.map(([k,n,ic])=>`<button class="ctab ${closetTab===k?"on":""}" data-ct="${k}" ${closetTab===k?'aria-current="true"':""}><span class="ci">${ic}</span><span class="cn">${n}</span></button>`).join("");
  let body = "";
  if(closetTab==="look") body += `<div class="card" style="text-align:left"><div style="margin:8px 0"><b>My name</b><div class="row"><input id="rn" maxlength="14" value="${esc(p.name)}" style="font-size:22px;padding:8px 12px;border-radius:14px;border:2px solid #cbb8ff;width:60%;max-width:260px"><button class="small ok" id="rnSave">Save</button></div></div>${lookEditor(p.avatar)}</div>`;
  if(closetTab==="clothes") body += `<div class="card" style="text-align:left"><h3 style="text-align:center">My clothes</h3>${p.equipped.costume?`<p style="text-align:center;font-size:16px">A glam outfit is on. Take it off in "Glam outfits" below to show these clothes.</p>`:""}${clothesEditor(p.avatar)}</div>`;
  if(closetTab==="fun" && p.equipped.pet) body += `<div class="card" style="text-align:left"><h3 style="text-align:center">Pet colour</h3>${swRow("Choose a colour for your pet","petColor",PET_SWATCH,p.avatar.petColor|0)}</div>`;
  if(closetTab==="idol"){ body += `<div class="card"><h3>⭐ Idol &amp; Hunter</h3><p style="font-size:16px;margin:4px">Stage looks, glowing gear and a tiger cub for a star-and-spirit-hunter adventure!</p></div>`; IDOL_SLOTS.forEach(slot=>{ if(ITEMS.some(i=>i.slot===slot&&i.pack==="idol"&&itemFits(i,p.avatar))) body += `<div class="card"><h3>${SLOTS[slot]}</h3>${shopGrid(slot,"idol")}</div>`; }); }
  (TAB_SLOTS[closetTab]||[]).forEach(slot=>{ body += `<div class="card"><h3>${SLOTS[slot]}</h3>${shopGrid(slot)}</div>`; });
  view(`<div class="closet"><div class="prev card"><h2>My Avatar</h2><div>${avatarSVG(p,260,moodNow)}</div><p style="font-size:20px;margin:6px">You have <b>⭐ ${p.points}</b></p><button class="ok" id="done">✔ Done</button></div>
    <div class="opts"><div class="ctabs">${tabs}</div>${body}</div></div>`, ()=>{
    const keep = fn => { const y=window.scrollY; fn(); window.scrollTo(0,y); };
    $$("[data-ct]").forEach(b=>b.onclick=()=>{ closetTab = b.dataset.ct; keep(closet); });
    $("#done").onclick = home;
    bindBasics(p.avatar, ()=>{ saveDB(); keep(closet); });
    if($("#rnSave")) $("#rnSave").onclick = ()=>{ const v = $("#rn").value.trim().slice(0,14); if(!v){ $("#rn").focus(); return; } p.name = v; saveDB(); sndWin(); keep(closet); };
    $$("[data-buy]").forEach(b=>b.onclick=()=>{
      const it = item(b.dataset.buy);
      if(p.points>=it.cost){ p.points-=it.cost; p.owned.push(it.id); p.equipped[it.slot]=it.id; saveDB(); sndWin(); confetti(16); applyTheme(); keep(closet); }
    });
    $$("[data-eq]").forEach(b=>b.onclick=()=>{
      const it = item(b.dataset.eq), req = it.slot==="bg"||it.slot==="theme";
      if(p.equipped[it.slot]===it.id){ if(!req) delete p.equipped[it.slot]; } else p.equipped[it.slot]=it.id;
      saveDB(); applyTheme(); keep(closet);
    });
  }, {tab:"avatar"});
}

/* =============================================================
   LEVEL MENUS, PROGRESS AND FINISH SCREEN
   ============================================================= */
const MENU = {}, RUN = {};
/* levelMenu (the quest map) lives in js/quest-map.js */

function recordLevelDone(ch, level, stars, xk){   // xk: extra level number (js/extra.js), else 0
  const p = P(), notes = [], d = todayStr();
  const L = yearLevels(p, ch), k = L.indexOf(level), nxt = L[k+1], wasOpen = nxt && isOpen(p, ch, nxt), wasToday = level === todayLevel(p, ch);
  if(!xk) p.done[ch][level] = Math.max(stars, p.done[ch][level]||0);
  (p.log = p.log || []).push(xk ? {d, ch, lv:0, x:xk, st:stars} : {d, ch, lv:level, st:stars}); if(p.log.length>400) p.log.splice(0, p.log.length-400);
  if(p.daily.date !== d) p.daily = {date:d, chapters:[], count:0};
  const firstToday = p.daily.count === 0;
  p.daily.count++;
  if(!p.daily.chapters.includes(ch)) p.daily.chapters.push(ch);
  if(firstToday){
    p.streak.n = (p.streak.last===yesterdayStr()) ? p.streak.n+1 : 1; p.streak.last = d;
    addPoints(CONFIG.dailyBonus); notes.push(`🎯 Daily goal done! +${CONFIG.dailyBonus} ⭐  🔥 ${p.streak.n} day${p.streak.n>1?"s":""} in a row`);
  }
  if(activeChs(p).every(c=>p.daily.chapters.includes(c)) && !p.daily.allBonus){ p.daily.allBonus = true; addPoints(CONFIG.allChaptersBonus); notes.push(`🌟 Every chapter done today! +${CONFIG.allChaptersBonus} ⭐`); }
  if(CH[ch].daily || xk){ /* daily test or extra level: unlocking is handled elsewhere */ }
  else if(nxt && !wasOpen && stars >= 2){ notes.push(`🔓 Level ${k+2} unlocked in ${CH[ch].name}!`); }
  else if(nxt && !wasOpen && wasToday && stars < 2) notes.push(`Try level ${k+1} again to unlock the next one. You can do it!`);
  if(!xk && !nxt && k >= 0 && yearDone(p, ch) && stars >= 2) notes.push(xCount(p, ch) ? `⭐ Extra levels are waiting on the map!` : lowLevels(p, ch).length ? `🏆 Quest complete! Now get more stars on your trickier levels.` : `🏆 Quest complete! Ask a grown-up to add more levels.`);
  saveDB(); return notes;
}
function finishScreen(ch, level, run, ratio, hi=0.8, mid=0.5){
  if(XRUN && XRUN.ch===ch && XRUN.level===level){ const k = XRUN.k; XRUN = null; return extraFinish(ch, k, run, ratio, hi, mid); }
  XRUN = null;
  const stars = starsFor(ratio, hi, mid), bonus = 10 + stars*3;
  addPoints(bonus);
  const notes = recordLevelDone(ch, level, stars), p = P();
  const L = yearLevels(p, ch), nx = L[L.indexOf(level)+1], nextLevel = (nx && isOpen(p, ch, nx)) ? nx : level;
  sndWin(); confetti();
  view(`<div class="card"><h1>🎉 Level complete! 🎉</h1><div>${avatarSVG(p,230,"cheer")}</div>
    <div>${starRow(stars,52)}</div><p style="font-size:22px;margin:4px 0"><b>${STAR_WORDS[stars]}</b></p>
    <p style="font-size:24px">You earned <b>${run.pts+bonus} ⭐</b> (${bonus} bonus!)</p>
    ${notes.map(n=>`<div class="pill">${n}</div>`).join("")}
    <div><button class="ok" id="next">${nextLevel>level ? "Next level ▶" : "Play again"}</button><button id="shop">👗 Visit the shop</button><button class="ghost" id="menu">🗺️ Map</button><button class="ghost" id="hm">🏠 Home</button></div></div>`, ()=>{
      $("#next").onclick = ()=>RUN[ch](nextLevel); $("#shop").onclick = closet; $("#menu").onclick = MENU[ch]; $("#hm").onclick = home;
    });
}

