/* =============================================================
   YEARS 3-6 (NSW Stage 2 and Stage 3): MATHS, TIMES TABLES AND TIME
   Everything here is ADDED to the END of the existing level lists, so saved progress is never affected.
   School years for each new level are listed at the end of content/years.js.
   ============================================================= */
const _big = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");              // 12345 -> 12,345
const _neg = n => n < 0 ? "−" + Math.abs(n) : String(n);                         // proper minus sign
const _money = c => "$" + (c/100).toFixed(2);
const _dec = (tenths) => (tenths/10).toFixed(1);
const _hid = (text, id) => text + `<span style="display:none">${id}</span>`;   // keeps look-alike questions apart

/* ---- new maths question makers ---- */
Object.assign(MATH_GEN, {
  placeval: (d)=>{
    let n, s, k; do{ n = _r(Math.pow(10,d-1), Math.pow(10,d)-1); s = String(n); k = _r(0, d-1); }while(s[k]==="0" || s.split(s[k]).length !== 2);
    const dig = +s[k], place = d-1-k, ans = _big(dig*Math.pow(10,place));
    const wr = [0,1,2,3,4,5].filter(p=>p!==place && p<d+1).map(p=>_big(dig*Math.pow(10,p)));
    return {q:`What is the value of the <b>${dig}</b> in <b>${_big(n)}</b>?`, say:`What is the value of the ${dig} in ${n}?`, type:"mc", ans, opts:_opts(ans, _sh(wr).slice(0,3)), why:`The ${dig} is worth ${ans}.`};
  },
  bigorder: (d)=>{
    const base = _r(Math.pow(10,d-1), Math.pow(10,d)-1), set = new Set([base]);
    while(set.size < 4){ const v = base + _pick([-1,1]) * _pick([1,10,100,1000,9,90,900]) ; if(v >= Math.pow(10,d-1) && v < Math.pow(10,d)) set.add(v); }
    const nums = [...set], big = Math.random() < .5, ans = big ? Math.max(...nums) : Math.min(...nums);
    return {q:`Which number is the <b>${big?"largest":"smallest"}</b>?`, say:`Which number is the ${big?"largest":"smallest"}?`, type:"mc", ans:_big(ans), opts:_sh(nums.map(_big)), why:`${_big(ans)} is the ${big?"largest":"smallest"}.`};
  },
  round: (to)=>{
    const n = _r(to+1, to*100 - 1), ans = Math.round(n/to)*to;
    return {q:`Round <b>${_big(n)}</b> to the nearest <b>${_big(to)}</b>.`, say:`Round ${n} to the nearest ${to}.`, type:"num", ans, why:`${_big(n)} rounds to ${_big(ans)}.`};
  },
  coladd: (d)=>{ const lo = Math.pow(10,d-1), hi = Math.pow(10,d)-1, a = _r(lo, hi), b = _r(lo, hi);
    return {q:`<b>${_big(a)} + ${_big(b)}</b> = ?`, say:`What is ${a} plus ${b}?`, type:"num", ans:a+b, why:`${_big(a)} + ${_big(b)} = ${_big(a+b)}.`}; },
  colsub: (d)=>{ const lo = Math.pow(10,d-1), hi = Math.pow(10,d)-1; let a = _r(lo, hi), b = _r(lo, hi); if(b > a) [a,b] = [b,a];
    return {q:`<b>${_big(a)} − ${_big(b)}</b> = ?`, say:`What is ${a} take away ${b}?`, type:"num", ans:a-b, why:`${_big(a)} − ${_big(b)} = ${_big(a-b)}.`}; },
  mult: (kind)=>{ const a = kind==="22" ? _r(11,49) : _r(12,99), b = kind==="22" ? _r(11,29) : _r(2,9);
    return {q:`<b>${a} × ${b}</b> = ?`, say:`What is ${a} times ${b}?`, type:"num", ans:a*b, why:`${a} × ${b} = ${_big(a*b)}.`}; },
  divide: (big)=>{ const b = _r(2,9), q = big ? _r(11,99) : _r(2,12), a = b*q;
    return {q:`<b>${a} ÷ ${b}</b> = ?`, say:`What is ${a} divided by ${b}?`, type:"num", ans:q, why:`${a} ÷ ${b} = ${q}, because ${b} × ${q} = ${a}.`}; },
  fracof: (unit)=>{ const d = _pick([2,3,4,5,10]), n = unit ? 1 : _r(1,d-1), whole = d*_r(2,10), ans = whole/d*n;
    return {q:`What is <b>${n}/${d}</b> of <b>${whole}</b>?`, say:`What is ${n} ${d===2?"half":d===4?"quarter":d===3?"third":d===5?"fifth":"tenth"}${n>1?"s":""} of ${whole}?`, type:"num", ans, why:`${whole} ÷ ${d} = ${whole/d}${n>1?`, then × ${n} = ${ans}`:""}.`}; },
  equivfrac: ()=>{ const [a,b] = _pick([[1,2],[1,3],[2,3],[1,4],[3,4],[1,5],[2,5]]), k = _r(2,4), ans = `${a*k}/${b*k}`;
    return {q:`Which fraction is the <b>same</b> as <b>${a}/${b}</b>?`, say:`Which fraction is the same as ${a} over ${b}?`, type:"mc", ans, opts:_opts(ans, [`${a*k}/${b*k+1}`, `${a}/${b*k}`, `${a+k}/${b+k}`]), why:`Multiply the top and bottom by ${k}: ${a}/${b} = ${ans}.`}; },
  fraccmp: ()=>{ const F = [[1,2],[1,3],[2,3],[1,4],[3,4],[1,5],[2,5],[4,5],[1,8],[3,8],[5,8],[7,8],[1,10],[7,10]];
    let x, y; do{ x = _pick(F); y = _pick(F); }while(x[0]*y[1] === y[0]*x[1]);
    const ans = x[0]/x[1] > y[0]/y[1] ? `${x[0]}/${x[1]}` : `${y[0]}/${y[1]}`;
    return {q:"Which fraction is <b>bigger</b>?", say:`Which fraction is bigger: ${x[0]} over ${x[1]}, or ${y[0]} over ${y[1]}?`, type:"mc", ans, opts:_sh([`${x[0]}/${x[1]}`, `${y[0]}/${y[1]}`]), why:`${ans} is bigger.`}; },
  decfrac: (hund)=>{
    if(hund){ const n = _r(11,99), ans = "0."+n; return {q:`Write <b>${n}/100</b> as a decimal.`, say:`Write ${n} hundredths as a decimal.`, type:"mc", ans, opts:_opts(ans, [String(n/10), "0.0"+n, n+".0"]), why:`${n} hundredths is ${ans}.`}; }
    const n = _r(1,9), ans = "0."+n; return {q:`Write <b>${n}/10</b> as a decimal.`, say:`Write ${n} tenths as a decimal.`, type:"mc", ans, opts:_opts(ans, [n+".0", "0.0"+n, "1."+n]), why:`${n} tenths is ${ans}.`};
  },
  deccmp: ()=>{ const t = _r(3,9), tenth = t*10, hund = tenth - _r(1,9), third = _r(5,95);
    const vals = [...new Set([tenth, hund, third])]; while(vals.length < 3){ const v = _r(5,95); if(!vals.includes(v)) vals.push(v); }
    const fmt = v => v % 10 === 0 ? (v/100).toFixed(1) : (v/100).toFixed(2), ans = fmt(Math.max(...vals));
    return {q:"Which decimal is the <b>biggest</b>?", say:"Which decimal is the biggest?", type:"mc", ans, opts:_sh(vals.map(fmt)), why:`${ans} is the biggest. Compare the tenths first.`}; },
  decadd: ()=>{ const a = _r(11,59), b = _r(11,39), s = a+b, ans = _dec(s);
    return {q:`<b>${_dec(a)} + ${_dec(b)}</b> = ?`, say:`What is ${_dec(a)} plus ${_dec(b)}?`, type:"mc", ans, opts:_opts(ans, [_dec(s+10), _dec(s-1), _dec(s+1)]), why:`${_dec(a)} + ${_dec(b)} = ${ans}.`}; },
  percent: ()=>{ const p = _pick([10,20,25,50,75]), unit = {10:10, 20:5, 25:4, 50:2, 75:4}[p], whole = unit*_r(2,25), ans = whole*p/100;
    return {q:`What is <b>${p}%</b> of <b>${whole}</b>?`, say:`What is ${p} percent of ${whole}?`, type:"num", ans, why:`${p}% of ${whole} is ${ans}.`}; },
  area: (kind)=>{ const l = _r(3,12), w = _r(2,9), per = kind==="perim";
    const vis = `<div class="mvis"><svg viewBox="0 0 240 150" width="240" height="150"><rect x="70" y="25" width="150" height="${Math.round(60+w*5)}" fill="#cfe0ff" stroke="#33265a" stroke-width="3"/><text x="145" y="18" font-size="18" text-anchor="middle" font-weight="800" fill="#33265a">${l} cm</text><text x="62" y="${Math.round(30+(60+w*5)/2)}" font-size="18" text-anchor="end" font-weight="800" fill="#33265a">${w} cm</text></svg></div>`;
    return per ? {q:`What is the <b>perimeter</b> of this rectangle in cm?`, say:`A rectangle is ${l} centimetres long and ${w} centimetres wide. What is its perimeter?`, vis, type:"num", ans:2*(l+w), why:`${l} + ${w} + ${l} + ${w} = ${2*(l+w)} cm.`}
               : {q:`What is the <b>area</b> of this rectangle in square cm?`, say:`A rectangle is ${l} centimetres long and ${w} centimetres wide. What is its area?`, vis, type:"num", ans:l*w, why:`${l} × ${w} = ${l*w} square centimetres.`}; },
  angle: ()=>{ const kind = _pick(["acute","right","obtuse","straight","reflex"]);
    const deg = {acute:_r(25,70), right:90, obtuse:_r(110,160), straight:180, reflex:_r(210,320)}[kind], rad = deg*Math.PI/180, cx = 110, cy = 100, r = 80, ar = 26;
    const x2 = cx + r*Math.cos(rad), y2 = cy - r*Math.sin(rad), ax = cx + ar*Math.cos(rad), ay = cy - ar*Math.sin(rad);
    const mark = kind==="right" ? `<path d="M${cx+18} ${cy} L${cx+18} ${cy-18} L${cx} ${cy-18}" fill="none" stroke="#e8590c" stroke-width="3"/>` : `<path d="M${cx+ar} ${cy} A${ar} ${ar} 0 ${deg>180?1:0} 0 ${ax.toFixed(1)} ${ay.toFixed(1)}" fill="none" stroke="#e8590c" stroke-width="3"/>`;
    const vis = `<div class="mvis"><svg viewBox="0 0 220 200" width="200" height="180"><line x1="${cx}" y1="${cy}" x2="${cx+r}" y2="${cy}" stroke="#33265a" stroke-width="5" stroke-linecap="round"/><line x1="${cx}" y1="${cy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#33265a" stroke-width="5" stroke-linecap="round"/>${mark}<circle cx="${cx}" cy="${cy}" r="5" fill="#33265a"/></svg></div>`;
    const ans = kind + " angle", wr = _sh(["acute","right","obtuse","straight","reflex"].filter(k=>k!==kind)).slice(0,3).map(k=>k+" angle");
    const why = {acute:"An acute angle is smaller than a right angle.", right:"A right angle is exactly 90 degrees, like the corner of a book.", obtuse:"An obtuse angle is between 90 and 180 degrees.", straight:"A straight angle is 180 degrees: a straight line.", reflex:"A reflex angle is more than 180 degrees."}[kind];
    return {q:"What kind of angle is this?", say:"What kind of angle is this?", vis, type:"mc", ans, opts:_opts(ans, wr), why};
  },
  anglefact: ()=>{ const f = _pick([["How many degrees are in a <b>right angle</b>?","90°"],["How many degrees are in a <b>straight angle</b>?","180°"],["How many degrees are in a <b>full turn</b>?","360°"],["How many degrees are in a <b>half turn</b>?","180°"],["How many degrees are in a <b>quarter turn</b>?","90°"],["The three angles of a triangle add up to…","180°"],["The four angles of a rectangle add up to…","360°"]]);
    return {q:f[0], say:f[0].replace(/<\/?b>/g,""), type:"mc", ans:f[1], opts:_opts(f[1], ["45°","90°","180°","360°"].filter(x=>x!==f[1])), why:`The answer is ${f[1]}.`}; },
  chance: ()=>{ const E = [
      ["The Sun will rise tomorrow morning.","certain"],["Tuesday will come straight after Monday.","certain"],["Rolling a number less than 7 on a normal dice.","certain"],["Tossing a coin and getting heads or tails.","certain"],
      ["Rolling a 7 on a normal six-sided dice.","impossible"],["A cat will grow wings and fly to school.","impossible"],["Picking a green sock from a drawer of only black socks.","impossible"],
      ["Picking a red marble from a bag of 9 red marbles and 1 blue marble.","likely"],["Spinning a spinner with 3 red parts and 1 blue part and landing on red.","likely"],
      ["Picking the blue marble from a bag of 9 red marbles and 1 blue marble.","unlikely"],["Rolling a 6 on a normal dice.","unlikely"],
      ["Getting heads when you toss a coin.","even chance"],["Rolling an even number on a normal dice.","even chance"]];
    const f = _pick(E), all = ["certain","likely","even chance","unlikely","impossible"];
    return {q:_hid(`How likely is this?<br><i>${f[0]}</i>`, f[0].length), say:`How likely is this? ${f[0]}`, type:"mc", ans:f[1], opts:_opts(f[1], _sh(all.filter(x=>x!==f[1])).slice(0,3)), why:`It is ${f[1]}.`}; },
  probfrac: ()=>{ let r, b; do{ r = _r(1,7); b = _r(1,5); }while(r===b); const t = r+b, ans = `${b}/${t}`;
    return {q:`A bag has <b>${r} red</b> and <b>${b} blue</b> marbles. What is the chance of picking <b>blue</b>?`, say:`A bag has ${r} red and ${b} blue marbles. What is the chance of picking blue?`, vis:`<div class="mvis" style="font-size:34px">${"🔴".repeat(r)}${"🔵".repeat(b)}</div>`, type:"mc", ans, opts:_opts(ans, [`${r}/${t}`, `${b}/${r}`, `1/${t}`]), why:`${b} of the ${t} marbles are blue, so the chance is ${ans}.`}; },
  factors: (kind)=>{
    if(kind==="prime"){ const P = [2,3,5,7,11,13,17,19,23,29,31,37,41,43,47], C = [1,9,15,21,25,27,33,35,39,45,49,51], ans = _pick(P);
      return {q:"Which number is a <b>prime number</b>?", say:"Which number is a prime number?", type:"mc", ans, opts:_opts(ans, _sh(C).slice(0,3)), why:`${ans} has exactly two factors: 1 and ${ans}.`}; }
    if(kind==="factor"){ const n = _pick([12,18,20,24,30,36,40,42,48,60]), fs = [], non = []; for(let i=2;i<n;i++) (n%i ? non : fs).push(i);
      const ans = _pick(fs); return {q:`Which number is a <b>factor</b> of <b>${n}</b>?`, say:`Which number is a factor of ${n}?`, type:"mc", ans, opts:_opts(ans, _sh(non).slice(0,3)), why:`${n} ÷ ${ans} = ${n/ans}, with nothing left over.`}; }
    const m = _r(3,12), k = _r(3,9); return {q:`What is the next <b>multiple of ${m}</b> after <b>${m*k}</b>?`, say:`What is the next multiple of ${m} after ${m*k}?`, type:"num", ans:m*(k+1), why:`${m*k} + ${m} = ${m*(k+1)}.`};
  },
  orderops: ()=>{ const a = _r(2,9), b = _r(2,9), c = _r(2,6), form = _r(0,3);
    const [txt, ans] = [[`${a} + ${b} × ${c}`, a+b*c],[`${a} × ${b} + ${c}`, a*b+c],[`(${a} + ${b}) × ${c}`, (a+b)*c],[`${a*c} ÷ ${c} + ${b}`, a+b]][form];
    return {q:`<b>${txt}</b> = ?`, say:`What is ${txt.replace("×","times").replace("÷","divided by").replace("+","plus").replace(/[()]/g,"")}?`, type:"num", ans, why:`Do brackets first, then × and ÷, then + and −. The answer is ${ans}.`}; },
  volume: ()=>{ const l = _r(2,5), w = _r(2,4), h = _r(2,4);
    return {q:`A box is filled with cubes: <b>${l}</b> long, <b>${w}</b> wide and <b>${h}</b> high. How many cubes are there?`, say:`A box is filled with cubes, ${l} long, ${w} wide and ${h} high. How many cubes are there?`, vis:`<div class="mvis" style="font-size:44px">📦🧊</div>`, type:"num", ans:l*w*h, why:`${l} × ${w} × ${h} = ${l*w*h} cubes.`}; },
  negtemp: ()=>{ if(Math.random() < .5){ const t = _r(1,8), d = _r(t+1, t+9), ans = t-d;
      return {q:`It is <b>${t}°C</b>. The temperature drops by <b>${d} degrees</b>. What is the temperature now?`, say:`It is ${t} degrees. The temperature drops by ${d} degrees. What is the temperature now?`, vis:`<div class="mvis" style="font-size:60px">🌡️❄️</div>`, type:"mc", ans:_neg(ans)+"°C", opts:_opts(_neg(ans)+"°C", [_neg(d-t)+"°C", _neg(ans-1)+"°C", _neg(ans+1)+"°C"]), why:`${t} − ${d} = ${_neg(ans)}.`}; }
    let a = -_r(1,9), b = -_r(1,9); while(a===b) b = -_r(1,9); const ans = Math.min(a,b);
    return {q:`Which temperature is <b>colder</b>?`, say:`Which is colder: ${_neg(a)} degrees or ${_neg(b)} degrees?`, type:"mc", ans:_neg(ans)+"°C", opts:_sh([_neg(a)+"°C", _neg(b)+"°C"]), why:`${_neg(ans)} is further below zero, so it is colder.`}; },
  change: ()=>{ const price = 5*_r(21,199), paid = price < 500 ? 500 : price < 1000 ? 1000 : 2000, ans = paid - price;
    return {q:`Something costs <b>${_money(price)}</b>. You pay with a <b>${_money(paid).replace(".00","")}</b> note. How much change do you get?`, say:`Something costs ${_money(price)}. You pay with a ${paid/100} dollar note. How much change do you get?`, vis:`<div class="mvis" style="font-size:56px">🛒💵</div>`, type:"mc", ans:_money(ans), opts:_opts(_money(ans), [_money(ans+100), _money(ans+50), _money(Math.abs(ans-50)||ans+150)]), why:`${_money(paid)} − ${_money(price)} = ${_money(ans)}.`}; },
  convert: ()=>{ const C = [["centimetres","metres",100],["metres","kilometres",1000],["millilitres","litres",1000],["grams","kilograms",1000],["millimetres","centimetres",10]], [small, big, k] = _pick(C);
    if(Math.random() < .5){ const n = _r(2,9); return {q:`How many <b>${small}</b> are in <b>${n} ${big}</b>?`, say:`How many ${small} are in ${n} ${big}?`, type:"num", ans:n*k, why:`1 ${big.slice(0,-1)} = ${_big(k)} ${small}, so ${n} ${big} = ${_big(n*k)} ${small}.`}; }
    const n = _r(2,9); return {q:`How many <b>${big}</b> is <b>${_big(n*k)} ${small}</b>?`, say:`How many ${big} is ${n*k} ${small}?`, type:"num", ans:n, why:`${_big(n*k)} ÷ ${_big(k)} = ${n}.`}; }
});
const MATH_LABEL_EXTRA = ({placeval:"Place value", bigorder:"Ordering big numbers", round:"Rounding", coladd:"Written adding", colsub:"Written taking away", mult:"Multiplying", divide:"Dividing", fracof:"Fractions of a number", equivfrac:"Equivalent fractions", fraccmp:"Comparing fractions", decfrac:"Decimals", deccmp:"Comparing decimals", decadd:"Adding decimals", percent:"Percentages", area:"Area and perimeter", angle:"Kinds of angles", anglefact:"Angle facts", chance:"Chance", probfrac:"Chance as a fraction", factors:"Factors, multiples and primes", orderops:"Order of operations", volume:"Volume", negtemp:"Negative numbers", change:"Money and change", convert:"Units of measurement"});

