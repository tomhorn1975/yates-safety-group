// Generates the free toolbox-talk PDFs in /public/resources.
// Run: node scripts/build-toolbox-talks.mjs
// Edit the `talks` array below, re-run, and commit the PDFs.
import PDFDocument from "pdfkit";
import { createWriteStream, mkdirSync } from "node:fs";

const OUT = "public/resources";
mkdirSync(OUT, { recursive: true });

const INK = "#0b1a2e";
const NAVY = "#014088";
const RED = "#b5122a";
const STEEL = "#55595c";
const LINE = "#d7d2c8";

const talks = [
  {
    file: "ysg-toolbox-talk-heat-illness-prevention.pdf",
    topic: "Heat",
    title: "Heat Illness Prevention",
    why: "Heat illness is preventable, and it is most dangerous for workers who are new to the heat: in their first days on a job, or returning after time away. It can turn from uncomfortable to life-threatening quickly.",
    points: [
      ["Water.", "Drink small amounts often, about one cup every 15 to 20 minutes, even if you do not feel thirsty."],
      ["Rest.", "Take breaks in the shade or a cool area, and more often as the heat rises."],
      ["Shade.", "Know where the shade, water, and cooling spots are on this site before you need them."],
      ["Ease in.", "New or returning workers should build up to a full workload over several days."],
      ["Heat exhaustion looks like:", "heavy sweating, cool clammy skin, weakness, headache, nausea. Move to a cool place, loosen clothing, sip water, and cool with wet cloths. Get medical help if it does not improve."],
      ["Heat stroke looks like:", "confusion, slurred speech, hot dry skin or heavy sweating, seizures, or passing out. This is an emergency. Call 911, and cool the person quickly while you wait."],
      ["Use the buddy system.", "Watch each other. Someone acting confused or unlike themselves needs help now."],
    ],
    ask: [
      "Where are the shade and water on this site today?",
      "Who on the crew is new or just back after time away?",
      "What is our plan if someone shows signs of heat stroke? Who calls 911, and who meets the ambulance?",
    ],
  },
  {
    file: "ysg-toolbox-talk-ladder-safety.pdf",
    topic: "Ladders",
    title: "Ladder Safety",
    why: "A ladder looks simple, which is part of the problem. Many serious falls happen from a few feet up. Most come down to setup and habits, and those are within our control.",
    points: [
      ["Inspect first.", "Check rails, rungs, feet, and locks every time. If it is damaged, tag it out and do not use it."],
      ["Right ladder, right job.", "Check the duty rating. It has to carry you plus your tools and materials."],
      ["Set it up solid.", "Firm, level ground. For a straight or extension ladder, set the base one foot out for every four feet of height."],
      ["Reach past the landing.", "Extend the top at least three feet above where you step off, and secure it."],
      ["Three points of contact.", "Face the ladder. Two hands and one foot, or two feet and one hand, always touching."],
      ["Stay centered.", "Keep your belt buckle between the rails. Do not overreach: climb down and move the ladder."],
      ["Know the no-gos.", "Never stand on the top step or top cap. Keep metal ladders away from electrical. Open stepladders fully and lock the spreaders."],
    ],
    ask: [
      "Which ladders are on this site, and who last inspected them?",
      "Is there a better way to do today's task than a ladder, such as a scaffold, lift, or platform?",
      "What do we do with a damaged ladder?",
    ],
  },
  {
    file: "ysg-toolbox-talk-fall-protection-basics.pdf",
    topic: "Falls",
    title: "Fall Protection Basics",
    why: "Falls are consistently the leading cause of death in construction. Nearly all of them are preventable, which is exactly why they are so hard to accept.",
    points: [
      ["Know the height.", "In most construction work, fall protection is required at six feet or more. Some work has different heights, so ask if you are not sure."],
      ["Protect the hazard first.", "Guardrails, hole covers, and safety nets protect everyone without anyone having to remember to clip in. Personal gear comes after."],
      ["Harness, connector, anchor.", "A full-body harness only works with a connector and an anchor that can take the load, generally 5,000 pounds per person unless designed by a qualified person."],
      ["Inspect before every use.", "Look for cuts, fraying, burns, and bent or corroded hardware. Damaged gear comes out of service. So does any gear that has stopped a fall."],
      ["Plan the rescue.", "Know how a worker would be brought down quickly. Hanging in a harness becomes dangerous within minutes."],
      ["Cover and mark holes.", "Secure covers so they cannot shift, and mark them. An uncovered hole is a fall waiting for someone."],
    ],
    ask: [
      "Where on today's task could someone fall six feet or more?",
      "What protection is already in place, and what is missing?",
      "If someone is hanging in a harness right now, what is our rescue plan?",
    ],
  },
  {
    file: "ysg-toolbox-talk-checking-in-on-your-crew.pdf",
    topic: "Mental health",
    title: "Checking In On Your Crew",
    why: "Construction has one of the highest suicide rates of any industry. The crew member who is struggling on Monday is the same person running equipment on Tuesday. Looking out for each other is part of safety.",
    points: [
      ["Notice changes.", "Pulling away, short temper, missing work, taking bigger risks, or talking about feeling hopeless or like a burden."],
      ["Ask directly.", "\"I have noticed you seem off. Are you okay? Are you thinking about suicide?\" Asking does not put the idea in someone's head."],
      ["Listen.", "You do not have to fix it. Take them seriously. Do not rush to reassure, and do not promise to keep a secret that could cost a life."],
      ["Connect them to help.", "Call or text 988, free and confidential, any hour. Veterans can press 1 after dialing 988. If they are in immediate danger, call 911."],
      ["Stay with them.", "Do not leave someone alone if you believe they are in danger."],
      ["Follow up.", "Check in again in a day or two. A second conversation often matters more than the first."],
    ],
    ask: [
      "Does everyone here know that 988 is a number they can call or text?",
      "What is one thing we can do to make it normal to speak up on this crew?",
      "Who would you go to if you were having a bad stretch?",
    ],
  },
];

