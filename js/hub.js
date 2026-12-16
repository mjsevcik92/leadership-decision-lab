"use strict";

/* =========================================
   OSJA HEADQUARTERS HUB
   Welcome screen, assignment board, personnel directory,
   organization view and ongoing situations (with saved notes).
   ========================================= */

const Hub = {
  init() {
    $("beginBtn").addEventListener("click", () => {
      this.show();
      $("beginBtn").disabled = true;
    });

    document.querySelectorAll("[data-world-tab]").forEach(button => button.addEventListener("click", () => {
      document.querySelectorAll("[data-world-tab]").forEach(b => b.classList.toggle("active", b === button));
      document.querySelectorAll(".world-panel").forEach(p => p.classList.toggle("hidden", p.id !== "world-" + button.dataset.worldTab));
    }));

    $("clearProgress").addEventListener("click", () => {
      if (!confirm("Erase all saved answers and storyline notes in this browser? This can't be undone.")) return;
      LabStore.resetAll();
      this.renderBoard();
      this.renderStorylines();
    });

    this.renderDirectory();
    this.renderOrganization();
    this.renderBoard();
    this.renderStorylines();
  },

  show() {
    $("worldHub").classList.remove("hidden");
    this.renderBoard();
    this.renderStorylines();
    scrollToEl($("worldHub"));
  },

  openScenario(id) {
    $("worldHub").classList.add("hidden");
    Player.open(id, () => this.show());
  },

  renderBoard() {
    const board = $("assignmentBoard");
    board.innerHTML = "";
    LabScenarios.forEach(s => {
      const status = scenarioStatus(s.id);
      const statusText = { new: "Not started", progress: "In progress", complete: "Complete" }[status];
      const buttonText = { new: "Open", progress: "Resume", complete: "Review" }[status];
      const card = document.createElement("article");
      card.className = "assignment-card status-" + status;
      card.innerHTML = `
        <p class="section-label">${escapeHTML(exerciseName(s))} · <span class="status-tag">${statusText}</span></p>
        <h4>${escapeHTML(s.title)}</h4>
        <p class="small-text">${escapeHTML(s.topics)}</p>
        <p>${escapeHTML(s.boardBlurb || "")}</p>
        <p class="small-text"><strong>You play:</strong> ${escapeHTML(s.playerName)}</p>
        <button type="button" class="primary-button">${buttonText} →</button>`;
      card.querySelector("button").addEventListener("click", () => this.openScenario(s.id));
      board.appendChild(card);
    });
  },

  renderDirectory() {
    const grid = $("personnelGrid");
    worldPeople.forEach(p => {
      const b = document.createElement("button");
      b.className = "person-tile";
      b.type = "button";
      b.innerHTML = `<strong>${escapeHTML(p.name)}</strong><small>${escapeHTML(p.title)} · ${escapeHTML(p.group)}</small>`;
      b.addEventListener("click", () => {
        const appears = LabScenarios.filter(s => s.player === p.id || (s.cast || []).some(c => c.id === p.id));
        const d = $("personDetail");
        d.innerHTML = `
          <p class="section-label">PERSONNEL FILE · ${escapeHTML(p.group)}</p>
          <h3>${escapeHTML(p.name)}</h3>
          <p><strong>${escapeHTML(p.title)}</strong></p>
          <p>${escapeHTML(p.profile)}</p>
          ${appears.length ? `<p class="small-text">Appears in: ${appears.map(s => `${escapeHTML(exerciseName(s))}, ${escapeHTML(s.title)}`).join("; ")}</p>` : ""}`;
        d.classList.remove("hidden");
        d.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
      grid.appendChild(b);
    });
  },

  renderOrganization() {
    const org = $("orgSections");
    worldGroups.forEach(group => {
      const members = worldPeople.filter(p => p.group === group);
      const block = document.createElement("div");
      block.className = "org-group";
      block.innerHTML = `<h4>${escapeHTML(group)}</h4><p>${members.map(p => `<strong>${escapeHTML(p.name)}</strong> — ${escapeHTML(p.title)}`).join("<br>")}</p>`;
      org.appendChild(block);
    });
  },

  renderStorylines() {
    const grid = $("storylineGrid");
    grid.innerHTML = "";
    worldStorylines.forEach(story => {
      const notes = Story.notes(story.key);
      const card = document.createElement("article");
      card.className = "person-tile storyline-tile";
      card.innerHTML = `
        <strong>${escapeHTML(story.title)}</strong>
        <small>${escapeHTML(story.summary)}</small>
        ${notes.length
          ? `<ul class="story-notes">${notes.map(n => {
              const from = scenarioById(n.from);
              return `<li><strong>${escapeHTML(n.label)}:</strong> ${escapeHTML(n.value)}${from ? ` <em>(${escapeHTML(exerciseName(from))})</em>` : ""}</li>`;
            }).join("")}</ul>`
          : `<p class="small-text story-empty">Nothing recorded yet.</p>`}`;
      grid.appendChild(card);
    });
  }
};

Hub.init();