MATH_LEVELS.push(
  {name:"Numbers to 10 000", gens:[["placeval",4],["bigorder",4]]},
  {name:"Rounding to 10 and 100", gens:[["round",10],["round",100]]},
  {name:"Adding 3-digit numbers", gens:[["coladd",3]]},
  {name:"Taking away 3-digit numbers", gens:[["colsub",3]]},
  {name:"Multiplying and dividing", gens:[["mult","21"],["divide",false]]},
  {name:"Fractions of a group", gens:[["fracof",true],["equivfrac"]]},
  {name:"Tenths and hundredths", gens:[["decfrac",false],["decfrac",true],["deccmp"]]},
  {name:"Money and change", gens:[["change"]]},
  {name:"Length, mass and capacity units", gens:[["convert"]]},
  {name:"Area and perimeter", gens:[["area","area"],["area","perim"]]},
  {name:"Angles", gens:[["angle"],["anglefact"]]},
  {name:"Chance", gens:[["chance"]]},
  {name:"Big numbers to a million", gens:[["placeval",6],["bigorder",6],["round",1000]]},
  {name:"Big adding and taking away", gens:[["coladd",4],["colsub",4]]},
  {name:"Long multiplication and division", gens:[["mult","22"],["divide",true]]},
  {name:"Factors, multiples and primes", gens:[["factors","prime"],["factors","factor"],["factors","multiple"]]},
  {name:"Fractions and decimals", gens:[["fracof",false],["fraccmp"],["decadd"],["deccmp"]]},
  {name:"Percentages", gens:[["percent"]]},
  {name:"Order of operations", gens:[["orderops"]]},
  {name:"Volume and chance as fractions", gens:[["volume"],["probfrac"]]},
  {name:"Negative numbers", gens:[["negtemp"]]},
  {name:"Stage 2 maths mix", gens:[["placeval",4],["coladd",3],["colsub",3],["mult","21"],["fracof",true],["decfrac",false],["change"],["area","area"],["chance"]]},
  {name:"Stage 3 maths mix", gens:[["placeval",6],["mult","22"],["divide",true],["factors","prime"],["percent"],["decadd"],["orderops"],["angle"],["negtemp"],["volume"]]}
);