function header(doc, subtitle) {
  doc.image("public/brand/logo-mark.png", 54, 44, { height: 34 });
  doc.fillColor("#55595c").font("Helvetica-Bold").fontSize(15).text("YATES", 100, 44, { characterSpacing: 1.2 });
  doc.fillColor(NAVY).font("Helvetica-Bold").fontSize(7.5).text("SAFETY GROUP", 100, 61, { characterSpacing: 1.8 });
  doc.fillColor(STEEL).font("Helvetica-Bold").fontSize(8).text(subtitle, 54, 52, { width: 504, align: "right", characterSpacing: 1.4 });
  doc.moveTo(54, 90).lineTo(558, 90).lineWidth(1.5).strokeColor(RED).stroke();
}

function footer(doc) {
  const y = 742;
  // footer sits inside the bottom margin; zero it so pdfkit does not start a new page
  const keep = doc.page.margins.bottom;
  doc.page.margins.bottom = 0;
  doc.moveTo(54, y - 8).lineTo(558, y - 8).lineWidth(0.5).strokeColor(LINE).stroke();
  doc.fillColor(STEEL).font("Helvetica").fontSize(7.5).text(
    "Yates Safety Group  |  yatessafetygroup.com  |  This toolbox talk is general guidance. Follow your site-specific safety plan and applicable OSHA standards.",
    54, y, { width: 504, lineGap: 1 },
  );
  doc.page.margins.bottom = keep;
}

for (const t of talks) {
  const doc = new PDFDocument({ size: "LETTER", margins: { top: 54, bottom: 54, left: 54, right: 54 }, info: { Title: `${t.title} - Toolbox Talk`, Author: "Yates Safety Group" } });
  doc.pipe(createWriteStream(`${OUT}/${t.file}`));

  // PAGE 1: the talk
  header(doc, "TOOLBOX TALK");
  doc.fillColor(RED).font("Helvetica-Bold").fontSize(9).text(t.topic.toUpperCase(), 54, 112, { characterSpacing: 1.6 });
  doc.fillColor(INK).font("Helvetica-Bold").fontSize(30).text(t.title, 54, 128, { width: 504 });
  let y = doc.y + 14;

  doc.fillColor(NAVY).font("Helvetica-Bold").fontSize(9).text("WHY IT MATTERS", 54, y, { characterSpacing: 1.4 });
  doc.fillColor(INK).font("Helvetica").fontSize(12.5).text(t.why, 54, doc.y + 4, { width: 504, lineGap: 2 });
  y = doc.y + 16;

  doc.fillColor(NAVY).font("Helvetica-Bold").fontSize(9).text("KEY POINTS", 54, y, { characterSpacing: 1.4 });
  y = doc.y + 6;
  for (const [lead, body] of t.points) {
    doc.rect(54, y + 4.5, 5, 5).fill(RED);
    doc.fillColor(INK).font("Helvetica-Bold").fontSize(11.5).text(lead + " ", 70, y, { width: 488, continued: true, lineGap: 1.5 });
    doc.font("Helvetica").text(body);
    y = doc.y + 9;
  }
  y += 6;

  doc.fillColor(NAVY).font("Helvetica-Bold").fontSize(9).text("TALK ABOUT IT", 54, y, { characterSpacing: 1.4 });
  y = doc.y + 6;
  t.ask.forEach((q, i) => {
    doc.fillColor(RED).font("Helvetica-Bold").fontSize(11.5).text(String(i + 1), 54, y, { width: 14 });
    doc.fillColor(INK).font("Helvetica").fontSize(11.5).text(q, 70, y, { width: 488, lineGap: 1.5 });
    y = doc.y + 5;
  });
  console.log(`  ${t.file}: page 1 content ends at y=${Math.round(y)} (limit ~725)`);
  footer(doc);

  // PAGE 2: sign-in sheet
  doc.addPage();
  header(doc, "TOOLBOX TALK SIGN-IN");
  doc.fillColor(INK).font("Helvetica-Bold").fontSize(20).text(t.title, 54, 110, { width: 504 });
  const fields = [["Date", 54, 150, 120], ["Site / Project", 190, 150, 200], ["Presented by", 406, 150, 152]];
  for (const [label, x, fy, w] of fields) {
    doc.fillColor(STEEL).font("Helvetica-Bold").fontSize(7.5).text(label.toUpperCase(), x, fy, { characterSpacing: 1.2 });
    doc.moveTo(x, fy + 26).lineTo(x + w, fy + 26).lineWidth(0.8).strokeColor(INK).stroke();
  }
  let ty = 200;
  doc.fillColor(STEEL).font("Helvetica-Bold").fontSize(7.5).text("#", 54, ty, { width: 20 });
  doc.text("PRINTED NAME", 80, ty, { characterSpacing: 1.2 });
  doc.text("COMPANY / TRADE", 290, ty, { characterSpacing: 1.2 });
  doc.text("SIGNATURE", 440, ty, { characterSpacing: 1.2 });
  ty += 14;
  for (let i = 1; i <= 16; i++) {
    doc.fillColor(STEEL).font("Helvetica").fontSize(9).text(String(i), 54, ty + 12, { width: 20 });
    doc.moveTo(54, ty + 30).lineTo(558, ty + 30).lineWidth(0.5).strokeColor(LINE).stroke();
    ty += 30;
  }
  footer(doc);
  doc.end();
  console.log("wrote", t.file);
}
