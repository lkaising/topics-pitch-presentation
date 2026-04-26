# Step 8 — CEO Section Architecture and Timing Map

## 1. Purpose of This Step

This document converts the cleaned Step 7 spoken script into a content architecture and timing plan for the CEO-owned portion of the live pitch (Executive Overview, Team, Unmet Need, plus the CTO handoff). Its purpose is to lock how those sections are split into idea units, how time is allocated across them, what each unit must accomplish, and what slide/content-unit shape the downstream slide-planning step should start from.

This is **not** final slide design. It is **not** finished speaker notes. It does not produce slide visuals, layout, or polished narration. Step 8 hands the next agent a defensible map; the next step builds slide-level planning on top of it.

---

## 2. Recommended CEO Segment Timing

**Total target time:** ~4:30–4:50 within the 4–5 minute per-presenter budget defined in the BME 575 guide. Targeting the upper portion of that range is appropriate because the CEO opens the pitch and the rubric concentrates problem-clarity weight in this segment.

**Word budget (≈150 wpm spoken):** ~675–720 words total for the CEO segment. Step 7 currently runs ~800 words, so meaningful but targeted compression is required — primarily on connectors and repeated phrasing, not on core evidence.

**Recommended allocation:**

| CEO Section | Time | Word Budget |
|---|---|---|
| Executive Overview | ~80 sec | ~200 words |
| Team | ~35 sec | ~85 words |
| Unmet Need (3 pillars + synthesis) | ~165 sec | ~410 words |
| CTO handoff | ~10 sec | ~25 words |
| **Total** | **~290 sec (~4:50)** | **~720 words** |

**Why Unmet Need carries the largest share.**
The team-evaluation rubric weights *Unmet Need & Problem Clarity* at 2×, making it tied for the highest-weighted single category, and Step 5 explicitly assigns the heavy persuasive lift to Unmet Need rather than the Executive Overview. The CEO segment must end with the audience's belief in the *problem*, not yet the *device*; mechanism, regulatory case, and commercial logic land later. Allocating roughly 55% of the CEO budget to Unmet Need preserves the three-pillar evidence structure from Steps 6–7 and lets the section function as the rubric expects.

Team must not be allowed to grow. Its job is a credibility bridge, not a résumé. Anything beyond ~45 seconds dilutes the pitch's narrative momentum and steals time from problem clarity.

---

## 3. High-Level Section Architecture Table

| CEO Section | Job in the Pitch | Idea Units | Time | Likely Content Units | Main Audience Takeaway | What Not to Include |
|---|---|---|---|---|---|---|
| Executive Overview | Hook the audience; frame the opportunity around the execution-gap thesis; orient them to a clinician-supervised robotic system | 4 | ~80s | 1 (or 2 if split hook / system) | "Visualization is improving; execution is the remaining gap, and this venture targets it" | Quantitative deep dive, mechanism detail, competitor specifics, regulatory pathway, business model |
| Team | Establish that the founding team's structure mirrors the device's translation requirements | 1 | ~35s | 1 | "Five workstreams, five named owners — the structure of the team matches the structure of the device" | Generic credentials, fame claims, decades-of-experience language, individual résumé bullets |
| Unmet Need | Prove that intubation failure is high-volume, high-stakes, skill-dependent, and only partly closed by current tools | 3 pillars + 1 synthesis | ~165s | 3 (one per pillar) | "First-pass success isn't reliable enough where it matters; tools improved seeing more than doing; the procedure is structurally skill-dependent" | Mechanism of the proposed system, named competitors, market sizing, regulatory class, target performance numbers |
| CTO Handoff | Cleanly transfer to the next presenter for current-state breakdown, future-state workflow, and technical architecture | 1 | ~10s | embedded on Pillar 3 slide | "Now Jiayi will show how the standard of care breaks down today and how this architecture closes the loop" | Anything that pre-empts the CTO's section |

