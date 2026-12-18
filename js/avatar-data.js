/* =============================================================
   AVATAR PARTS AND SHOP
   ============================================================= */
const SKIN  = ["#ffe0c2","#f6c9a0","#e0a878","#c68642","#8d5524","#5c3a1e"];
const HAIRC = ["#2b1b10","#6b3f1d","#c8802d","#f2c94c","#d6406b","#3a7bd5","#9b5de5","#2ec4b6","#ff6fb5","#c7ccd6","#ff2fa0","#27e0ff","#7a3cff"];
const TOPC  = ["#ff6b9d","#4dabf7","#51cf66","#ffd43b","#9775fa","#ff922b","#2ec4b6","#e03131","#ffffff","#2b2d42","#f4a6c0","#ffc4d9"];
const BOTC  = ["#3b5bdb","#1c7ed6","#2b2d42","#ff6b9d","#9775fa","#51cf66","#ffd43b","#e8590c","#f1f3f5","#845ef7","#f7b6cf","#f2a0bf","#d8c3a5"];
const EYEC  = ["#5b3a1e","#2b1b10","#a8742c","#2e9e5b","#3a7bd5","#8d99ae","#9b5de5","#e0457b","#c98a0e","#1fa8a0"];
const SHOEC = ["#ffffff","#ff6b9d","#4dabf7","#2b2d42","#ffd43b","#9775fa","#f4a6c0","#27e0ff"];
const HAIRS = [["short","Short"],["bob","Bob"],["long","Long"],["wavy","Wavy"],["bun","Top bun"],["spacebuns","Space buns"],["dollwave","Long waves"],["quiff","Quiff"],["curly","Curly"],["afro","Afro puff"],["pigtails","Pigtails"],["ponytail","Ponytail"],["braid","Braid"],["puffs","Puffs"],["mohawk","Mohawk"],["none","Bald"],["spiky","Spiky"],["sidepart","Side part"],["undercut","Undercut"],["messy","Messy"],["crew","Crew cut"],["curlytop","Curly top"]];
const BOY_HAIRS = ["quiff","undercut","messy","spiky","sidepart","crew","curlytop","afro","mohawk"];
const GIRL_HAIRS = ["dollwave","long","wavy","bob","bun","spacebuns","pigtails","ponytail","braid","puffs","short","curly","afro"];
const hairsFor = style => HAIRS.filter(([k])=>(style==="boy"?BOY_HAIRS:GIRL_HAIRS).includes(k)).sort((x,y)=>(style==="boy"?BOY_HAIRS:GIRL_HAIRS).indexOf(x[0])-(style==="boy"?BOY_HAIRS:GIRL_HAIRS).indexOf(y[0]));
const EYES  = [["round","Round"],["sparkle","Sparkly"],["happy","Happy"],["lashes","Lashes"],["stars","Star eyes"],["hearts","Heart eyes"],["wink","Wink"],["sleepy","Sleepy"]];
const MOUTHS = [["smile","Smile"],["grin","Big grin"],["cat","Cat smile"],["tongue","Cheeky"]];
const TOPS = [["tee","T-shirt"],["long","Long sleeve"],["hoodie","Hoodie"],["tank","Tank top"],["crochet","Crochet crop top"]];
const BOTTOMS = [["shorts","Shorts"],["pants","Pants"],["skirt","Skirt"],["leggings","Leggings"],["cargo","Cargo pants"]];
const DRESSES = [["none","No dress"],["twirl","Twirly dress"],["tutu","Tutu dress"],["party","Party dress"]];
/* Pet colour: the pet emoji is tinted with an SVG colour filter (null = its natural colours) */
const PET_COLORS = [{n:"Natural",c:null},{n:"Pink",c:"#ff7eb6"},{n:"Purple",c:"#9b5de5"},{n:"Blue",c:"#4ea8de"},{n:"Green",c:"#52b788"},{n:"Gold",c:"#ffc300"},{n:"Red",c:"#ef476f"},{n:"White",c:"#f7f7f7"},{n:"Black",c:"#4a4a4a"}];
const PET_SWATCH = PET_COLORS.map(x=>x.c || "linear-gradient(135deg,#ff7eb6,#ffc300,#52b788,#4ea8de)");
function petFilter(id, hex){
  const n = parseInt(hex.slice(1),16), r = (n>>16&255)/255, g = (n>>8&255)/255, b = (n&255)/255, k = 1.35, f = v=>v.toFixed(3);
  const row = c=>`${f(.3*c*k)} ${f(.59*c*k)} ${f(.11*c*k)} 0 0`;
  return `<defs><filter id="${id}" color-interpolation-filters="sRGB"><feColorMatrix in="SourceGraphic" type="matrix" values="${row(r)} ${row(g)} ${row(b)} 0 0 0 1 0" result="t"/><feComposite in="t" in2="SourceGraphic" operator="arithmetic" k1="0" k2="0.85" k3="0.15" k4="0"/></filter></defs>`;
}
/* Starting looks for the "girl" and "boy" choice when a new player is made (the boy look will be redone from a reference picture) */
const STYLE_PRESETS = {
  girl:{style:"girl", skin:1, hair:"dollwave", hairColor:1, eyes:"sparkle", eyeColor:0, mouth:"smile", topStyle:"crochet", top:10, bottomStyle:"cargo", bottom:10, dress:"none", shoes:6},
  boy:{style:"boy", skin:1, hair:"quiff", hairColor:0, eyes:"round", eyeColor:0, mouth:"grin", topStyle:"tee", top:9, bottomStyle:"cargo", bottom:12, dress:"none", shoes:3}
};
const STYLES = [["girl","👧 Girl"],["boy","👦 Boy"]];
const AV_DEFAULT = {eyeColor:0, skin:1, hair:"short", hairColor:1, eyes:"round", mouth:"smile", topStyle:"tee", top:1, bottomStyle:"shorts", bottom:1, dress:"none", shoes:0};

const SLOTS = {ears:"Ears & horns", hat:"Hats", hairacc:"Hair bits", glasses:"Glasses", earrings:"Earrings", face:"Face sparkle", costume:"Glam outfits", neck:"Necklaces & scarves", back:"Capes & wings", aura:"Sparkle effects", held:"Hold something", pet:"Pets", bg:"Avatar scenes", theme:"App themes"};
const IDOL_SLOTS = ["hat","hairacc","glasses","neck","costume","held","aura","pet","bg"];
const TAB_SLOTS = {clothes:["costume"], head:["ears","hat","hairacc","glasses","earrings","face"], glam:["neck","back","aura","held"], fun:["pet","bg"], theme:["theme"]};
const CLOSET_TABS = [["look","My look","🪞"],["clothes","Clothes","👗"],["head","Head & face","👒"],["glam","Glam","💎"],["fun","Pets & scenes","🐶"],["idol","Idol & Hunter","🎤"],["theme","App themes","🎨"]];