/* =============================================================
   TIMES TABLES (new chapter c15)
   ============================================================= */
const TT_GEN = {
  times: (...ts)=>{ const t = _pick(ts), b = _r(1,12), flip = Math.random() < .5;
    return {q:_hid(`<b>${flip?b:t} × ${flip?t:b}</b> = ?`, t+"x"+b), say:`What is ${flip?b:t} times ${flip?t:b}?`, type:"num", ans:t*b, why:`${t} × ${b} = ${t*b}.`, key:"x"+t}; },
  share: (...ts)=>{ const t = _pick(ts), b = _r(1,12);
    return {q:_hid(`<b>${t*b} ÷ ${t}</b> = ?`, t+"d"+b), say:`What is ${t*b} divided by ${t}?`, type:"num", ans:b, why:`${t} × ${b} = ${t*b}, so ${t*b} ÷ ${t} = ${b}.`, key:"d"+t}; },
  gap: (...ts)=>{ const t = _pick(ts), b = _r(2,12);
    return {q:_hid(`<b>${t} × ? = ${t*b}</b>`, t+"g"+b), say:`${t} times what equals ${t*b}?`, type:"num", ans:b, why:`${t} × ${b} = ${t*b}.`, key:"x"+t}; },
  story: (...ts)=>{ const t = _pick(ts), b = _r(2,12), [box, thing, em] = _pick([["bags","apples","🍎"],["boxes","pencils","✏️"],["teams","players","⚽"],["packets","stickers","⭐"],["trays","cupcakes","🧁"],["nests","eggs","🥚"]]);
    return {q:_hid(`There are <b>${b} ${box}</b> with <b>${t} ${thing}</b> in each. How many ${thing} altogether?`, t+"s"+b+box), say:`There are ${b} ${box} with ${t} ${thing} in each. How many ${thing} altogether?`, vis:`<div class="mvis" style="font-size:48px">${em}</div>`, type:"num", ans:t*b, why:`${b} × ${t} = ${t*b}.`, key:"x"+t}; }
};
const TT_LEVELS = [
  {name:"The 2 and 10 times tables", gens:[["times",2,10],["gap",2,10]]},
  {name:"The 5 times table", gens:[["times",5],["gap",5],["story",5]]},
  {name:"2, 5 and 10 mix", gens:[["times",2,5,10],["share",2,5,10],["story",2,5,10]]},
  {name:"The 3 times table", gens:[["times",3],["gap",3],["share",3]]},
  {name:"The 4 times table", gens:[["times",4],["gap",4],["share",4]]},
  {name:"The 8 times table", gens:[["times",8],["gap",8],["share",8]]},
  {name:"3, 4 and 8 mix", gens:[["times",3,4,8],["share",3,4,8],["story",3,4,8]]},
  {name:"The 6 times table", gens:[["times",6],["gap",6],["share",6]]},
  {name:"The 9 times table", gens:[["times",9],["gap",9],["share",9]]},
  {name:"The 7 times table", gens:[["times",7],["gap",7],["share",7]]},
  {name:"The 11 and 12 times tables", gens:[["times",11,12],["gap",11,12],["share",11,12]]},
  {name:"All the times tables", gens:[["times",2,3,4,5,6,7,8,9,10,11,12]]},
  {name:"Division facts", gens:[["share",2,3,4,5,6,7,8,9,10]]},
  {name:"Missing numbers", gens:[["gap",3,4,6,7,8,9,12]]},
  {name:"Times tables champion", gens:[["times",6,7,8,9,12],["share",6,7,8,9],["gap",7,8,9],["story",6,7,8,9]]}
];
TT_LEVELS.forEach(L=>{ const ts = [...new Set(L.gens.flatMap(g=>g.slice(1)))].filter(t=>t<=12);
  if(ts.length <= 3) L.learn = ts.map(t=>_lpg(`The ${t} times table`, `<div style="font-size:24px;line-height:1.5;columns:2">${Array.from({length:12},(_,i)=>`${i+1} × ${t} = <b>${(i+1)*t}</b>`).join("<br>")}</div>`, Array.from({length:12},(_,i)=>`${i+1} times ${t} is ${(i+1)*t}.`).join(" "))); });