The table makes the division of labor explicit: the CEO frames the *opportunity*, the *team*, and the *problem*; the CTO and downstream presenters carry mechanism, development, market, IP, and regulatory.

---

## 4. Executive Overview Content Map

Executive Overview is split into **4 idea units** delivered across **1 content unit** (or 2 if downstream slide planning prefers to split the problem-frame and the venture-orientation visually). All four idea units must land within ~80 seconds.

### Idea Unit 1 — Time-pressure hook (~15–20s)

- **Purpose:** Open with a visceral, defensible frame for why intubation is hard in practice, not just in theory.
- **Content:** Critically ill, induced, and paralyzed patient; airway must be secured in a window measured in seconds, not minutes; the patient cannot ventilate themselves until the tube is placed; this is the working reality across the ICU, ED, and prehospital care.
- **Do not include:** A specific countdown number ("30 seconds," "45–90 seconds"). Step 2 and Step 7 explicitly bound this language. The hook is *seconds-scale*, not a hard timer.
- **Possible visual cue:** Single high-contrast text frame; minimal imagery; possibly a stylized airway silhouette. Not a stock ER photo.
- **Message anchor:** *"Measured in seconds, not minutes."*

### Idea Unit 2 — What the procedure is and where it matters (~15–20s)

- **Purpose:** Bring a mixed-literacy audience up to speed in one breath; establish scale at orientation depth, not at evidence depth.
- **Content:** Plain-language description (tube through the vocal cords into the trachea to secure the airway and support ventilation); ~15 million procedures/year in the U.S.; performed across OR, ICU, ED, and prehospital settings.
- **Do not include:** ICU 28%, prehospital 35%, AOR ~15.7, VL/DL comparison, or skill-dependence figures. Those belong exclusively to Unmet Need.
- **Possible visual cue:** A compact map of care settings or a single scale figure. No dashboard.
- **Message anchor:** *"~15 million times a year, across the full spectrum of acute care."*

### Idea Unit 3 — The current advance and the residual gap (~20–25s)

- **Purpose:** Credit video laryngoscopy honestly and pivot to the execution-gap thesis. This is the central thesis of the entire pitch.
- **Content:** VL is the field's biggest recent advance — a clearer, more reliable view than direct line-of-sight. It has genuinely helped. But the residual failure mode isn't how reliably the clinician *sees* the airway; it's the physical act of placing the tube.
- **Do not include:** Quantified VL/DL comparison numbers (saved for Pillar 2); claims that VL has "failed" or is inadequate. Per Step 2, VL is treated respectfully.
- **Possible visual cue:** A simple two-column information-vs-execution contrast. No animation.
- **Message anchor:** *"The bottleneck isn't seeing — it's doing."*

### Idea Unit 4 — Venture orientation (~25–30s)

- **Purpose:** Give judges a single mental picture of the device at framing depth and lock the bounded-claim posture.
- **Content:** Concept-stage, pre-clinical, clinician-supervised robotic intubation system. Three components: a flexible robotic manipulator that helps advance the tube through a curved, variable airway; a vision and perception layer that identifies anatomical landmarks in real time; a closed-loop controller that adjusts motion based on what's seen. The clinician stays in supervisory control. State pre-clinical posture explicitly.
- **Do not include:** Mechanism detail, ML architecture, kinematic equations, distal-tip dimensions, sterilization posture, regulatory class, target performance. All belong to later presenters.
- **Possible visual cue:** A simple three-block schematic (manipulator / perception / controller) with a "clinician-in-the-loop" indicator. If a concept rendering exists, label it explicitly as a concept rendering on-slide.
- **Message anchor:** *"Manipulator + perception + closed-loop control, with the clinician in supervisory control."*

**Slide-unit recommendation for Executive Overview:** Default to **1 content unit** that holds all four idea units (with the venture-orientation block as the visual focal point). Allow a **2-unit split** (hook + problem frame on one; venture orientation on a second) only if downstream slide planning judges the single slide overcrowded. The default is 1.

---

## 5. Team Content Map

