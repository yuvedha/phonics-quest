/* =============================================================
   SAVE DATA
   ============================================================= */
let DB = loadDB();
function loadDB(){
  try{ const d = JSON.parse(localStorage.getItem("phonicsQuestSave")); if(d && d.profiles){ d.profiles.forEach(ensure); return d; } }catch(e){}
  return {profiles:[], current:null};
}
/* The grown-up PIN travels with the cloud copy so every device uses the same one */
function pinForSync(){ try{ const p = pinStored(); if(p) return {salt:p.salt, hash:p.hash, t:p.t||0}; if(_ls(PIN_MODE_KEY)==="legacy") return {legacy:true, t:0}; }catch(e){} return undefined; }
function mergePin(rp){
  if(!rp) return false;
  try{
    const lp = pinStored();
    if(rp.legacy){ if(!lp && _ls(PIN_MODE_KEY)!=="legacy"){ localStorage.setItem(PIN_MODE_KEY,"legacy"); return true; } return false; }
    if(rp.salt && rp.hash && (!lp || (rp.t||0) > (lp.t||0))){ localStorage.setItem(PIN_KEY, JSON.stringify({salt:rp.salt, hash:rp.hash, t:rp.t||0})); return true; }
  }catch(e){}
  return false;
}
function persist(){ try{ DB.pin = pinForSync(); }catch(e){} try{ localStorage.setItem("phonicsQuestSave", JSON.stringify(DB)); }catch(e){} try{ scheduleFileSave(); }catch(e){} }
function saveDB(){ try{ const cp = P(); if(cp) cp.upd = Date.now(); }catch(e){} persist(); try{ scheduleCloud(); }catch(e){} }
function ensure(p){
  p.avatar = Object.assign({}, AV_DEFAULT, p.avatar||{});
  p.owned = p.owned || ["bg0"];
  ["bg0","t0"].forEach(id=>{ if(!p.owned.includes(id)) p.owned.push(id); });
  if(p.owned.includes("h2") && !p.owned.includes("ha1")) p.owned.push("ha1");
  p.equipped = p.equipped || {};
  if(p.equipped.hat==="h2"){ p.equipped.hairacc = "ha1"; delete p.equipped.hat; }
  if(p.equipped.outfit){ if(item(p.equipped.outfit) && item(p.equipped.outfit).slot==="costume") p.equipped.costume = p.equipped.outfit; delete p.equipped.outfit; }
  Object.keys(p.equipped).forEach(k=>{ const it = item(p.equipped[k]); if(!it){ delete p.equipped[k]; } else if(it.slot!==k){ delete p.equipped[k]; p.equipped[it.slot] = it.id; } });
  p.equipped.bg = p.equipped.bg || "bg0"; p.equipped.theme = p.equipped.theme || "t0";
  p.stats = p.stats || {}; p.done = p.done || {};
  p.prog = p.prog || {};
  CHS.forEach(k=>{ p.done[k] = p.done[k] || {}; p.prog[k] = p.prog[k] || 1; });
  p.c6 = p.c6 || {seen:{}, recent:[], count:0};
  p.log = p.log || [];
  p.extra = p.extra || {}; p.xdone = p.xdone || {};   // extra levels added by a grown-up (js/extra.js)
  if(!p.stars5){ const up = {2:3, 3:4}; CHS.forEach(k=>{ const d = p.done[k]; Object.keys(d).forEach(l=>{ d[l] = up[d[l]] || d[l]; }); }); p.log.forEach(x=>{ x.st = up[x.st] || x.st; }); p.stars5 = 1; }   // stars were out of 3, now out of 5
  p.daily = p.daily || {date:"", chapters:[], count:0};
  p.streak = p.streak || {last:"", n:0};
  p.points = p.points || 0;
  if(!p.micChosen) p.micMode = "mic";   // the microphone is the default; a grown-up can switch to "grown-up listens" in Settings
  p.created = p.created || new Date().toLocaleDateString("en-CA");
}
const P = () => DB.profiles.find(p=>p.id===DB.current);
function newProfile(name, avatar){
  const p = {id:"p"+Date.now()+Math.random().toString(36).slice(2,5), name, avatar, points:0};
  ensure(p); DB.profiles.push(p); DB.current = p.id; saveDB(); return p;
}
function stat(key){ const p=P(); return p.stats[key] || (p.stats[key] = {ok:0, miss:0}); }
const isWeak = key => { const s = P().stats[key]; return s && s.miss > s.ok; };
const todayStr = () => new Date().toLocaleDateString("en-CA");
const yesterdayStr = () => new Date(Date.now()-864e5).toLocaleDateString("en-CA");
const addDaysStr = n => new Date(Date.now()+n*864e5).toLocaleDateString("en-CA");
const daysBetween = (a,b) => Math.floor((new Date(b)-new Date(a))/864e5);
function needBackup(p){
  if(typeof FS!=="undefined" && FS.state==="ready") return false;
  const base = p.lastBackup || p.created || todayStr();
  const played = p.points>0 || Object.values(p.done).some(d=>Object.keys(d).length);
  return played && daysBetween(base, todayStr()) >= 7 && todayStr() > (p.snoozeUntil||"");
}
function downloadBackup(){
  const p = P(); p.lastBackup = todayStr(); saveDB();
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(DB)],{type:"application/json"}));
  a.download = "little-explorers-backup-"+todayStr()+".json"; a.click();
}

