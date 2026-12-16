/* =============================================================
   GROWN-UP CORNER
   ============================================================= */
function grownUp(){ askPin("Grown-up corner", showGrownUp); }
function cloudSection(){
  if(typeof Cloud==="undefined" || !Cloud.on) return `<h3>☁️ Cloud sync</h3><p style="font-size:18px">Not turned on. It would let progress follow her to other devices. See SETUP-CLOUD.md in the project to switch it on.</p>`;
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
  if(/^k:/.test(k)) return "Facts: "+k.slice(2);
  if(/^y:/.test(k)) return "Science: "+(SCI_LABEL[k.slice(2)]||k.slice(2));
  if(/^g:/.test(k)){ const n=k.slice(2), b=n.split(":")[0]; return "Geography: "+(GEO_LABEL[b]||n); }
  if(/^[wdpx]:/.test(k)) return k.slice(2);
  const a = k.split(":"); return "sound “"+a[1]+"” ("+a[2]+")";
}
function reportScreen(){
  const p = P(), today = todayStr();
  const log = p.log || [];
  const days = [...new Set(log.map(x=>x.d))];
  const last7 = [...Array(7)].map((_,i)=>{ const d = addDaysStr(i-6), n = log.filter(x=>x.d===d).length; return {d, n, lab:new Date(d+"T12:00:00").toLocaleDateString(undefined,{weekday:"short"})}; });
  const maxN = Math.max(3, ...last7.map(x=>x.n));
  const streak = (p.streak.last===today || p.streak.last===yesterdayStr()) ? p.streak.n : 0;
  // chapter summaries
  const chs = activeChs(p).map(ch=>{
    const YL = yearLevels(p, ch), d = p.done[ch]||{}, lvls = YL.filter(k=>d[k]>0), n = lvls.length;
    const avg = n ? lvls.reduce((a,k)=>a+d[k],0)/n : 0;
    const recent = log.filter(x=>x.ch===ch).slice(-6), ravg = recent.length ? recent.reduce((a,x)=>a+x.st,0)/recent.length : 0;
    const daily = !!CH[ch].daily, played = daily ? (p.c6&&p.c6.count||0) : n;
    let tag = "new", txt = "Not started yet";
    if(played){ const a = recent.length ? ravg : avg; if(a>=3.8){ tag="strong"; txt="Doing great"; } else if(a>=2.6){ tag="ok"; txt="Going well"; } else { tag="work"; txt="Needs more practice"; } }
    const cur = todayLevel(p, ch), more = YL.indexOf(cur) < YL.length-1, stuck = !daily && more && (d[cur]||0) === 1 ? levelPos(p, ch, cur) : 0;
    return {ch, n, avg, ravg, daily, played, tag, txt, stuck, more, max: YL.length, pct: daily ? 0 : Math.round(n/YL.length*100)};
  });
  // weak and strong items
  const items = Object.entries(p.stats).map(([k,v])=>({k, ...v}));
  const weak = items.filter(r=>r.miss>r.ok || r.miss>=2).sort((a,b)=>(b.miss-b.ok)-(a.miss-a.ok)).slice(0,12);
  const mastered = items.filter(r=>r.ok>=2 && r.ok>=r.miss*2).length;
  const weakWords = weak.filter(r=>/^[wxpd]:/.test(r.k)), weakSounds = weak.filter(r=>/^s:/.test(r.k)||(!/^[wxpdmtkgy]:/.test(r.k))), weakMaths = weak.filter(r=>/^[mn]:/.test(r.k));
  // suggestions
  const tips = [];
  const lastDay = days.length ? days[days.length-1] : "";
  const gap = lastDay ? Math.round((new Date(today)-new Date(lastDay))/864e5) : null;
  if(!log.length) tips.push("📅 Start with one level a day. The report fills in as she plays.");
  else if(gap>=2) tips.push(`📅 She last played ${gap} days ago. Even one short level a day keeps the habit going and her streak alive.`);
  else if(gap===1) tips.push("📅 One level today keeps her streak going.");
  chs.filter(c=>c.tag==="work" && !c.stuck).forEach(c=>tips.push(`🎯 ${CH[c.ch].icon} <b>${CH[c.ch].name}</b>: replay the level she's on to earn more stars. Short, repeated practice works better than long sessions.`));
  chs.filter(c=>c.stuck).forEach(c=>tips.push(`🔓 ${CH[c.ch].icon} <b>${CH[c.ch].name}</b>: Level ${c.stuck} only got 1 star, so the next level is still locked. Do it with her and talk through the tricky bits.`));
  if(weakWords.length) tips.push(`✏️ Practise these words together on paper or out loud: <b>${weakWords.slice(0,6).map(r=>esc(statLabel(r.k))).join(", ")}</b>. Look, say, cover, write, check.`);
  if(weakSounds.length) tips.push(`🔊 Sounds to revisit: <b>${weakSounds.slice(0,5).map(r=>esc(statLabel(r.k))).join(", ")}</b>. Replay the Say the Sounds chapter or the matching Digraph Lesson.`);
  if(weakMaths.length) tips.push(`🔢 Maths to revisit: <b>${weakMaths.slice(0,4).map(r=>esc(statLabel(r.k).replace("Maths: ",""))).join(", ")}</b>. Use real things at home, like counting toast or coins.`);
  const weakGK = weak.filter(r=>/^[tkgyae]:/.test(r.k));
  if(weakGK.length) tips.push(`🌍 General knowledge to revisit: <b>${weakGK.slice(0,4).map(r=>esc(statLabel(r.k).replace(/^(Time|Facts|Geography|Science|Grammar|Australia): /,""))).join(", ")}</b>. Talk about these in everyday life, like reading the kitchen clock together.`);
  const strongs = chs.filter(c=>c.tag==="strong");
  strongs.forEach(c=>{ if(!c.daily && c.more) tips.push(`🚀 ${CH[c.ch].icon} <b>${CH[c.ch].name}</b> is going really well. Let her keep moving up, or do two levels a day to go faster.`); });
  const notStarted = chs.filter(c=>c.tag==="new" && !c.daily);
  if(notStarted.length && log.length) tips.push(`🌈 Not tried yet: ${notStarted.map(c=>CH[c.ch].icon+" "+CH[c.ch].name).join(", ")}. A bit of variety keeps it fun.`);
  if(p.micMode!=="mic" && SR) tips.push("🎤 Reading Rocket can listen through the microphone and show which words she read correctly (turn it on in Reading Rocket's level list).");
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
    <h3>How she's doing in each chapter</h3>
    ${chs.map(c=>`<div class="rchap"><div class="rtop"><b>${CH[c.ch].icon} ${CH[c.ch].name}</b><span class="rtag ${c.tag}">${c.txt}</span></div>
      ${c.daily ? `<div style="font-size:16px">Finished ${c.played} time${c.played===1?"":"s"}</div>` : `${bar(c.pct)}<div style="font-size:16px">${c.n} of ${c.max} levels finished${c.n?` · average ${c.avg.toFixed(1)} of 5 ⭐`:""}</div>`}</div>`).join("")}
    <h3>🌟 Strengths</h3>
    <p style="font-size:18px">${strongs.length ? strongs.map(c=>CH[c.ch].icon+" "+CH[c.ch].name).join(", ")+" are going really well. " : ""}${mastered ? `She has got <b>${mastered}</b> word${mastered===1?"":"s"} and skills right again and again.` : (strongs.length?"":"Strengths will show up as she plays more.")}</p>
    <h3>🔍 Areas to improve</h3>
    ${weak.length ? `<div class="rweak">${weak.map(r=>`<span class="rchip">${esc(statLabel(r.k))} <small>missed ${r.miss}</small></span>`).join("")}</div>` : `<p style="font-size:18px">Nothing is standing out yet. Great start!</p>`}
    <h3>💡 Suggestions for this week</h3>
    <ul class="rtips">${tips.map(t=>`<li>${t}</li>`).join("")}</ul>
    <div class="row noprint"><button class="small ghost" id="rprint">🖨️ Print or save as PDF</button><button class="small" id="rback">⬅ Back to Grown-up corner</button></div>
  </div>`, ()=>{ $("#rback").onclick = showGrownUp; $("#rprint").onclick = ()=>window.print(); });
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
function showGrownUp(){
  const p = P();
  const rows = Object.entries(p.stats).map(([k,v])=>({k, ...v})).filter(r=>r.miss>0).sort((a,b)=>b.miss-a.miss);
  const label = statLabel;
    view(`<div class="card" style="text-align:left"><h2>👩‍👧 Grown-up corner: ${esc(p.name)}</h2>
    <div style="text-align:center"><button class="ok" id="rep">📊 Progress report &amp; suggestions</button></div>
    <h3>🎒 School year and levels</h3>
    <p style="font-size:18px;margin:4px 0">${yearInfo(p.year) ? `${esc(p.name)} is in <b>${yearInfo(p.year).name}</b> (${yearInfo(p.year).stage}, usually age ${yearInfo(p.year).age}). Only levels for this year are shown.` : "No school year set yet."}</p>
    <button class="small ok" id="chYear">🎒 Change school year</button>
    <div class="lvlist">${activeChs(p).map(ch=>CH[ch].daily ? `<div class="lvrow"><span>${CH[ch].icon} ${CH[ch].name}: finished ${(p.c6&&p.c6.count)||0} times</span></div>`
      : `<div class="lvrow"><span>${CH[ch].icon} ${CH[ch].name}: level <b>${levelPos(p,ch,todayLevel(p,ch))}</b> of ${yearLevels(p,ch).length}</span><button class="small ghost" data-unl="${ch}">🔓 Levels</button></div>`).join("")}</div>
    <h3>Needs more practice</h3>
    <p style="font-size:18px">${rows.length ? rows.map(r=>`<b>${esc(label(r.k))}</b> (missed ${r.miss}, right ${r.ok})`).join(" · ") : "Nothing yet!"}</p>
    <h3>Auto-save file</h3><p style="font-size:18px">${FS.state==="unsupported"?"Not available in this browser. Use Chrome or Edge on the laptop.":FS.state==="ready"?"✅ On. Progress is saved to a file on this computer after every change, so clearing the browser will not lose it.":FS.state==="needs"?"⏸ Paused. Tap the button to turn it back on.":"Not set up yet. Choose a file once (for example in Documents) and progress saves there automatically."}</p>${FS.state==="none"?`<button class="small ok" id="fsPick">💾 Choose auto-save file</button>`:""}${FS.state==="needs"?`<button class="small ok" id="fsOn2">▶ Turn auto-save on</button>`:""}${FS.state==="ready"?`<button class="small ghost" id="fsPick">Change file</button>`:""}
    ${cloudSection()}
    <h3>📲 Install as an app</h3><p style="font-size:18px">${INSTALL?"Add Little Explorers Quest to this device so it opens in its own window with its own icon.":"On a computer, use the install icon in the address bar of Chrome or Edge. On an iPad or iPhone, tap Share, then Add to Home Screen."}</p>${INSTALL?`<button class="small ok" id="inst">📲 Install now</button>`:""}
    <h3>Backup</h3><p style="font-size:18px">Last backup: <b>${p.lastBackup||"never"}</b>. The home screen reminds you each week.</p><h3>Sound checking</h3><p style="font-size:18px">Currently: <b>${p.micMode==="mic"?"microphone listens":"grown-up taps “Said it”"}</b>. Change it in Chapter 2 → All levels.</p>
    <div class="row"><button class="small" id="exp">💾 Save a backup file</button><button class="small ghost" id="imp">📂 Restore from backup</button></div>
    <input type="file" id="file" accept=".json" style="display:none">
    <h3>Players on this device</h3><div class="row" style="justify-content:flex-start">${DB.profiles.map(x=>`<div class="card" style="margin:4px;padding:8px 12px;display:flex;align-items:center;gap:8px">${avatarSVG(x,44)}<b>${esc(x.name)}</b><button class="small alt" data-rm="${x.id}">🗑 Remove</button></div>`).join("")}</div>
    <h3>Security and privacy</h3><div class="row"><button class="small ghost" id="voiceBtn">🔊 Voice</button><button class="small ghost" id="chpin">🔑 Change grown-up PIN</button><button class="small ghost" id="priv">🔒 Privacy policy</button></div></div>`, ()=>{
      $("#rep").onclick = reportScreen;
      $("#chYear").onclick = ()=>changeYearDialog(p);
      $$("[data-unl]").forEach(b=>b.onclick=()=>unlockDialog(p, b.dataset.unl));
      removeButtons(()=>{ if(DB.current) showGrownUp(); else profilesScreen(); });
      $("#voiceBtn").onclick = voiceDialog;
      $("#chpin").onclick = ()=>setPinDialog("Change grown-up PIN", showGrownUp);
      $("#priv").onclick = ()=>openExternal(new URL("privacy.html", location.href).href);
      const cd = $("#cloudDel"); if(cd) cd.onclick = ()=>askConfirm("Delete your cloud account and everything saved online? Progress on this device stays.", "Delete account", async()=>{ const r = await Cloud.deleteAll(); if(!r.ok){ CS.msg = r.error; } else { CS.msg = ""; } showGrownUp(); });
      $("#exp").onclick = ()=>{ downloadBackup(); showGrownUp(); };
      const ins = $("#inst"); if(ins) ins.onclick = async()=>{ INSTALL.prompt(); await INSTALL.userChoice; INSTALL = null; showGrownUp(); };
      const ci = $("#cloudIn"); if(ci) ci.onclick = ()=>cloudSignInScreen();
      const cn = $("#cloudNow"); if(cn) cn.onclick = async()=>{ cn.disabled = true; await cloudSync(); showGrownUp(); };
      const co = $("#cloudOut"); if(co) co.onclick = async()=>{ await Cloud.signOut(); showGrownUp(); };
      const fp = $("#fsPick"); if(fp) fp.onclick = async()=>{ await fsPick(); showGrownUp(); };
      const f2 = $("#fsOn2"); if(f2) f2.onclick = async()=>{ await fsAllow(); showGrownUp(); };
      bindRestore();
    });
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
  const A = {c1:WORD_LEVELS, c4:PICTURE_LEVELS, c5:DETECTIVE, c8:READING, c7:MATH_LEVELS, c9:TIME_LEVELS, c10:WONDER_LEVELS, c11:GEO_LEVELS, c12:COUNTRY_LEVELS, c13:SCI_LEVELS_LIVING, c14:SCI_LEVELS_LAB}[ch];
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
