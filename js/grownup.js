/* =============================================================
   GROWN-UP CORNER
   ============================================================= */
function grownUp(){ askPin("Grown-up corner", showGrownUp); }
function cloudSection(){
  if(typeof Cloud==="undefined" || !Cloud.on) return `<h3>☁️ Cloud sync</h3><p style="font-size:18px">Not turned on. It would let progress follow each player to other devices. See SETUP-CLOUD.md in the project to switch it on.</p>`;
  if(!Cloud.user()) return `<h3>☁️ Cloud sync</h3><p style="font-size:18px">Not signed in.</p><button class="small ok" id="cloudIn">Sign in or create account</button>`;
  return `<h3>☁️ Cloud sync</h3><p style="font-size:18px">✅ Signed in as <b>${esc(Cloud.email())}</b>. ${CS.last?"Last synced "+new Date(CS.last).toLocaleTimeString():"Not synced yet this visit."}${CS.msg?`<br><span style="color:#c2233f">${esc(CS.msg)}</span>`:""}</p><button class="small ok" id="cloudNow">🔄 Sync now</button><button class="small ghost" id="cloudOut">Sign out</button><button class="small alt" id="cloudDel">Delete my cloud account</button>`;
}
/* =============================================================
   GROWN-UP PROGRESS REPORT: strengths, areas to improve and suggestions
   ============================================================= */
