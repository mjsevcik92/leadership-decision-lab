"use strict";

/* =========================================
   READING LIBRARY PAGE
   Three views of js/readings-data.js: by exercise, by course lesson, by topic.
   ========================================= */

(function () {
  const D = LAB_READINGS;
  const esc = readingEsc;
  const byUrl = {};
  D.topics.forEach(t => t.items.forEach(r => { if (!byUrl[r.url]) byUrl[r.url] = r; }));

  function fullItem(r) {
    const url = readingSafeUrl(r.url);
    const title = url ? `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(r.cite)}</a>` : esc(r.cite);
    const meta = [
      r.army ? `<span class="reading-badge army">Army site</span>` : `<span class="reading-badge">Outside site</span>`,
      r.fit ? `<span>For: ${esc(r.fit)}</span>` : "",
      r.length ? `<span>${esc(r.length)}</span>` : "",
    ].filter(Boolean).join(" ");
    return `<li class="reading-item"><p class="reading-cite">${title}</p>
      ${r.says ? `<p class="reading-why">${esc(r.says)}</p>` : ""}
      ${r.supports ? `<p class="reading-supports"><strong>Lessons:</strong> ${esc(r.supports)}</p>` : ""}
      <p class="reading-meta">${meta}</p></li>`;
  }

  function shortItem(r) {
    const url = readingSafeUrl(r.url);
    const title = url ? `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(r.cite)}</a>` : esc(r.cite);
    return `<li class="reading-item short"><p class="reading-cite">${title} ${r.army ? `<span class="reading-badge army">Army site</span>` : ""}</p></li>`;
  }

  const solo = D.exercises.filter(e => e.key.startsWith("solo:"));
  const group = D.exercises.filter(e => e.key.startsWith("group:"));
  const exCard = e => `<article class="stage-card lib-exercise" id="${esc(e.key.replace(/[^a-z0-9]+/gi, "-"))}">
      <p class="section-label">${esc(e.label.replace("Solo", "Exercise").replace("Group", "Group exercise").toUpperCase())}</p>
      <h3>${esc(e.title)}</h3>
      ${e.themes ? `<p class="small-text">${esc(e.themes.charAt(0).toUpperCase() + e.themes.slice(1))}</p>` : ""}
      <ul class="reading-list">${e.items.map(r => readingItemHTML(r, r.why)).join("")}</ul>
    </article>`;
  document.getElementById("libExercise").innerHTML = `
    <h3 class="lib-heading">Solo exercises</h3>${solo.map(exCard).join("")}
    <h3 class="lib-heading">Group exercises</h3>${group.map(exCard).join("")}
    ${D.gap ? `<p class="small-text">${esc(D.gap)}</p>` : ""}`;

  const COURSE_NAMES = { OBC: "OBC lessons", OED: "OED lessons", RTA: "RTA lessons", HTA: "HTA lessons", GDP: "GDP", Other: "Other uses" };
  document.getElementById("libLesson").innerHTML = D.lessons.map(g => `
    <article class="stage-card">
      <p class="section-label">${esc((COURSE_NAMES[g.course] || g.course).toUpperCase())}</p>
      ${g.lessons.map(l => {
        const items = l.urls.map(u => byUrl[u]).filter(Boolean).sort((a, b) => b.army - a.army);
        return `<div class="lib-lesson"><h4>${esc(l.id)}${l.name ? ` · ${esc(l.name)}` : ""}</h4>
          <ul class="reading-list">${items.map(shortItem).join("")}</ul></div>`;
      }).join("")}
    </article>`).join("") + `<p class="small-text">Lessons come from each reading's notes in the library. Open "By topic" for what each reading says.</p>`;

  document.getElementById("libTopic").innerHTML = D.topics.map(t => `
    <article class="stage-card">
      <p class="section-label">${esc(t.name.toUpperCase())}</p>
      <ul class="reading-list">${t.items.map(fullItem).join("")}</ul>
    </article>`).join("");

  const views = { exercise: "libExercise", lesson: "libLesson", topic: "libTopic" };
  function show(view) {
    document.querySelectorAll("[data-lib-view]").forEach(b => b.classList.toggle("active", b.dataset.libView === view));
    Object.entries(views).forEach(([k, id]) => document.getElementById(id).classList.toggle("hidden", k !== view));
  }
  document.querySelectorAll("[data-lib-view]").forEach(b => b.addEventListener("click", () => show(b.dataset.libView)));
  // A link from a debrief lands on that exercise's card.
  function goToHash() {
    const el = location.hash && document.getElementById(location.hash.slice(1));
    if (!el || !el.classList.contains("lib-exercise")) return;
    show("exercise");
    el.scrollIntoView();
  }
  window.addEventListener("hashchange", goToHash);
  goToHash();
})();
