// Tests removing players, restoring backups and merging with the cloud copy (no network needed).
const { chromium } = require("playwright");
const path = require("path");
const URL = "file://" + path.resolve(__dirname, "..", "index.html");
const fails = [], check = (c, m) => { if (!c) fails.push(m); };
(async () => {
  const b = await chromium.launch(), p = await b.newPage();
  p.on("pageerror", e => fails.push("pageerror: " + e.message));
  await p.route(/gstatic|googleapis|firebase/, r => r.abort());
  await p.goto(URL);
  const r = await p.evaluate(() => {
    const out = {};
    DB = {profiles:[], current:null};
    const a = newProfile("Mia", {}), t = newProfile("Test", {});
    a.points = 50; a.upd = 1000; t.upd = 1000;
    const cloud = JSON.parse(JSON.stringify(DB));          // cloud still has both players
    removePlayer(t.id);
    out.localAfterRemove = DB.profiles.map(x => x.name).join();
    mergeDB(cloud);                                          // sync must not bring the removed player back
    out.afterSync = DB.profiles.map(x => x.name).join();
    // another device that still has Test receives the removal
    const other = JSON.parse(JSON.stringify(cloud)); const saved = DB;
    DB = other; mergeDB(JSON.parse(JSON.stringify(saved)));
    out.otherDevice = DB.profiles.map(x => x.name).join();
    DB = saved;
    // restoring a backup that includes Test brings Test back, and keeps the restored progress over a newer cloud copy
    const backup = JSON.parse(JSON.stringify(cloud)); backup.profiles[0].points = 77;
    restoreDB(backup);
    out.afterRestore = DB.profiles.map(x => x.name).join();
    const newerCloud = JSON.parse(JSON.stringify(backup)); newerCloud.profiles[0].points = 5; newerCloud.profiles[0].upd = Date.now() - 5000;
    mergeDB(newerCloud);
    out.pointsAfterMerge = DB.profiles.find(x => x.name === "Mia").points;
    // old saves with a plain list of removed ids still work
    const tid = (DB.profiles[1]||DB.profiles[0]).id; DB.removed = [tid]; out.legacy = typeof remMap(DB.removed)[tid];
    // the grown-up PIN follows the cloud copy
    localStorage.clear(); pinSave("4321"); persist();
    out.pushedPin = !!DB.pin && !!DB.pin.hash;
    const cloudPin = JSON.parse(JSON.stringify(DB.pin));
    localStorage.clear();                                    // a fresh device
    mergePin(cloudPin);
    out.newDevicePin = pinCheck("4321") && !pinCheck("1111");
    localStorage.clear(); localStorage.setItem(PIN_MODE_KEY, "legacy"); persist();
    const legacyMark = JSON.parse(JSON.stringify(DB.pin));
    localStorage.clear(); localStorage.setItem(PIN_MODE_KEY, "new");
    mergePin(legacyMark);
    out.newDeviceLegacy = pinCheck("050220");
    return out;
  });
  check(r.localAfterRemove === "Mia", "remove: " + r.localAfterRemove);
  check(r.afterSync === "Mia", "sync resurrected removed player: " + r.afterSync);
  check(r.otherDevice === "Mia", "other device kept removed player: " + r.otherDevice);
  check(r.afterRestore === "Mia,Test", "restore did not bring players back: " + r.afterRestore);
  check(r.pointsAfterMerge === 77, "older cloud copy overwrote the restore: " + r.pointsAfterMerge);
  check(r.pushedPin, "PIN not included in the synced copy");
  check(r.newDevicePin, "new device did not get the synced PIN");
  check(r.newDeviceLegacy, "new device did not get the original PIN");
  check(r.legacy === "number", "legacy removed list");
  await b.close();
  if (fails.length) { console.log("sync FAIL\n" + fails.join("\n")); process.exit(1); }
  console.log("sync ok");
})();