const MATH_LABEL = {count:"Counting",nextnum:"Number after",prevnum:"Number before",between:"Number between",add:"Adding",sub:"Taking away",bond:"Number bonds",missing:"Missing numbers",skip:"Skip counting",tensones:"Tens and ones",tens:"Tens and ones",bigger:"Bigger and smaller",symbol:"More, less, equal signs",oddeven:"Odd and even",double:"Doubles",half:"Halves",shape2:"2D shapes",sides:"Sides of shapes",shape3:"3D shapes",clock:"Telling the time",money:"Money",fraction:"Fractions",quarter:"Quarters",add2:"Adding bigger numbers",sub2:"Taking away bigger numbers",measure:"Length and weight",day:"Days of the week",month:"Months",story:"Word problems",groups:"Groups",pattern:"Patterns",numpat:"Number patterns",ordinal:"1st, 2nd, 3rd",chart:"Charts"};
function statLabel(k){
  if(/^m:/.test(k)) return "Maths: "+(MATH_LABEL[k.slice(2)]||MATH_LABEL_EXTRA[k.slice(2)]||k.slice(2));
  if(/^n:/.test(k)){ const t = k.slice(3); return (k[2]==="d" ? "Dividing by " : "The ")+t+(k[2]==="d" ? "" : " times table"); }
  if(/^e:/.test(k)) return "Grammar: "+({caps:"capital letters",endmark:"end marks",wordclass:"word classes",conj:"joining words",tense:"past tense",pronprep:"pronouns and prepositions",apos:"apostrophes",speech:"speech marks",homo:"homophones",syn:"synonyms and antonyms",comma:"commas",clause:"clauses",modal:"modal verbs",figur:"figurative language",voice:"active and passive",formal:"formal language"}[k.slice(2)]||k.slice(2));
  if(/^a:/.test(k)) return "Australia: "+({symbols:"symbols",states:"states and territories",capitals:"capital cities",places:"famous places",landforms:"landforms",asia:"our neighbours"}[k.slice(2)]||k.slice(2));
  if(/^t:/.test(k)) return "Time: "+(TIME_LABEL[k.slice(2)]||k.slice(2));
  if(/^r:/.test(k)) return "Memory: "+(MEM_LABEL[k.slice(2)]||k.slice(2));
  if(/^k:/.test(k)) return "Facts: "+k.slice(2);
  if(/^y:/.test(k)) return "Science: "+(SCI_LABEL[k.slice(2)]||k.slice(2));
  if(/^g:/.test(k)){ const n=k.slice(2), b=n.split(":")[0]; return "Geography: "+(GEO_LABEL[b]||n); }
  if(/^[wdpx]:/.test(k)) return k.slice(2);
  const a = k.split(":"); return "sound “"+a[1]+"” ("+a[2]+")";
}
/* how each chapter (for this player's school year) is going */
function chapterSummaries(p){
  const log = p.log || [];
  return activeChs(p).map(ch=>{
    const YL = yearLevels(p, ch), d = p.done[ch]||{}, lvls = YL.filter(k=>d[k]>0), n = lvls.length;
    const avg = n ? lvls.reduce((a,k)=>a+d[k],0)/n : 0;
    const recent = log.filter(x=>x.ch===ch).slice(-6), ravg = recent.length ? recent.reduce((a,x)=>a+x.st,0)/recent.length : 0;
    const daily = !!CH[ch].daily, played = daily ? (p.c6&&p.c6.count||0) : n;
    let tag = "new", txt = "Not started yet";
    if(played){ const a = recent.length ? ravg : avg; if(a>=3.8){ tag="strong"; txt="Doing great"; } else if(a>=2.6){ tag="ok"; txt="Going well"; } else { tag="work"; txt="Needs more practice"; } }
    const cur = todayLevel(p, ch), more = YL.indexOf(cur) < YL.length-1, stuck = !daily && more && (d[cur]||0) === 1 ? levelPos(p, ch, cur) : 0;
    return {ch, n, avg, ravg, daily, played, tag, txt, stuck, more, max: YL.length, pct: daily ? 0 : Math.round(n/YL.length*100)};
  });
}
/* what a grown-up can do to help with one skill */
function skillTip(k){
  if(/^[wxpd]:/.test(k)) return "Look, say, cover, write, check: write it three times on paper, then spell it out loud.";
  if(/^n:/.test(k)) return "Say the table out loud together (in the car is great), then replay the Times Tables level.";
  if(/^m:wp/.test(k)) return "Read the problem together, then ask: what do we know, and what do we need to find? Draw a quick picture before working it out.";
  if(/^m:/.test(k)) return "Use real things at home, like coins, Lego or slices of toast, then replay the maths level.";
  if(/^e:/.test(k)) return "Read the tip page again, then spot examples together in a favourite book.";
  if(/^t:/.test(k)) return "Read clocks and timetables together during the day: “What time will we get there?”";
  if(/^y:/.test(k)) return "Read the “Let's learn first” pages together and try a small experiment or look outside.";
  if(/^[kga]:/.test(k)) return "Talk about it together, look it up on a map or in a book, then replay the level.";
  return "Say the sound together, then replay Say the Sounds or the matching Digraph Lesson.";
}
const areaName = k => (/^[wxpd]:/.test(k) ? "Spelling: " : "") + statLabel(k);
/* the strong and weak areas table, used in the report and the grown-up corner */
function areaTable(p, chs){
  const N = esc(p.name), items = Object.entries(p.stats||{}).map(([k,v])=>({k, ok:v.ok||0, miss:v.miss||0}));
  const weak = items.filter(r=>r.miss>r.ok || r.miss>=2).sort((a,b)=>(b.miss-b.ok)-(a.miss-a.ok)).slice(0,8);
  const good = items.filter(r=>r.ok>=3 && r.ok>=r.miss*3).sort((a,b)=>b.ok-a.ok).slice(0,4);
  const row = (area, how, todo, cls)=>`<tr class="${cls||""}"><td>${area}</td><td>${how}</td><td>${todo}</td></tr>`;
  const strongRows = chs.filter(c=>c.tag==="strong").map(c=>row(`${CH[c.ch].icon} <b>${CH[c.ch].name}</b>`, `🌟 Doing great${c.daily?"":` · ${c.avg.toFixed(1)} ⭐ average`}`,
      c.daily ? "Keep doing the daily test to remember every sound." : c.more ? `Let ${N} keep moving up, or try two levels a day.` : `Every level for this year is done! Replay for 5 stars, or try a new subtopic.`, "good"))
    .concat(good.map(r=>row(esc(areaName(r.k)), `✅ Right ${r.ok} time${r.ok===1?"":"s"}`, "Mastered. Praise it and move on to harder ones.", "good")));
  const weakRows = chs.filter(c=>c.tag==="work").map(c=>row(`${CH[c.ch].icon} <b>${CH[c.ch].name}</b>`, `🎯 Needs practice · ${c.avg.toFixed(1)} ⭐ average`,
      c.stuck ? `Level ${c.stuck} only got 1 star, so the next level is locked. Play it together and talk through the tricky bits.` : `Replay the level ${N} is on. Short, frequent practice works better than long sessions.`, "work"))
    .concat(weak.map(r=>row(esc(areaName(r.k)), `❌ Missed ${r.miss} · ✅ right ${r.ok}`, skillTip(r.k), "work")));
  const none = msg=>`<tr><td colspan="3" class="anone">${msg}</td></tr>`;
  return `<div class="atwrap"><table class="atable"><thead><tr><th>Area</th><th>How it's going</th><th>What to do</th></tr></thead><tbody>
    <tr class="agroup good"><td colspan="3">🌟 Strong areas</td></tr>${strongRows.join("") || none(`Strengths will show up as ${N} plays more.`)}
    <tr class="agroup work"><td colspan="3">🎯 Areas to work on</td></tr>${weakRows.join("") || none("Nothing is standing out yet. Great start!")}
  </tbody></table></div>`;
}
function reportScreen(){
  const p = P(), today = todayStr(), N = esc(p.name);
  const log = p.log || [];
  const days = [...new Set(log.map(x=>x.d))];
  const last7 = [...Array(7)].map((_,i)=>{ const d = addDaysStr(i-6), n = log.filter(x=>x.d===d).length; return {d, n, lab:new Date(d+"T12:00:00").toLocaleDateString(undefined,{weekday:"short"})}; });
  const maxN = Math.max(3, ...last7.map(x=>x.n));
  const streak = (p.streak.last===today || p.streak.last===yesterdayStr()) ? p.streak.n : 0;
  const chs = chapterSummaries(p);
  // suggestions
  const tips = [];
  const lastDay = days.length ? days[days.length-1] : "";
  const gap = lastDay ? Math.round((new Date(today)-new Date(lastDay))/864e5) : null;
  if(!log.length) tips.push(`📅 Start with one level a day. The report fills in as ${N} plays.`);
  else if(gap>=2) tips.push(`📅 ${N} last played ${gap} days ago. Even one short level a day keeps the habit going and ${N}'s streak alive.`);
  else if(gap===1) tips.push(`📅 One level today keeps ${N}'s streak going.`);
  const notStarted = chs.filter(c=>c.tag==="new" && !c.daily);
  if(notStarted.length && log.length) tips.push(`🌈 Not tried yet: ${notStarted.map(c=>CH[c.ch].icon+" "+CH[c.ch].name).join(", ")}. A bit of variety keeps it fun.`);
  if(p.micMode!=="mic" && SR) tips.push("🎤 Reading Rocket can listen through the microphone and show which words were read correctly (turn it on in Reading Rocket's level list).");
  tips.push("📋 The Strong and weak areas table at the top shows what to do for each area.");
  tips.push("💬 Praise effort, not just stars: “I loved how you kept trying!”");
  const bar = pct=>`<div class="rbar"><div style="width:${pct}%"></div></div>`;
  const totalLv = chs.reduce((a,c)=>a+(c.daily?0:c.n),0);
  view(`<div class="card report" style="text-align:left">
    <h2 style="text-align:center">📊 ${esc(p.name)}'s Progress Report</h2>
    <p style="text-align:center;margin:0;font-size:16px">${new Date().toLocaleDateString(undefined,{day:"numeric",month:"long",year:"numeric"})}</p>
    <div class="row rtiles">
      <div class="rt"><div class="rn">🔥 ${streak}</div><div>day streak</div></div>
      <div class="rt"><div class="rn">⭐ ${p.points}</div><div>points</div></div>
      <div class="rt"><div class="rn">✅ ${totalLv}</div><div>levels finished</div></div>
      <div class="rt"><div class="rn">📅 ${days.length}</div><div>days played</div></div>
    </div>
    <h3>This week</h3>
    <div class="rweek">${last7.map(x=>`<div class="rd"><div class="rcol"><div style="height:${Math.round(x.n/maxN*100)}%"></div></div><div class="rl">${x.n||"·"}</div><div class="rl">${x.lab}</div></div>`).join("")}</div>
    <div style="font-size:14px;text-align:center">Levels finished each day. The day-by-day record starts from when this report was added.</div>
    <h3>📋 Strong and weak areas</h3>
    ${areaTable(p, chs)}
    <h3>How ${N} is doing in each chapter</h3>
    ${chs.map(c=>`<div class="rchap"><div class="rtop"><b>${CH[c.ch].icon} ${CH[c.ch].name}</b><span class="rtag ${c.tag}">${c.txt}</span></div>
      ${c.daily ? `<div style="font-size:16px">Finished ${c.played} time${c.played===1?"":"s"}</div>` : `${bar(c.pct)}<div style="font-size:16px">${c.n} of ${c.max} levels finished${c.n?` · average ${c.avg.toFixed(1)} of 5 ⭐`:""}</div>`}</div>`).join("")}
    <h3>💡 Suggestions for this week</h3>
    <ul class="rtips">${tips.map(t=>`<li>${t}</li>`).join("")}</ul>
    <div class="row noprint"><button class="small ghost" id="rprint">🖨️ Print or save as PDF</button><button class="small" id="rback">⬅ Back to Grown-up corner</button></div>
  </div>`, ()=>{ $("#rback").onclick = ()=>showGrownUp(); $("#rprint").onclick = ()=>window.print(); }, {tab:"me"});
}
function bindRestore(){
  $("#imp").onclick = ()=>$("#file").click();
  $("#file").onchange = e=>{
    const f = e.target.files[0]; if(!f) return;
    const r = new FileReader();
    r.onload = ()=>{ try{ const d = JSON.parse(r.result); if(!d.profiles) throw 0; restoreDB(d); alert("Backup restored!"); profilesScreen(); }catch(err){ alert("That file doesn't look like a Little Explorers Quest backup."); } };
    r.readAsText(f);
  };
}
function removeButtons(after){
  $$("[data-rm]").forEach(b=>b.onclick=()=>{
    const x = DB.profiles.find(y=>y.id===b.dataset.rm); if(!x) return;
    askConfirm("Remove "+x.name+" and all their progress? This can't be undone (save a backup first if unsure).", "Remove", ()=>{
      removePlayer(x.id); saveDB(); try{ clearTimeout(CS.timer); cloudSync(); }catch(e){} after();
    });
  });
}
/* Grown-up corner opened from the "Who is playing?" screen (no player chosen yet) */
function grownUpAll(){
  view(`<div class="card" style="text-align:left"><h2>👩‍👧 Grown-up corner</h2>
    <h3>Players on this device</h3>
    <div class="row" style="justify-content:flex-start">${DB.profiles.map(x=>`<div class="card" style="margin:4px;padding:8px 12px;display:flex;align-items:center;gap:8px">${avatarSVG(x,44)}<b>${esc(x.name)}</b><button class="small" data-open="${x.id}">📊 Open</button><button class="small alt" data-rm="${x.id}">🗑 Remove</button></div>`).join("") || "<p>No players yet.</p>"}</div>
    <h3>Backup</h3><div class="row"><button class="small" id="exp">💾 Save a backup file</button><button class="small ghost" id="imp">📂 Restore from backup</button></div>
    <input type="file" id="file" accept=".json" style="display:none">
    <h3>Security and privacy</h3><div class="row"><button class="small ghost" id="voiceBtn">🔊 Voice</button><button class="small ghost" id="chpin">🔑 Change grown-up PIN</button><button class="small ghost" id="priv">🔒 Privacy policy</button></div>
    <div class="row"><button class="small" id="gback">⬅ Back</button></div></div>`, ()=>{
    $$("[data-open]").forEach(b=>b.onclick=()=>{ DB.current = b.dataset.open; saveDB(); applyTheme(); showGrownUp(); });
    removeButtons(grownUpAll);
    $("#exp").onclick = ()=>{ downloadBackup(); grownUpAll(); };
    $("#voiceBtn").onclick = voiceDialog;
    $("#chpin").onclick = ()=>setPinDialog("Change grown-up PIN", grownUpAll);
    $("#priv").onclick = ()=>openExternal(new URL("privacy.html", location.href).href);
    $("#gback").onclick = profilesScreen;
    bindRestore();
  }, {bare:true});
}
let guTab = "progress";
function showGrownUp(tab){
  if(tab) guTab = tab;
  const p = P(), on = (id, fn)=>{ const e = $("#"+id); if(e) e.onclick = fn; };
  const standalone = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
  const tabs = [["progress","📊 Progress"],["levels","🎒 Levels"],["settings","⚙️ Settings"]];
  let body = "";
  if(guTab==="progress") body = `
    <div style="text-align:center"><button class="ok" id="rep">📊 Full progress report &amp; suggestions</button></div>
    <h3>📋 Strong and weak areas</h3>${areaTable(p, chapterSummaries(p))}`;
  else if(guTab==="levels") body = `
    <p style="font-size:18px;margin:4px 0">${yearInfo(p.year) ? `${esc(p.name)} is in <b>${yearInfo(p.year).name}</b> (${yearInfo(p.year).stage}, usually age ${yearInfo(p.year).age}). Only levels for this year are shown.` : "No school year set yet."}</p>
    <button class="small ok" id="chYear">🎒 Change school year</button>
    <div class="lvlist">${activeChs(p).map(ch=>CH[ch].daily ? `<div class="lvrow"><span>${CH[ch].icon} ${CH[ch].name}: finished ${(p.c6&&p.c6.count)||0} times</span></div>`
      : `<div class="lvrow"><span>${CH[ch].icon} ${CH[ch].name}: ${yearDone(p,ch) ? `🏆 all ${yearLevels(p,ch).length} done${xCount(p,ch) ? `, extra levels ${Object.values((p.xdone||{})[ch]||{}).filter(s=>s>=2).length} of ${xCount(p,ch)}` : ""}` : `level <b>${levelPos(p,ch,todayLevel(p,ch))}</b> of ${yearLevels(p,ch).length}`}</span><span>${yearDone(p,ch) ? `<button class="small ok" data-xadd="${ch}">➕ Add ${XPACK} harder levels</button>` : ""}<button class="small ghost" data-unl="${ch}">🔓 Levels</button></span></div>`).join("")}</div>`;
  else body = `
    ${FS.state==="unsupported" ? "" : `<h3>💾 Auto-save file</h3><p style="font-size:18px">${FS.state==="ready"?"✅ On. Progress is saved to a file on this computer after every change, so clearing the browser will not lose it.":FS.state==="needs"?"⏸ Paused. Tap the button to turn it back on.":"Not set up yet. Choose a file once (for example in Documents) and progress saves there automatically."}</p>${FS.state==="none"?`<button class="small ok" id="fsPick">💾 Choose auto-save file</button>`:""}${FS.state==="needs"?`<button class="small ok" id="fsOn2">▶ Turn auto-save on</button>`:""}${FS.state==="ready"?`<button class="small ghost" id="fsPick">Change file</button>`:""}`}
    ${cloudSection()}
    ${standalone ? "" : `<h3>📲 Install as an app</h3><p style="font-size:18px">${INSTALL?"Add Little Explorers Quest to this device so it opens in its own window with its own icon.":"On a computer, use the install icon in the address bar of Chrome or Edge. On an iPad or iPhone, tap Share, then Add to Home Screen."}</p>${INSTALL?`<button class="small ok" id="inst">📲 Install now</button>`:""}`}
    <h3>💾 Backup</h3><p style="font-size:18px">Last backup: <b>${p.lastBackup||"never"}</b>. The home screen reminds you each week.</p>
    <div class="row"><button class="small" id="exp">💾 Save a backup file</button><button class="small ghost" id="imp">📂 Restore from backup</button></div>
    <input type="file" id="file" accept=".json" style="display:none">
    <h3>🔊 Sound and reading checking</h3><p style="font-size:18px">How Say the Sounds and Reading Rocket check that ${esc(p.name)} said it right.</p>
    <div class="row" style="justify-content:flex-start"><button class="opt ${SR&&p.micMode==="mic"?"on":"ghost"}" id="modeM" ${SR?"":"disabled"}>🎤 Microphone listens (recommended)</button><button class="opt ${SR&&p.micMode==="mic"?"ghost":"on"}" id="modeG">👩‍👧 Grown-up listens and taps</button></div>
    ${!SR?`<p style="font-size:16px">This browser can't listen. Use Chrome, Edge or Safari to use the microphone.</p>`:p.micMode==="mic"?`<div class="row" style="justify-content:flex-start"><button class="small" id="micTest">🎤 Test microphone</button><span id="micOut" style="font-size:17px"></span></div>
    <details style="font-size:16px"><summary>Mic help</summary><ol><li>Use <b>Chrome</b>, <b>Edge</b> or <b>Safari</b> and be online.</li><li>Tap <b>Allow</b> when asked for the microphone.</li><li>Windows: Settings, Privacy &amp; security, Microphone: allow your browser.</li></ol></details>`:""}
    <h3>👥 Players on this device</h3><div class="row" style="justify-content:flex-start">${DB.profiles.map(x=>`<div class="card" style="margin:4px;padding:8px 12px;display:flex;align-items:center;gap:8px">${avatarSVG(x,44)}<b>${esc(x.name)}</b><button class="small alt" data-rm="${x.id}">🗑 Remove</button></div>`).join("")}</div>
    <h3>🔒 Security and privacy</h3><div class="row"><button class="small ghost" id="voiceBtn">🔊 Voice</button><button class="small ghost" id="chpin">🔑 Change grown-up PIN</button><button class="small ghost" id="priv">🔒 Privacy policy</button></div>`;
  view(`<div class="card" style="text-align:left"><h2>👩‍👧 Grown-up corner: ${esc(p.name)}</h2>
    <div class="gutabs" role="tablist">${tabs.map(([k,n])=>`<button class="opt ${guTab===k?"on":"ghost"}" data-gt="${k}" role="tab" aria-selected="${guTab===k}">${n}</button>`).join("")}</div>
    ${body}</div>`, ()=>{
      $$("[data-gt]").forEach(b=>b.onclick=()=>showGrownUp(b.dataset.gt));
      on("rep", reportScreen);
      on("chYear", ()=>changeYearDialog(p));
      $$("[data-unl]").forEach(b=>b.onclick=()=>unlockDialog(p, b.dataset.unl));
      $$("[data-xadd]").forEach(b=>b.onclick=()=>addExtraLevels(b.dataset.xadd, ()=>showGrownUp("levels"), true));
      removeButtons(()=>{ if(DB.current) showGrownUp(); else profilesScreen(); });
      on("voiceBtn", voiceDialog);
      on("chpin", ()=>setPinDialog("Change grown-up PIN", showGrownUp));
      on("priv", ()=>openExternal(new URL("privacy.html", location.href).href));
      on("modeG", ()=>{ setMicMode(false); showGrownUp("settings"); });
      on("modeM", ()=>{ setMicMode(true); showGrownUp("settings"); });
      on("micTest", ()=>{ const out = $("#micOut"); out.textContent = "Asking for the microphone… say “hello”";
        listen(alts=>{ out.innerHTML = `<span class="good-t">✅ It works! I heard: “${esc(alts[0])}”</span>`; },
               err=>{ out.innerHTML = `<span class="bad-t">${esc(micMessage(err))}</span>`; },
               ()=>{ out.textContent = "🎧 Listening… say “hello”"; }); });
      on("cloudDel", ()=>askConfirm("Delete your cloud account and everything saved online? Progress on this device stays.", "Delete account", async()=>{ const r = await Cloud.deleteAll(); CS.msg = r.ok ? "" : r.error; showGrownUp(); }));
      on("exp", ()=>{ downloadBackup(); showGrownUp(); });
      on("inst", async()=>{ INSTALL.prompt(); await INSTALL.userChoice; INSTALL = null; showGrownUp(); });
      on("cloudIn", ()=>cloudSignInScreen("", {mode:"in", back:()=>showGrownUp("settings")}));
      const cn = $("#cloudNow"); if(cn) cn.onclick = async()=>{ cn.disabled = true; await cloudSync(); showGrownUp(); };
      on("cloudOut", async()=>{ await Cloud.signOut(); showGrownUp(); });
      on("fsPick", async()=>{ await fsPick(); showGrownUp(); });
      on("fsOn2", async()=>{ await fsAllow(); showGrownUp(); });
      if($("#imp")) bindRestore();
    }, {tab:"me"});
}

