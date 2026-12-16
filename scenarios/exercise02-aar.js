"use strict";

/* =========================================
   PRIVATE LEADERSHIP AAR — EXERCISE 2
   Builds the end-of-scenario reflection from the record that the
   Exercise 2 file fills in. Logic unchanged from the original.
   ========================================= */

function exercise2AAR(r) {

  const a = r.initialAssessment;
  const p = r.preparation;
  const o = r.opening;
  const c = r.challenge;
  const d = r.development;
/* -----------------------------------------
   CROSS-STAGE LEADERSHIP PATTERNS
   ----------------------------------------- */

const preparationText = [
  ...p.outcomes,
  ...p.questions,
  p.historyReasoning
].join(" ").toLowerCase();

const openingText = o.text.toLowerCase();
const challengeText = c.text.toLowerCase();

const avoidsHistory =
  p.historyApproach === "avoid";

const avoidsDiscomfort = has(preparationText, [
  "avoid",
  "uncomfortable",
  "don't want to bring up",
  "do not want to bring up",
  "don't want to upset",
  "keep things positive",
  "not dwell on"
]);

const dismissesPast = has(
  openingText + " " + challengeText,
  [
    "leave those previous issues behind",
    "leave it behind",
    "forget what happened",
    "don't need to spend time",
    "do not need to spend time",
    "doesn't matter what happened",
    "not worry about what happened",
    "focus only on moving forward"
  ]
);

const avoidsAccountability =
  !o.accountability &&
  !c.reflection &&
  !c.futureFocus;

const passiveDevelopment =
  d.passiveSupport === true ||
  (!d.leaderCoaching && !d.observableSuccess);

const avoidanceSignals = [
  avoidsHistory,
  avoidsDiscomfort,
  dismissesPast,
  avoidsAccountability,
  passiveDevelopment
].filter(Boolean).length;

const sustainedAvoidance =
  avoidanceSignals >= 3 &&
  (avoidsHistory || avoidsDiscomfort);


/* -----------------------------------------
   STATED VALUES VS. DEMONSTRATED BEHAVIOR
   ----------------------------------------- */

const leadershipVocabulary = [
  "psychological safety",
  "emotional intelligence",
  "growth mindset",
  "open dialogue",
  "open communication",
  "empathy",
  "self-awareness",
  "unconscious bias"
];

const statedPrinciples = [
  a.assumptions,
  ...p.outcomes,
  p.historyReasoning,
  o.text
].join(" ").toLowerCase();

const usesLeadershipVocabulary =
  leadershipVocabulary.filter(phrase =>
    statedPrinciples.includes(phrase)
  ).length >= 2;

const conditionalOpenness = has(openingText, [
  "provided we are aligned",
  "provided you agree",
  "as long as you agree",
  "if we are aligned",
  "if you agree with",
  "only if you agree"
]);

const usesResponseAsProof = has(challengeText, [
  "your response demonstrates",
  "your response proves",
  "this proves my point",
  "exactly why you need",
  "you've just demonstrated",
  "you have just demonstrated"
]);

const correctionInsteadOfInquiry =
  has(challengeText, [
    "you need to recognize",
    "you need to understand",
    "you must acknowledge",
    "i expect you to take ownership",
    "you need to accept"
  ]) &&
  !has(challengeText, [
    "how do you think",
    "what do you think",
    "what might you",
    "how might you",
    "what could you",
    "help me understand"
  ]);

const developmentWithoutCoaching =
  !d.leaderCoaching;

const performativeSignals = [
  conditionalOpenness,
  usesResponseAsProof,
  correctionInsteadOfInquiry,
  developmentWithoutCoaching
].filter(Boolean).length;

const performativeLeadership =
  usesLeadershipVocabulary &&
  usesResponseAsProof &&
  performativeSignals >= 3 &&
  !sustainedAvoidance;

  // Safely display the student's own language.
  function quote(text) {
    return `
      <blockquote class="student-evidence">
        <p>${escapeHTML(text)}</p>
      </blockquote>
    `;
  }

  function panel(heading, content) {
    return `
      <div class="analysis-item">
        <span>${heading}</span>
        <p>${content}</p>
      </div>
    `;
  }

  let headline = "";
  let pattern = "";
  let intent = "";
  let consequence = "";
  let question = "";
  let concept = "";

  /* -----------------------------------------
     IDENTIFY THE DOMINANT PATTERN
     ----------------------------------------- */


if (performativeLeadership) {

  headline =
    "When leadership language substitutes for leadership behavior";

  pattern =
    "You repeatedly invoked principles such as emotional intelligence, psychological safety, and growth mindset. But your opening placed conditions on Wallace's ability to share his perspective, and your response to his defensiveness treated that response as evidence supporting your existing assessment. The principles you described were not consistently reflected in the decisions you made.";

  intent =
    "Your responses suggest that you wanted to communicate professional standards, establish accountability, and demonstrate familiarity with effective leadership principles. Those are worthwhile objectives. The question is whether Wallace experienced those principles through your behavior, rather than simply hearing you describe them.";

  consequence =
    "Wallace may learn the leadership terminology Ellis expects him to use without developing a clearer understanding of his own behavior. He may also conclude that expressing disagreement will be treated as further evidence against him, making honest communication less likely.";

  question =
    "When you use the language of emotional intelligence and psychological safety, what specific behaviors demonstrate that those principles actually govern your decisions?";

  concept =
    "Emotional Intelligence and Growth Mindset: Knowing leadership concepts is not the same as demonstrating them. Self-management requires applying those principles when challenged, while a growth mindset requires remaining genuinely open to information that could change your assessment.";

} else if (sustainedAvoidance) {


  headline =
    "When creating comfort becomes avoiding accountability";

  pattern =
    "Across your preparation and counseling, you repeatedly chose to minimize or move past the concerns surrounding Wallace's reassignment. Your approach emphasized making Wallace feel welcome, but did not clearly require him to examine what happened or identify how his behavior might need to change.";

  intent =
    "Your responses suggest that you wanted to give Wallace a fair opportunity, establish trust, and avoid defining him by his reputation. Those are legitimate leadership objectives.";

  consequence =
    "Wallace may feel supported without understanding what behavior needs to change. The Soldiers in the section may also be left uncertain whether concerns about communication and climate will be addressed.";

  question =
    "When does your desire to preserve a positive relationship begin interfering with your responsibility to lead?";

  concept =
    "Emotional Intelligence and Failing Well: Psychological safety does not require avoiding difficult conversations. Development requires enough trust to examine mistakes, acknowledge impact, and establish meaningful expectations.";

} else if (
  a.judgmentLanguage &&
  a.uncertaintyLanguage &&
  c.prematureJudgment
) {

    headline =
      "Recognizing a bias is not the same as managing it";

    pattern =
      "Before the counseling, you recognized that your assessment of Wallace might be influenced by assumptions. But when Wallace became defensive, your response appeared to treat those assumptions as established facts. The distinction you identified during preparation did not fully carry into the conversation.";

    intent =
      "You consistently emphasized accountability. That is a legitimate leadership priority, particularly when there are concerns about how an NCO treats Soldiers.";

    consequence =
      "Wallace may leave understanding that Ellis expects compliance, but feeling that Ellis has already decided what happened. That could make it harder for Wallace to acknowledge mistakes or bring future problems forward.";

    question =
      "When you recognize a potential bias before a difficult conversation, what will you do during that conversation to keep the bias from driving your decisions?";

    concept =
      "Emotional Intelligence: Self-awareness allowed you to identify a potential bias. Self-management would require you to regulate its influence when the conversation became uncomfortable.";

  } else if (
    c.prematureJudgment
  ) {

    headline =
      "Accountability before understanding";

    pattern =
      "Your response to Wallace moved toward a conclusion about his past conduct before Ellis had established the complete circumstances. Your approach prioritized communicating expectations over investigating competing explanations.";

    intent =
      "You were unwilling to ignore concerns about Soldier treatment or organizational climate. Leaders should take those concerns seriously.";

    consequence =
      "Wallace may experience the counseling as a verdict rather than an opportunity to examine his behavior. That could encourage defensiveness instead of ownership.";

    question =
      "How can you communicate nonnegotiable standards without deciding in advance what the evidence proves about a subordinate?";

    concept =
      "Growth Mindset: A person's previous behavior can require accountability without becoming a permanent judgment about their ability to improve.";

  } else if (
    c.dismissesSoldiers
  ) {

    headline =
      "Building trust with one person can affect trust with others";

    pattern =
      "Your response appeared to favor Wallace's explanation while giving less consideration to the Soldiers who reported concerns. That may have reduced Wallace's defensiveness, but it also risked minimizing the experiences of other members of the organization.";

    intent =
      "You appeared to want Wallace to know that you would not judge him solely by his reputation.";

    consequence =
      "If Wallace hears that previous concerns can be dismissed without examination, he may have less reason to reflect on how his behavior affected others.";

    question =
      "How can you offer a subordinate fairness and a fresh opportunity without discounting the experiences of the people they previously led?";

    concept =
      "Emotional Intelligence: Social awareness requires considering the perspectives of people who are not present in the room.";

  } else if (
    a.judgmentLanguage &&
    c.reflection &&
    !c.prematureJudgment
  ) {

    headline =
      "You moved from judgment toward inquiry";

    pattern =
      "Your initial assessment contained relatively strong judgments about Wallace, but your response to his defensiveness invited him to examine his own behavior. Your approach during the conversation was more exploratory than your starting assumptions suggested.";

    intent =
      "You attempted to address legitimate concerns without making Wallace's reputation the final word on his potential.";

    consequence =
      "By asking Wallace to participate in identifying the problem, you may have created a better opportunity for genuine ownership rather than simple agreement with Ellis.";

    question =
      "What helped you move from your initial impression toward inquiry, and how could you deliberately repeat that process in a real counseling?";

    concept =
      "Growth Mindset: You created space for new information and for Wallace to participate in identifying how he could improve.";

  } else if (
    c.freshStart
  ) {

    headline =
      "A fresh start still requires learning from the past";

    pattern =
      "You used language suggesting that Wallace could begin again without being permanently defined by his reassignment. That creates an opportunity for trust, but it can also leave important behavior unexamined.";

    intent =
      "You wanted to avoid prejudging Wallace and establish a constructive relationship.";

    consequence =
      "Wallace may feel welcomed but may not understand what behavior needs to change or why the previous concerns matter.";

    question =
      "How can you give someone a genuine fresh start while still requiring them to examine the conduct that made a fresh start necessary?";

    concept =
      "Failing Well: Improvement requires more than moving beyond an experience. It requires examining what happened and applying what was learned.";

  } else if (
    o.curiosity &&
    !c.reflection
  ) {

    headline =
      "Curiosity is hardest when someone pushes back";

    pattern =
  "You prepared for this counseling by acknowledging your assumptions about Wallace and deliberately making room for his perspective. Your opening reflected that intention. " +
  "But when Wallace became defensive, your approach changed. Rather than continuing to explore his understanding of the situation, you interpreted his reaction as confirmation of the concerns you had heard before meeting him. " +
  "The tension is not that you failed to understand the importance of curiosity. It is that you struggled to sustain it when the conversation became uncomfortable.";
  
    intent =
      "You tried to establish a relationship in which Wallace could speak openly.";

    consequence =
      "Wallace may feel heard without necessarily being challenged to take responsibility for the effects of his leadership.";

    question =
      "How can you remain curious while still requiring a subordinate to confront difficult truths about their behavior?";

    concept =
      "Emotional Intelligence: Relationship management involves sustaining productive communication even when defensiveness or disagreement enters the conversation.";

  } else if (
    o.curiosity &&
    c.reflection &&
    d.leaderCoaching
  ) {

    headline =
      "You treated development as a shared responsibility";

    pattern =
      "You invited Wallace's perspective, encouraged him to examine his own behavior, and included a coaching responsibility for Ellis in the development plan. Across the exercise, you treated leadership development as something both people must participate in.";

    intent =
      "You sought to preserve accountability while building a productive working relationship.";

    consequence =
      "This approach may make it easier for Wallace to acknowledge mistakes and practice different behaviors, provided Ellis follows through on expectations and feedback.";

    question =
      "When does a developmental conversation need to move from exploration toward a firm expectation or corrective action?";

    concept =
      "Growth Mindset and Failing Well: You emphasized learning, ownership, and the leader's responsibility to support improvement.";

  } else {

    headline =
      "Balancing inquiry, accountability, and development";

    pattern =
      "Your responses combined elements of inquiry, direction, and accountability. No single dominant pattern emerged from the indicators this prototype detected. That does not mean your choices were inconsistent; effective leadership often requires changing approaches deliberately.";

    intent =
      "You attempted to address concerns about Wallace while establishing a working relationship.";

    consequence =
      "The effectiveness of this approach will depend on whether Wallace understands the expectations, feels able to communicate honestly, and receives meaningful feedback.";

    question =
      "How do you decide when to listen, when to challenge, and when to establish a firm expectation?";

    concept =
      "Emotional Intelligence: Effective relationship management involves adapting your approach without losing sight of your purpose.";
  }

  /* -----------------------------------------
     DEVELOPMENT PLAN OBSERVATION
     ----------------------------------------- */

  let developmentInsight = "";

  if (d.passiveSupport) {

  developmentInsight =
    "Your plan emphasized availability and a supportive environment, but those commitments are not the same as active coaching. Consider what Ellis will actually do to observe Wallace's behavior, provide feedback, and help him practice a different approach.";

} else if (d.leaderCoaching && d.observableSuccess) {
    developmentInsight =
      "Your plan included language suggesting that Ellis would coach Wallace and that progress could be evaluated using observable evidence. That creates a useful foundation for a 90-day follow-up.";
  } else if (d.leaderCoaching) {
    developmentInsight =
      "You included a coaching responsibility for Ellis, but your measure of success was less clearly observable. Consider what specific evidence would demonstrate improvement.";
  } else if (d.observableSuccess) {
    developmentInsight =
      "You identified potential evidence of progress, but Ellis's responsibilities appeared more focused on monitoring or direction than coaching. Consider how Ellis will actively support change.";
  } else {
    developmentInsight =
      "Your plan established expectations, but the responses did not clearly identify both coaching actions and observable measures of improvement. Consider how Ellis and Wallace will know whether the plan is working.";
  }

  /* -----------------------------------------
     BUILD THE PRIVATE REFLECTION
     ----------------------------------------- */

  return `

    <p class="section-label">
      EXERCISE 2 COMPLETE · PRIVATE LEADERSHIP REFLECTION
    </p>

    <div class="summary-heading">
      ${headline}
    </div>

    <p class="small-text">
      This reflection is for you. It is not a grade, a personality
      assessment, or an evaluation submitted to faculty.
    </p>

    <div class="analysis-list">

      <div class="analysis-item">
        <span>WHAT YOU SAID BEFORE THE COUNSELING</span>
        ${quote(a.assumptions)}
      </div>

 
<div class="analysis-item">
  <span>WHAT YOU SAID WHEN OPENING THE COUNSELING</span>
  ${quote(o.text)}
</div>

      <div class="analysis-item">
        <span>WHAT YOU SAID WHEN WALLACE PUSHED BACK</span>
        ${quote(c.text)}
      </div>

    </div>

    ${panel("THE PATTERN WORTH NOTICING", pattern)}

    ${panel("WHAT YOU WERE TRYING TO ACCOMPLISH", intent)}

    ${panel("THE POSSIBLE CONSEQUENCE", consequence)}

    <div class="feedback-principle">
      <strong>A question worth sitting with</strong>
      <p>${question}</p>
    </div>

    <div class="analysis-list">

      ${panel("CONNECTION TO THE LEADERSHIP CURRICULUM", concept)}

      ${panel("YOUR 90-DAY DEVELOPMENT PLAN", developmentInsight)}

    </div>

    <div class="reflection-card">

      <p class="section-label">YOUR OWN REFLECTION</p>

      <p><strong>What challenged you:</strong></p>
      <p>${escapeHTML(r.reflection.personal)}</p>

      <p><strong>Your transfer commitment:</strong></p>
      <p>${escapeHTML(r.reflection.transfer)}</p>

    </div>

    <p class="small-text">
      This analysis uses selected language patterns and decisions,
      not full natural-language understanding. The observations are
      hypotheses for reflection, not definitive conclusions about
      your leadership.
    </p>

  `;
}

