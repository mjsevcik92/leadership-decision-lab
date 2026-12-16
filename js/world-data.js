"use strict";
/* =========================================
   WORLD DATA: the people and storylines of the 22d ID OSJA
   Source: 75th GDP Seminar Orientation. Additional traits are not inferred.
   Each person has a short id that scenario files use in their cast lists.
   ========================================= */

const worldPeople = [
  { id: "hart", name: "COL Rebecca “Becca” Hart", title: "Staff Judge Advocate", profile: "Strategic, candid, decisive; strong command credibility. Expects field grades to operate independently. Can communicate intent too briefly and be impatient with inefficiency.", group: "Division leadership" },
  { id: "bell", name: "LTC Marcus Bell", title: "Deputy Staff Judge Advocate", profile: "Organized, empathetic, committed to developing leaders. May intervene too early rather than allowing section chiefs to learn.", group: "Division leadership" },
  { id: "carter", name: "SGM Denise Carter", title: "Senior Enlisted Advisor", profile: "Direct, pragmatic, standards-focused; advocates for enlisted development. Bluntness can intimidate.", group: "Division leadership" },
  { id: "ruiz", name: "CW3 Anthony “Tony” Ruiz", title: "Legal Administrator", profile: "Highly competent systems thinker; handles administrative continuity. Risks taking on others’ responsibilities.", group: "Division leadership" },
  { id: "park", name: "MAJ Allison Park", title: "Chief, Administrative and Civil Law", profile: "Excellent attorney; may rewrite junior attorneys’ work instead of coaching.", group: "Administrative Law" },
  { id: "cho", name: "CPT Daniel Cho", title: "Administrative Law Attorney", profile: "Thoughtful and hardworking; seeks confirmation in ambiguity.", group: "Administrative Law" },
  { id: "thompson", name: "CPT Maya Thompson", title: "Administrative Law Attorney", profile: "Confident with senior clients; sometimes moves too quickly and misses details.", group: "Administrative Law" },
  { id: "brooks", name: "1LT Ethan Brooks", title: "Administrative Law Attorney", profile: "Motivated new attorney learning Army culture and staff processes; hesitant to appear inexperienced.", group: "Administrative Law" },
  { id: "ellis", name: "MAJ Jordan Ellis", title: "Chief of Military Justice", profile: "New major after the Graduate Course; reflective and energetic, learning delegation and section leadership.", group: "Military Justice" },
  { id: "wallace", name: "SFC Terrence Wallace", title: "Military Justice Operations NCO", profile: "Hardworking, technically strong, old-school NCO. Reassigned after concerns about his temper and section climate.", group: "Military Justice" },
  { id: "kim", name: "CPT Lauren Kim", title: "Trial Counsel", profile: "Experienced informal leader.", group: "Military Justice" },
  { id: "davis", name: "CPT Aaron Davis", title: "Trial Counsel", profile: "Confident litigator; sometimes dismissive.", group: "Military Justice" },
  { id: "martinez", name: "CPT Sophia Martinez", title: "Trial Counsel", profile: "Methodical, strong with witnesses; less comfortable in aggressive exchanges.", group: "Military Justice" },
  { id: "foster", name: "CPT Caleb Foster", title: "Trial Counsel", profile: "Charismatic and responsive; sometimes too quick.", group: "Military Justice" },
  { id: "patel", name: "CPT Nina Patel", title: "Trial Counsel", profile: "Quiet and technically talented.", group: "Military Justice" },
  { id: "reed", name: "CPT Zachary Reed", title: "Trial Counsel", profile: "Ambitious; sometimes overestimates readiness.", group: "Military Justice" },
  { id: "whitaker", name: "MAJ Sarah Whitaker", title: "1st BCT BJA", profile: "Experienced, calm, independent; success attracts more requirements.", group: "1st Brigade Combat Team" },
  { id: "hayes", name: "SFC Robert Hayes", title: "1st BCT NCOIC", profile: "NCOIC.", group: "1st Brigade Combat Team" },
  { id: "lewis", name: "CPT Emma Lewis", title: "1st BCT Deputy BJA / ADLAW", profile: "Deputy BJA / administrative law attorney.", group: "1st Brigade Combat Team" },
  { id: "johnson", name: "SGT Malik Johnson", title: "1st BCT Paralegal", profile: "Paralegal.", group: "1st Brigade Combat Team" },
  { id: "nguyen", name: "SGT Grace Nguyen", title: "1st BCT Paralegal", profile: "Paralegal.", group: "1st Brigade Combat Team" },
  { id: "morgan", name: "SPC Tyler Morgan", title: "1st BCT Paralegal", profile: "Paralegal.", group: "1st Brigade Combat Team" },
  { id: "grant", name: "SPC Olivia Grant", title: "1st BCT Paralegal", profile: "Paralegal.", group: "1st Brigade Combat Team" },
  { id: "hill", name: "PFC Benjamin Hill", title: "1st BCT Paralegal", profile: "Paralegal.", group: "1st Brigade Combat Team" },
  { id: "nolan", name: "MAJ Christopher “Chris” Nolan", title: "2d BCT BJA", profile: "Decisive with commanders; tends to solve problems personally rather than through the team.", group: "2d Brigade Combat Team" },
  { id: "simmons", name: "SSG Rachel Simmons", title: "2d BCT NCOIC", profile: "Capable NCOIC; differing expectations with Nolan about communication, delegation, priorities and the NCOIC role.", group: "2d Brigade Combat Team" },
  { id: "bennett", name: "CPT Noah Bennett", title: "2d BCT Deputy BJA / ADLAW", profile: "Deputy BJA / administrative law attorney.", group: "2d Brigade Combat Team" },
  { id: "torres", name: "SGT Isabella Torres", title: "2d BCT Paralegal", profile: "Paralegal.", group: "2d Brigade Combat Team" },
  { id: "green", name: "SGT Marcus Green", title: "2d BCT Paralegal", profile: "Paralegal.", group: "2d Brigade Combat Team" },
  { id: "price", name: "SPC Hannah Price", title: "2d BCT Paralegal", profile: "Paralegal.", group: "2d Brigade Combat Team" },
  { id: "clark", name: "SPC Owen Clark", title: "2d BCT Paralegal", profile: "Paralegal.", group: "2d Brigade Combat Team" },
  { id: "robinson", name: "PFC Ava Robinson", title: "2d BCT Paralegal", profile: "Paralegal.", group: "2d Brigade Combat Team" },
  { id: "chen", name: "MAJ Emily Chen", title: "3d BCT BJA", profile: "New major and first-time BJA; inherited team fatigued by leadership turnover.", group: "3d Brigade Combat Team" },
  { id: "mckenzie", name: "SSG David McKenzie", title: "3d BCT NCOIC", profile: "NCOIC.", group: "3d Brigade Combat Team" },
  { id: "harris", name: "CPT Luke Harris", title: "3d BCT Deputy BJA / ADLAW", profile: "Deputy BJA / administrative law attorney.", group: "3d Brigade Combat Team" },
  { id: "cole", name: "SGT Jasmine Cole", title: "3d BCT Paralegal", profile: "Paralegal.", group: "3d Brigade Combat Team" },
  { id: "dawson", name: "SGT Eric Dawson", title: "3d BCT Paralegal", profile: "Paralegal.", group: "3d Brigade Combat Team" },
  { id: "flores", name: "SPC Mia Flores", title: "3d BCT Paralegal", profile: "Paralegal.", group: "3d Brigade Combat Team" },
  { id: "lee", name: "SPC Jackson Lee", title: "3d BCT Paralegal", profile: "Paralegal.", group: "3d Brigade Combat Team" },
  { id: "evans", name: "SPC Natalie Evans", title: "3d BCT Paralegal", profile: "Paralegal.", group: "3d Brigade Combat Team" },
];