Team is **1 idea unit, 1 content unit, ~35 seconds, ~85 words.** It must read as a credibility bridge, not a résumé.

- **Purpose:** Show that the team's structure mirrors the device's translation requirements — clinical framing, technical architecture, product/V&V/human factors, commercial strategy, and regulatory pathway. Each role owns one workstream this device must carry to clinical translation.
- **Recommended content density:** Five named owners, each described by their workstream — not by their credentials, prior employer, or experience level. One short clause per owner is sufficient; the closing line ("Five workstreams, five owners — the structure of the team mirrors the structure of the device") is the take-home.

**How to present the five members as workstream owners:**

- Logan Kaising — CEO; clinical framing, venture story, overall execution.
- Jiayi Cao — CTO; technical architecture end-to-end (manipulator, perception, closed-loop control).
- Tyler Mackey — Product / R&D Lead; product development, V&V, human factors across target settings.
- Koosha Kamiri — Business / Strategy Lead; customer, end user, market, pricing, reimbursement.
- Ali Fardoost — Regulatory / Execution Lead; classification, software evidence, development milestones, translation pathway.

**How to avoid generic credential language:**

- Banned per Step 2: "world-class," "industry-leading," "decades of experience," past-exit recitations not directly relevant to airway/surgical robotics/ML.
- Banned by tone: institution name-dropping, headcount inflation, vague mentions of advisors.
- Replace with: workstream → owner → why that workstream is needed for this specific device.

**What should not be included:**

- Resume-style photo bios where the headshot becomes the point of the slide rather than the workstream mapping.
- Long bios, lists of degrees, institution name-dropping, or credential blocks under each person.

**Headshot guidance:** Headshots are appropriate if they humanize the team and support quick recognition. The recommended layout is five clean, consistent columns with each member's headshot, name, role, and one concise workstream phrase underneath. The persuasive work should still come from the workstream labels, not from personal biography.
- Future hiring plans (advisors, scientific board) — not Team's job at the CEO opening.
- Reporting structure or org-chart detail.

**Visual role:** A single slide showing five clean columns. Each column may include a consistent headshot, name, role, and one concise workstream phrase. Plain and balanced. The slide is a beat, not a narrative; the headshots should humanize the team while the workstream labels do the persuasive work.

---

## 6. Unmet Need Content Map

Unmet Need is the longest CEO section (~165 seconds, ~410 words) and the highest-leverage one against the rubric. It is structured as **3 pillars + a closing synthesis**, mapped to **3 content units** (one per pillar). The synthesis lands as the closing beat of Pillar 3's slide rather than as a standalone unit.

### Pillar 1 — First-pass success is still not reliable enough where failure costs the most (~55–60s, ~140 words)

- **Purpose:** Establish that volume × severity × multiple-attempt mechanism makes intubation failure a clinically large, mechanistically compounding problem — and that first-pass success is the right endpoint.
- **Core evidence:**
  - ~15M U.S. intubations/year (re-anchoring scale at evidence depth, not just orientation depth).
  - ICU severe complications up to ~28% (hypoxemia, hemodynamic collapse, cardiac arrest).
  - Prehospital first-pass failure ~35%.
  - ≥3 attempts associated with adjusted odds ratio ~15.7 for complications.
  - The *mechanism* — bleeding, edema, secretions, falling oxygen, hemodynamic deterioration — explains why a missed first attempt is a compounding clinical event, not a free retry.
- **Likely content unit:** One slide with stacked evidence blocks (ICU / prehospital / multiple-attempt cliff). Mechanism phrasing belongs in spoken delivery, not in slide bullets.
- **Audience conclusion:** First-pass success is the clinically meaningful endpoint. Multiple attempts are not benign.
- **Phrase carefully:** Numbers must retain their setting qualifiers (ICU; prehospital; ≥3 attempts). Do not generalize ~28% as a global complication rate. Do not state AOR ~15.7 without referencing "≥3 attempts" or "multiple attempts."
- **System link (one sentence):** "The system is designed to assist controlled, repeatable first-attempt navigation — directly targeting the metric the literature points at as the right one."