/* =============================================================
   TIME TELLER: Years 3-6 (am and pm, elapsed time, calendars, 24-hour time, timetables)
   ============================================================= */
const _ampm = (mins)=>{ mins = ((mins % 1440) + 1440) % 1440; const h = Math.floor(mins/60), m = mins % 60; return `${h % 12 || 12}:${String(m).padStart(2,"0")} ${h < 12 ? "am" : "pm"}`; };
const _h24 = (mins)=>{ mins = ((mins % 1440) + 1440) % 1440; return `${String(Math.floor(mins/60)).padStart(2,"0")}:${String(mins % 60).padStart(2,"0")}`; };
Object.assign(TIME_GEN, {
  ampm: ()=>{ const f = _pick([["eating breakfast at 7:30","am"],["going to bed at 8:00","pm"],["school starting at 9:00","am"],["eating dinner at 6:30","pm"],["the sun setting at 7:45","pm"],["morning tea at 10:30","am"],["watching the sun rise at 6:15","am"],["the afternoon school bell at 3:00","pm"],["a midnight snack at 12:05, just after midnight","am"],["lunch at 12:30, just after midday","pm"]]);
    return {q:_hid(`Is this <b>am</b> or <b>pm</b>?<br><i>${f[0]}</i>`, f[0]), say:`Is this am or pm? ${f[0]}`, type:"mc", ans:f[1], opts:["am","pm"], why:"am is from midnight to midday. pm is from midday to midnight.", key:"ampm"}; },
  elapsed: (ask)=>{ const start = 5*_r(84, 204), dur = _pick([15,20,30,45,50,75,90,105,120]), act = _pick(["A movie","Swimming lessons","A football game","A school concert","A train trip","Art class"]);
    const words = dur >= 60 ? `${Math.floor(dur/60)} hour${dur>=120?"s":""}${dur%60?` ${dur%60} minutes`:""}` : `${dur} minutes`;
    if(ask==="mins") return {q:_hid(`${act} starts at <b>${_ampm(start)}</b> and ends at <b>${_ampm(start+dur)}</b>. How many minutes is that?`, start+"m"+dur), say:`${act} starts at ${_ampm(start)} and ends at ${_ampm(start+dur)}. How many minutes is that?`, vis:`<div class="mvis" style="font-size:60px">⏱️</div>`, type:"num", ans:dur, why:`From ${_ampm(start)} to ${_ampm(start+dur)} is ${dur} minutes.`, key:"elapsed"};
    const ans = _ampm(start+dur);
    return {q:_hid(`${act} starts at <b>${_ampm(start)}</b> and lasts <b>${words}</b>. When does it finish?`, start+"e"+dur), say:`${act} starts at ${_ampm(start)} and lasts ${words}. When does it finish?`, vis:`<div class="mvis" style="font-size:60px">⏱️</div>`, type:"mc", ans, opts:_opts(ans, [_ampm(start+dur+15), _ampm(start+dur-15), _ampm(start+dur+60)]), why:`${_ampm(start)} plus ${words} is ${ans}.`, key:"elapsed"}; },
  calfact: ()=>{ const f = _pick([["How many days are in a year that is not a leap year?",365],["How many days are in a leap year?",366],["How many weeks are in a year?",52],["How many days are in a fortnight?",14],["How many years are in a decade?",10],["How many years are in a century?",100],["How many days does February have in a leap year?",29],["How many months have 31 days?",7],["How many days are in September?",30],["How many hours are in a day?",24],["How many seconds are in a minute?",60],["How many minutes are in an hour?",60],["How often does a leap year come? Every … years",4]]);
    return {q:f[0], say:f[0], vis:`<div class="mvis" style="font-size:60px">📅</div>`, type:"num", ans:f[1], why:`The answer is ${f[1]}.`, key:"calendar"}; },
  t24: (back)=>{ const mins = 5*_r(0, 287), am = mins < 720;
    if(back){ const ans = _ampm(mins); return {q:_hid(`What is <b>${_h24(mins)}</b> in 12-hour time?`, mins), say:`What is ${_h24(mins)} in 12-hour time?`, vis:`<div class="mvis" style="font-size:60px">⌚</div>`, type:"mc", ans, opts:_opts(ans, [_ampm(mins+720), _ampm(mins-120), _ampm(mins+120)]), why:`${_h24(mins)} is ${ans}.`, key:"t24"}; }
    const ans = _h24(mins); return {q:_hid(`What is <b>${_ampm(mins)}</b> in 24-hour time?`, mins), say:`What is ${_ampm(mins)} in 24-hour time?`, vis:`<div class="mvis" style="font-size:60px">⌚</div>`, type:"mc", ans, opts:_opts(ans, [_h24(mins+720), _h24(mins+60), _h24(mins-120)]), why:`${_ampm(mins)} is ${ans}${am?"":" (add 12 to the hour after midday)"}.`, key:"t24"}; },
  timetable: ()=>{ const stops = _sh(["Park Street","Library","Beach Road","Town Hall","Station","Pool","School","Market"]).slice(0,4), t0 = 5*_r(84, 180), gaps = [0, 5*_r(1,4), 5*_r(1,4), 5*_r(1,4)];
    const times = gaps.reduce((a,g,i)=>{ a.push((i ? a[i-1] : t0) + g); return a; }, []), i = _r(0,2), j = _r(i+1,3);
    const vis = `<table class="ttable"><tr><th>🚌 Stop</th><th>Time</th></tr>${stops.map((s,k)=>`<tr><td>${s}</td><td>${_ampm(times[k])}</td></tr>`).join("")}</table>`;
    if(Math.random() < .5){ const ans = _ampm(times[j]); return {q:_hid(`When does the bus get to <b>${stops[j]}</b>?`, stops.join()+j), say:`Look at the timetable. When does the bus get to ${stops[j]}?`, vis, type:"mc", ans, opts:_opts(ans, times.filter((_,k)=>k!==j).map(_ampm)), why:`The timetable says ${ans}.`, key:"timetable"}; }
    return {q:_hid(`How many minutes does the bus take from <b>${stops[i]}</b> to <b>${stops[j]}</b>?`, stops.join()+i+j), say:`Look at the timetable. How many minutes does the bus take from ${stops[i]} to ${stops[j]}?`, vis, type:"num", ans:times[j]-times[i], why:`${_ampm(times[i])} to ${_ampm(times[j])} is ${times[j]-times[i]} minutes.`, key:"timetable"}; }
});
TIME_LEVELS.push(
  {name:"am and pm", gens:[["ampm"],["tclock","all"]]},
  {name:"How long? Elapsed time", gens:[["elapsed","end"],["elapsed","mins"]]},
  {name:"Calendar facts", gens:[["calfact"]]},
  {name:"24-hour time", gens:[["t24",false],["t24",true]]},
  {name:"Reading timetables", gens:[["timetable"]]},
  {name:"Time challenge: big kids", gens:[["ampm"],["elapsed","end"],["elapsed","mins"],["calfact"],["t24",false],["timetable"]]}
);
TIME_LEVELS[12].learn = [_lpg("am and pm", `<div style="font-size:21px;text-align:left">🌙➡️☀️ <b>am</b> is from midnight to midday (morning).<br><br>☀️➡️🌙 <b>pm</b> is from midday to midnight (afternoon and night).</div>`, "am is from midnight to midday. pm is from midday to midnight.")];
TIME_LEVELS[15].learn = [_lpg("24-hour time", `<div style="font-size:21px;text-align:left">In 24-hour time the hours go from <b>00</b> to <b>23</b>.<br><br>Morning: 9:15 am = <b>09:15</b><br>After midday, add 12: 3:40 pm = <b>15:40</b><br>Midnight = <b>00:00</b></div>`, "In 24-hour time the hours go from zero to twenty three. After midday, add twelve to the hour. 3 40 pm is 15 40.")];