const ITEMS = [
  {id:"bg0", slot:"bg", name:"Sunny sky", icon:"☀️", cost:0, c:["#bfe6ff","#fff7c2"], deco:["☁️","⭐"]},
  {id:"bg1", slot:"bg", name:"Flower meadow", icon:"🌼", cost:60, c:["#d4f5c4","#9fe3a0"], deco:["🌼","🦋"]},
  {id:"bg6", slot:"bg", name:"Candy land", icon:"🍭", cost:110, c:["#ffd1e8","#fff0b3"], deco:["🍭","🍬"]},
  {id:"bg2", slot:"bg", name:"Sunny beach", icon:"🏖️", cost:140, c:["#a8e6ff","#ffe9a8"], deco:["🌴","🐚"]},
  {id:"bg3", slot:"bg", name:"Outer space", icon:"🚀", cost:260, c:["#1d1b4d","#5a3a99"], deco:["⭐","🪐"]},
  {id:"bg4", slot:"bg", name:"Under the sea", icon:"🐠", cost:380, c:["#59c9f0","#1f6fb2"], deco:["🐠","🫧"]},
  {id:"bg5", slot:"bg", name:"Rainbow castle", icon:"🏰", cost:520, c:["#ffd1f0","#c9b8ff"], deco:["🌈","💖"]},
  {id:"bg_stage", slot:"bg", pack:"idol", name:"Concert stage", icon:"🎤", cost:300, c:["#2a0f55","#7a3cff"], deco:["🎤","✨"]},
  {id:"bg_neon", slot:"bg", pack:"idol", name:"Neon city night", icon:"🌃", cost:340, c:["#0d1040","#ff2fa0"], deco:["🌙","✨"]},
  {id:"hc", slot:"ears", name:"Kitty ears", icon:"🐱", cost:55},
  {id:"he_bear", slot:"ears", name:"Bear ears", icon:"🐻", cost:70},
  {id:"hb", slot:"ears", name:"Bunny ears", icon:"🐰", cost:90},
  {id:"he_fox", slot:"ears", name:"Fox ears", icon:"🦊", cost:130},
  {id:"he_elf", slot:"ears", name:"Fairy ears", icon:"🧚", cost:180},
  {id:"hu", slot:"ears", name:"Unicorn horn", icon:"🦄", cost:280},
  {id:"h1", slot:"hat", name:"Cap", icon:"🧢", cost:25},
  {id:"h3", slot:"hat", name:"Sun hat", icon:"👒", cost:70},
  {id:"h4", slot:"hat", name:"Cowboy hat", icon:"🤠", cost:110},
  {id:"h5", slot:"hat", name:"Top hat", icon:"🎩", cost:170},
  {id:"h6", slot:"hat", name:"Graduation cap", icon:"🎓", cost:240},
  {id:"h7", slot:"hat", name:"Crown", icon:"👑", cost:350},
  {id:"h8", slot:"hat", for:"girl", name:"Daisy crochet bandana", icon:"🧶", cost:140},
  {id:"k_hp", slot:"hat", pack:"idol", name:"Idol headphones", icon:"🎧", cost:120},
  {id:"ha1", slot:"hairacc", for:"girl", name:"Big bow", icon:"🎀", cost:30},
  {id:"ha2", slot:"hairacc", for:"girl", name:"Flower clip", icon:"🌸", cost:40},
  {id:"ha3", slot:"hairacc", for:"girl", name:"Star clips", icon:"⭐", cost:60},
  {id:"ha4", slot:"hairacc", for:"girl", name:"Butterfly clip", icon:"🦋", cost:90},
  {id:"ha5", slot:"hairacc", for:"girl", name:"Gold headband", icon:"✨", cost:150},
  {id:"g1", slot:"glasses", name:"Round glasses", icon:"👓", cost:35},
  {id:"g2", slot:"glasses", name:"Cool shades", icon:"🕶️", cost:90},
  {id:"g3", slot:"glasses", name:"Goggles", icon:"🥽", cost:200},
  {id:"k_sh", slot:"glasses", pack:"idol", name:"Star stage shades", icon:"🌟", cost:140},
  {id:"e1", slot:"earrings", name:"Gold studs", icon:"🟡", cost:30},
  {id:"e3", slot:"earrings", for:"girl", name:"Heart earrings", icon:"❤️", cost:55},
  {id:"e4", slot:"earrings", for:"girl", name:"Star earrings", icon:"⭐", cost:75},
  {id:"e2", slot:"earrings", for:"girl", name:"Gold hoops", icon:"⭕", cost:120},
  {id:"e5", slot:"earrings", for:"girl", name:"Pink hoops", icon:"🩷", cost:60},
  {id:"f1", slot:"face", name:"Freckles", icon:"🟤", cost:20},
  {id:"f2", slot:"face", name:"Sparkle cheeks", icon:"✨", cost:40},
  {id:"f3", slot:"face", name:"Star sticker", icon:"⭐", cost:60},
  {id:"f4", slot:"face", name:"Heart cheeks", icon:"💖", cost:80},
  {id:"f5", slot:"face", name:"Face gems", icon:"💎", cost:140},
  {id:"f6", slot:"face", name:"Glitter", icon:"🌟", cost:200},
  {id:"o_hero", slot:"costume", name:"Hero suit", icon:"🦸", cost:160},
  {id:"o_disco", slot:"costume", for:"girl", name:"Disco sparkle dress", icon:"🪩", cost:240},
  {id:"o_astro", slot:"costume", name:"Astronaut suit", icon:"🧑‍🚀", cost:300},
  {id:"o_gown", slot:"costume", for:"girl", name:"Princess gown", icon:"👸", cost:420},
  {id:"o_mermaid", slot:"costume", for:"girl", name:"Mermaid tail", icon:"🧜‍♀️", cost:560},
  {id:"o_idol", slot:"costume", pack:"idol", name:"Stage idol outfit", icon:"🎤", cost:280},
  {id:"o_hunter", slot:"costume", pack:"idol", name:"Spirit hunter outfit", icon:"⚔️", cost:320},
  {id:"n3", slot:"neck", name:"Cosy scarf", icon:"🧣", cost:40},
  {id:"n2", slot:"neck", name:"Bow tie", icon:"🎀", cost:50},
  {id:"n4", slot:"neck", for:"girl", name:"Heart pendant", icon:"💖", cost:80},
  {id:"n1", slot:"neck", for:"girl", name:"Pearl necklace", icon:"🦪", cost:160},
  {id:"n5", slot:"neck", for:"boy", name:"Crown chain", icon:"🔗", cost:90},
  {id:"bn2", slot:"neck", for:"boy", name:"Dog tag", icon:"🏷️", cost:70},
  {id:"bc1", slot:"hat", for:"boy", name:"Backwards cap", icon:"🧢", cost:60},
  {id:"bc2", slot:"hat", for:"boy", name:"Hard hat", icon:"⛑️", cost:110},
  {id:"bc3", slot:"hat", for:"boy", name:"Top hat", icon:"🎩", cost:180},
  {id:"g4", slot:"glasses", for:"boy", name:"Sporty visor", icon:"🕶️", cost:120},   // was "bg1", which clashed with the Flower meadow scene
  {id:"w9", slot:"held", for:"boy", name:"Football", icon:"🏈", cost:40},
  {id:"w10", slot:"held", for:"boy", name:"Skateboard", icon:"🛹", cost:110},
  {id:"w11", slot:"held", for:"boy", name:"Basketball", icon:"🏀", cost:60},
  {id:"w12", slot:"held", for:"boy", name:"Robot", icon:"🤖", cost:240},
  {id:"w13", slot:"held", for:"boy", name:"Soccer ball", icon:"⚽", cost:50},
  {id:"p10", slot:"pet", for:"boy", name:"Dinosaur", icon:"🦖", cost:300},
  {id:"p11", slot:"pet", for:"boy", name:"Wolf pup", icon:"🐺", cost:260},
  {id:"o_soccer", slot:"costume", for:"boy", name:"Soccer kit", icon:"⚽", cost:200},
  {id:"o_ninja", slot:"costume", for:"boy", name:"Ninja suit", icon:"🥷", cost:260},
  {id:"k_ch", slot:"neck", pack:"idol", name:"Idol choker", icon:"🖤", cost:70},
  {id:"b1", slot:"back", name:"Red cape", icon:"🦸", cost:100},
  {id:"b2", slot:"back", name:"Butterfly wings", icon:"🦋", cost:230},
  {id:"b3", slot:"back", name:"Angel wings", icon:"👼", cost:420},
  {id:"b4", slot:"back", name:"Rainbow wings", icon:"🌈", cost:520},
  {id:"a1", slot:"aura", name:"Sparkles", icon:"✨", cost:90},
  {id:"a5", slot:"aura", name:"Bubbles", icon:"🫧", cost:130},
  {id:"a2", slot:"aura", name:"Floating hearts", icon:"💖", cost:200},
  {id:"a3", slot:"aura", name:"Shooting stars", icon:"🌠", cost:300},
  {id:"a4", slot:"aura", name:"Rainbow glow", icon:"🌈", cost:450},
  {id:"a_neon", slot:"aura", pack:"idol", name:"Neon stage lights", icon:"💜", cost:260},
  {id:"w1", slot:"held", name:"Flower", icon:"🌷", cost:20},
  {id:"w2", slot:"held", name:"Balloon", icon:"🎈", cost:45},
  {id:"w3", slot:"held", for:"girl", name:"Magic wand", icon:"🪄", cost:85},
  {id:"w4", slot:"held", name:"Ice cream", icon:"🍦", cost:120},
  {id:"w5", slot:"held", name:"Guitar", icon:"🎸", cost:190},
  {id:"w6", slot:"held", name:"Trophy", icon:"🏆", cost:320},
  {id:"w7", slot:"held", for:"girl", name:"Crochet daisy bag", icon:"👜", cost:130},
  {id:"w8", slot:"held", name:"Peace sign", icon:"✌️", cost:15},
  {id:"k_mic", slot:"held", pack:"idol", name:"Idol microphone", icon:"🎤", cost:100},
  {id:"k_stick", slot:"held", pack:"idol", name:"Neon light stick", icon:"✨", cost:150},
  {id:"k_fan", slot:"held", pack:"idol", name:"Spirit fan", icon:"🌸", cost:200},
  {id:"k_blade", slot:"held", pack:"idol", name:"Glowing spirit blade", icon:"🗡️", cost:280},
  {id:"p1", slot:"pet", name:"Puppy", icon:"🐶", cost:80},
  {id:"p2", slot:"pet", name:"Kitten", icon:"🐱", cost:80},
  {id:"p3", slot:"pet", name:"Bunny", icon:"🐰", cost:150},
  {id:"p6", slot:"pet", name:"Penguin", icon:"🐧", cost:190},
  {id:"p7", slot:"pet", name:"Fox", icon:"🦊", cost:220},
  {id:"p4", slot:"pet", for:"girl", name:"Unicorn", icon:"🦄", cost:320},
  {id:"p8", slot:"pet", name:"Panda", icon:"🐼", cost:380},
  {id:"p5", slot:"pet", name:"Dragon", icon:"🐉", cost:480},
  {id:"k_swirl", slot:"hairacc", pack:"idol", name:"Cinnamon swirl buns", icon:"🍥", cost:90},
  {id:"k_roll", slot:"held", pack:"idol", name:"Cinnamon roll treat", icon:"🥐", cost:70},
  {id:"k_cloud", slot:"neck", pack:"idol", name:"Sky cloud collar", icon:"☁️", cost:85},
  {id:"p9", slot:"pet", pack:"idol", name:"Tiger cub", icon:"🐯", cost:260},
  {id:"t0", slot:"theme", name:"Candy cloud", icon:"☁️", cost:0, bg:"linear-gradient(160deg,#ffd9ec,#d9ecff 55%,#fff3c4)", deco:["☁️","🎀","⭐","💖","🍭","🌸"]},
  {id:"t1", slot:"theme", name:"Rainbow sky", icon:"🌈", cost:120, bg:"linear-gradient(180deg,#a8e0ff,#e6d4ff 60%,#ffe0f1)", deco:["🌈","☁️","🦄","⭐","💫","🎈"]},
  {id:"t2", slot:"theme", name:"Sweet treats", icon:"🧁", cost:220, bg:"linear-gradient(160deg,#ffe0ec,#fff1c9 60%,#ffd9f3)", deco:["🧁","🍩","🍭","🍓","🍪","🍦"]},
  {id:"t3", slot:"theme", name:"Magic forest", icon:"🍄", cost:320, bg:"linear-gradient(160deg,#d8f5d0,#c9ecff 60%,#f4e3ff)", deco:["🍄","🦋","🌳","🐞","🌼","🦉"]},
  {id:"t4", slot:"theme", name:"Under the sea", icon:"🐠", cost:430, bg:"linear-gradient(180deg,#bff1ff,#7fd0ee 70%,#5fb0e0)", deco:["🐠","🐙","🐚","🫧","🐬","🦀"]},
  {id:"t5", slot:"theme", name:"Space adventure", icon:"🚀", cost:560, bg:"linear-gradient(160deg,#cdbbff,#9fb4ff 60%,#ffd1f0)", deco:["🚀","🪐","⭐","🌙","👽","☄️"]}
];
const item = id => ITEMS.find(i=>i.id===id);
/* boy/girl-only items: it.for = "boy" | "girl" (no field = for everyone) */
function itemFits(it, av){ return !it.for || it.for === (av && av.style==="boy" ? "boy" : "girl"); }

function lighter(hex, amt=40){
  const n = parseInt(hex.slice(1),16);
  const r = Math.min(255,(n>>16)+amt), g = Math.min(255,((n>>8)&255)+amt), b = Math.min(255,(n&255)+amt);
  return `rgb(${r},${g},${b})`;
}
function darker(hex, amt=45){
  const n = parseInt(hex.slice(1),16);
  const r = Math.max(0,(n>>16)-amt), g = Math.max(0,((n>>8)&255)-amt), b = Math.max(0,(n&255)-amt);
  return `rgb(${r},${g},${b})`;
}
const T = (x,y,size,ch,extra="") => `<text x="${x}" y="${y}" font-size="${size}" text-anchor="middle" ${extra}>${ch}</text>`;

