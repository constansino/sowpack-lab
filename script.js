const samplePreset = {
  project: "Homepage rewrite and conversion sprint",
  client: "Workflow SaaS with a self-serve trial",
  objective:
    "Clarify the homepage message, tighten the first-screen path, and improve trial-to-demo conversion.",
  deliverables: "Homepage copy rewrite, wireframe notes, and a walkthrough Loom",
  timeline: "14 calendar days from kickoff",
  fee: "$3.5k fixed",
  deposit: "50% due before kickoff",
  finalPayment: "Remaining 50% due on final delivery",
  responsibilities: "Provide brand context, approvals, access, and feedback within 2 business days",
  acceptance: "One structured revision round, then final sign-off within 3 business days",
  exclusions: "No custom development, analytics setup, or extra funnel pages outside scope",
  tone: "clear"
};

const toneMap = {
  clear: {
    angle: "The SOW should make scope and payment friction smaller, not bigger.",
    opener: "This draft is built to keep the project bounded and easy to approve"
  },
  formal: {
    angle: "Use language that feels structured, clean, and ready to forward internally.",
    opener: "This draft is structured to support formal approval and kickoff"
  },
  practical: {
    angle: "Keep the wording operational so both sides know what happens next.",
    opener: "This draft is meant to remove ambiguity around work, timing, and payment"
  },
  tight: {
    angle: "Shorter, sharper language usually reduces review delay.",
    opener: "This draft keeps the project terms compact and explicit"
  }
};

const form = document.getElementById("sowForm");
const sampleButton = document.getElementById("sampleButton");
const resetButton = document.getElementById("resetButton");
const copyButton = document.getElementById("copyButton");
const walletButton = document.getElementById("walletButton");
const walletAddress = document.getElementById("walletAddress");

const angle = document.getElementById("angle");
const summary = document.getElementById("summary");
const sowBlock = document.getElementById("sowBlock");
const paymentSchedule = document.getElementById("paymentSchedule");
const acceptanceLine = document.getElementById("acceptanceLine");
const kickoffChecklist = document.getElementById("kickoffChecklist");

function clean(value) {
  return String(value || "")
    .replace(/\s+/g, " ")
    .trim();
}

function setMuted(element, text) {
  element.textContent = text;
  element.classList.add("muted");
}

function setActive(element, text) {
  element.textContent = text;
  element.classList.remove("muted");
}

function getValues() {
  const data = new FormData(form);

  return {
    project: clean(data.get("project")),
    client: clean(data.get("client")),
    objective: clean(data.get("objective")),
    deliverables: clean(data.get("deliverables")),
    timeline: clean(data.get("timeline")),
    fee: clean(data.get("fee")),
    deposit: clean(data.get("deposit")),
    finalPayment: clean(data.get("finalPayment")),
    responsibilities: clean(data.get("responsibilities")),
    acceptance: clean(data.get("acceptance")),
    exclusions: clean(data.get("exclusions")),
    tone: clean(data.get("tone"))
  };
}

function buildSummary(data) {
  return `${data.project} for a ${data.client.toLowerCase()} with the objective to ${data.objective.toLowerCase()} under ${data.fee.toLowerCase()} and ${data.timeline.toLowerCase()}.`;
}

function buildSowBlock(data, tone) {
  const lines = [
    `${tone.opener}.`,
    ``,
    `Project`,
    `${data.project} for ${data.client}.`,
    ``,
    `Objective`,
    `${data.objective}.`,
    ``,
    `Deliverables`,
    `${data.deliverables}.`,
    ``,
    `Timeline`,
    `${data.timeline}.`,
    ``,
    `Client responsibilities`,
    `${data.responsibilities}.`,
    ``,
    `Exclusions`,
    `${data.exclusions}.`
  ];

  return lines.join("\n");
}

function buildPaymentSchedule(data) {
  return `Payment schedule: ${data.deposit}. ${data.finalPayment}. Settlement may be handled in crypto to 0xB3e9568A9cbB624403743340358c85CCce130893 if agreed.`;
}

function buildAcceptanceLine(data) {
  return `Acceptance: ${data.acceptance}. Once that window closes, the deliverable is treated as accepted unless otherwise noted in writing.`;
}

function buildKickoffChecklist(data) {
  const lines = [
    `1. Confirm scope: ${data.project}.`,
    `2. Confirm timeline: ${data.timeline}.`,
    `3. Collect required inputs: ${data.responsibilities}.`,
    `4. Confirm payment trigger: ${data.deposit}.`,
    `5. Confirm final delivery and sign-off process: ${data.acceptance}.`
  ];

  return lines.join("\n");
}

function render() {
  const data = getValues();
  const tone = toneMap[data.tone];

  setActive(angle, tone.angle);
  setActive(summary, buildSummary(data));
  setActive(sowBlock, buildSowBlock(data, tone));
  setActive(paymentSchedule, buildPaymentSchedule(data));
  setActive(acceptanceLine, buildAcceptanceLine(data));
  setActive(kickoffChecklist, buildKickoffChecklist(data));
}

function resetOutput() {
  setMuted(angle, "A sharper contract angle will appear here.");
  setMuted(summary, "The project summary will appear here.");
  setMuted(sowBlock, "The SOW draft will appear here.");
  setMuted(paymentSchedule, "The payment schedule will appear here.");
  setMuted(acceptanceLine, "The acceptance line will appear here.");
  setMuted(kickoffChecklist, "The kickoff checklist will appear here.");
}

function fillSample() {
  Object.entries(samplePreset).forEach(([key, value]) => {
    const field = form.elements.namedItem(key);
    if (field) {
      field.value = value;
    }
  });

  render();
}

async function copyText(value, button, idleLabel, successLabel) {
  try {
    await navigator.clipboard.writeText(value);
    button.textContent = successLabel;
  } catch (error) {
    button.textContent = "Copy failed";
  }

  window.setTimeout(() => {
    button.textContent = idleLabel;
  }, 1400);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  render();
});

resetButton.addEventListener("click", () => {
  window.setTimeout(resetOutput, 0);
});

sampleButton.addEventListener("click", fillSample);

copyButton.addEventListener("click", () => {
  const payload = [
    "SOWPack Lab",
    "",
    `Contract angle: ${angle.textContent}`,
    "",
    `Project summary: ${summary.textContent}`,
    "",
    "Statement of work:",
    sowBlock.textContent,
    "",
    `Payment schedule: ${paymentSchedule.textContent}`,
    "",
    `Acceptance line: ${acceptanceLine.textContent}`,
    "",
    "Kickoff checklist:",
    kickoffChecklist.textContent
  ].join("\n");

  copyText(payload, copyButton, "Copy all", "Copied");
});

walletButton.addEventListener("click", () => {
  copyText(walletAddress.textContent.trim(), walletButton, "Copy wallet", "Copied");
});

fillSample();