### Pillar 2 — Current tools have improved seeing more than doing (~50s, ~125 words)

- **Purpose:** Credit video laryngoscopy properly; show that the residual gap is execution, not visualization. This is the on-stage version of the Executive Overview's central thesis, now with quantitative weight.
- **Core evidence:**
  - VL is a real advance, with strong RCT and meta-analytic support (DEVICE trial, *NEJM* 2023; Cochrane 2024; Carvalho et al., *Anaesthesia* 2024).
  - Among experienced anaesthetists, VL first-pass success ~95% vs. DL ~90%.
  - The residual ~5% sits in expert hands, with the best available view of the airway — meaning the ceiling does not close by maximizing operator expertise alone.
  - The gap exposed is not "we need a better camera" but an execution-layer technology that translates visual information into controlled tube placement.
- **Likely content unit:** One slide built around the VL-vs-DL contrast and a clear "information vs. execution" frame. Avoid bar-chart treatment that visually exaggerates a 5-point gap.
- **Audience conclusion:** The next durable improvement is execution-layer, not visualization-layer.
- **Phrase carefully:** Retain the "experienced anaesthetists" qualifier on the 95%/90% figures both spoken **and** on-slide. Per Step 2, do not say VL has "failed" or is "inadequate" — say it works, and that the residual gap is structural.
- **System link (one sentence):** "Closing the loop is exactly what our system is designed to do — the perception layer informs the controller's motion, not just the clinician's hand."

### Pillar 3 — The procedure remains structurally skill-dependent (~55–60s, ~140 words)

- **Purpose:** Reframe skill dependence from an operator-training issue into a structural property of the procedure that more education cannot fix in the settings that matter most.
- **Core evidence:**
  - ~150 supervised intubations to reach ~95% proficiency.
  - Emergency physicians may perform on the order of ~10 intubations per year.
  - Outcomes also vary with patient anatomy, airway pathology, lighting, and clinical conditions — variables no training program controls for.
  - The clinicians most likely to face the hardest airways (prehospital, ED, overnight ICU) are the same clinicians least likely to maintain peak manual skill on this specific procedure.
- **Likely content unit:** One slide that visualizes the volume mismatch (150 to reach proficiency vs. ~10/year in the field). Do not editorialize the gap with rhetorical flourishes.
- **Audience conclusion:** A durable improvement has to come at the execution layer, and it has to keep the clinician in supervisory control.
- **Phrase carefully:** Per Step 7, the line "the math doesn't close" was removed because of tonal risk; do not reintroduce phrasing that could read as dismissive of clinicians. The point is structural mismatch, not clinician competence.
- **System link + closing synthesis (~15s, ~40 words):** "Our system aims to make tube-placement execution more reproducible under clinician supervision, so the outcome depends less on how many intubations a particular clinician happened to perform last month. The unmet need is three connected ones — first-pass reliability, seeing vs. doing, structural skill dependence — and the durable answer has to be at the execution layer."

The final synthesis sentence is the single closing beat of the entire CEO segment before the handoff. It must land cleanly.

---

## 7. CTO Handoff Map

The handoff is **~10 seconds, one or two sentences, embedded on Pillar 3's slide.** No standalone slide.

**The CEO must not pre-empt the CTO by describing:**

- The current standard-of-care workflow step by step.
- The proposed future-state workflow in operational detail.
- The technical mechanism of the manipulator.
- The ML model architecture, training data, or detection performance.
- Kinematic control logic or visual-servoing detail.
- Product development pathway, V&V plan, or risk strategy.
- Market segmentation or business model.
- Regulatory classification, predicate analysis, or evidence package.
- Named-competitor comparisons (UCSB SRIS, REALITI, IntuBot, etc.).

**The handoff sets up the CTO to explain:**