const _star = (cx,cy,R,r)=>Array.from({length:10},(_,i)=>{ const ang=-Math.PI/2+i*Math.PI/5, rad=i%2?r:R; return (cx+rad*Math.cos(ang)).toFixed(1)+","+(cy+rad*Math.sin(ang)).toFixed(1); }).join(" ");
const _daisy = (x,y,s)=>Array.from({length:6},(_,i)=>{ const ang=i*Math.PI/3; return `<circle cx="${(x+s*Math.cos(ang)).toFixed(1)}" cy="${(y+s*Math.sin(ang)).toFixed(1)}" r="${(s*0.62).toFixed(1)}" fill="#fff"/>`; }).join("")+`<circle cx="${x}" cy="${y}" r="${(s*0.55).toFixed(1)}" fill="#f48fb1"/>`;
/* Hand-drawn art for shop items that are not plain emoji */
const ITEM_ART = {
  h8:()=>`<path d="M58 100 Q54 40 110 38 Q166 40 162 100 Q140 66 110 68 Q80 66 58 100Z" fill="#f48fb1" stroke="#e0709b" stroke-width="2.5"/>${[[80,66],[110,52],[140,66],[96,84],[124,84]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4.5" fill="none" stroke="#fff" stroke-width="2" opacity=".75"/>`).join("")}${_daisy(80,62,6)}${_daisy(122,50,6.5)}${_daisy(146,74,5.5)}<path d="M158 92 Q186 78 192 98 Q176 106 160 100Z" fill="#f48fb1" stroke="#e0709b" stroke-width="2"/><path d="M160 98 Q184 118 176 134 Q164 120 158 104Z" fill="#f48fb1" stroke="#e0709b" stroke-width="2"/><circle cx="158" cy="96" r="6" fill="#e0709b"/>`,
  k_hp:()=>`<path d="M60 102 Q58 36 110 36 Q162 36 160 102" stroke="#27e0ff" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M60 102 Q58 36 110 36 Q162 36 160 102" stroke="#fff" stroke-width="2" fill="none" opacity=".6"/><rect x="48" y="92" width="20" height="34" rx="10" fill="#ff2fa0" stroke="#fff" stroke-width="2"/><rect x="152" y="92" width="20" height="34" rx="10" fill="#ff2fa0" stroke="#fff" stroke-width="2"/><circle cx="58" cy="109" r="4" fill="#27e0ff"/><circle cx="162" cy="109" r="4" fill="#27e0ff"/>`,
  /* glasses are drawn around the eyes (centres 92,102 and 128,102 in head coordinates) with arms to the ears */
  _arms:c=>`<path d="M78 100 L63 104 M142 100 L157 104" stroke="${c}" stroke-width="2.6" stroke-linecap="round"/>`,
  g1:()=>ITEM_ART._arms("#5b3a29")+`<circle cx="92" cy="102" r="14" fill="#fff" fill-opacity=".12" stroke="#5b3a29" stroke-width="2.8"/><circle cx="128" cy="102" r="14" fill="#fff" fill-opacity=".12" stroke="#5b3a29" stroke-width="2.8"/><path d="M106 100 Q110 96 114 100" stroke="#5b3a29" stroke-width="2.6" fill="none"/><path d="M84 95 Q88 91 93 91 M120 95 Q124 91 129 91" stroke="#fff" stroke-width="2" fill="none" opacity=".7" stroke-linecap="round"/>`,
  g2:()=>ITEM_ART._arms("#1b1b2f")+`<rect x="77" y="92" width="30" height="21" rx="9" fill="#1b1b2f" fill-opacity=".9" stroke="#1b1b2f" stroke-width="2"/><rect x="113" y="92" width="30" height="21" rx="9" fill="#1b1b2f" fill-opacity=".9" stroke="#1b1b2f" stroke-width="2"/><path d="M107 98 Q110 95 113 98" stroke="#1b1b2f" stroke-width="3.4" fill="none"/><path d="M82 97 L90 97 M118 97 L126 97" stroke="#fff" stroke-width="2.4" opacity=".45" stroke-linecap="round"/>`,
  g3:()=>`<path d="M60 100 Q110 90 160 100" stroke="#ff922b" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="92" cy="102" r="15" fill="#8fd0ff" fill-opacity=".5" stroke="#495057" stroke-width="4"/><circle cx="128" cy="102" r="15" fill="#8fd0ff" fill-opacity=".5" stroke="#495057" stroke-width="4"/><rect x="105" y="98" width="10" height="6" rx="2" fill="#495057"/><path d="M84 96 Q89 91 95 92 M120 96 Q125 91 131 92" stroke="#fff" stroke-width="2.2" fill="none" opacity=".8" stroke-linecap="round"/>`,
  g4:()=>ITEM_ART._arms("#2b2d42")+`<path d="M76 94 Q110 86 144 94 L142 108 Q128 114 114 108 Q110 104 106 108 Q92 114 78 108Z" fill="#27a3ff" fill-opacity=".8" stroke="#2b2d42" stroke-width="2.6" stroke-linejoin="round"/><path d="M82 97 Q96 93 108 95" stroke="#fff" stroke-width="2.4" fill="none" opacity=".6" stroke-linecap="round"/>`,
  k_sh:()=>ITEM_ART._arms("#7a3cff")+`<polygon points="${_star(92,102,18,9)}" fill="#7a3cff" fill-opacity=".75" stroke="#fff" stroke-width="2.5"/><polygon points="${_star(128,102,18,9)}" fill="#7a3cff" fill-opacity=".75" stroke="#fff" stroke-width="2.5"/><path d="M108 99 Q110 95 112 99" stroke="#fff" stroke-width="3" fill="none"/>${[[86,96],[124,98],[98,108]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.8" fill="#fff"/>`).join("")}`,
  n5:()=>`<path d="M91 150 Q110 200 129 150" stroke="#cfd8dc" stroke-width="2.4" fill="none"/><path d="M101 184 L103 174 L108 180 L110 172 L112 180 L117 174 L119 184Z" fill="#ffd43b" stroke="#c9a000" stroke-width="1.2"/>`,
  k_ch:()=>`<path d="M91 150 Q110 160 129 150" stroke="#16162a" stroke-width="7" fill="none" stroke-linecap="round"/><polygon points="${_star(110,162,7,3.2)}" fill="#ff2fa0" stroke="#fff" stroke-width="1.2"/>`,
  e5:()=>`<circle cx="62" cy="128" r="8" fill="none" stroke="#ff7eb6" stroke-width="3.2"/><circle cx="158" cy="128" r="8" fill="none" stroke="#ff7eb6" stroke-width="3.2"/>`,
  w7:()=>`<path d="M82 154 Q132 196 150 240" stroke="#f48fb1" stroke-width="6" fill="none" stroke-linecap="round"/><rect x="132" y="238" width="38" height="32" rx="7" fill="#f48fb1" stroke="#e0709b" stroke-width="2.5"/>${_daisy(151,254,7)}`,
  k_stick:()=>`<rect x="148" y="176" width="8" height="64" rx="4" fill="#e8e8f5" stroke="#9aa"/><circle cx="152" cy="164" r="22" fill="#ff2fa0" opacity=".25"/><circle cx="152" cy="164" r="14" fill="#ff2fa0" opacity=".5"/><polygon points="${_star(152,164,13,6)}" fill="#fff59d" stroke="#ff2fa0" stroke-width="2.5"/>`,
  _swirl:(cx,cy,r)=>`<circle cx="${cx}" cy="${cy}" r="${r}" fill="#e0a96d" stroke="#a9692f" stroke-width="1.5"/><path d="M${cx} ${cy} m0 0 a${r*.2} ${r*.2} 0 1 1 ${r*.4} 0 a${r*.4} ${r*.4} 0 1 1 -${r*.8} 0 a${r*.6} ${r*.6} 0 1 1 ${r*1.2} 0 a${r*.8} ${r*.8} 0 1 1 -${r*1.6} 0" stroke="#8b4f1f" stroke-width="2" fill="none" stroke-linecap="round" transform="translate(${-r*.2} 0)"/><circle cx="${cx-r*.45}" cy="${cy-r*.45}" r="${r*.14}" fill="#fff" opacity=".8"/>`,
  k_swirl:()=>ITEM_ART._swirl(70,62,17)+ITEM_ART._swirl(150,62,17),
  k_roll:()=>ITEM_ART._swirl(172,236,22)+`<path d="M152 232 Q172 222 192 232" stroke="#fff" stroke-width="5" fill="none" opacity=".85" stroke-linecap="round"/>`,
  k_cloud:()=>`<g fill="#e8f6ff" stroke="#9ccdf2" stroke-width="2"><circle cx="86" cy="160" r="12"/><circle cx="102" cy="168" r="14"/><circle cx="118" cy="168" r="14"/><circle cx="134" cy="160" r="12"/></g><g fill="#e8f6ff"><circle cx="102" cy="166" r="11"/><circle cx="118" cy="166" r="11"/><circle cx="92" cy="160" r="9"/><circle cx="128" cy="160" r="9"/></g>`,
  k_fan:()=>`<path d="M152 238 L112 196 Q152 160 192 196Z" fill="#ffd1ec" stroke="#c2338f" stroke-width="2.5"/>${[-30,-15,0,15,30].map(d=>`<line x1="152" y1="238" x2="${(152+58*Math.sin(d*Math.PI/180)).toFixed(1)}" y2="${(238-58*Math.cos(d*Math.PI/180)).toFixed(1)}" stroke="#c2338f" stroke-width="1.6"/>`).join("")}${T(152,206,18,"🌸")}`,
  k_blade:()=>`<path d="M152 238 L152 130" stroke="#27e0ff" stroke-width="12" stroke-linecap="round" opacity=".3"/><path d="M152 232 L152 134" stroke="#bff8ff" stroke-width="6" stroke-linecap="round"/><path d="M152 134 L146 124 L152 112 L158 124Z" fill="#fff"/><rect x="140" y="226" width="24" height="7" rx="3" fill="#7a3cff"/><rect x="148" y="233" width="8" height="16" rx="3" fill="#2b2d42"/>`
};
/* Semi-realistic avatar.
   The head and everything worn on it (hair, hats, glasses, ears, earrings, face bits) are drawn
   in the head's own coordinates (face centre 110,100) and placed on the body with HEAD_T.
   Neck items and held items were drawn for the older, lower body, so NECK_T and HELD_T move them. */
const HEAD_T = "translate(110 94) scale(.8) translate(-110 -100)";
const BODY_T = "translate(110 306) scale(.97 .86) translate(-110 -306)";   // shorter, sturdier child body under a friendly-sized head
const NECK_T = "translate(0 -38)";
const HELD_T = "translate(140 201) scale(.8) translate(-152 -236)";
function blend(h1, h2, t){
  const a = parseInt(h1.slice(1),16), b = parseInt(h2.slice(1),16);
  const m = sh => Math.round(((a>>sh)&255)*(1-t) + ((b>>sh)&255)*t);
  return `rgb(${m(16)},${m(8)},${m(0)})`;
}
/* A rounded, tapering limb through pts [[x,y],...] with half-widths ws */
function limb(pts, ws, fill){
  const f = v=>v.toFixed(1);
  let o = "";
  for(let i=0;i<pts.length-1;i++){
    const [x1,y1] = pts[i], [x2,y2] = pts[i+1], w1 = ws[i], w2 = ws[i+1];
    const L = Math.hypot(x2-x1,y2-y1), nx = -(y2-y1)/L, ny = (x2-x1)/L;
    o += `<path d="M${f(x1+nx*w1)} ${f(y1+ny*w1)} L${f(x2+nx*w2)} ${f(y2+ny*w2)} L${f(x2-nx*w2)} ${f(y2-ny*w2)} L${f(x1-nx*w1)} ${f(y1-ny*w1)}Z" fill="${fill}"/>`;
  }
  pts.forEach(([x,y],i)=>{ o += `<circle cx="${x}" cy="${y}" r="${ws[i]}" fill="${fill}"/>`; });
  return o;
}
const mirror = pts => pts.map(([x,y])=>[220-x,y]);
const ARM = [[87,121],[79,158],[80,193]], LEG = [[98,196],[97.5,246],[97,290]];
const TORSO = "M90 114 Q110 119 130 114 Q140 116 141 127 L137 182 Q137 199 134 203 L86 203 Q83 199 83 182 L79 127 Q80 116 90 114Z";
const DRESS = "M92 114 L99 114 Q110 125 121 114 L128 114 Q135 120 136 130 L134 178 L162 254 Q110 264 58 254 L86 178 L84 130 Q85 120 92 114Z";
const BODICE = "M92 114 L99 114 Q110 125 121 114 L128 114 Q135 120 136 130 L135 186 L85 186 L84 130 Q85 120 92 114Z";

function avatarSVG(p, size=190, mood="happy", opts){
  const a = Object.assign({}, AV_DEFAULT, p.avatar), eq0 = p.equipped || {}, eq = {};
  for(const k in eq0){ const it0 = item(eq0[k]); if(!it0 || itemFits(it0, a)) eq[k] = eq0[k]; }
  const bg = item(eq.bg || "bg0") || item("bg0");
  const small = size < 80 && !(opts && opts.vb);
  const vb = (opts && opts.vb) || (small ? [60,38,100,108] : [0,0,220,320]);
  const gid = "g" + Math.random().toString(36).slice(2,8);
  const eyeC = EYEC[a.eyeColor] || EYEC[0], skin = SKIN[a.skin] || SKIN[1], hc = HAIRC[a.hairColor] || HAIRC[1];
  let top = TOPC[a.top] || TOPC[1], bot = BOTC[a.bottom] || BOTC[0], shoe = SHOEC[a.shoes] || SHOEC[0];
  let topStyle = a.topStyle, bottomStyle = a.bottomStyle, dress = a.dress;
  if(a.style==="boy"){ dress = "none"; if(topStyle==="crochet") topStyle = "tee"; if(bottomStyle==="skirt"||bottomStyle==="leggings") bottomStyle = "shorts"; }
  const girl = a.style!=="boy";
  const cs = eq.costume, fullCos = ["o_gown","o_disco","o_mermaid"].includes(cs);
  if(cs==="o_hero"){ top="#e03131"; bot="#1c7ed6"; topStyle="long"; bottomStyle="pants"; dress="none"; shoe="#2b2d42"; }
  if(cs==="o_astro"){ top="#f1f3f5"; bot="#f1f3f5"; topStyle="long"; bottomStyle="pants"; dress="none"; shoe="#adb5bd"; }
  if(cs==="o_idol"){ top="#5b2bb0"; bot="#1b1b2f"; topStyle="long"; bottomStyle="shorts"; dress="none"; shoe="#ff2fa0"; }
  if(cs==="o_hunter"){ top="#16213e"; bot="#0f172a"; topStyle="long"; bottomStyle="pants"; dress="none"; shoe="#27e0ff"; }
  if(cs==="o_soccer"){ top="#2f9e44"; bot="#f1f3f5"; topStyle="tee"; bottomStyle="shorts"; dress="none"; shoe="#1b1b2f"; }
  if(cs==="o_ninja"){ top="#212529"; bot="#212529"; topStyle="long"; bottomStyle="pants"; dress="none"; shoe="#212529"; }
  if(fullCos) dress = "none";
  const H = Math.round(size*vb[3]/vb[2]);
  let s = `<svg class="avsvg ${size>=150?"bob":""}" viewBox="${vb.join(" ")}" width="${size}" height="${H}" style="border-radius:${small?18:28}px;max-width:100%">
    <defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${bg.c[0]}"/><stop offset="1" stop-color="${bg.c[1]}"/></linearGradient><radialGradient id="${gid}s" cx=".4" cy=".36" r=".75"><stop offset="0" stop-color="${lighter(skin,10)}"/><stop offset=".62" stop-color="${skin}"/><stop offset="1" stop-color="${darker(skin,30)}"/></radialGradient><linearGradient id="${gid}h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${lighter(hc,34)}"/><stop offset=".5" stop-color="${hc}"/><stop offset="1" stop-color="${darker(hc,34)}"/></linearGradient><radialGradient id="${gid}i" cx=".5" cy=".4" r=".6"><stop offset="0" stop-color="${lighter(eyeC,30)}"/><stop offset=".6" stop-color="${eyeC}"/><stop offset="1" stop-color="${darker(eyeC,55)}"/></radialGradient><radialGradient id="${gid}c"><stop offset="0" stop-color="#ff7b8c" stop-opacity=".38"/><stop offset="1" stop-color="#ff7b8c" stop-opacity="0"/></radialGradient></defs>
    <rect width="220" height="320" fill="url(#${gid})"/>`;
  // side-lit gradient across a shape that spans x1..x2
  let gn = 0, gd = "";
  const hg = (c, x1, x2)=>{ const id = gid+"x"+(gn++); gd += `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${x1}" y1="0" x2="${x2}" y2="0"><stop offset="0" stop-color="${darker(c,34)}"/><stop offset=".3" stop-color="${lighter(c,14)}"/><stop offset=".65" stop-color="${c}"/><stop offset="1" stop-color="${darker(c,40)}"/></linearGradient>`; return `url(#${id})`; };
  const fold = (d, c)=>`<path d="${d}" stroke="${darker(c,45)}" stroke-width="1.2" fill="none" opacity=".35" stroke-linecap="round"/>`;
  if(!small){
    s += `<ellipse cx="110" cy="308" rx="54" ry="7" fill="#000" opacity=".12"/>`;
    const dp = [[26,60],[196,76],[24,170],[198,186],[30,262],[192,260]];
    s += (bg.deco||[]).concat(bg.deco||[],bg.deco||[]).slice(0,6).map((d,i)=>T(dp[i][0],dp[i][1],24,d,'opacity=".85"')).join("");
    // aura
    const AP = [[28,60],[194,64],[20,150],[202,170],[34,250],[188,246],[110,20],[62,30],[160,36],[14,210],[206,120]];
    const auraIcon = {a1:"✨", a2:"💖", a3:"🌠", a5:"🫧"};
    if(auraIcon[eq.aura]) s += AP.map(([x,y],i)=>T(x,y,i%3?20:28,auraIcon[eq.aura],'opacity=".95"')).join("");
    if(eq.aura==="a_neon") s += `<polygon points="110,0 14,320 70,320" fill="#ff2fa0" opacity=".22"/><polygon points="110,0 206,320 150,320" fill="#27e0ff" opacity=".22"/><polygon points="110,0 80,320 140,320" fill="#fff59d" opacity=".16"/>` + [[30,50],[190,56],[24,150],[198,150]].map(([x,y])=>`<polygon points="${_star(x,y,9,4)}" fill="#fff59d" opacity=".9"/>`).join("");
    if(eq.aura==="a4") s += ["#ff6b6b","#ffa94d","#ffd43b","#69db7c","#4dabf7","#9775fa"].map((c,i)=>`<circle cx="110" cy="166" r="${128-i*7}" fill="none" stroke="${c}" stroke-width="6" opacity=".55"/>`).join("");
  }
  // back items
  s += `<g transform="${BODY_T}">`;
  if(eq.back==="b1") s += `<path d="M86 116 Q110 110 134 116 L168 302 Q110 310 52 302Z" fill="#e03131"/><path d="M86 116 Q110 110 134 116 L138 142 Q110 134 82 142Z" fill="#ff6b6b"/>${fold("M100 150 L88 296 M120 150 L132 296","#e03131")}`;
  s += `<g transform="translate(0 -36)">`;
  if(eq.back==="b2") s += `<ellipse cx="56" cy="186" rx="34" ry="54" fill="#ff8fd0" stroke="#c2338f" stroke-width="3" transform="rotate(24 56 186)"/><ellipse cx="164" cy="186" rx="34" ry="54" fill="#8fd0ff" stroke="#2b72b8" stroke-width="3" transform="rotate(-24 164 186)"/><circle cx="50" cy="178" r="9" fill="#fff" opacity=".7"/><circle cx="170" cy="178" r="9" fill="#fff" opacity=".7"/>`;
  if(eq.back==="b3") s += `<ellipse cx="54" cy="186" rx="32" ry="58" fill="#fff" stroke="#cbd5e1" stroke-width="3" transform="rotate(22 54 186)"/><ellipse cx="166" cy="186" rx="32" ry="58" fill="#fff" stroke="#cbd5e1" stroke-width="3" transform="rotate(-22 166 186)"/>`;
  if(eq.back==="b4") s += ["#ff6b6b","#ffd43b","#51cf66","#4dabf7","#9775fa"].map((c,i)=>`<ellipse cx="56" cy="186" rx="${36-i*5}" ry="${58-i*7}" fill="${c}" transform="rotate(24 56 186)"/><ellipse cx="164" cy="186" rx="${36-i*5}" ry="${58-i*7}" fill="${c}" transform="rotate(-24 164 186)"/>`).join("");
  s += `</g></g>`;
  // hair behind head
  s += `<g transform="${HEAD_T}">`;
  if(a.hair==="bob") s += `<rect x="58" y="68" width="104" height="84" rx="34" fill="url(#${gid}h)"/>`;
  if(a.hair==="long") s += `<rect x="56" y="66" width="108" height="150" rx="46" fill="url(#${gid}h)"/>`;
  if(a.hair==="wavy") s += `<path d="M56 92 Q50 140 66 172 Q54 198 74 218 L146 218 Q166 198 154 172 Q170 140 164 92Z" fill="url(#${gid}h)"/>`;
  if(a.hair==="dollwave") s += `<path d="M54 90 Q38 150 58 190 Q42 232 70 264 Q94 280 110 260 Q126 280 150 264 Q178 232 162 190 Q182 150 166 90Z" fill="url(#${gid}h)"/><path d="M70 150 Q60 196 80 236 M150 150 Q160 196 140 236 M90 170 Q84 210 96 250 M130 170 Q136 210 124 250" stroke="#fff" stroke-width="3" fill="none" opacity=".14" stroke-linecap="round"/>`;
  if(a.hair==="curly") s += [[60,96,22],[54,124,20],[66,150,18],[160,96,22],[166,124,20],[154,150,18],[78,58,22],[110,46,24],[142,58,22]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${gid}h)"/>`).join("");
  if(a.hair==="afro") s += `<circle cx="110" cy="92" r="68" fill="url(#${gid}h)"/>`;
  if(a.hair==="pigtails") s += `<circle cx="52" cy="134" r="22" fill="url(#${gid}h)"/><circle cx="168" cy="134" r="22" fill="url(#${gid}h)"/>`;
  if(a.hair==="ponytail") s += `<ellipse cx="172" cy="130" rx="14" ry="36" fill="url(#${gid}h)" transform="rotate(-20 172 130)"/>`;
  s += `</g>`;
  // legs and bottoms
  s += `<g transform="${BODY_T}">`;
  const legs = !(cs==="o_mermaid" || cs==="o_gown");
  if(legs){
    s += limb(LEG,[10.5,7.6,5.8],hg(skin,86,109)) + limb(mirror(LEG),[10.5,7.6,5.8],hg(skin,111,134));
    s += `<path d="M93 244 Q97.5 241 102 244 M118 244 Q122.5 241 127 244" stroke="${darker(skin,40)}" stroke-width="1" fill="none" opacity=".35"/>`; // knees
  }
  if(dress==="none" && !fullCos){
    const band = `<path d="M84 184 L136 184 L136.3 190 L83.7 190Z" fill="${darker(bot,20)}"/><circle cx="110" cy="187" r="1.8" fill="#fff" opacity=".7"/>`;
    if(bottomStyle==="leggings") s += limb(LEG,[11,8.4,6.6],hg(bot,86,109)) + limb(mirror(LEG),[11,8.4,6.6],hg(bot,111,134)) + `<path d="M84 184 L136 184 L136 204 L84 204Z" fill="${hg(bot,84,136)}"/>` + band;
    if(bottomStyle==="shorts") s += `<path d="M84 184 L136 184 L139 228 Q126 231 113 228 L110 206 L107 228 Q94 231 81 228Z" fill="${hg(bot,81,139)}"/>` + band + fold("M110 190 L110 204", bot);
    if(bottomStyle==="pants") s += `<path d="M84 184 L136 184 L135.5 292 L113.5 292 L110 208 L106.5 292 L84.5 292Z" fill="${hg(bot,84,136)}"/>` + band + fold("M97 214 Q99 250 96 288 M123 214 Q121 250 124 288", bot);
    if(bottomStyle==="cargo") s += `<path d="M83 184 L137 184 L142 293 L113 293 L110 210 L107 293 L78 293Z" fill="${hg(bot,78,142)}"/>` + band + `<rect x="77" y="234" width="13" height="19" rx="2.5" fill="${darker(bot,14)}" stroke="${darker(bot,34)}" stroke-width="1"/><rect x="130" y="234" width="13" height="19" rx="2.5" fill="${darker(bot,14)}" stroke="${darker(bot,34)}" stroke-width="1"/><rect x="78" y="284" width="29" height="8" rx="3" fill="${darker(bot,16)}"/><rect x="113" y="284" width="29" height="8" rx="3" fill="${darker(bot,16)}"/>` + fold("M95 214 Q99 250 94 280 M125 214 Q121 250 126 280", bot);
    if(bottomStyle==="skirt") s += `<path d="M85 182 L135 182 L150 236 Q110 244 70 236Z" fill="${hg(bot,70,150)}"/>` + band + fold("M98 190 L88 238 M110 190 L110 242 M122 190 L132 238", bot);
  }
  // shoes
  if(legs){
    const shoeAt = x=>`${girl && dress!=="none" || girl && bottomStyle!=="pants" && bottomStyle!=="cargo" ? `<rect x="${x-6.5}" y="284" width="13" height="6" rx="2" fill="#fff"/>`:""}<path d="M${x-7} 289 Q${x} 285.5 ${x+7} 289 L${x+10} 300 Q${x+12} 305 ${x+8} 306 L${x-8} 306 Q${x-12} 305 ${x-10} 300Z" fill="${shoe}" stroke="${darker(shoe,70)}" stroke-width=".8" stroke-opacity=".5"/><rect x="${x-11}" y="303" width="22" height="4.5" rx="2" fill="${shoe==="#ffffff"?"#dee2e6":"#fff"}"/><path d="M${x-3} 292 L${x+3} 292 M${x-3.5} 295.5 L${x+3.5} 295.5" stroke="${shoe==="#ffffff"?"#adb5bd":"#fff"}" stroke-width="1.2" stroke-linecap="round" opacity=".85"/><ellipse cx="${x-3}" cy="298" rx="3" ry="1.4" fill="#fff" opacity=".35"/>`;
    s += shoeAt(96) + shoeAt(124);
  }
  if(cs==="o_mermaid") s += `<path d="M86 184 Q110 178 134 184 Q142 236 120 284 Q148 290 166 280 L168 306 Q132 314 110 296 Q88 314 52 306 L54 280 Q72 290 100 284 Q78 236 86 184Z" fill="#2ec4b6" stroke="#1a9e92" stroke-width="2"/>` + [[100,206],[120,206],[110,222],[96,240],[124,240],[110,258]].map(([x,y])=>`<path d="M${x-7} ${y} Q${x} ${y+7} ${x+7} ${y}" stroke="#7ee8dc" stroke-width="1.8" fill="none"/>`).join("");
  // neck, torso skin and bare arms
  s += `<rect x="103" y="92" width="14" height="26" rx="4" fill="${hg(skin,103,117)}"/>`;
  s += `<path d="${TORSO}" fill="${hg(skin,79,141)}"/>`;
  s += limb(ARM,[7.6,6.4,5.2],hg(skin,71,95)) + limb(mirror(ARM),[7.6,6.4,5.2],hg(skin,125,149));
  // clothes
  const tf = hg(top,79,141);
  const sleeve = (lng)=> lng ? limb(ARM,[9,7.8,6.6],hg(top,70,96)) + limb(mirror(ARM),[9,7.8,6.6],hg(top,124,150)) + `<circle cx="80" cy="191" r="6.8" fill="${darker(top,22)}"/><circle cx="140" cy="191" r="6.8" fill="${darker(top,22)}"/>`
                             : limb([[87,121],[82.5,142]],[10,9],hg(top,72,97)) + limb([[133,121],[137.5,142]],[10,9],hg(top,123,148));
  if(cs==="o_gown") s += `<path d="${BODICE}" fill="#ff8fd0"/><path d="M86 176 L134 176 Q180 240 196 308 L24 308 Q40 240 86 176Z" fill="#ff8fd0"/>${fold("M100 182 L78 304 M110 182 L110 306 M120 182 L142 304","#ff8fd0")}<path d="M24 308 Q110 290 196 308" stroke="#fff" stroke-width="4" fill="none" opacity=".6"/><rect x="84" y="172" width="52" height="7" rx="2" fill="#ffd43b"/>${[[52,282],[80,252],[140,262],[168,288],[110,280],[64,300],[156,244]].map(([x,y])=>T(x,y,13,"✨")).join("")}<circle cx="87" cy="121" r="10" fill="#ffb3e0"/><circle cx="133" cy="121" r="10" fill="#ffb3e0"/>`;
  else if(cs==="o_disco") s += `<path d="${DRESS}" fill="#a29bfe"/>` + [[96,140],[124,136],[104,160],[118,170],[92,200],[110,214],[128,204],[80,236],[100,244],[122,240],[142,234],[110,232]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.6" fill="#fff" opacity=".85"/>`).join("") + T(110,196,14,"✨");
  else if(dress==="twirl") s += `<path d="${DRESS}" fill="${tf}"/><path d="M58 254 Q110 264 162 254" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/>` + fold("M98 182 L84 252 M110 182 L110 258 M122 182 L136 252", top);
  else if(dress==="party") s += `<path d="${DRESS}" fill="${tf}"/>${[[98,206],[124,214],[86,236],[110,244],[140,236],[128,192],[100,140],[120,150]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.4" fill="#fff" opacity=".8"/>`).join("")}<rect x="85" y="172" width="50" height="8" rx="2" fill="${hg(bot,85,135)}"/>`;
  else if(dress==="tutu") s += `<path d="${BODICE}" fill="${tf}"/><ellipse cx="110" cy="206" rx="46" ry="13" fill="${bot}" opacity=".55"/><ellipse cx="110" cy="200" rx="42" ry="12" fill="${bot}" opacity=".75"/><ellipse cx="110" cy="194" rx="36" ry="11" fill="${bot}"/><rect x="85" y="182" width="50" height="7" fill="#fff" opacity=".7"/>`;
  else if(cs==="o_mermaid") s += `<circle cx="101" cy="140" r="8.5" fill="#ff8fd0" stroke="#c2338f" stroke-width="1.6"/><circle cx="119" cy="140" r="8.5" fill="#ff8fd0" stroke="#c2338f" stroke-width="1.6"/><path d="M95 134 L101 140 L107 134 M113 134 L119 140 L125 134" stroke="#c2338f" stroke-width="1" fill="none"/>`;
  else {
    if(topStyle==="crochet"){
      s += `<path d="M92 116 L98 116 Q110 128 122 116 L128 116 Q137 122 138 134 L137 164 L83 164 L82 134 Q83 122 92 116Z" fill="${tf}"/><path d="M83 163 q4.5 7 9 0 q4.5 7 9 0 q4.5 7 9 0 q4.5 7 9 0 q4.5 7 9 0 q4.5 7 9 0Z" fill="${top}"/><rect x="92" y="108" width="5" height="10" rx="2" fill="${top}"/><rect x="123" y="108" width="5" height="10" rx="2" fill="${top}"/>`
        + [[94,132],[104,136],[116,136],[126,132],[98,148],[110,150],[122,148],[88,146],[132,146]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2" fill="#fff" opacity=".45"/>`).join("")
        + `<path d="M104 124 Q110 132 116 124" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".8"/><path d="M108.5 178 Q110 180 111.5 178" stroke="${darker(skin,40)}" stroke-width="1" fill="none" opacity=".5"/>`;
    } else if(topStyle==="tank"){
      s += `<path d="M93 114 L99 114 Q110 128 121 114 L127 114 L134 130 L137 182 Q137 199 134 203 L86 203 Q83 199 83 182 L86 130Z" fill="${tf}"/>` + fold("M94 150 Q96 172 94 196 M126 150 Q124 172 126 196", top);
    } else {
      s += `<path d="${TORSO}" fill="${tf}"/>` + fold("M92 150 Q96 172 93 198 M128 150 Q124 172 127 198 M100 196 L104 186", top);
      s += sleeve(topStyle==="long" || topStyle==="hoodie");
      s += `<path d="M99 114 Q110 123 121 114" stroke="${darker(top,30)}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
    }
    if(topStyle==="tee" && !cs) s += girl ? `<polygon points="${_star(110,152,10,4.6)}" fill="#fff" opacity=".85"/>` : `<rect x="116" y="132" width="11" height="11" rx="2" fill="${darker(top,22)}" opacity=".7"/>`;
    if(topStyle==="hoodie") s += `<path d="M88 117 Q110 138 132 117 Q129 108 120 109 Q110 120 100 109 Q91 108 88 117Z" fill="${darker(top,28)}"/><path d="M90 172 Q110 166 130 172 L132 197 L88 197Z" fill="${darker(top,20)}"/><path d="M104 122 L103 142 M116 122 L117 142" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>`;
    if(cs==="o_hero") s += `<rect x="83" y="182" width="54" height="8" fill="#ffd43b"/><polygon points="${_star(110,146,13,6)}" fill="#ffd43b" stroke="#e0a800" stroke-width="1.6"/>`;
    if(cs==="o_astro") s += `<rect x="83" y="170" width="54" height="7" fill="#ff922b"/><circle cx="99" cy="136" r="6.5" fill="#4dabf7" stroke="#fff" stroke-width="2"/>${T(122,142,12,"🚀")}<circle cx="79" cy="158" r="7.4" fill="#ff922b"/><circle cx="141" cy="158" r="7.4" fill="#ff922b"/>`;
    if(cs==="o_soccer") s += `<text x="110" y="162" font-size="22" font-weight="bold" font-family="Arial,sans-serif" fill="#fff" text-anchor="middle">10</text><path d="M84 130 L86 200 M136 130 L134 200" stroke="#fff" stroke-width="2.5" opacity=".8"/>`;
    if(cs==="o_ninja") s += `<rect x="83" y="180" width="54" height="8" fill="#495057"/><path d="M128 184 L136 198 M130 184 L140 194" stroke="#495057" stroke-width="3" stroke-linecap="round"/>`;
  }
  if(cs==="o_idol") s += `<rect x="83" y="182" width="54" height="8" fill="#ff2fa0"/><polygon points="${_star(110,150,12,5.5)}" fill="#fff59d" stroke="#ff2fa0" stroke-width="2"/><path d="M76 130 L81 146 L75 149 L80 172 M144 130 L139 146 L145 149 L140 172" stroke="#27e0ff" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  if(cs==="o_hunter") s += `<path d="M110 116 L110 200" stroke="#27e0ff" stroke-width="2.4" opacity=".9"/><path d="M96 122 L104 131 M124 122 L116 131" stroke="#27e0ff" stroke-width="2.4" stroke-linecap="round"/><rect x="83" y="181" width="54" height="8" fill="#27e0ff"/><circle cx="110" cy="185" r="5" fill="#7a3cff" stroke="#fff" stroke-width="1.6"/>${T(122,160,12,"🌙")}`;
  // hands (thumb toward the body)
  const hand = (x,y,sd)=>`<ellipse cx="${x}" cy="${y+7}" rx="5.6" ry="7.4" fill="${skin}"/><ellipse cx="${x-sd*4.8}" cy="${y+4}" rx="2.3" ry="4.3" fill="${darker(skin,8)}" transform="rotate(${-sd*24} ${x-sd*4.8} ${y+4})"/><path d="M${x-2.2} ${y+10} L${x-2.4} ${y+14} M${x+1} ${y+10.5} L${x+1} ${y+14.6}" stroke="${darker(skin,45)}" stroke-width=".8" opacity=".5" stroke-linecap="round"/>`;
  s += hand(80,194,-1) + hand(140,194,1);
  // neck items (drawn for the older, lower neck)
  s += `<g transform="${NECK_T}">`;
  if(eq.neck==="n3") s += `<path d="M86 152 Q110 170 134 152 L134 166 Q110 184 86 166Z" fill="#ff922b"/><rect x="118" y="166" width="14" height="38" rx="5" fill="#ff922b"/>`;
  if(eq.neck==="n2") s += `<path d="M110 158 L96 150 L96 166Z M110 158 L124 150 L124 166Z" fill="#e03131"/><circle cx="110" cy="158" r="4" fill="#a51111"/>`;
  if(eq.neck==="n1") s += Array.from({length:9},(_,i)=>{ const th=Math.PI*i/8; return `<circle cx="${110-20*Math.cos(th)}" cy="${152+16*Math.sin(th)}" r="3" fill="#fff" stroke="#d6d6d6"/>`; }).join("");
  if(eq.neck==="k_ch") s += ITEM_ART.k_ch();
  if(eq.neck==="n5") s += ITEM_ART.n5();
  if(eq.neck==="k_cloud") s += ITEM_ART.k_cloud();
  if(eq.neck==="bn2") s += `<path d="M92 150 Q110 190 128 150" stroke="#b0bec5" stroke-width="2.2" fill="none"/><rect x="102" y="178" width="16" height="22" rx="7" fill="#cfd8dc" stroke="#78909c" stroke-width="1.5"/><circle cx="110" cy="184" r="2" fill="#78909c"/>`;
  if(eq.neck==="n4") s += `<path d="M92 150 Q110 180 128 150" stroke="#ffd43b" stroke-width="1.6" fill="none"/>${T(110,180,16,"💖")}`;
  s += `</g>`;
  s += `</g>`;
  // the head and everything on it
  s += `<g transform="${HEAD_T}">`;
  if(a.hair==="braid") s += [0,1,2,3,4,5,6].map(i=>`<ellipse cx="${150+(i%2?3:-3)}" cy="${128+i*16}" rx="11" ry="11.5" fill="url(#${gid}h)"/><path d="M${142+(i%2?3:-3)} ${124+i*16} Q${150+(i%2?3:-3)} ${132+i*16} ${158+(i%2?3:-3)} ${124+i*16}" stroke="${darker(hc,40)}" stroke-width="1.6" fill="none" opacity=".5"/>`).join("") + `<circle cx="150" cy="232" r="6" fill="#ff7eb6"/>`;
  s += `<ellipse cx="110" cy="155" rx="15" ry="5" fill="#000" opacity=".14"/>`;
  // ears
  s += `<path d="M72 96 Q60 91 59 106 Q60 122 74 121Z" fill="${skin}"/><path d="M70 101 Q64 100 64 107 Q65 115 71 116" stroke="${darker(skin,40)}" stroke-width="1.8" fill="none" opacity=".45"/><path d="M148 96 Q160 91 161 106 Q160 122 146 121Z" fill="${skin}"/><path d="M150 101 Q156 100 156 107 Q155 115 149 116" stroke="${darker(skin,40)}" stroke-width="1.8" fill="none" opacity=".45"/>`;
  // face: oval with a soft jaw and chin
  s += `<path d="M70 98 Q69 54 110 54 Q151 54 150 98 Q150 124 140 138 Q128 152 110 152 Q92 152 80 138 Q70 124 70 98Z" fill="url(#${gid}s)"/><ellipse cx="98" cy="74" rx="14" ry="6" fill="#fff" opacity=".12"/>`;
  s += `<path d="M66 100 Q80 78 110 80 Q140 78 154 100" stroke="${darker(skin,40)}" stroke-width="7" fill="none" opacity=".16" stroke-linecap="round"/><ellipse cx="86" cy="113" rx="7" ry="3.4" fill="#fff" opacity=".07"/><ellipse cx="134" cy="113" rx="7" ry="3.4" fill="#fff" opacity=".07"/>`;
  // hair front
  const cap = `<path d="M62 100 Q60 50 110 48 Q160 50 158 100 Q140 74 110 76 Q80 74 62 100Z" fill="url(#${gid}h)"/>`;
  const strands = `<g fill="none" stroke-linecap="round"><path d="M86 60 Q72 74 66 96 M100 54 Q86 66 78 84 M120 54 Q136 66 144 84 M134 60 Q150 74 154 96" stroke="${darker(hc,34)}" stroke-width="1.3" opacity=".4"/><path d="M108 51 Q98 62 92 76 M116 52 Q126 62 130 74" stroke="${lighter(hc,48)}" stroke-width="1.2" opacity=".35"/></g>`;
  if(["short","bob","long","wavy","dollwave","quiff","bun","spacebuns","afro","pigtails","ponytail","braid","puffs"].includes(a.hair)) s += cap + strands + `<path d="M76 70 Q94 56 120 58" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".22"/>`;
  if(a.hair==="dollwave") s += `<path d="M62 100 Q68 60 110 54 Q154 60 158 100 Q146 78 128 74 Q104 100 62 100Z" fill="url(#${gid}h)"/><path d="M60 98 Q44 150 60 204 Q76 164 70 112Z" fill="url(#${gid}h)"/><path d="M160 98 Q176 150 160 204 Q144 164 150 112Z" fill="url(#${gid}h)"/><path d="M52 150 Q60 120 66 108 M168 150 Q160 120 154 108" stroke="#fff" stroke-width="2.4" fill="none" opacity=".2" stroke-linecap="round"/><path d="M84 78 Q100 70 124 74" stroke="${darker(hc,34)}" stroke-width="1.4" fill="none" opacity=".4"/>`;
  if(a.hair==="quiff") s += `<path d="M60 102 Q54 60 74 48 Q60 30 92 22 Q130 12 154 40 Q172 62 160 102 Q152 80 138 72 Q104 70 84 78 Q68 86 60 102Z" fill="url(#${gid}h)"/><path d="M62 74 Q36 54 58 30 Q80 8 126 20 Q96 22 86 40Z" fill="url(#${gid}h)"/><path d="M84 40 Q112 22 144 36" stroke="#fff" stroke-width="5" fill="none" opacity=".25" stroke-linecap="round"/><path d="M70 40 Q92 26 120 24 M78 56 Q104 40 140 46" stroke="${darker(hc,34)}" stroke-width="1.4" fill="none" opacity=".4"/><path d="M60 96 Q58 84 64 76 L72 100Z" fill="#000" opacity=".25"/><path d="M160 96 Q162 84 156 76 L148 100Z" fill="#000" opacity=".25"/>`;
  const GL = `<path d="M82 62 Q108 50 138 58" stroke="#fff" stroke-width="4" fill="none" opacity=".22" stroke-linecap="round"/>`;
  if(a.hair==="crew") s += `<path d="M62 102 Q56 50 110 46 Q164 50 158 102 Q154 82 144 72 Q110 62 76 72 Q66 82 62 102Z" fill="url(#${gid}h)"/><path d="M62 102 Q60 86 66 76 L74 100Z M158 102 Q160 86 154 76 L146 100Z" fill="#000" opacity=".28"/>` + GL;
  if(a.hair==="undercut") s += `<path d="M64 98 Q54 58 90 44 Q128 30 156 56 Q168 78 158 98 Q150 80 136 74 Q112 62 90 72 Q74 78 64 98Z" fill="url(#${gid}h)"/><path d="M70 66 Q56 44 84 34 Q112 22 144 36 Q116 38 98 52Z" fill="url(#${gid}h)"/><path d="M62 102 Q58 86 64 74 L72 100Z M158 102 Q162 86 156 74 L148 100Z" fill="#000" opacity=".35"/><path d="M80 48 Q108 34 138 44" stroke="#fff" stroke-width="4" fill="none" opacity=".25" stroke-linecap="round"/>`;
  if(a.hair==="messy") s += `<path d="M60 102 Q52 52 110 44 Q168 52 160 102 L152 84 L146 98 L134 74 L124 92 L110 70 L96 92 L86 74 L74 98 L68 84Z" fill="url(#${gid}h)"/><path d="M70 62 L56 44 L84 52Z M150 62 L164 44 L136 52Z M104 48 L110 28 L120 50Z" fill="url(#${gid}h)"/>` + GL;
  if(a.hair==="spiky") s += `<path d="M60 100 Q54 60 70 54 L58 30 L82 46 L88 20 L102 44 L112 14 L122 44 L136 20 L142 46 L162 30 L150 54 Q166 60 160 100 Q150 80 138 74 Q110 66 82 74 Q70 80 60 100Z" fill="url(#${gid}h)"/>` + GL;
  if(a.hair==="sidepart") s += `<path d="M62 102 Q54 52 104 46 Q158 44 160 100 Q152 78 132 74 Q110 82 86 80 Q70 84 62 102Z" fill="url(#${gid}h)"/><path d="M94 47 Q96 62 78 78" stroke="#000" stroke-width="2.5" fill="none" opacity=".3"/><path d="M104 54 Q132 50 152 70" stroke="#fff" stroke-width="4" fill="none" opacity=".22" stroke-linecap="round"/>`;
  if(a.hair==="curlytop") s += `<path d="M62 102 Q58 66 110 62 Q162 66 158 102 Q150 84 110 82 Q70 84 62 102Z" fill="url(#${gid}h)"/>` + [[74,66,14],[90,56,15],[108,50,16],[126,52,15],[142,58,15],[154,72,12]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${gid}h)"/><path d="M${x-r*.5} ${y-r*.2} Q${x} ${y-r*.9} ${x+r*.5} ${y-r*.2}" stroke="#fff" stroke-width="2" fill="none" opacity=".25" stroke-linecap="round"/>`).join("") + `<path d="M62 102 Q60 90 64 80 L72 100Z M158 102 Q160 90 156 80 L148 100Z" fill="#000" opacity=".3"/>`;
  if(a.hair==="bun") s += `<circle cx="110" cy="40" r="20" fill="url(#${gid}h)"/><path d="M96 36 Q110 26 124 36" stroke="${darker(hc,34)}" stroke-width="1.4" fill="none" opacity=".4"/>`;
  if(a.hair==="spacebuns") s += `<circle cx="72" cy="56" r="18" fill="url(#${gid}h)"/><circle cx="148" cy="56" r="18" fill="url(#${gid}h)"/>`;
  if(a.hair==="puffs") s += `<circle cx="68" cy="58" r="22" fill="url(#${gid}h)"/><circle cx="152" cy="58" r="22" fill="url(#${gid}h)"/>`;
  if(a.hair==="curly") s += `<path d="M62 100 Q56 54 110 48 Q164 54 158 100 Q146 80 110 80 Q74 80 62 100Z" fill="url(#${gid}h)"/>` + [[70,76,13],[86,66,14],[104,60,15],[122,60,15],[140,66,14],[154,78,13],[64,98,10],[158,98,10]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${gid}h)"/><path d="M${x-r*.5} ${y-r*.2} Q${x} ${y-r*.9} ${x+r*.5} ${y-r*.2}" stroke="#fff" stroke-width="2" fill="none" opacity=".25" stroke-linecap="round"/>`).join("");
  if(a.hair==="mohawk") s += `<path d="M62 100 Q58 56 110 54 Q162 56 158 100 Q148 80 110 76 Q72 80 62 100Z" fill="url(#${gid}h)" opacity=".4"/><path d="M92 74 Q90 40 98 20 Q110 -2 122 20 Q130 40 128 74 Q110 66 92 74Z" fill="url(#${gid}h)"/><path d="M104 18 Q110 8 116 18" stroke="#fff" stroke-width="3" fill="none" opacity=".3" stroke-linecap="round"/>`;
  if(a.hair==="pigtails") s += `<circle cx="64" cy="114" r="5" fill="#ff7eb6"/><circle cx="156" cy="114" r="5" fill="#ff7eb6"/>`;
  if(a.hair==="ponytail") s += `<circle cx="158" cy="86" r="5" fill="#ff7eb6"/>`;
  // ears / horns
  if(eq.ears==="hc") s += `<path d="M70 72 L66 22 L102 54Z" fill="url(#${gid}h)"/><path d="M150 72 L154 22 L118 54Z" fill="url(#${gid}h)"/><path d="M73 62 L72 36 L92 54Z" fill="#ffb3d1"/><path d="M147 62 L148 36 L128 54Z" fill="#ffb3d1"/>`;
  if(eq.ears==="hb") s += `<ellipse cx="86" cy="24" rx="13" ry="38" fill="url(#${gid}h)" transform="rotate(-8 86 24)"/><ellipse cx="134" cy="24" rx="13" ry="38" fill="url(#${gid}h)" transform="rotate(8 134 24)"/><ellipse cx="86" cy="26" rx="6" ry="26" fill="#ffb3d1" transform="rotate(-8 86 26)"/><ellipse cx="134" cy="26" rx="6" ry="26" fill="#ffb3d1" transform="rotate(8 134 26)"/>`;
  if(eq.ears==="he_bear") s += `<circle cx="74" cy="62" r="18" fill="url(#${gid}h)"/><circle cx="146" cy="62" r="18" fill="url(#${gid}h)"/><circle cx="74" cy="62" r="9" fill="#ffb3d1"/><circle cx="146" cy="62" r="9" fill="#ffb3d1"/>`;
  if(eq.ears==="he_fox") s += `<path d="M68 74 L60 22 L104 56Z" fill="#ff922b"/><path d="M152 74 L160 22 L116 56Z" fill="#ff922b"/><path d="M64 46 L60 22 L80 38Z" fill="#fff"/><path d="M156 46 L160 22 L140 38Z" fill="#fff"/>`;
  if(eq.ears==="he_elf") s += `<path d="M66 98 L32 80 L66 120Z" fill="${skin}" stroke="#0001"/><path d="M154 98 L188 80 L154 120Z" fill="${skin}" stroke="#0001"/>`;
  if(eq.ears==="hu") s += `<path d="M110 -2 L94 56 L126 56Z" fill="#ffd54f" stroke="#e0a800" stroke-width="2"/><path d="M104 22 L117 27 M100 38 L120 43" stroke="#e0a800" stroke-width="3"/>`;
  // eyes: almond shape, iris, lids, crease
  const exs = [92,128], ey = 102, E = a.eyes, lidC = "#2a1a14";
  const pt = (x,i)=>(dx,dy)=>`${(x+(i?1:-1)*dx).toFixed(1)} ${(ey+dy).toFixed(1)}`;   // dx points toward the outer corner
  const openEye = (x,i,o={})=>{
    const P = pt(x,i), w = 10.5, cid = gid+"e"+i, ir = o.big?7.6:6.8, sx = i?1:-1;
    const almond = `M${P(-w,1)} C${P(-6,-9.5)} ${P(6,-10.5)} ${P(w,-0.5)} C${P(6,7.5)} ${P(-6,8)} ${P(-w,1)}Z`;
    let r = `<clipPath id="${cid}"><path d="${almond}"/></clipPath><path d="${almond}" fill="#fbf7f2"/>`;
    r += `<g clip-path="url(#${cid})"><circle cx="${x}" cy="${ey-0.6}" r="${ir}" fill="url(#${gid}i)" stroke="${darker(eyeC,60)}" stroke-width=".9"/><circle cx="${x}" cy="${ey-0.6}" r="${(ir*.45).toFixed(2)}" fill="#111"/><circle cx="${x+2.6}" cy="${ey-3.4}" r="${(ir*.32).toFixed(2)}" fill="#fff"/><circle cx="${x-2.4}" cy="${ey+2.4}" r="${(ir*.15).toFixed(2)}" fill="#fff" opacity=".85"/>${o.big?`<circle cx="${x-2.4}" cy="${ey-2.4}" r=".9" fill="#fff"/>`:""}<path d="M${P(-w,1)} C${P(-6,-9.5)} ${P(6,-10.5)} ${P(w,-0.5)}" stroke="#000" stroke-width="3" opacity=".1" fill="none"/></g>`;
    r += `<path d="M${P(-w-0.5,1.2)} C${P(-6,-10)} ${P(6,-11)} ${P(w+1,-0.6)}" stroke="${lidC}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
    if(o.lash) r += `<path d="M${P(w+0.4,-1.2)} l${sx*3.4} -2.4 M${P(7.4,-6.8)} l${sx*2.8} -3 M${P(3.6,-9.2)} l${sx*1.4} -3.4" stroke="${lidC}" stroke-width="1.3" stroke-linecap="round"/>`;
    if(o.lid) r += `<path d="M${P(-w-1,1.6)} C${P(-6,-12)} ${P(6,-13)} ${P(w+1.6,-0.8)} L${P(w+1.6,1.2)} Q${P(0,1.8)} ${P(-w-1,1.6)}Z" fill="${skin}"/><path d="M${P(-w,1.4)} Q${P(0,2.4)} ${P(w+1,0.6)}" stroke="${lidC}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
    return r;
  };
  const closedEye = (x,i)=>{ const P = pt(x,i), sx = i?1:-1; return `<path d="M${P(-9,1)} Q${P(0,-6.5)} ${P(9.5,1)}" stroke="${lidC}" stroke-width="2.2" fill="none" stroke-linecap="round"/>${girl?`<path d="M${P(9.5,1)} l${sx*3} -1.6 M${P(6.5,-2.4)} l${sx*2.4} -2.6" stroke="${lidC}" stroke-width="1.2" stroke-linecap="round"/>`:""}<path d="M${P(-6,5)} Q${P(0,7.4)} ${P(6,5)}" stroke="${darker(skin,42)}" stroke-width=".9" fill="none" opacity=".4"/>`; };
  if(E==="round") s += exs.map((x,i)=>openEye(x,i,{lash:girl})).join("");
  if(E==="sparkle") s += exs.map((x,i)=>openEye(x,i,{big:true,lash:true})).join("");
  if(E==="lashes") s += exs.map((x,i)=>openEye(x,i,{lash:true})).join("");
  if(E==="happy") s += exs.map((x,i)=>closedEye(x,i)).join("");
  if(E==="sleepy") s += exs.map((x,i)=>openEye(x,i,{lid:true,lash:girl})).join("");
  if(E==="wink") s += openEye(92,0,{lash:girl}) + closedEye(128,1);
  if(E==="stars") s += exs.map((x,i)=>openEye(x,i,{lash:girl}) + T(x,ey+4.6,13,"⭐")).join("");
  if(E==="hearts") s += exs.map((x,i)=>openEye(x,i,{lash:girl}) + T(x,ey+4.6,13,"💗")).join("");
  // brows: thicker near the nose, tapering outward
  const browC = darker(hc,12);
  s += exs.map((x,i)=>{ const P = pt(x,i); return `<path d="M${P(-8.5,-16)} Q${P(1,-22.5)} ${P(11.5,-17)} Q${P(1,-19.4)} ${P(-8.5,-13.4)}Z" fill="${browC}" opacity=".95"/>`; }).join("");
  // nose: small and soft, lightly shaded down one side
  s += `<path d="M106.6 106 Q105.4 114 105.6 119" stroke="${darker(skin,34)}" stroke-width="2.2" fill="none" opacity=".18" stroke-linecap="round"/><path d="M105.5 121 Q110 125 114.5 121" stroke="${darker(skin,36)}" stroke-width="1.8" fill="none" opacity=".5" stroke-linecap="round"/><ellipse cx="110" cy="118.5" rx="2.6" ry="1.8" fill="#fff" opacity=".35"/>`;
  // cheeks
  s += `<circle cx="84" cy="121" r="11" fill="url(#${gid}c)"/><circle cx="136" cy="121" r="11" fill="url(#${gid}c)"/>`;
  // mouth
  const M = a.mouth, lipC = blend(skin,"#c8505e",.45), lipD = blend(skin,"#6e1d2a",.65), mIn = "#5a1620";
  const upperLip = `<path d="M101 132.4 Q105.5 130.6 110 131.8 Q114.5 130.6 119 132.4 Q110 134.6 101 132.4Z" fill="${lipC}" opacity=".75"/>`;
  if(mood==="cheer") s += `<path d="M97 131 Q110 133 123 131 Q121 147 110 148 Q99 147 97 131Z" fill="${mIn}" stroke="${lipC}" stroke-width="2"/><path d="M99.5 132 Q110 134 120.5 132 L119.6 135.6 Q110 137 100.4 135.6Z" fill="#fff"/><path d="M103 144 Q110 139 117 144 Q110 147 103 144Z" fill="#e66b7d"/>`;
  else if(mood==="oops") s += `<ellipse cx="110" cy="137" rx="3.8" ry="4.6" fill="${mIn}" stroke="${lipC}" stroke-width="1.8"/>`;
  else if(M==="grin") s += `<path d="M99 131 Q110 133.5 121 131 Q119 142 110 142.5 Q101 142 99 131Z" fill="${mIn}" stroke="${lipC}" stroke-width="1.8"/><path d="M100.6 132 Q110 134.2 119.4 132 L118.7 135 Q110 136.4 101.3 135Z" fill="#fff"/>`;
  else if(M==="cat") s += upperLip + `<path d="M100 133 Q110 139.5 120 133" stroke="${lipD}" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M103 137 Q110 141.5 117 137" stroke="${lipC}" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".7"/><path d="M98 131.5 Q97 134 98.6 135.4 M122 131.5 Q123 134 121.4 135.4" stroke="${darker(skin,38)}" stroke-width="1" fill="none" opacity=".6"/>`;
  else if(M==="tongue") s += `<path d="M100 132 Q110 136 120 132 Q118 140 110 140.5 Q102 140 100 132Z" fill="${mIn}" stroke="${lipC}" stroke-width="1.6"/><path d="M104 137 Q110 145 116 137 Q110 135.5 104 137Z" fill="#e66b7d" stroke="${lipD}" stroke-width=".8"/>`;
  else s += upperLip + `<path d="M97 130 Q110 142 123 130" stroke="${lipD}" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M101.5 135.4 Q110 143.6 118.5 135.4 Q110 139.6 101.5 135.4Z" fill="${lipC}"/>`;
  // face extras
  if(eq.face==="f1") s += [[82,114],[90,118],[76,119],[86,122],[138,114],[130,118],[144,119],[134,122]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.5" fill="#a0522d" opacity=".7"/>`).join("");
  if(eq.face==="f2") s += T(76,128,16,"✨")+T(144,128,16,"✨");
  if(eq.face==="f3") s += T(144,126,16,"⭐");
  if(eq.face==="f4") s += T(80,128,15,"💖")+T(140,128,15,"💖");
  if(eq.face==="f5") s += T(80,96,12,"💎")+T(140,96,12,"💎")+T(110,84,11,"💎");
  if(eq.face==="f6") s += [[80,92],[140,92],[110,142],[74,112],[146,112],[96,84],[124,84]].map(([x,y])=>T(x,y,10,"✨")).join("");
  // earrings
  if(eq.earrings==="e1") s += `<circle cx="62" cy="120" r="4.5" fill="#ffd43b"/><circle cx="158" cy="120" r="4.5" fill="#ffd43b"/>`;
  if(eq.earrings==="e2") s += `<circle cx="62" cy="128" r="8" fill="none" stroke="#ffd43b" stroke-width="3"/><circle cx="158" cy="128" r="8" fill="none" stroke="#ffd43b" stroke-width="3"/>`;
  if(eq.earrings==="e3") s += T(62,130,15,"❤️")+T(158,130,15,"❤️");
  if(eq.earrings==="e5") s += ITEM_ART.e5();
  if(eq.earrings==="e4") s += T(62,130,15,"⭐")+T(158,130,15,"⭐");
  // hair bits, glasses, hat
  const hb = eq.hairacc;
  if(hb==="k_swirl") s += ITEM_ART.k_swirl();
  if(hb==="ha1") s += T(152,62,40,"🎀");
  if(hb==="ha2") s += T(72,66,32,"🌸");
  if(hb==="ha3") s += T(72,66,22,"⭐")+T(148,66,22,"⭐");
  if(hb==="ha4") s += T(150,64,32,"🦋");
  if(hb==="ha5") s += `<path d="M62 92 Q110 38 158 92" stroke="#ffd43b" stroke-width="8" fill="none" stroke-linecap="round"/>${T(110,52,14,"✨")}`;
  const gl = eq.glasses && item(eq.glasses), ht = eq.hat && item(eq.hat), pet = eq.pet && item(eq.pet), hd = eq.held && item(eq.held);
  if(gl) s += ITEM_ART[gl.id] ? ITEM_ART[gl.id]() : T(110,114,58,gl.icon);
  if(ht) s += ITEM_ART[ht.id] ? ITEM_ART[ht.id]() : T(110,68,70,ht.icon);
  s += `</g>`;
  if(hd && !small){ s += `<g transform="${BODY_T}"><g transform="${HELD_T}">`; if(ITEM_ART[hd.id]) s += ITEM_ART[hd.id](); else if(hd.id==="w8") s += T(176,150,46,"✌️"); else s += T(174,256,48,hd.icon); s += `</g></g>`; }
  if(pet && !small){ const pc = PET_COLORS[a.petColor|0]; if(pc && pc.c){ s += petFilter(gid+"pc", pc.c) + T(36,304,56,pet.icon,`filter="url(#${gid}pc)"`); } else s += T(36,304,56,pet.icon); }
  return s + `<defs>${gd}</defs></svg>`;
}


/* A small preview of a shop item, drawn on a starter avatar so the shop shows how it really looks */
const THUMB_VB = {hat:[44,4,132,136], glasses:[62,54,96,84], earrings:[56,56,108,96], face:[62,54,96,84], ears:[44,4,132,136], hairacc:[44,4,132,136], neck:[60,114,100,96], costume:[0,0,220,320], back:[0,0,220,320], aura:[0,0,220,320], held:[100,140,110,128], pet:[0,240,78,78], bg:[0,0,220,320]};
function itemThumb(it, style){
  const sty = STYLE_PRESETS[style==="boy"?"boy":"girl"];
  const eq = {bg:"bg0"}; eq[it.slot] = it.id;
  const vb = THUMB_VB[it.slot] || [0,0,220,320];
  return avatarSVG({avatar:Object.assign({}, AV_DEFAULT, sty), equipped:eq}, 92, "happy", {vb});
}