/* ---- school year and level controls for grown-ups ---- */
function changeYearDialog(p){
  let sel = p.year;
  const draw = ()=>showModal(`<h2>🎒 ${esc(p.name)}'s school year</h2><p style="font-size:17px">Pick the NSW school year. ${esc(p.name)} will see the levels for that year. Stars already earned are kept.</p>
    ${yearPicker(sel)}<div class="row"><button class="ghost" id="yNo">Cancel</button><button class="ok" id="yOk">Save</button></div>`, m=>{
      $$("[data-yr]").forEach(b=>b.onclick=()=>{ sel = b.dataset.yr; draw(); });
      $("#yNo").onclick = closeModal;
      $("#yOk").onclick = ()=>{ setYear(p, sel); closeModal(); showGrownUp(); };
    });
  draw();
}
/* the name of a level, for the grown-up level list */
function levelName(ch, lv){
  const A = {c1:WORD_LEVELS, c4:PICTURE_LEVELS, c5:DETECTIVE, c8:READING, c7:MATH_LEVELS, c9:TIME_LEVELS, c10:WONDER_LEVELS, c11:GEO_LEVELS, c12:COUNTRY_LEVELS, c13:SCI_LEVELS_LIVING, c14:SCI_LEVELS_LAB, c15:TT_LEVELS, c16:GRAMMAR_LEVELS, c17:AUS_LEVELS, c18:MEMORY_LEVELS}[ch];
  if(A && A[lv-1]) return A[lv-1].name;
  if(ch==="c2") return "Sound group "+lv+": "+(SOUND_GROUPS[lv]||[]).map(x=>x[0]).join(" ");
  if(ch==="c3" && LESSONS[lv-1]) return `The digraph “${LESSONS[lv-1].dg}”`;
  return "Level "+lv;
}
/* unlock levels so a child can skip ahead: everything up to the chosen level opens */
function unlockDialog(p, ch){
  const L = yearLevels(p, ch);
  const draw = ()=>showModal(`<h2>${CH[ch].icon} ${CH[ch].name}</h2><p style="font-size:16px;margin:4px 0">Levels for ${yearInfo(p.year)?yearInfo(p.year).name:"this player"}. Tap a locked level to unlock it and every level before it.</p>
    <div class="lvpick">${L.map((lv,i)=>{ const open = isOpen(p, ch, lv), st = p.done[ch][lv]||0;
      return `<button class="small ${open?"ghost":""}" data-lv="${lv}" ${open?"disabled":""}><b>${i+1}.</b> ${esc(levelName(ch, lv))} ${open?(st?starRow(st,14):"✅ open"):"🔒"}</button>`; }).join("")}</div>
    <div class="row"><button class="small alt" id="uAll">🔓 Unlock all ${L.length}</button><button class="ok" id="uDone">Done</button></div>`, m=>{
      const unlockTo = lv=>{ p.prog[ch] = Math.max(p.prog[ch]||1, lv); saveDB(); draw(); };
      $$(".lvpick [data-lv]").forEach(b=>b.onclick=()=>unlockTo(+b.dataset.lv));
      $("#uAll").onclick = ()=>unlockTo(L[L.length-1]);
      $("#uDone").onclick = ()=>{ closeModal(); showGrownUp(); };
    });
  draw();
}