/* ---- Auto-save progress to a file on the computer (Chrome / Edge). Keeps progress outside the browser. ---- */
var FS = {handle:null, state:("showSaveFilePicker" in window)?"none":"unsupported", timer:null, last:""};
function idb(mode, fn){ return new Promise((res,rej)=>{ try{
  const rq = indexedDB.open("pq-files",1); rq.onupgradeneeded = ()=>rq.result.createObjectStore("h");
  rq.onsuccess = ()=>{ const db = rq.result, tx = db.transaction("h",mode), r = fn(tx.objectStore("h")); tx.oncomplete = ()=>{ db.close(); res(r && r.result); }; tx.onerror = ()=>{ db.close(); rej(tx.error); }; };
  rq.onerror = ()=>rej(rq.error); }catch(e){ rej(e); } }); }
async function fsInit(){
  if(FS.state==="unsupported") return;
  try{ const h = await idb("readonly", st=>st.get("file")); if(h){ FS.handle = h; FS.state = (await h.queryPermission({mode:"readwrite"}))==="granted" ? "ready" : "needs"; } }catch(e){}
  if(FS.state==="ready") fsWrite();
}
async function fsPick(){
  try{ const h = await showSaveFilePicker({suggestedName:"little-explorers-progress.json", types:[{description:"Little Explorers Quest progress", accept:{"application/json":[".json"]}}]});
    FS.handle = h; await idb("readwrite", st=>st.put(h,"file")); FS.state = "ready"; FS.last = ""; await fsWrite(); return true; }catch(e){ return false; }
}
async function fsAllow(){
  try{ FS.state = (await FS.handle.requestPermission({mode:"readwrite"}))==="granted" ? "ready" : "needs"; if(FS.state==="ready"){ FS.last = ""; await fsWrite(); } }catch(e){}
}
async function fsWrite(){
  if(FS.state!=="ready" || !FS.handle) return;
  try{ const txt = JSON.stringify(DB); if(txt===FS.last) return; const w = await FS.handle.createWritable(); await w.write(txt); await w.close(); FS.last = txt; }
  catch(e){ FS.state = "needs"; }
}
function scheduleFileSave(){ if(FS.state!=="ready") return; clearTimeout(FS.timer); FS.timer = setTimeout(fsWrite, 2500); }
async function fsRestore(){
  try{ if(FS.state!=="ready") await fsAllow(); const f = await FS.handle.getFile(), d = JSON.parse(await f.text());
    if(!d.profiles || !d.profiles.length) throw 0; restoreDB(d); profilesScreen(); return true; }catch(e){ alert("Couldn't read the auto-save file."); return false; }
}
/* ---- Cloud sync (see SETUP-CLOUD.md). Newest copy of each profile wins; profiles from other devices are added. ---- */
var CS = {timer:null, last:0, busy:false, msg:""};
/* DB.removed is {playerId: removedAt}. (Older saves used a plain list.) */
function remMap(x){ if(Array.isArray(x)){ const m = {}; x.forEach(id=>{ m[id] = Date.now(); }); return m; } return Object.assign({}, x||{}); }
function removePlayer(id){ DB.removed = Object.assign(remMap(DB.removed), {[id]: Date.now()}); DB.profiles = DB.profiles.filter(y=>y.id!==id); if(DB.current===id) DB.current = null; }
/* Use a backup or auto-save file: it wins over the cloud copy, and the players in it come back */
function restoreDB(d){
  d.profiles.forEach(ensure);
  d.removed = Object.assign(remMap(DB.removed), remMap(d.removed));
  const now = Math.max(Date.now(), ...Object.values(d.removed)) + 1;
  d.profiles.forEach(p=>{ p.upd = now; });
  d.current = d.profiles.some(p=>p.id===d.current) ? d.current : null;
  DB = d; saveDB(); try{ clearTimeout(CS.timer); cloudSync(); }catch(e){}
}
function mergeDB(r){
  if(!r || !r.profiles) return false; let changed = false;
  if(mergePin(r.pin)) changed = true;
  /* players removed on any device stay removed everywhere, unless played or restored after the removal */
  const rem = remMap(DB.removed), rr = remMap(r.removed);
  Object.keys(rr).forEach(id=>{ rem[id] = Math.max(rem[id]||0, rr[id]); });
  DB.removed = rem;
  const isGone = p => !!rem[p.id] && rem[p.id] >= (p.upd||0);
  const before = DB.profiles.length;
  DB.profiles = DB.profiles.filter(x=>!isGone(x));
  if(DB.profiles.length!==before){ changed = true; if(DB.current && !DB.profiles.some(x=>x.id===DB.current)) DB.current = null; }
  r.profiles.forEach(rp=>{
    if(isGone(rp)) return;
    const lp = DB.profiles.find(x=>x.id===rp.id);
    if(!lp){ ensure(rp); DB.profiles.push(rp); changed = true; }
    else if((rp.upd||0) > (lp.upd||0)){ ensure(rp); Object.assign(lp, rp); changed = true; }
  });
  if(changed && !DB.current && DB.profiles.length===1) DB.current = DB.profiles[0].id;
  return changed;
}
async function cloudSync(){
  if(typeof Cloud==="undefined" || !Cloud.on || !Cloud.user() || CS.busy) return false;
  CS.busy = true;
  try{
    const r = await Cloud.pull(); if(!r.ok){ CS.msg = r.error; return false; }
    const changed = mergeDB(r.value); if(changed) persist();
    const w = await Cloud.push(DB); if(!w.ok){ CS.msg = w.error; return false; }
    CS.last = Date.now(); CS.msg = ""; return changed;
  } finally { CS.busy = false; }
}
function scheduleCloud(){
  if(typeof Cloud==="undefined" || !Cloud.on || !Cloud.user()) return;
  clearTimeout(CS.timer); CS.timer = setTimeout(()=>{ cloudSync(); }, 8000);
}
document.addEventListener("visibilitychange", ()=>{ if(document.hidden && typeof Cloud!=="undefined" && Cloud.user()){ clearTimeout(CS.timer); cloudSync(); } });
/* Grown-up sign-in for cloud sync. Passwords go straight to Firebase Authentication over HTTPS; the app never stores them. */
const SIGNIN = {mode:"in", email:""};
function cloudSignInScreen(msg, opts){
  opts = opts || {}; if(opts.mode) SIGNIN.mode = opts.mode; if(opts.back !== undefined) SIGNIN.back = opts.back;
  const m = SIGNIN.mode, back = ()=> SIGNIN.back ? SIGNIN.back() : (DB.profiles.length ? profilesScreen() : createProfile());
  const pw = (id, ph, ac) => `<div class="pwrow"><input type="password" id="${id}" placeholder="${ph}" autocomplete="${ac}"><button type="button" class="small ghost eye" data-eye="${id}" aria-label="Show password">👁</button></div>`;
  const tabs = m==="reset" ? "" : `<div class="gutabs" role="tablist">
      <button class="opt ${m==="in"?"on":"ghost"}" data-sm="in" role="tab" aria-selected="${m==="in"}">Sign in</button>
      <button class="opt ${m==="up"?"on":"ghost"}" data-sm="up" role="tab" aria-selected="${m==="up"}">Create account</button></div>`;
  const body = m==="reset" ? `
      <h2>🔑 Reset your password</h2>
      <p style="font-size:18px">Type the grown-up's email. We'll email a link to choose a new password.</p>
      <p><input type="email" id="cem" placeholder="Email" autocomplete="username" value="${esc(SIGNIN.email)}"></p>`
    : m==="up" ? `
      <h2>☁️ Create a grown-up account</h2>
      <p style="font-size:18px">For grown-ups only. It keeps progress safe and lets it move between devices. We never ask for a child's name or email.</p>
      <p><input type="email" id="cem" placeholder="Grown-up's email" autocomplete="username" value="${esc(SIGNIN.email)}"></p>
      ${pw("cpw","Password (8+ characters)","new-password")}${pw("cpw2","Type the password again","new-password")}`
    : `
      <h2>☁️ Sign in to get my progress</h2>
      <p style="font-size:18px">Use the grown-up's email and password for Little Explorers Quest.</p>
      <p><input type="email" id="cem" placeholder="Email" autocomplete="username" value="${esc(SIGNIN.email)}"></p>
      ${pw("cpw","Password","current-password")}
      <p style="margin:4px 0"><button class="small ghost" id="cforgot">Forgot password?</button></p>`;
  const go = m==="reset" ? "Email me a reset link" : m==="up" ? "Create account" : "Sign in";
  view(`<div class="card signin">${tabs}${body}
    <div class="msg ${opts.ok?"good-t":"bad-t"}" role="status">${msg||""}</div>
    <div><button class="ok" id="cgo">${go}</button><button class="ghost" id="cback">${m==="reset"?"Back to sign in":"Back"}</button></div>
    <p class="signnote">🔒 Your password is checked by Google's secure sign-in service (Firebase). This app never sees or stores it.</p></div>`, ()=>{
    const em = $("#cem"); em.oninput = ()=>{ SIGNIN.email = em.value.trim(); };
    $$("[data-sm]").forEach(b=>b.onclick=()=>cloudSignInScreen("", {mode:b.dataset.sm}));
    $$("[data-eye]").forEach(b=>b.onclick=()=>{ const i = $("#"+b.dataset.eye), show = i.type==="password"; i.type = show ? "text" : "password"; b.textContent = show ? "🙈" : "👁"; b.setAttribute("aria-label", show ? "Hide password" : "Show password"); });
    const f = $("#cforgot"); if(f) f.onclick = ()=>cloudSignInScreen("", {mode:"reset"});
    $("#cback").onclick = ()=> m==="reset" ? cloudSignInScreen("", {mode:"in"}) : back();
    const run = async ()=>{
      const e = em.value.trim(); SIGNIN.email = e;
      if(!e) return cloudSignInScreen("Please type your email address.");
      if(m==="reset"){
        $("#cgo").disabled = true; const r = await Cloud.reset(e);
        return r.ok ? cloudSignInScreen("If there's an account for that email, a reset link is on its way. Check your inbox and spam folder.", {mode:"in", ok:true}) : cloudSignInScreen(r.error);
      }
      const p = $("#cpw").value;
      if(!p) return cloudSignInScreen("Please type your password.");
      if(m==="up"){
        if(p.length < 8) return cloudSignInScreen("Please use a password with at least 8 characters.");
        if(p !== $("#cpw2").value) return cloudSignInScreen("The two passwords don't match.");
      }
      $("#cgo").disabled = true; const r = await (m==="up" ? Cloud.signUp(e,p) : Cloud.signIn(e,p));
      if(!r.ok) return cloudSignInScreen(r.error);
      SIGNIN.mode = "in"; await cloudSync();
      if(SIGNIN.back) return SIGNIN.back();
      DB.profiles.length ? (DB.profiles.length===1 ? (DB.current=DB.profiles[0].id, home()) : profilesScreen()) : createProfile();
    };
    $("#cgo").onclick = run;
    $$(".signin input").forEach(i=>i.onkeydown = ev=>{ if(ev.key==="Enter") run(); });
  }, {bare:true});
}
function dailyNow(p){ return p.daily.date===todayStr() ? p.daily : {date:todayStr(), chapters:[], count:0}; }