- How today's standard of care actually breaks down operationally.
- What the proposed future-state workflow looks like in practice.
- How the architecture closes the loop between perception and actuation.

**Two handoff options (pick downstream):**

1. *Tighter:* "To explain how the current standard breaks down step by step, what the future state looks like in practice, and how our architecture closes the loop, I'll hand it to our CTO, Jiayi."
2. *Slightly longer:* "Jiayi will now walk you through where today's workflow falls apart, what we want it to look like instead, and how our architecture closes the loop between perception and actuation."

Either option is roughly 8–12 seconds. Both are bounded and neither pre-claims technical content.

---

## 8. Slide / Content Unit Recommendation Without Final Slide Design

**Recommended count:** **5 content units** for the CEO segment. A 6-unit alternative is acceptable if the downstream slide-planning step decides to split the Executive Overview into a hook unit and a venture-orientation unit.

This is **not** final slide design. No layout, no copy, and no visual treatment is being committed here.

| # | Working Title | Section Served | Main Point | Evidence / Message Used | Spoken Time | Visual Role | Don't Overcrowd |
|---|---|---|---|---|---|---|---|
| 1 | Opening Frame and Venture Orientation | Executive Overview | Intubation is a seconds-scale, high-volume procedure; VL solved seeing but not doing; we are a concept-stage, clinician-supervised robotic system targeting the execution gap | "Seconds, not minutes"; ~15M/year; manipulator + perception + closed-loop control | ~80s | Anchor visual for the venture concept; minimal text; concept-rendering label if used | Avoid putting any quantitative pillar content here; avoid mechanism detail |
| 2 | Team — Five Workstreams, Five Owners | Team | The team's structure mirrors the structure of the device | 5 named owners × workstream | ~35s | Quiet, structured beat; five-column headshot layout is acceptable if consistent | Avoid resume-style bios, credential lists, uneven photo treatment, or letting headshots replace workstream clarity |
| 3 | Pillar 1 — First-Pass Success and Where Failure Costs Most | Unmet Need | Volume × severity × multiple-attempt mechanism makes first-pass success the right endpoint | ICU ~28%; prehospital ~35%; AOR ~15.7 for ≥3 attempts; compounding mechanism | ~60s | Three evidence blocks; setting qualifiers preserved | Avoid VL/DL comparison; avoid skill-dependence numbers |
| 4 | Pillar 2 — Seeing vs. Doing | Unmet Need | VL improved information; the residual gap is execution | DEVICE / Cochrane / Carvalho 2024; VL ~95% vs. DL ~90% in experienced anaesthetists | ~50s | Information-vs-execution contrast; "experienced" qualifier on-slide | Avoid implying VL has failed; avoid mechanism of the proposed system |
| 5 | Pillar 3 — Structural Skill Dependence + Synthesis + CTO Handoff | Unmet Need + handoff | Skill dependence is structural and concentrates risk in the lowest-volume settings; the durable fix must occur at the execution layer | ~150 to ~95% proficiency vs. ~10/year for EM physicians; anatomy/conditions variability; one-line synthesis; one-line handoff | ~75s (60s pillar + 5s synthesis + 10s handoff) | Volume-mismatch visualization; bridge to next presenter | Avoid pre-empting CTO; avoid editorializing the volume gap |

**Alternative 6-unit structure** (only if Unit 1 is judged overcrowded): Split Unit 1 into 1a (Hook + Procedure + VL Gap) and 1b (Venture Orientation). Total CEO time unchanged.

---

## 9. Compression and Preservation Decisions

Step 7 runs ~800 words; the recommended budget is ~720. Compression should target connectors and repetition, not evidence or the three-pillar structure.