/* =============================================================
   STORY PROBLEMS (working mathematically)
   Longer word problems with fresh numbers each time.
   Stage 1 (Years 1-2): two short steps.  Stage 2 (Years 3-4): two steps.  Stage 3 (Years 5-6): multi-step.
   Each problem has a hint (shown after the first wrong answer) and worked steps (shown at the end).
   ============================================================= */
const _plain = s => s.replace(/<[^>]+>/g, "");
const _wp = (q, id, em, ans, hint, steps, extra) => Object.assign(
  {q:_hid(q, id), say:_plain(q), vis:`<div class="mvis" style="font-size:52px">${em}</div>`, type:"num", ans, hint, steps}, extra||{});
const _dol = n => "$" + n;                                     // whole dollars
const _c2d = c => (c % 100 ? _money(c) : "$" + c/100);          // cents to $1.35 or $4
const _WP_ITEMS = [["stickers","⭐"],["marbles","🔵"],["cards","🃏"],["shells","🐚"],["beads","📿"],["stamps","📮"]];

const _WP1 = [
  ()=>{ const s = _r(8,18), off = _r(2,s-3), on = _r(1,9), ans = s-off+on;
    return _wp(`There are <b>${s}</b> children on the bus. At the next stop <b>${off}</b> get off and <b>${on}</b> get on. How many children are on the bus now?`, "bus"+s+off+on, "🚌", ans,
      "First take away the children who got off. Then add the ones who got on.", [`${s} − ${off} = ${s-off}`, `${s-off} + ${on} = ${ans}`]); },
  ()=>{ const n = _pick(_NAMES), [it, em] = _pick(_WP_ITEMS), a = _r(9,20), g = _r(2,a-4), f = _r(2,9), ans = a-g+f;
    return _wp(`${n} has <b>${a}</b> ${it}. ${n} gives <b>${g}</b> to a friend, then finds <b>${f}</b> more. How many ${it} does ${n} have now?`, "gf"+a+g+f, em, ans,
      "Take away the ones given away first, then add the ones found.", [`${a} − ${g} = ${a-g}`, `${a-g} + ${f} = ${ans}`]); },
  ()=>{ const [n, m] = _sh(_NAMES).slice(0,2), [it, em] = _pick(_WP_ITEMS), a = _r(6,30), more = _r(3,15), ans = a+more;
    return _wp(`${n} has <b>${a}</b> ${it}. ${m} has <b>${more} more</b> than ${n}. How many ${it} does ${m} have?`, "more"+a+more, em, ans,
      "“More than” means add on to the first number.", [`${a} + ${more} = ${ans}`]); },
  ()=>{ const n = _pick(_NAMES), a = _r(12,30), b = _r(4,a-3), ans = a-b;
    return _wp(`${n} read <b>${a}</b> pages on Monday and <b>${b}</b> pages on Tuesday. How many more pages did ${n} read on Monday?`, "pg"+a+b, "📖", ans,
      "To find how many more, take the smaller number away from the bigger one.", [`${a} − ${b} = ${ans}`]); },
  ()=>{ const t = _pick([2,3,4,5,10]), k = _r(2,6), tot = t*k, n = _pick(_NAMES);
    return _wp(`${n} shares <b>${tot}</b> strawberries equally between <b>${t}</b> friends. How many strawberries does each friend get?`, "sh"+tot+t, "🍓", k,
      `Share them out one at a time, or think: what times ${t} makes ${tot}?`, [`${tot} ÷ ${t} = ${k}`]); },
  ()=>{ const n = _pick(_NAMES), c20 = _r(1,3), c10 = _r(1,3), c5 = _r(0,2), ans = 20*c20+10*c10+5*c5;
    const parts = [`<b>${c20}</b> twenty-cent coin${c20>1?"s":""}`, `<b>${c10}</b> ten-cent coin${c10>1?"s":""}`].concat(c5 ? [`<b>${c5}</b> five-cent coin${c5>1?"s":""}`] : []);
    return _wp(`${n} has ${parts.slice(0,-1).join(", ")} and ${parts[parts.length-1]}. How many cents is that altogether?`, "co"+c20+c10+c5, "🪙", ans,
      "Count the twenty-cent coins first, then count on in tens, then fives.", [`${c20} × 20c = ${20*c20}c`, `${c10} × 10c = ${10*c10}c`].concat(c5?[`${c5} × 5c = ${5*c5}c`]:[]).concat([`Altogether ${ans}c`])); },
  ()=>{ const g = _r(2,5), e = _pick([2,5,10]), extra = _r(1,6), ans = g*e+extra;
    return _wp(`A farmer has <b>${g}</b> baskets with <b>${e}</b> eggs in each, and <b>${extra}</b> more eggs on the bench. How many eggs is that altogether?`, "eg"+g+e+extra, "🥚", ans,
      `Count the baskets by ${e}s first, then add the eggs on the bench.`, [`${g} × ${e} = ${g*e}`, `${g*e} + ${extra} = ${ans}`]); },
];

