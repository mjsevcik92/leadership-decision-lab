"use strict";

/* =========================================
   GDP LEADERSHIP DECISION LAB
   Shared engine: utilities, saved progress, storyline notes,
   and the scenario player that every scenario file uses.

   You should rarely need to edit this file. To add a scenario,
   copy scenarios/TEMPLATE.js (see README.txt).
   ========================================= */

const $ = (id) => document.getElementById(id);

/* -----------------------------------------
   SMALL HELPERS (also used by scenario files)
   ----------------------------------------- */

function has(text, phrases) {
  const lower = String(text || "").toLowerCase();
  return phrases.some(phrase => lower.includes(phrase));
}

function escapeHTML(text) {
  return String(text == null ? "" : text).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

// One feedback observation: type is "strength", "consider" or "caution".
function obs(type, label, text) {
  return { type, label, text };
}

function observationHTML(item) {
  return `<div class="analysis-item ${item.type}">
    <span>${item.label}</span><p>${item.text}</p>
  </div>`;
}

function feedbackHTML(result) {
  return `
    <div class="feedback-title">${result.title}</div>
    <div class="analysis-list">${(result.items || []).map(observationHTML).join("")}</div>
    ${result.closing ? `<div class="feedback-principle">${result.closing}</div>` : ""}
  `;
}

function stripTags(text) {
  return String(text == null ? "" : text).replace(/<[^>]*>/g, "");
}

function scrollToEl(el) {
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

function initials(name) {
  const words = String(name).replace(/[“”"].*?[“”"]/g, "").trim().split(/\s+/);
  const parts = words.length > 1 ? words.slice(1) : words; // drop the rank
  return (parts[0][0] + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
}

/* -----------------------------------------
   SAVED PROGRESS (this browser only)
   Everything lives under one localStorage key. Nothing leaves the
   student's computer.
   ----------------------------------------- */

const LabStore = {
  KEY: "gdpLeadershipLab.v1",
  memory: null,

  load() {
    if (this.memory) return this.memory;
    let data = null;
    try { data = JSON.parse(localStorage.getItem(this.KEY)); } catch (e) { data = null; }
    if (!data || typeof data !== "object") data = {};
    data.scenarios = data.scenarios || {};
    data.story = data.story || {};
    this.memory = data;
    return data;
  },

  save() {
    try { localStorage.setItem(this.KEY, JSON.stringify(this.load())); }
    catch (e) { /* Storage blocked: progress lasts until the page closes. */ }
  },

  scenario(id) {
    const all = this.load().scenarios;
    if (!all[id]) all[id] = { status: "new", current: 0, values: {}, committed: {}, continued: {} };
    return all[id];
  },

  resetScenario(id) {
    const data = this.load();
    delete data.scenarios[id];
    Object.values(data.story).forEach(line => {
      Object.keys(line).forEach(key => { if (line[key].from === id) delete line[key]; });
    });
    this.save();
  },

  resetAll() {
    this.memory = { scenarios: {}, story: {} };
    try { localStorage.removeItem(this.KEY); } catch (e) { /* ignore */ }
  }
};

/* -----------------------------------------
   STORYLINE NOTES
   Saved by storyline (not by exercise) so a later exercise can read
   what an earlier one recorded. Every read takes a default for
   students who start mid-year.
   ----------------------------------------- */

const Story = {
  get(storyline, key, fallback = "") {
    const line = LabStore.load().story[storyline] || {};
    return line[key] && line[key].value ? line[key].value : fallback;
  },

  has(storyline, key) {
    const line = LabStore.load().story[storyline] || {};
    return Boolean(line[key] && line[key].value);
  },

  set(storyline, key, label, value, from) {
    const data = LabStore.load();
    data.story[storyline] = data.story[storyline] || {};
    data.story[storyline][key] = { label, value, from, at: new Date().toISOString() };
  },

  notes(storyline) {
    const line = LabStore.load().story[storyline] || {};
    return Object.values(line);
  }
};

/* -----------------------------------------
   SCENARIO REGISTRY
   Each scenario file calls registerScenario({...}).
   ----------------------------------------- */

const LabScenarios = [];

function registerScenario(definition) {
  LabScenarios.push(definition);
  LabScenarios.sort((a, b) => a.number - b.number);
}

// The label shown to players, e.g. "Exercise 5". Older files used "seminar".
function exerciseName(s) {
  return s ? (s.exercise || String(s.seminar || "").replace(/^Seminar/i, "Exercise")) : "";
}

function scenarioById(id) {
  return LabScenarios.find(s => s.id === id) || null;
}

function scenarioStatus(id) {
  const saved = LabStore.load().scenarios[id];
  if (!saved || saved.status === "new") return "new";
  return saved.status;
}

/* -----------------------------------------
   THE SCENARIO PLAYER
   ----------------------------------------- */

const Player = {
  scenario: null,
  saved: null,
  ctx: null,
  onExit: null,

  open(id, onExit) {
    const scenario = scenarioById(id);
    if (!scenario) return;
    this.scenario = scenario;
    this.onExit = onExit;
    this.saved = LabStore.scenario(id);
    if (this.saved.status === "new") { this.saved.status = "progress"; LabStore.save(); }

    this.ctx = {
      scenario,
      record: scenario.newRecord ? scenario.newRecord() : {},
      values: this.saved.values,
      v: (stepId, fieldId) => ((this.saved.values[stepId] || {})[fieldId] || "").toString().trim(),
      label: (stepId, fieldId) => this.choiceLabel(stepId, fieldId),
      story: Story
    };

    const root = $("scenarioSection");
    root.innerHTML = this.renderShell();
    root.classList.remove("hidden");

    $("backToHub").addEventListener("click", () => this.exit());
    $("restartScenario").addEventListener("click", () => {
      if (!confirm("Start this exercise over? Your saved answers and storyline notes from it will be erased.")) return;
      LabStore.resetScenario(id);
      this.open(id, onExit);
    });

    scenario.steps.forEach((step, index) => this.wireStep(step, index));
    this.replay();
  },

  exit() {
    $("scenarioSection").classList.add("hidden");
    $("scenarioSection").innerHTML = "";
    if (this.onExit) this.onExit();
  },

  /* ---------- rendering ---------- */

  renderShell() {
    const s = this.scenario;
    const player = person(s.player);
    const recap = s.recap ? s.recap(this.ctx).filter(Boolean) : [];
    const card = s.characterCard;
    const cardPerson = card ? person(card.id) : null;

    return `
      <div class="scenario-toolbar">
        <button type="button" class="link-button" id="backToHub">← Back to headquarters</button>
        <span class="save-note">Progress saves automatically in this browser.</span>
        <button type="button" class="link-button" id="restartScenario">Start over</button>
      </div>

      <div class="exercise-progress" id="exerciseProgress" role="group" aria-label="Your progress through this exercise">
        <div class="progress-text">
          <span class="progress-now" data-progress-now></span>
          <span class="progress-left" data-progress-left></span>
        </div>
        <div class="progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="${s.steps.length}" aria-valuenow="0" data-progress-bar>
          ${s.steps.map((step, i) => `<span class="progress-seg" data-seg="${i}" title="${escapeHTML(stripTags(step.title))}"></span>`).join("")}
        </div>
      </div>

      <div class="scenario-header">
        <div>
          <p class="section-label">${escapeHTML(exerciseName(s)).toUpperCase()}</p>
          <h2>${escapeHTML(s.title)}</h2>
          <p>${escapeHTML(s.topics)}</p>
        </div>
        <div class="role-pill">You are ${escapeHTML(s.playerName || (player ? player.name : ""))}</div>
      </div>

      ${recap.length ? `
      <section class="stage-card recap-card">
        <p class="section-label">PREVIOUSLY IN THE OSJA</p>
        ${recap.map(line => `<p>${line}</p>`).join("")}
        <p class="small-text">If you skipped an earlier exercise, this is all you need to know.</p>
      </section>` : ""}

      <div class="context-grid">
        <article class="story-card">
          <p class="section-label">SITUATION</p>
          ${s.situation.map(p => `<p>${p}</p>`).join("")}
        </article>
        ${card ? `
        <article class="character-card">
          <p class="section-label">${escapeHTML(card.label || "PERSON OF INTEREST")}</p>
          <h3>${escapeHTML(card.name || (cardPerson ? cardPerson.name : ""))}</h3>
          <p class="character-role">${escapeHTML(card.role || (cardPerson ? cardPerson.title : ""))}</p>
          ${(card.details || []).map(([k, v]) => `<p><strong>${k}:</strong> ${v}</p>`).join("")}
        </article>` : ""}
      </div>

      ${(s.context || []).map(block => this.renderContext(block)).join("")}

      ${s.steps.map((step, i) => this.renderStep(step, i)).join("")}

      <section id="scenarioSummary" class="stage-card summary-card hidden" aria-live="polite"></section>
    `;
  },

  renderContext(block) {
    if (block.type === "quotes") {
      return `
        <section class="stage-card">
          <p class="section-label">${block.label}</p>
          <div class="quote-grid">
            ${block.quotes.map(q => {
              const who = q.name || (person(q.who) ? person(q.who).name : q.who);
              return `<blockquote><strong>${escapeHTML(who)}</strong><p>${q.text}</p></blockquote>`;
            }).join("")}
          </div>
        </section>`;
    }
    if (block.type === "table") {
      return `
        <section class="stage-card">
          <p class="section-label">${block.label}</p>
          ${block.intro ? `<p>${block.intro}</p>` : ""}
          <div class="table-wrap"><table class="ref-table">
            <thead><tr>${block.headers.map(h => `<th>${h}</th>`).join("")}</tr></thead>
            <tbody>${block.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody>
          </table></div>
          ${block.note ? `<p class="small-text">${block.note}</p>` : ""}
        </section>`;
    }
    // "panel": a label, optional title and paragraphs
    return `
      <section class="stage-card">
        <p class="section-label">${block.label || ""}</p>
        ${block.title ? `<h3>${block.title}</h3>` : ""}
        ${(block.paragraphs || []).map(p => `<p>${p}</p>`).join("")}
      </section>`;
  },

  renderSpeaker(sp) {
    const who = person(sp.id);
    const name = sp.name || (who ? who.name : sp.id);
    return `
      <div class="speaker">
        <span class="speaker-initials">${escapeHTML(sp.initials || initials(who ? who.name : name))}</span>
        <div><strong>${escapeHTML(name)}</strong>
${sp.lines.map(l => `<p>${l}</p>`).join("\n")}</div>
      </div>`;
  },

  fieldDomId(step, field) {
    return `f-${step.id}-${field.id}`;
  },

  renderField(step, field) {
    const domId = field.id ? this.fieldDomId(step, field) : "";
    const hidden = field.showIf ? " hidden" : "";
    if (field.type === "heading") return `<h4>${field.text}</h4>`;
    if (field.type === "note") return `<p class="small-text">${field.text}</p>`;
    if (field.type === "choice") {
      return `
        ${field.label ? `<p class="choice-label">${field.label}</p>` : ""}
        <div class="choice-grid" id="${domId}" role="group">
          ${field.options.map(o => `<button type="button" class="history-choice choice-option" data-value="${escapeHTML(o.value)}" aria-pressed="false">${o.label}</button>`).join("")}
        </div>`;
    }
    const control = field.type === "textarea"
      ? `<textarea id="${domId}" rows="${field.rows || 4}" placeholder="${escapeHTML(field.placeholder || "")}"></textarea>`
      : `<input id="${domId}" type="text" placeholder="${escapeHTML(field.placeholder || "")}">`;
    return `<div class="field-wrap${hidden}" data-wrap="${domId}"><label for="${domId}">${field.label}</label>${control}</div>`;
  },

  renderStep(step, index) {
    return `
      <section id="step-${step.id}" class="stage-card hidden" data-step="${index}">
        <p class="section-label">${step.label}</p>
        <h3>${step.title}</h3>
        ${step.inject ? `<div class="inject-banner"><span>INJECT${step.inject.time ? " · " + step.inject.time : ""}</span><p>${step.inject.text}</p></div>` : ""}
        ${(step.speakers || []).map(sp => this.renderSpeaker(sp)).join("")}
        ${(step.intro || []).map(p => `<p>${p}</p>`).join("")}
        ${step.recall ? `<div class="recall-grid" data-recall></div>` : ""}
        ${(step.fields || []).map(f => this.renderField(step, f)).join("")}
        <button type="button" class="primary-button" data-submit>${step.submitLabel || "Commit & Continue"}</button>
        <p class="form-error hidden" role="alert" data-error></p>
        <div class="feedback hidden" aria-live="polite" data-feedback></div>
        <div class="hidden" data-after></div>
      </section>`;
  },

  /* ---------- progress bar ---------- */

  // Fills one segment per finished step and says how many steps are left.
  updateProgress() {
    const box = $("exerciseProgress");
    if (!box) return;
    const steps = this.scenario.steps;
    const total = steps.length;
    const complete = this.saved.status === "complete";
    const done = complete ? total : steps.filter(st => this.saved.committed[st.id]).length;
    // The step the player is on: the first one shown on the page and not yet committed.
    // If the player has finished a step and is reading its feedback, the next
    // step isn't on the page yet: say the step is done and name the next one.
    let currentIndex = -1;
    let waiting = false;
    if (!complete) {
      currentIndex = steps.findIndex((st, i) => !this.saved.committed[st.id] && (i === 0 || this.saved.current >= i));
      if (currentIndex < 0) { currentIndex = Math.min(done, total - 1); waiting = true; }
    }
    box.querySelectorAll("[data-seg]").forEach(seg => {
      const i = Number(seg.dataset.seg);
      seg.classList.toggle("done", complete || Boolean(this.saved.committed[steps[i].id]));
      seg.classList.toggle("current", i === currentIndex);
    });
    const bar = box.querySelector("[data-progress-bar]");
    bar.setAttribute("aria-valuenow", String(done));
    bar.setAttribute("aria-valuetext", complete ? "Exercise complete" : `${done} of ${total} steps done`);
    const left = total - done;
    box.querySelector("[data-progress-now]").innerHTML = complete
      ? "<strong>Exercise complete.</strong> Your reflection is at the bottom."
      : waiting
        ? `<strong>Step ${currentIndex} of ${total} done.</strong> Next: ${escapeHTML(stripTags(steps[currentIndex].title))}`
        : `<strong>Step ${currentIndex + 1} of ${total}:</strong> ${escapeHTML(stripTags(steps[currentIndex].title))}`;
    box.querySelector("[data-progress-left]").textContent = complete
      ? ""
      : left === 1 ? "Last step" : `${left} steps to go`;
    box.classList.toggle("is-complete", complete);
  },

  /* ---------- values ---------- */

  stepValues(step) {
    this.saved.values[step.id] = this.saved.values[step.id] || {};
    return this.saved.values[step.id];
  },

  choiceLabel(stepId, fieldId) {
    const step = this.scenario.steps.find(s => s.id === stepId);
    const field = step && (step.fields || []).find(f => f.id === fieldId);
    const value = (this.saved.values[stepId] || {})[fieldId];
    const option = field && field.options && field.options.find(o => o.value === value);
    return option ? option.label : "";
  },

  wireStep(step, index) {
    const section = $(`step-${step.id}`);
    const values = this.stepValues(step);

    (step.fields || []).forEach(field => {
      if (!field.id) return;
      const domId = this.fieldDomId(step, field);
      const el = $(domId);
      if (field.type === "choice") {
        el.querySelectorAll(".choice-option").forEach(button => {
          button.addEventListener("click", () => {
            this.selectChoice(step, field, button.dataset.value);
            LabStore.save();
          });
        });
        if (values[field.id]) this.selectChoice(step, field, values[field.id]);
      } else {
        if (values[field.id]) el.value = values[field.id];
        el.addEventListener("input", () => {
          values[field.id] = el.value;
          LabStore.save();
        });
      }
    });

    section.querySelector("[data-submit]").addEventListener("click", () => this.submit(step, index));
  },

  selectChoice(step, field, value) {
    const values = this.stepValues(step);
    values[field.id] = value;
    const group = $(this.fieldDomId(step, field));
    group.querySelectorAll(".choice-option").forEach(b => {
      const on = b.dataset.value === value;
      b.classList.toggle("selected", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    (step.fields || []).filter(f => f.showIf === field.id).forEach(dep => {
      const wrap = document.querySelector(`[data-wrap="${this.fieldDomId(step, dep)}"]`);
      if (wrap) wrap.classList.remove("hidden");
    });
  },

  /* ---------- flow ---------- */

  showStep(index, scroll) {
    const step = this.scenario.steps[index];
    if (!step) return;
    const section = $(`step-${step.id}`);
    if (step.recall) {
      section.querySelector("[data-recall]").innerHTML = step.recall.map(item =>
        `<div><strong>${item.label}</strong><p>${escapeHTML(item.value(this.ctx) || "—")}</p></div>`
      ).join("\n");
    }
    section.classList.remove("hidden");
    if (scroll) scrollToEl(section);
  },

  lockStep(step) {
    const section = $(`step-${step.id}`);
    section.querySelectorAll("input, textarea, .choice-option, [data-submit]").forEach(el => { el.disabled = true; });
  },

  submit(step, index) {
    const section = $(`step-${step.id}`);
    const values = this.stepValues(step);
    const errorEl = section.querySelector("[data-error]");
    const feedbackEl = section.querySelector("[data-feedback]");

    // Read what is on screen (covers browser autofill).
    (step.fields || []).forEach(f => {
      if (f.id && f.type !== "choice") values[f.id] = $(this.fieldDomId(step, f)).value;
    });

    const problem = this.validate(step);
    if (problem) {
      if (problem.feedback) {
        feedbackEl.innerHTML = feedbackHTML(problem.feedback);
        feedbackEl.classList.remove("hidden");
        errorEl.classList.add("hidden");
      } else {
        errorEl.textContent = problem.message;
        errorEl.classList.remove("hidden");
      }
      return;
    }
    errorEl.classList.add("hidden");

    this.saved.committed[step.id] = true;
    LabStore.save();
    this.completeStep(step, index, true);
    this.updateProgress();
  },

  validate(step) {
    if (step.validate) return step.validate(this.ctx);
    const values = this.stepValues(step);
    const missing = (step.fields || []).some(f => {
      if (!f.id || f.optional) return false;
      if (f.showIf && !values[f.showIf]) return false;
      const value = (values[f.id] || "").toString().trim();
      return f.type === "choice" ? !value : value.length < (f.min || 1);
    });
    return missing ? { message: step.errorMessage || "Complete each part before you continue." } : null;
  },

  // Runs after a commit, and again for each committed step on resume.
  completeStep(step, index, live) {
    const section = $(`step-${step.id}`);
    const feedbackEl = section.querySelector("[data-feedback]");
    const afterEl = section.querySelector("[data-after]");

    const result = step.analyze ? step.analyze(this.ctx) : null;
    if (result) {
      feedbackEl.innerHTML = feedbackHTML(result);
      feedbackEl.classList.remove("hidden");
    } else {
      feedbackEl.classList.add("hidden");
    }
    this.lockStep(step);
    if (live) this.saveStory();

    if (step.final) {
      this.finish(live);
      return;
    }

    const response = typeof step.response === "function" ? step.response(this.ctx) : step.response;
    if (response || step.continueLabel) {
      afterEl.innerHTML = `
        ${response ? (response.speakers || []).map(sp => this.renderSpeaker(sp)).join("") : ""}
        ${response && response.note ? `<p class="small-text">${response.note}</p>` : ""}
        ${step.continueLabel ? `<div class="action-row"><button type="button" class="primary-button" data-continue>${step.continueLabel}</button></div>` : ""}
      `;
      afterEl.classList.remove("hidden");
    }

    if (step.continueLabel) {
      const button = afterEl.querySelector("[data-continue]");
      if (this.saved.continued[step.id]) {
        button.disabled = true;
      } else {
        button.addEventListener("click", () => {
          button.disabled = true;
          this.saved.continued[step.id] = true;
          this.advance(index, true);
        });
        if (live && response) scrollToEl(afterEl);
      }
      return;
    }

    if (live) this.advance(index, true);
  },

  advance(index, scroll) {
    this.saved.current = Math.max(this.saved.current, index + 1);
    LabStore.save();
    this.showStep(index + 1, scroll);
    this.updateProgress();
  },

  finish(live) {
    this.saved.status = "complete";
    if (live) this.saved.completedAt = new Date().toISOString();
    LabStore.save();
    const summary = $("scenarioSummary");
    summary.innerHTML = this.scenario.aar(this.ctx) +
      (typeof labReadingsHTML === "function" ? labReadingsHTML("solo:" + this.scenario.id, { tag: "div" }) : "");
    summary.classList.remove("hidden");
    this.updateProgress();
    if (live) scrollToEl(summary);
  },

  saveStory() {
    if (!this.scenario.storyNotes) return;
    this.scenario.storyNotes(this.ctx).forEach(note => {
      const value = Array.isArray(note.value) ? note.value.filter(Boolean).join("; ") : note.value;
      if (value) Story.set(note.storyline, note.key, note.label, value, this.scenario.id);
    });
    LabStore.save();
  },

  // Rebuild the page from saved answers so a student can stop and resume.
  replay() {
    const steps = this.scenario.steps;
    let resumeAt = 0;
    for (let i = 0; i < steps.length; i++) {
      const step = steps[i];
      const reached = i === 0 || this.saved.current >= i;
      if (!reached) break;
      this.showStep(i, false);
      resumeAt = i;
      if (!this.saved.committed[step.id]) break;
      this.completeStep(step, i, false);
      const needsContinue = Boolean(step.continueLabel);
      if (step.final) break;
      if (needsContinue && !this.saved.continued[step.id]) break;
      if (!needsContinue) this.saved.current = Math.max(this.saved.current, i + 1);
    }
    this.updateProgress();
    const target = this.saved.status === "complete" ? $("scenarioSummary") : $(`step-${steps[resumeAt].id}`);
    setTimeout(() => scrollToEl(resumeAt === 0 && this.saved.status !== "complete" ? $("scenarioSection") : target), 50);
  }
};