| Preserve | Compress | Move Later / Defer | Avoid Entirely |
|---|---|---|---|
| Bounded time-pressure hook ("seconds, not minutes") | Repeated explanation of what intubation is — second mention can be assumed | Named competitor discussion (UCSB SRIS, REALITI) — Competitive Landscape section owns this | Specific countdown numbers (30 sec, 45–90 sec) in spoken delivery |
| Execution-gap thesis (information vs. execution) | "Current tools help but don't fully solve" — appears in EO and reappears in Pillar 2; tighten the Pillar 2 setup | Technical mechanism detail — CTO owns | "Fully autonomous" / "eliminates human error" / "clinically ready" / "revolutionary" |
| Pre-clinical, clinician-supervised framing | Long transitions between Unmet Need pillars — short connectors only | Target Product Profile content — Product/R&D owns | "AI-powered" or "smart system" framing |
| Five-role named team mapping | Redundant restatement at the end of Unmet Need | Regulatory class detail beyond the Team workstream mention — Regulatory lead owns | "No competitors" / "no robotic intubation solution exists" |
| All three Unmet Need pillars | The "Now I'll walk through three things" preamble — can shrink to one line | Market sizing, customer/end-user split, reimbursement strategy — Business lead owns | Generic team credentials ("world-class," "industry-leading," "decades of experience") |
| Core quantitative evidence: 15M/year, ~28%, ~35%, AOR ~15.7, 95%/90%, 150 vs. 10 | Repeated "we are honest about that" / pre-clinical reminders — once is enough | Quantified target performance improvements — none should be claimed | Outcome guarantees ("eliminates," "prevents," "guarantees") |
| Clean CTO handoff | Step 7's longer 3-pillar restatement at section close — collapse to one synthesis sentence | Detailed VL evidence beyond DEVICE / Carvalho 2024 — keep one anchor citation, defer the rest | Editorial framing that could read as dismissive of clinicians ("the math doesn't close") |

**Net effect of compression:** Roughly 80–100 spoken words removed across the segment, distributed across connectors and repeated framing. No evidence point is lost. The three-pillar structure is preserved exactly.

---

## 10. Final Recommended Architecture

**Order:** Executive Overview → Team → Unmet Need (Pillar 1 → Pillar 2 → Pillar 3 + synthesis) → CTO handoff. No reordering.

**Timing:** ~80s + ~35s + ~165s + ~10s = ~290s (~4:50). This sits cleanly inside the 4–5 minute presenter budget while concentrating time where the rubric concentrates weight.

**Number of content units:** **5** is the recommended default; 6 is acceptable only if the Executive Overview is split into a problem-frame unit and a venture-orientation unit. The Team and Unmet Need unit counts (1 + 3) are not negotiable.

**Why this structure is strong for the rubric.**

- *Unmet Need & Problem Clarity (2× weighted):* The three-pillar structure explicitly addresses scale × severity, information-vs-execution, and structural skill dependence with quantified, sourced evidence. The current-to-future-state framing lives at the heart of Pillar 2.
- *Solution & Technical Credibility (1×):* The Executive Overview lands a bounded, mechanism-free description of the system architecture — enough for credibility, not so much that it eats CTO territory or overclaims what the venture can defend.
- *Team & Presentation Cohesion (1×):* The Team section maps capability to workstream, sets up clean handoffs, and avoids the generic credential language that judges read as a tell of underprepared startup pitches.
- *Feasibility & Execution Plan (2×) and Market & Competition (2×):* Both are deliberately *not* loaded into the CEO segment. The structure protects downstream presenters' airtime so those rubric categories can land properly in the sections that own them.

**What the next step should do.**

The Step 9 agent should take this architecture and produce slide-level planning: working titles confirmed, on-slide text drafted within the bounds defined here, visual treatment proposed, and speaker-note structure outlined per content unit. The next step should *not* re-derive the section split, the timing budget, or the three-pillar Unmet Need structure — those are locked here.

Two specific carry-forward constraints for the next step:

1. The "experienced anaesthetists" qualifier on the 95%/90% VL/DL figures must appear on-slide, not only in spoken delivery.
2. Any concept-rendering image used in Executive Overview Idea Unit 4 must be labeled as a concept rendering on the slide itself, not only verbally.