const _WP2 = [
  ()=>{ const n = _pick(_NAMES), k = _r(2,5), p = _r(2,9), note = k*p < 20 ? 20 : 50, ans = note - k*p;
    return _wp(`${n} buys <b>${k}</b> packets of stickers that cost <b>$${p}</b> each. ${n} pays with a <b>$${note}</b> note. How much change does ${n} get, in dollars?`, "chg"+k+p+note, "🛒", ans,
      "First work out what all the packets cost. Then take that away from the note.", [`${k} × $${p} = $${k*p}`, `$${note} − $${k*p} = $${ans}`]); },
  ()=>{ const per = _pick([4,5,6]), kids = _r(18,42), ans = Math.ceil(kids/per), rem = kids % per;
    return _wp(`<b>${kids}</b> children are going on an excursion. Each car can take <b>${per}</b> children. How many cars are needed so every child can go?`, "car"+kids+per, "🚗", ans,
      `Divide by ${per}. If some children are left over, they need one more car.`, rem ? [`${kids} ÷ ${per} = ${Math.floor(kids/per)} remainder ${rem}`, `The ${rem} left over need one more car, so ${ans} cars`] : [`${kids} ÷ ${per} = ${ans}, with none left over`]); },
  ()=>{ const t = _r(3,6), m = _pick([6,8,10,12]), sold = _r(5, t*m-4), ans = t*m-sold;
    return _wp(`A baker makes <b>${t}</b> trays of muffins with <b>${m}</b> muffins on each tray. By lunchtime <b>${sold}</b> muffins are sold. How many muffins are left?`, "muf"+t+m+sold, "🧁", ans,
      "First find how many muffins were made altogether.", [`${t} × ${m} = ${t*m}`, `${t*m} − ${sold} = ${ans}`]); },
  ()=>{ const d = _pick([2,3,4,5]), k = _r(4,8), tot = d*k, ans = tot - k;
    return _wp(`There are <b>${tot}</b> students in a class. <b>1/${d}</b> of them walk to school. How many students do <b>not</b> walk to school?`, "walk"+tot+d, "🚶", ans,
      `Find 1/${d} of ${tot} by dividing by ${d}. Then take that away from ${tot}.`, [`1/${d} of ${tot} = ${tot} ÷ ${d} = ${k}`, `${tot} − ${k} = ${ans}`]); },
  ()=>{ const n = _pick(_NAMES), m = _r(1,3), cut = 5*_r(3,19), ans = m*100 - cut;
    return _wp(`A ribbon is <b>${m} m</b> long. ${n} cuts off <b>${cut} cm</b>. How many centimetres of ribbon are left?`, "rib"+m+cut, "🎀", ans,
      "Change metres into centimetres first: 1 m = 100 cm.", [`${m} m = ${m*100} cm`, `${m*100} − ${cut} = ${ans} cm`]); },
  ()=>{ const n = _pick(_NAMES), w = _r(4,9), s = _r(3,9), goal = w*s;
    return _wp(`${n} saves <b>$${s}</b> every week. How many weeks will it take ${n} to save <b>$${goal}</b>?`, "save"+s+goal, "🐷", w,
      `How many lots of $${s} make $${goal}? Divide to find out.`, [`$${goal} ÷ $${s} = ${w} weeks`]); },
  ()=>{ const fr = ["apples","bananas","oranges"], d = ["Monday","Tuesday","Wednesday"], T = d.map(()=>fr.map(()=>_r(8,45)));
    const f = _r(0,2), a = _r(0,2); let b; do{ b = _r(0,2); }while(b===a);
    const total = _pick([true,false]);
    const tbl = `<table class="ttable wpt"><tr><th></th>${fr.map(x=>`<th>${x}</th>`).join("")}</tr>${d.map((x,i)=>`<tr><th>${x}</th>${T[i].map(v=>`<td>${v}</td>`).join("")}</tr>`).join("")}</table>`;
    if(total){ const ans = T[0][f]+T[1][f]+T[2][f];
      return _wp(`The table shows the fruit sold at the school canteen. How many <b>${fr[f]}</b> were sold altogether over the three days?`, "tt"+T.flat().join("."), "🍎", ans,
        `Find the ${fr[f]} column and add the three numbers in it.`, [`${T[0][f]} + ${T[1][f]} + ${T[2][f]} = ${ans}`], {vis:tbl}); }
    const hi = T[a][f] >= T[b][f] ? a : b, lo = hi===a ? b : a, ans = T[hi][f]-T[lo][f];
    return _wp(`The table shows the fruit sold at the school canteen. How many more <b>${fr[f]}</b> were sold on <b>${d[hi]}</b> than on <b>${d[lo]}</b>?`, "td"+T.flat().join("."), "🍎", ans,
      `Find the ${fr[f]} for both days, then take the smaller number away from the bigger one.`, [`${d[hi]}: ${T[hi][f]}, ${d[lo]}: ${T[lo][f]}`, `${T[hi][f]} − ${T[lo][f]} = ${ans}`], {vis:tbl}); },
  ()=>{ const n = _pick(_NAMES), per = _pick([5,10]), days = _r(6,15), pages = per*days;
    return _wp(`${n}'s book has <b>${pages}</b> pages. ${n} reads <b>${per}</b> pages every night. How many nights will it take to finish the book?`, "bk"+pages+per, "📚", days,
      `Divide the pages by ${per}.`, [`${pages} ÷ ${per} = ${days} nights`]); },
];

