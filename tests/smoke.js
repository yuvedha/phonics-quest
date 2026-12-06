// Quick smoke test: loads the app in a headless browser, fails on any script error or missing file.
const { chromium } = require("playwright");
const path = require("path");
const URL = "file://" + path.resolve(__dirname, "..", "index.html");
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 800, height: 1000 } });
  const errs = [];
  p.on("pageerror", e => errs.push("pageerror: " + e.message));
  p.on("requestfailed", r => { if (!/gstatic|googleapis|firebase/.test(r.url())) errs.push("failed: " + r.url()); });
  p.on("console", m => { if (m.type() === "error" && !/gstatic|ERR_TUNNEL|ERR_INTERNET|Failed to load resource/.test(m.text())) errs.push("console: " + m.text()); });
  await p.addInitScript(() => { speechSynthesis.speak = () => {}; });
  await p.route(/gstatic|googleapis|firebase/, r => r.abort());
  await p.goto(URL);
  await p.waitForTimeout(400);
  const ok = await p.evaluate(() => typeof CH === "object" && Object.keys(CH).length >= 14 && typeof DB === "object");
  if (!ok) errs.push("app did not initialise (CH/DB missing)");
  const pet = await p.evaluate(() => { const pr = { avatar: { petColor: 3 }, equipped: { pet: "p1" } }; const svg = avatarSVG(pr, 200); return /<filter/.test(svg) && /feColorMatrix/.test(svg) && !/<filter/.test(avatarSVG({ avatar: { petColor: 0 }, equipped: { pet: "p1" } }, 200)); });
  if (!pet) errs.push("pet colour filter missing or applied to a natural pet");
  const sp = await p.evaluate(() => [fixSpeech("Which animal lives here?"), fixSpeech("live"), fixSpeech("Where do fish live?"), fixSpeech("You have a bath and read a story"), fixSpeech("Time to read")]);
  if (sp[0] !== "Which animal livz here?" || sp[1] !== "liv" || sp[2] !== "Where do fish liv?" || sp[3] !== "You have a bath and red a story" || sp[4] !== "Time to read") errs.push("speech fixes wrong: " + JSON.stringify(sp));
  const vo = await p.evaluate(() => { const V = (name, lang) => ({ name, lang, voiceURI: name, localService: true }); const vs = [V("Albert", "en-US"), V("Daniel", "en-GB"), V("Karen", "en-AU"), V("Kyoko", "ja-JP")]; speechSynthesis.getVoices = () => vs; voice = null; return getVoice().name; });
  if (vo !== "Karen") errs.push("voice choice should prefer the Australian voice, got " + vo);
  await b.close();
  if (errs.length) { console.log("SMOKE FAIL\n" + errs.join("\n")); process.exit(1); }
  console.log("smoke ok");
})();
