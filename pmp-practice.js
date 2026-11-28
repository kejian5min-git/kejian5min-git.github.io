"use strict";
const questions = [
  {
    "question": "A stakeholder wants a new reporting feature. The predictive project has an approved scope baseline. What should the project manager do before authorizing the extra work?",
    "options": [
      "Ask the team to build it because the stakeholder is influential.",
      "Evaluate the request through the agreed change-control process.",
      "Reject every request received after scope approval.",
      "Add it without documenting the change if it takes less than a day."
    ],
    "correct": 1,
    "answer": "B. Assess the change and follow the agreed approval process before changing the baseline."
  },
  {
    "question": "Two specialists disagree about a technical solution and begin interrupting each other. What should the project manager do first?",
    "options": [
      "Facilitate a respectful discussion of their concerns and the decision criteria.",
      "Choose whichever specialist has more seniority.",
      "Immediately remove both specialists.",
      "Ignore the disagreement until it affects the schedule."
    ],
    "correct": 0,
    "answer": "A. Restore constructive dialogue and understand the disagreement before choosing a resolution."
  },
  {
    "question": "A predictive project has PV = $60,000, EV = $75,000, and AC = $90,000. What does this indicate?",
    "options": [
      "Behind schedule and under budget.",
      "Ahead of schedule and under budget.",
      "Ahead of schedule and over budget.",
      "On schedule and on budget."
    ],
    "correct": 2,
    "answer": "C. EV exceeds PV, so earned work is ahead of plan; EV is below AC, so the work cost more than its budgeted value."
  },
  {
    "question": "A team proposes uploading identifiable customer information to an external AI tool. Company policy prohibits sending that information to unapproved services, and this tool is unapproved. What is the best action?",
    "options": [
      "Upload a small sample to test the tool.",
      "Proceed if the sponsor accepts the risk.",
      "Upload the data, then delete it after processing.",
      "Keep the data out of the tool and seek an approved, compliant alternative."
    ],
    "correct": 3,
    "answer": "D. Productivity benefits do not override the stated data policy. Use the appropriate security/privacy review to find a compliant option."
  },
  {
    "question": "A project has a sustainability requirement to limit waste. A vendor proposes a cheaper material that may exceed that limit. What should the team do?",
    "options": [
      "Choose the cheaper material automatically.",
      "Assess the material against the requirement and compare compliant alternatives.",
      "Remove the requirement to preserve the budget.",
      "Wait until project closure to measure waste."
    ],
    "correct": 1,
    "answer": "B. Evaluate cost and sustainability together; a cheaper option is not acceptable merely because it reduces purchase cost."
  },
  {
    "question": "An agile team cannot finish all requested features this iteration. Which basis best supports prioritization?",
    "options": [
      "The number of emails sent by each requester.",
      "Which feature is easiest, regardless of outcome.",
      "Expected value aligned with the product goal, evidence, effort, and dependencies.",
      "Dividing capacity equally across every requested feature."
    ],
    "correct": 2,
    "answer": "C. Compare outcomes and tradeoffs against the product goal rather than authority, volume of requests, or equal allocation."
  },
  {
    "question": "A risk event has occurred. An approved response is ready, its trigger is met, and the project manager is authorized to act. What should happen next?",
    "options": [
      "Implement the response, document the issue, and communicate the impact.",
      "Wait until the next reporting cycle.",
      "Seek the same approval again despite the existing authorization.",
      "Remove the risk entry without taking action."
    ],
    "correct": 0,
    "answer": "A. An occurred event requires issue handling and the authorized response, not passive monitoring or unnecessary reapproval."
  },
  {
    "question": "A specialist will leave before the project ends. What best protects project continuity?",
    "options": [
      "Wait for a replacement to discover the work independently.",
      "Ask the specialist to email only a list of file names.",
      "Accept that the knowledge will be lost.",
      "Arrange documented handover and practical knowledge-transfer sessions with the receiving team."
    ],
    "correct": 3,
    "answer": "D. Capture critical knowledge and verify that the receiving team can use it before the specialist leaves."
  },
  {
    "question": "A supplier has completed delivery. The operations team says it cannot support the product yet. What should the project manager do before closing the project?",
    "options": [
      "Close immediately because delivery is complete.",
      "Confirm transition readiness and address gaps against the closure criteria.",
      "Transfer all unresolved responsibilities without agreement.",
      "Cancel acceptance criteria to accelerate closure."
    ],
    "correct": 1,
    "answer": "B. Delivery alone does not establish closure readiness. Confirm acceptance, transition, and agreed closure conditions."
  },
  {
    "question": "A new regulation could affect an active project. What should the project manager do first?",
    "options": [
      "Assume the project is exempt because it started earlier.",
      "Stop every project activity indefinitely.",
      "Assess applicability and impact with the appropriate compliance stakeholders.",
      "Change the scope immediately without assessing requirements."
    ],
    "correct": 2,
    "answer": "C. Determine how the external change applies and assess its impact before choosing the required response."
  },
  {
    "question": "Several iterations show the same testing bottleneck. What is the most useful improvement action?",
    "options": [
      "Use the retrospective to investigate causes and agree on a measurable improvement experiment.",
      "Keep the process unchanged because it was originally approved.",
      "Blame the testing team publicly.",
      "Remove tests without assessing quality risk."
    ],
    "correct": 0,
    "answer": "A. Use evidence and lessons learned to test a targeted process improvement, then assess its results."
  },
  {
    "question": "A team has completed deliverables that meet the written specifications, but users say the expected business outcome is not improving. What should the project manager help evaluate?",
    "options": [
      "Only whether the team followed the original task list.",
      "Whether users should be excluded from reviews.",
      "Whether more status reports would prove success.",
      "The outcome measures and whether the delivered capabilities are producing the intended value."
    ],
    "correct": 3,
    "answer": "D. Completing outputs does not automatically establish the intended outcome or business value."
  }
];
const ui = Object.fromEntries(["home","practice","start","back","heading","question","options","check","answer","next"].map(id => [id, document.getElementById(id)]));
let order = [], position = 0, selected = null, revealed = false;
function shuffledIndices() {
 const values = questions.map((_, i) => i);
 for (let i = values.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [values[i], values[j]] = [values[j], values[i]]; }
 return values;
}
function renderQuestion() {
 selected = null; revealed = false;
 const item = questions[order[position]];
 ui.question.textContent = item.question;
 ui.options.replaceChildren(); ui.answer.textContent = ""; ui.answer.hidden = true;
 ui.next.hidden = true; ui.check.hidden = false; ui.check.disabled = true;
 item.options.forEach((text, i) => {
  const button = document.createElement("button"); button.type = "button"; button.className = "option";
  button.textContent = String.fromCharCode(65 + i) + ". " + text; button.setAttribute("aria-pressed", "false");
  button.addEventListener("click", () => {
   if (revealed) return;
   selected = i; ui.check.disabled = false;
   [...ui.options.children].forEach((option, j) => option.setAttribute("aria-pressed", String(i === j)));
  });
  ui.options.append(button);
 });
 ui.heading.focus();
}
ui.start.addEventListener("click", () => {
 order = shuffledIndices(); position = 0; ui.home.hidden = true; ui.practice.hidden = false; renderQuestion();
});
ui.back.addEventListener("click", () => { ui.practice.hidden = true; ui.home.hidden = false; ui.start.focus(); });
ui.check.addEventListener("click", () => {
 if (selected === null || revealed) return;
 revealed = true; const item = questions[order[position]];
 [...ui.options.children].forEach((button, i) => {
  button.disabled = true;
  if (i === item.correct) button.classList.add("correct");
  else if (i === selected) button.classList.add("incorrect");
 });
 ui.answer.textContent = (selected === item.correct ? "Correct. " : "Incorrect. ") + item.answer;
 ui.answer.hidden = false; ui.check.hidden = true; ui.next.hidden = false;
});
ui.next.addEventListener("click", () => {
 if (!revealed) return;
 position++;
 if (position === order.length) { const last = order[order.length - 1]; order = shuffledIndices(); position = 0;
  if (order.length > 1 && order[0] === last) [order[0], order[1]] = [order[1], order[0]];
 }
 renderQuestion();
});
