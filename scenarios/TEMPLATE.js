"use strict";

/* =========================================================================
   EXERCISE TEMPLATE  (this file is NOT loaded by index.html)

   To add an exercise:
   1. Copy this file and rename it, e.g. scenarios/exercise04-feedback.js
   2. Fill in the parts below. Delete anything you don't need.
   3. In index.html, add one line next to the other scenario scripts:
        <script defer src="scenarios/exercise04-feedback.js"></script>
   4. Open index.html in Chrome. The exercise appears on the Assignment Board,
      with a progress bar built from its steps.

   People come from js/world-data.js. Refer to them by id (e.g. "ellis",
   "wallace", "nolan", "simmons"). Storyline keys are listed there too.

   Text can include simple HTML such as <em>, <strong> and <br>.
   The has(text, [...]) helper checks whether an answer contains any of the
   phrases (lower-case "contains"), which is how the feedback is chosen.
   ========================================================================= */

registerScenario({
  id: "s04-example",                 // unique, never change once people have saved progress
  number: 4,                         // order on the Assignment Board
  exercise: "Exercise 4",           // the label players see
  title: "Scenario Title",
  topics: "Topic • Topic • Topic",
  when: "Quarter 2 · one line on when this happens",
  boardBlurb: "One or two sentences shown on the Assignment Board card.",
  player: "ellis",                   // whose seat the student is in
  playerName: "MAJ Jordan Ellis",
  storylines: ["ellis-transition"],  // storylines this scenario touches

  /* Cast: who appears, and private notes for role-players or the AI later.
     Role notes are not shown to students. */
  cast: [
    { id: "wallace", part: "What this person is doing in the scenario", roleNotes: [
      "How they behave, what they want, lines they say if the player does X."
    ] }
  ],

  /* "Previously in the OSJA": read what earlier scenarios saved.
     Always give a default for students who skipped the earlier one. */
  recap(ctx) {
    if (Story.has("wallace-development", "wallaceCommitments")) {
      return [`Last time, Wallace committed to: ${escapeHTML(Story.get("wallace-development", "wallaceCommitments"))}.`];
    }
    return ["One or two sentences a student needs if they skipped the earlier exercise."];
  },

  situation: [
    "Paragraph one of the setup.",
    "Paragraph two of the setup."
  ],

  characterCard: {
    id: "wallace",
    label: "PERSON OF INTEREST",
    details: [
      ["Label", "Detail"],
      ["Another label", "Another detail"]
    ]
  },

  /* Optional reference blocks under the setup: "quotes", "table" or "panel". */
  context: [
    { type: "panel", label: "REFERENCE", paragraphs: ["Anything the student should be able to look at while playing."] }
  ],

  /* What this scenario remembers about the student's choices (used by the AAR). */
  newRecord: () => ({
    first: { text: "", strong: false }
  }),

  /* The decision points, in order. One shows at a time. */
  steps: [
    {
      id: "first",                              // short, unique within this scenario
      label: "DECISION POINT 01 · SHORT NAME",
      title: "The question at the top of the step",
      speakers: [{ id: "wallace", name: "SFC Wallace", lines: ["\"Something a character says.\""] }],
      intro: ["Optional paragraph before the fields."],
      fields: [
        { type: "heading", text: "Optional sub-heading" },
        { id: "pick", type: "choice", options: [
          { value: "a", label: "Option A" },
          { value: "b", label: "Option B" }
        ] },
        { id: "why", type: "textarea", rows: 4, min: 20, label: "Why?" },
        { id: "extra", type: "text", label: "Only shows when Option B is picked", showIf: { field: "pick", value: "b" } },
        { id: "maybe", type: "text", optional: true, label: "Optional answer" }
      ],
      submitLabel: "Commit",
      errorMessage: "Shown if a required answer is missing or too short.",

      /* Feedback after they commit. Fill ctx.record so the AAR can use it.
         obs(type, label, text): type is "strength", "caution" or "consider". */
      analyze(ctx) {
        const answer = ctx.v("first", "why");
        ctx.record.first.text = answer;
        ctx.record.first.strong = has(answer, ["ask", "listen"]);
        return {
          title: "Leadership Check",
          items: [
            ctx.record.first.strong
              ? obs("strength", "INQUIRY", "You planned to ask before deciding.")
              : obs("consider", "INQUIRY", "What would you ask before deciding?")
          ],
          closing: "Optional closing line."
        };
      },

      /* Optional: what happens next. Can be a function of ctx. */
      response: ctx => ({ speakers: [{ id: "wallace", name: "SFC Wallace", lines: ["\"How the character answers.\""] }] }),
      continueLabel: "Continue →"
    },

    {
      id: "curveball",
      label: "INJECT · 1130",
      title: "Something Changes",
      inject: { time: "1130", text: "What changes after the first decision." },
      recall: [{ label: "What you said earlier", value: ctx => ctx.v("first", "why") }],
      fields: [{ id: "now", type: "textarea", rows: 4, min: 20, label: "What do you do now?" }],
      submitLabel: "Commit",
      analyze: () => null                          // no feedback card for this step
    },

    {
      id: "reflection",
      label: "REFLECTION JOURNAL",
      title: "Before You Leave",
      fields: [{ id: "journal", type: "textarea", rows: 5, min: 20, label: "Journal prompt." }],
      submitLabel: "Finish",
      analyze: () => null,
      final: true                                 // finishing this step shows the AAR
    }
  ],

  /* Saved to "Ongoing situations" and readable by later scenarios via Story.get(). */
  storyNotes(ctx) {
    return [
      { storyline: "ellis-transition", key: "exampleNote", label: "What the student decided", value: ctx.v("first", "why") }
    ];
  },

  /* After-action review shown at the end. It returns HTML; feedbackHTML()
     builds the same cards the decision points use. */
  aar: ctx => `
    <p class="section-label">EXERCISE 4 COMPLETE · PRIVATE LEADERSHIP REFLECTION</p>
    ${feedbackHTML({
      title: "Headline for the reflection",
      items: [obs("consider", "THE PATTERN WORTH NOTICING", "A sentence built from ctx.record.")],
      closing: "Closing line."
    })}`
});
