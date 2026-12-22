// Builds js/readings-data.js from the library's reading list (Markdown).
// Usage: node dev/build-readings.mjs <readings-for-lab.md> <verified-urls.txt>
// Only links listed in the verified file are kept; anything else is dropped and reported.
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const [src, verifiedFile] = process.argv.slice(2);
if (!src || !verifiedFile) { console.error("usage: node dev/build-readings.mjs list.md verified.txt"); process.exit(1); }
const verified = new Set(readFileSync(verifiedFile, "utf8").split(/\s+/).filter(Boolean));
const lines = readFileSync(src, "utf8").split(/\r?\n/);

const EX_KEYS = {
  "Solo 1": "solo:s01-core-values", "Solo 2": "solo:s02-first-counseling", "Solo 3": "solo:s03-disc",
  "Solo 4": "solo:s04-what-they-see", "Solo 5": "solo:s05-first-90-days", "Solo 6": "solo:s06-review-queue",
  "Solo 7": "solo:s07-who-owns-it", "Group 1": "group:g01-the-surge", "Group 2": "group:g02-the-packet",
  "Group 3": "group:g03-what-kim-saw", "Group 4": "group:s07-who-owns-it",
};
const clean = s => s.replace(/\*\*/g, "").trim();
const dropped = [];

let part = 0, section = null, item = null;
const exercises = [], topics = [];
let gap = "";
function pushItem() {
  if (!item || !section) return;
  if (!item.url || !/^https:\/\//.test(item.url) || !verified.has(item.url)) { dropped.push(item.cite + " " + (item.url || "(no link)")); item = null; return; }
  section.items.push(item); item = null;
}
for (const raw of lines) {
  const line = raw.replace(/\s+$/, "");
  if (/^## Part 1/.test(line)) { part = 1; continue; }
  if (/^## Part 2/.test(line)) { pushItem(); part = 2; continue; }
  let m;
  if ((m = line.match(/^### (.+)$/))) {
    pushItem();
    const head = m[1];
    if (part === 1) {
      const mm = head.match(/^((?:Solo|Group) \d+): ([^(]+?)\s*(?:\((.+)\))?$/);
      const key = mm && EX_KEYS[mm[1]];
      if (!key) { section = null; console.error("unknown exercise heading:", head); continue; }
      section = { key, label: mm[1], title: mm[2].trim(), themes: mm[3] || "", items: [] };
      exercises.push(section);
    } else if (part === 2) {
      section = { name: head.trim(), items: [] };
      topics.push(section);
    }
    continue;
  }
  if (part === 1 && /^Gap:/.test(line)) { pushItem(); gap = line.replace(/^Gap:\s*/, ""); section = null; continue; }
  if ((m = line.match(/^- \*\*(.+?)\*\*(.*)$/))) {
    pushItem();
    item = { cite: clean(m[1]), army: /\[Army\]/.test(m[2]) };
    continue;
  }
  if (!item) continue;
  if ((m = line.match(/^\s+(Link|Why|Host|What it says|Supports|Access):\s*(.*)$/))) {
    const [, k, v] = m;
    if (k === "Link") item.url = v.trim();
    else if (k === "Why") item.why = clean(v);
    else if (k === "What it says") item.says = clean(v);
    else if (k === "Access") item.access = clean(v);
    else if (k === "Host") {
      item.army = /^Army-hosted/.test(v);
      const len = v.match(/Length:\s*(.+)$/); if (len) item.length = clean(len[1]).replace(/\.$/, "");
      const host = v.match(/\(([^)]+)\)/); if (host) item.host = host[1];
    } else if (k === "Supports") {
      const parts = v.split(/\.\s+(?=Fit:|Length:|Access:)/);
      item.supports = clean(parts[0]);
      for (const p of parts.slice(1)) {
        const mm = p.match(/^(Fit|Length|Access):\s*(.*?)\.?$/);
        if (mm) item[mm[1].toLowerCase()] = clean(mm[2]);
      }
    }
  }
}
pushItem();

// Army-hosted first, otherwise keep the list's order. Drop repeats within a topic list.
const armyFirst = list => list.map((x, i) => [x, i]).sort((a, b) => (b[0].army - a[0].army) || (a[1] - b[1])).map(p => p[0]);
const seen = new Set();
for (const t of topics) t.items = armyFirst(t.items.filter(x => (seen.has(x.url) ? false : (seen.add(x.url), true))));
for (const e of exercises) e.items = armyFirst(e.items);

// Lesson index built from each reading's "Supports" line.
const lessons = {};
const COURSES = ["OBC", "OED", "RTA", "HTA"];
function addLesson(group, id, name, url) {
  const g = (lessons[group] ||= {});
  const l = (g[id] ||= { id, name: "", urls: [] });
  if (name && name.length > l.name.length) l.name = name;
  if (!l.urls.includes(url)) l.urls.push(url);
}
for (const t of topics) for (const r of t.items) {
  for (let piece of (r.supports || "").split(";")) {
    piece = piece.trim().replace(/\.$/, "");
    if (!piece) continue;
    let m = piece.match(/^(OBC|OED|RTA|HTA)\s+([\d\s,–-]+)(.*)$/);
    if (m && COURSES.includes(m[1])) {
      const nums = [];
      for (const tok of m[2].split(",").map(s => s.trim()).filter(Boolean)) {
        const rg = tok.match(/^(\d+)\s*[–-]\s*(\d+)$/);
        if (rg) for (let n = +rg[1]; n <= +rg[2]; n++) nums.push(n);
        else if (/^\d+$/.test(tok)) nums.push(+tok);
      }
      const rest = m[3].trim();
      const name = nums.length === 1 && /^[A-Z]/.test(rest) ? rest.replace(/\s*\(.*\)$/, "") : "";
      for (const n of nums) addLesson(m[1], `${m[1]} ${String(n).padStart(2, "0")}`, name, r.url);
      continue;
    }
    if ((m = piece.match(/^GDP\s+(Q\d)\b\s*(.*)$/))) { addLesson("GDP", `GDP ${m[1]}`, "", r.url); continue; }
    if ((m = piece.match(/^GDP\s+Seminar\s+(\d+)\s*(?:\((.+)\))?/))) { addLesson("GDP", `GDP Seminar ${m[1]}`, m[2] || "", r.url); continue; }
    if (/^(GDP\s+)?instructor background$/i.test(piece)) { addLesson("Other", "Instructor background", "", r.url); continue; }
    if ((m = piece.match(/^GDP\s+(.+)$/))) { addLesson("GDP", `GDP ${m[1].replace(/\s*\(.*\)$/, "")}`, "", r.url); continue; }
    if ((m = piece.match(/^(RTA|HTA|OBC|OED)\s*\((.+)\)$/))) { addLesson(m[1], `${m[1]} (${m[2]})`, "", r.url); continue; }
    addLesson("Other", piece.charAt(0).toUpperCase() + piece.slice(1), "", r.url);
  }
}
const lessonGroups = ["OBC", "OED", "RTA", "HTA", "GDP", "Other"].filter(g => lessons[g]).map(g => ({
  course: g,
  lessons: Object.values(lessons[g]).sort((a, b) => a.id.localeCompare(b.id, "en", { numeric: true })),
}));

const data = {
  builtFrom: "Leadership library reading list, links checked 22 Dec 2026",
  exercises, topics, lessons: lessonGroups, gap,
};
const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(here, "..", "js", "readings-data.js");
writeFileSync(out, `"use strict";\n/* Generated by dev/build-readings.mjs from the leadership library's reading list. Edit the list and rebuild rather than editing this file. */\nconst LAB_READINGS = ${JSON.stringify(data, null, 1)};\n`);
const n = new Set(topics.flatMap(t => t.items.map(i => i.url))).size;
console.log(`exercises ${exercises.length} (${exercises.map(e => e.items.length).join(",")}), topics ${topics.length}, unique readings ${n}, lesson groups ${lessonGroups.map(g => g.course + ":" + g.lessons.length).join(" ")}`);
if (dropped.length) console.log("DROPPED:\n" + dropped.join("\n"));
