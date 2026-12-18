/* =============================================================
   NSW SCHOOL YEARS
   Which school years each level suits, following the NSW K-6 syllabus stages:
   Early Stage 1 = Kindergarten, Stage 1 = Years 1-2, Stage 2 = Years 3-4, Stage 3 = Years 5-6.
   One entry per level, in the same order as the chapter's levels. "K12" means Kindergarten, Year 1 and Year 2.
   When you add a level to the END of a chapter, add its years to the END of that chapter's list here.
   ============================================================= */
const YEARS = [
  {id:"K", name:"Kindergarten", short:"K",  age:"5–6",  stage:"Early Stage 1"},
  {id:"1", name:"Year 1",       short:"Y1", age:"6–7",  stage:"Stage 1"},
  {id:"2", name:"Year 2",       short:"Y2", age:"7–8",  stage:"Stage 1"},
  {id:"3", name:"Year 3",       short:"Y3", age:"8–9",  stage:"Stage 2"},
  {id:"4", name:"Year 4",       short:"Y4", age:"9–10", stage:"Stage 2"},
  {id:"5", name:"Year 5",       short:"Y5", age:"10–11", stage:"Stage 3"},
  {id:"6", name:"Year 6",       short:"Y6", age:"11–12", stage:"Stage 3"}
];
const yearInfo = id => YEARS.find(y=>y.id===id);

const LEVEL_YEARS = {
  // Missing Letters (spelling)
  c1: ("K1 K1 K1 1 12 12 2 2 2 K1 23 23 23 12 12 2 23 3 1 23 2 2 2 34" +
       " 3 3 34 3 34 4 45 4 45 56 56 56 5 6 6 56 456").split(" "),
  // Say the Sounds (sound groups)
  c2: "K K K K1 K1 K1 K1 12 12 12 12 12 12".split(" "),
  // Digraph Lessons: oo ea ow th ou ch ie ey ough s c g y ed ar ear
  c3: "1 1 1 1 1 1 12 12 2 12 12 12 12 12 2 2".split(" "),
  // Picture Quest
  c4: "K K1 K1 1 12 1 K1 K1 1 12 1 1 K1 1 12 12 2 12 2 2 2".split(" "),
  // Digraph Detective
  c5: "1 1 12 2 1 12 2 2 2 2".split(" "),
  // Reading Rocket
  c8: ("K K1 K1 1 1 1 1 12 12 12 2 2" + " 34 345 3456 56 456 56").split(" "),
  // Maths Magic
  c7: ("K K K K K1 1 1 12 12 1 12 K1 K1 1 1 12 2 12 2 2 2 2 K1 K1 12 2 12 2" +
       " 3 34 3 3 34 34 4 34 34 45 456 345 5 45 56 56 56 56 6 56 6 34 56" +
       " 12 34 34 56 56").split(" "),
  // Time Teller
  c9: ("K1 K1 1 2 2 12 K1 234 234 12 34 34" + " 3 34 3456 56 56 3456").split(" "),
  // Wonder World
  c10: ("K12 K12 K12 K12 K12 K12 K12 K12 K12 12 12" + " 3456 456 56 56 3456 3456").split(" "),
  // Continents & Oceans
  c11: "123 123 123 123 234 123 234 34".split(" "),
  // Country Explorer: 6 continent levels, then 35 countries
  c12: [...Array(6).fill("234"), ...Array(35).fill("3456")],
  // Living World
  c13: ("K1 K1 12 12 K12 K1 K12 2" + " 34 34 34 456 56 56 3456").split(" "),
  // Science Lab
  c14: ("K1 12 12 12 12 K1 K1 12 2 12 2" + " 34 34 34 45 56 56 56 56 56 3456").split(" "),
  // Times Tables (NSW: 2, 5, 10 in Stage 1; facts to 10 x 10 in Stage 2; 11 and 12 as extension)
  c15: "2 2 23 3 3 34 34 4 4 4 45 456 456 456 56".split(" "),
  // Grammar & Punctuation
  c16: "12 12 23 23 234 34 34 34 345 345 345 456 56 56 56 6 56 34 56".split(" "),
  // Aussie Explorer
  c17: "23 234 345 3456 456 56 3456".split(" "),
  c18: "K1 K12 12 K12 123 234 34 345 456 56 56".split(" ")
};