const _WP3 = [
  ()=>{ const n = _pick(_NAMES), price = 20*_r(2,10), pct = _pick([10,20,25,50]), sale = price*(100-pct)/100, has = sale - _r(3, Math.max(4, Math.floor(sale/2)));
    return _wp(`A jacket costs <b>$${price}</b>. It is on sale for <b>${pct}% off</b>. ${n} has <b>$${has}</b>. How much more money does ${n} need to buy the jacket, in dollars?`, "sale"+price+pct+has, "🧥", sale-has,
      `First find ${pct}% of $${price}, then the sale price, then compare it with $${has}.`, [`${pct}% of $${price} = $${price*pct/100}`, `Sale price: $${price} − $${price*pct/100} = $${sale}`, `$${sale} − $${has} = $${sale-has}`]); },
  ()=>{ const g = _pick([100,150,200,250,300]), tg = _pick([6,18,24,30,36]), ans = g*tg/12;
    return _wp(`A recipe uses <b>${g} g</b> of flour to make <b>12</b> muffins. How many grams of flour are needed to make <b>${tg}</b> muffins?`, "rec"+g+tg, "🧁", ans,
      `Work out the flour for 1 muffin or for 6 muffins first, then build up to ${tg}.`, [`6 muffins need ${g} ÷ 2 = ${g/2} g`, `${tg} muffins is ${tg/6} lots of 6`, `${tg/6} × ${g/2} = ${ans} g`]); },
  ()=>{ const sp = 10*_r(4,10), h = _pick([1.5,2.5,3,3.5]), ans = sp*h, hw = h%1 ? `${Math.floor(h)} and a half hours` : `${h} hours`;
    return _wp(`A car travels at <b>${sp} km</b> every hour. How far does it travel in <b>${hw}</b>?`, "spd"+sp+h, "🚗", ans,
      "Work out the whole hours first, then add half of one hour's distance.", h%1 ? [`${Math.floor(h)} × ${sp} = ${Math.floor(h)*sp} km`, `Half an hour: ${sp} ÷ 2 = ${sp/2} km`, `${Math.floor(h)*sp} + ${sp/2} = ${ans} km`] : [`${h} × ${sp} = ${ans} km`]); },
  ()=>{ const ad = _r(9,18), ch = _r(4,ad-2), na = _r(1,3), nc = _r(2,4), ans = na*ad+nc*ch;
    return _wp(`Movie tickets cost <b>$${ad}</b> for an adult and <b>$${ch}</b> for a child. How much does it cost for <b>${na}</b> adult${na>1?"s":""} and <b>${nc}</b> children, in dollars?`, "tix"+ad+ch+na+nc, "🎬", ans,
      "Work out the adult tickets and the child tickets separately, then add them.", [`${na} × $${ad} = $${na*ad}`, `${nc} × $${ch} = $${nc*ch}`, `$${na*ad} + $${nc*ch} = $${ans}`]); },
  ()=>{ const fr = _pick([[2,3,1,2],[3,4,1,3],[3,5,1,2],[1,2,1,4],[2,5,1,2],[3,4,2,3]]), [a,b,c,d] = fr, u = b*d, k = _r(Math.ceil(20/u), Math.floor(120/u)), tot = u*k, s1 = tot*a/b, ans = s1*c/d;
    return _wp(`There are <b>${tot}</b> students in Years 5 and 6. <b>${a}/${b}</b> of them play a sport after school. Of the students who play a sport, <b>${c}/${d}</b> play netball. How many students play netball?`, "frc"+fr.join("")+tot, "🏐", ans,
      `First find ${a}/${b} of ${tot}. Then find ${c}/${d} of that answer.`, [`${a}/${b} of ${tot} = ${tot} ÷ ${b}${a>1?` × ${a}`:""} = ${s1}`, `${c}/${d} of ${s1} = ${s1} ÷ ${d}${c>1?` × ${c}`:""} = ${ans}`]); },
  ()=>{ const box = _pick([6,10,12]), eggs = _r(60,250), full = Math.floor(eggs/box), rem = eggs % box || 1, e2 = full*box + rem, full2 = Math.floor(e2/box);
    return _wp(`A farmer packs <b>${e2}</b> eggs into cartons that hold <b>${box}</b> eggs each. How many eggs are left over after filling as many cartons as possible?`, "egg"+e2+box, "🥚", e2 % box,
      `Divide ${e2} by ${box}. The remainder is the eggs left over.`, [`${e2} ÷ ${box} = ${full2} remainder ${e2 % box}`, `${full2} full cartons and ${e2 % box} eggs left over`]); },
  ()=>{ const n = _pick(_NAMES), each = 5*_r(15,59), k = _r(2,5), note = k*each < 1000 ? 1000 : 2000, ch = note - k*each;
    return _wp(`Pencils cost <b>${_c2d(each)}</b> each. ${n} buys <b>${k}</b> pencils and pays with a <b>$${note/100}</b> note. How much change does ${n} get?`, "pen"+each+k, "✏️", _c2d(ch),
      "Multiply to find the total cost, then subtract it from the note.", [`${k} × ${_c2d(each)} = ${_c2d(k*each)}`, `$${note/100} − ${_c2d(k*each)} = ${_c2d(ch)}`],
      {type:"mc", opts:_opts(_c2d(ch), [_c2d(ch+100), _c2d(Math.max(5,ch-50)), _c2d(ch+10)])}); },
  ()=>{ let s, l, ps, pl; do{ s = _pick([2,3,4,5]); l = _pick([6,8,10,12]); ps = _r(2,9); pl = _r(5,20); }while(ps*l === pl*s);
    const cheap = ps*l < pl*s ? `the pack of ${s}` : `the pack of ${l}`, us = (ps/s), ul = (pl/l);
    const f = v => "$" + (Math.round(v*100)/100).toFixed(2);
    return _wp(`A pack of <b>${s}</b> pens costs <b>$${ps}</b>. A pack of <b>${l}</b> pens costs <b>$${pl}</b>. Which pack is the better buy?`, "buy"+s+l+ps+pl, "🖊️", cheap,
      "Work out the price of one pen in each pack, then compare.", [`Pack of ${s}: $${ps} ÷ ${s} = ${f(us)} a pen`, `Pack of ${l}: $${pl} ÷ ${l} = ${f(ul)} a pen`, `${cheap[0].toUpperCase()+cheap.slice(1)} is cheaper for each pen`],
      {type:"mc", opts:_sh([`the pack of ${s}`, `the pack of ${l}`])}); },
];

Object.assign(MATH_GEN, {
  wp: stage => { const q = _pick(stage===1 ? _WP1 : stage===2 ? _WP2 : _WP3)(); q.key = "wp"+stage; q.why = q.steps.join(". ")+"."; return q; }
});
Object.assign(MATH_LABEL_EXTRA, {wp1:"Story problems", wp2:"Two-step story problems", wp3:"Multi-step story problems"});

MATH_LEVELS.push(
  {name:"Story problems", gens:[["wp",1]]},
  {name:"Two-step problems", gens:[["wp",2]]},
  {name:"Problem solving: Stage 2 challenge", gens:[["wp",2],["wp",2],["change"],["mult","21"]]},
  {name:"Multi-step problems", gens:[["wp",3]]},
  {name:"Problem solving: Stage 3 challenge", gens:[["wp",3],["wp",3],["percent"],["divide",true]]}
);
// story problems also appear in the existing mixed levels
MATH_LEVELS.find(l=>l.name==="Word problems").gens.push(["wp",1]);
MATH_LEVELS.find(l=>l.name==="Stage 2 maths mix").gens.push(["wp",2]);
MATH_LEVELS.find(l=>l.name==="Stage 3 maths mix").gens.push(["wp",3]);
