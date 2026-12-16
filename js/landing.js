"use strict";

/* =========================================
   MEET THE OSJA (landing page)
   The 40 people laid out by section and unit (orgLayout in
   js/people-profiles.js). Click anyone to open their full profile:
   portrait, position, bio, ongoing situation and scenarios.

   Portraits: portraits/<id>.jpg, or .png if there's no .jpg.
   Load order: after world-data.js, engine.js, the scenarios and hub.js.
   ========================================= */

const PORTRAIT_FOLDER = "portraits/";
const PORTRAIT_TYPES = ["jpg", "png"];

const Landing = {
  query: "",
  photos: {},          // id -> portrait address that loaded
  waiting: {},         // id -> frames waiting for that portrait

  init() {
    this.renderJumpLinks();
    this.render();

    $("castSearch").addEventListener("input", (e) => {
      this.query = e.target.value.trim().toLowerCase();
      this.applySearch();
    });

    $("beginBtn").addEventListener("click", () => this.hide());
    $("meetBtn").addEventListener("click", () => this.show());
    $("openCastFromHub").addEventListener("click", () => this.show());
    $("castBackToHub").addEventListener("click", () => {
      this.hide();
      scrollToEl($("worldHub"));
    });

    $("profileClose").addEventListener("click", () => $("profileDialog").close());
    // Click outside the profile to close it.
    $("profileDialog").addEventListener("click", (e) => {
      if (e.target === $("profileDialog")) $("profileDialog").close();
    });
  },

  show() {
    $("castSection").classList.remove("hidden");
    // Offer a way back only when headquarters is open below.
    $("castBackToHub").classList.toggle("hidden", $("worldHub").classList.contains("hidden"));
    scrollToEl($("castSection"));
  },

  hide() {
    $("castSection").classList.add("hidden");
  },

  openScenario(id) {
    if ($("profileDialog").open) $("profileDialog").close();
    this.hide();
    $("beginBtn").disabled = true;
    Hub.openScenario(id);
  },

  sectionId(name) {
    return "org-" + name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  },

  renderJumpLinks() {
    const bar = $("castJump");
    orgLayout.forEach(band => band.sections.forEach(section => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "cast-filter";
      b.textContent = section.name;
      b.addEventListener("click", () => scrollToEl($(this.sectionId(section.name))));
      bar.appendChild(b);
    }));
  },

  render() {
    const root = $("castGroups");
    root.innerHTML = "";
    orgLayout.forEach(band => {
      const bandEl = document.createElement("section");
      bandEl.className = "org-band";
      bandEl.innerHTML = `<h3 class="org-band-title">${escapeHTML(band.band)}</h3>`;
      const sections = document.createElement("div");
      sections.className = "org-sections";
      band.sections.forEach(section => sections.appendChild(this.sectionEl(section)));
      bandEl.appendChild(sections);
      root.appendChild(bandEl);
    });
    this.applySearch();
  },

  sectionEl(section) {
    const el = document.createElement("article");
    el.className = "org-unit" + (section.wide ? " wide" : "");
    el.id = this.sectionId(section.name);
    const count = section.rows.reduce((n, r) => n + r.ids.length, 0);
    el.innerHTML = `<h4 class="org-unit-title">${escapeHTML(section.name)} <span>${count}</span></h4>`;
    section.rows.forEach(row => {
      const rowEl = document.createElement("div");
      rowEl.className = "org-row";
      rowEl.innerHTML = `<p class="org-row-label">${escapeHTML(row.label)}</p>`;
      const tiles = document.createElement("div");
      tiles.className = "org-tiles";
      row.ids.forEach(id => {
        const p = person(id);
        if (p) tiles.appendChild(this.tile(p));
      });
      rowEl.appendChild(tiles);
      el.appendChild(rowEl);
    });
    return el;
  },

  shortTitle(p) {
    // Inside a brigade box, "1st BCT Paralegal" reads as "Paralegal".
    return p.title.replace(/^(1st|2d|3d) BCT /, "");
  },

  tile(p) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "org-tile";
    b.dataset.person = p.id;
    b.innerHTML = `
      <span class="portrait small">
        <span class="portrait-initials" aria-hidden="true">${escapeHTML(initials(p.name))}</span>
      </span>
      <strong>${escapeHTML(p.name)}</strong>
      <small>${escapeHTML(this.shortTitle(p))}</small>`;
    b.addEventListener("click", () => this.openProfile(p.id));
    this.attachPortrait(b.querySelector(".portrait"), p);
    return b;
  },

  matches(p) {
    if (!this.query) return true;
    const prof = peopleProfiles[p.id] || {};
    return [p.name, p.title, p.group, prof.bio].join(" ").toLowerCase().includes(this.query);
  },

  // Search keeps the layout and fades everyone who doesn't match.
  applySearch() {
    let shown = 0;
    document.querySelectorAll("#castGroups .org-tile").forEach(tile => {
      const on = this.matches(person(tile.dataset.person));
      tile.classList.toggle("dimmed", !on);
      if (on) shown += 1;
    });
    $("castCount").textContent = !this.query
      ? `${worldPeople.length} people`
      : `${shown} of ${worldPeople.length} match`;
  },

  openProfile(id) {
    const p = person(id);
    const prof = peopleProfiles[id] || {};
    const appears = LabScenarios.filter(s => s.player === id || (s.cast || []).some(c => c.id === id));
    const story = prof.storyline ? worldStorylines.find(s => s.key === prof.storyline) : null;
    const body = $("profileBody");
    body.innerHTML = `
      <div class="portrait large">
        <span class="portrait-initials" aria-hidden="true">${escapeHTML(initials(p.name))}</span>
      </div>
      <div class="cast-body">
        <p class="section-label">${escapeHTML(p.group)}</p>
        <h3 id="profileName">${escapeHTML(p.name)}</h3>
        <p class="cast-title">${escapeHTML(p.title)}</p>
        ${prof.grade ? `<p class="cast-meta">${escapeHTML(prof.grade)}</p>` : ""}
        <p class="cast-bio">${escapeHTML(prof.bio || p.profile)}</p>
        ${story ? `<p class="cast-story"><span>Ongoing situation</span> ${escapeHTML(story.title)}</p>` : ""}
        ${appears.length ? `<div class="cast-scenarios"><span>Exercises</span></div>` : ""}
      </div>`;
    const list = body.querySelector(".cast-scenarios");
    appears.forEach(s => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "scenario-chip";
      const role = s.player === id ? "You play" : "Appears in";
      b.innerHTML = `<small>${role}</small> ${escapeHTML(exerciseName(s))}: ${escapeHTML(s.title)} →`;
      b.addEventListener("click", () => this.openScenario(s.id));
      list.appendChild(b);
    });
    this.attachPortrait(body.querySelector(".portrait"), p);
    $("profileDialog").showModal();
  },

  addPhoto(frame, src, p) {
    const img = document.createElement("img");
    img.alt = "Portrait of " + p.name;
    img.src = src;
    frame.appendChild(img);
    frame.classList.add("has-photo");
  },

  // Find portraits/<id>.jpg, then .png, once per person; keep the initials if neither exists.
  attachPortrait(frame, p) {
    if (this.photos[p.id]) { this.addPhoto(frame, this.photos[p.id], p); return; }
    if (this.waiting[p.id]) { this.waiting[p.id].push(frame); return; }
    this.waiting[p.id] = [frame];
    let i = 0;
    const probe = new Image();
    probe.onload = () => {
      this.photos[p.id] = probe.src;
      this.waiting[p.id].forEach(f => this.addPhoto(f, probe.src, p));
      this.waiting[p.id] = null;
    };
    probe.onerror = () => {
      i += 1;
      if (i < PORTRAIT_TYPES.length) probe.src = PORTRAIT_FOLDER + p.id + "." + PORTRAIT_TYPES[i];
      else this.waiting[p.id] = null;
    };
    probe.src = PORTRAIT_FOLDER + p.id + "." + PORTRAIT_TYPES[0];
  }
};

Landing.init();
