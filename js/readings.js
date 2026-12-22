"use strict";

/* =========================================
   FURTHER READING
   Draws the one or two readings that end each exercise's debrief,
   from js/readings-data.js (built from the leadership library).
   Keys: "solo:<scenario id>" or "group:<scenario id>".
   ========================================= */

function readingEsc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function readingSafeUrl(url) {
  return /^https:\/\/[^\s"'<>]+$/.test(url || "") ? url : "";
}


function readingItemHTML(r, why) {
  const url = readingSafeUrl(r.url);
  const title = url ? `<a href="${readingEsc(url)}" target="_blank" rel="noopener noreferrer">${readingEsc(r.cite)}</a>` : readingEsc(r.cite);
  const meta = [r.army ? `<span class="reading-badge army">Army site</span>` : `<span class="reading-badge">Outside site</span>`,
    r.length ? `<span>${readingEsc(r.length)}</span>` : ""].filter(Boolean).join(" ");
  return `<li class="reading-item"><p class="reading-cite">${title}</p>
    ${why ? `<p class="reading-why">${readingEsc(why)}</p>` : ""}
    <p class="reading-meta">${meta}</p></li>`;
}

function labReadingsHTML(key, options) {
  const data = typeof LAB_READINGS !== "undefined" ? LAB_READINGS : null;
  const ex = data && data.exercises.find(e => e.key === key);
  if (!ex || !ex.items.length) return "";
  const tag = (options && options.tag) || "section";
  const cls = (options && options.className) || "";
  return `<${tag} class="lab-readings ${cls}">
    <p class="section-label">FURTHER READING</p>
    <ul class="reading-list">${ex.items.map(r => readingItemHTML(r, r.why)).join("")}</ul>
    <p class="small-text">Links to Army sites are the likeliest to open on an Army computer. Outside sites may be blocked on the Army network. <a href="library.html#${readingEsc(key.replace(/[^a-z0-9]+/gi, "-"))}">See the full reading library</a>.</p>
  </${tag}>`;
}