/* Choose which voice reads words aloud (each device has its own voices) */
function voiceDialog(){
  const vs = englishVoices(), cur = getVoice(), saved = _lsGet(VOICE_KEY);
  const help = hasAusVoice() ? "" : `<p style="font-size:16px;background:#fff3cd;border-radius:12px;padding:8px 12px">No Australian voice is installed on this device, so it is using the closest one. To add one:<br><b>Mac:</b> System Settings → Accessibility → Spoken Content → System voice → Manage Voices → English (Australia), then pick Karen or Lee.<br><b>iPhone/iPad:</b> Settings → Accessibility → Spoken Content → Voices → English → Australia.<br><b>Windows:</b> Settings → Time &amp; language → Speech → Add voices → English (Australia).<br>Then reload this page.</p>`;
  showModal(`<h2>🔊 Voice</h2><p style="font-size:17px">Pick the voice that reads words aloud. Australian voices are listed first.</p>${help}
    <select id="vsel" style="font-size:18px;padding:8px;border-radius:12px;max-width:100%"><option value="">Automatic (best Australian voice)</option>${vs.map(v=>`<option value="${esc(v.voiceURI||v.name)}" ${saved&&(saved===v.voiceURI||saved===v.name)?"selected":""}>${esc(v.name)} — ${esc(v.lang)}</option>`).join("")}</select>
    <p style="font-size:15px;color:#666">Now using: ${cur?esc(cur.name)+" ("+esc(cur.lang)+")":"the device default"}</p>
    <div class="row"><button class="small" id="vtest">▶ Test</button><button class="ghost" id="vno">Close</button><button class="ok" id="vok">Save</button></div>`, m=>{
    const pick = ()=>{ setVoicePref($("#vsel").value); };
    $("#vtest").onclick = ()=>{ pick(); speak("Hello! Where do fish live? Let's learn about Canberra and Uluru."); };
    $("#vno").onclick = ()=>{ setVoicePref(saved); closeModal(); };
    $("#vok").onclick = ()=>{ pick(); closeModal(); };
  });
}