/* Storylines carry notes from one scenario to the next.
   Scenario files save and read notes by these keys. */
const worldStorylines = [
  { key: "ellis-transition", title: "Ellis’s transition", summary: "From graduate to field-grade leader: workload, personnel issues, delegation, credibility and conflict." },
  { key: "wallace-development", title: "Wallace’s development", summary: "Can Wallace maintain standards while changing behaviors that damaged trust?" },
  { key: "park-perfectionism", title: "Park’s perfectionism", summary: "Excellent products may mask dependence and limited junior attorney development." },
  { key: "bct1-success", title: "1st Brigade’s success problem", summary: "High performance attracts more requirements, risking burnout and resentment." },
  { key: "bct2-friction", title: "2d Brigade friction", summary: "Nolan and Simmons differ on communication, delegation, priorities and the NCOIC role." },
  { key: "bct3-trust", title: "3d Brigade trust", summary: "Chen must build cohesion in a team fatigued by leadership turnover." },
  { key: "hq-brigades", title: "Headquarters and brigades", summary: "Differing views of responsiveness, requirements and operational realities." },
];

const worldGroups = ["Division leadership", "Administrative Law", "Military Justice", "1st Brigade Combat Team", "2d Brigade Combat Team", "3d Brigade Combat Team"];

function person(id) {
  return worldPeople.find(p => p.id === id) || null;
}
