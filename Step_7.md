# Step 7: Stress-Tested Clean CEO Spoken Script

## Revision Approach

- **Tightened toward the CEO's actual time budget.** Step 6 ran roughly 1,000+ spoken words across three sections; at ~150 wpm that overshoots the 4–5 minute per-presenter budget defined in the BME 575 guide. This revision reduces redundancy and keeps the longest budget allocated to Unmet Need, the CEO section most directly tied to the rubric's problem-clarity emphasis.
- **Removed slide-dependent framing from the spoken text.** Step 6 referenced "what you'd see on screen is a concept rendering"; that line was useful as a guardrail but reads awkwardly when spoken and presupposes a slide we are not building in this step. The bounded posture ("concept-stage," "pre-clinical") is preserved without leaning on a hypothetical visual.
- **Held the timing hook to bounded language.** Kept "measured in seconds, not minutes" and the working-window framing; removed any specific countdown number to protect against the well-known anesthesiology critique that per-attempt windows vary by patient and setting.
- **Kept architecture mention at framing depth only.** Three-part architecture (flexible manipulator, perception layer, closed-loop controller) appears once in the Executive Overview as orientation, with no mechanism detail, no ML performance claims, and no competitor comparison — preserving CTO and Competitive Landscape territory.
- **Sharpened the three Unmet Need pillars and trimmed their connectors.** Each pillar still ends with a one-sentence link to how the system responds, but redundant restatement at the end of the section was condensed.
- **Preserved respectful framing of video laryngoscopy.** VL is described as "a real advance" that "works"; the residual ~5% failure is explicitly attributed to expert hands. This is the most defensible posture against the rubric's Solution & Technical Credibility criterion and against any anesthesiology-experienced judge.
- **Kept the team section short, named, and capability-mapped.** Five workstreams, five named owners; no generic credential language. The section functions as a credibility bridge, not a résumé.

---

## Executive Overview — Clean Spoken Script

Endotracheal intubation isn't a procedure that gives clinicians the luxury of time. After a critically ill patient is induced and paralyzed, the airway has to be secured in a window measured in seconds, not minutes — because the patient cannot breathe spontaneously, and oxygen reserve can fall quickly. In the settings where this matters most — the ICU, the emergency department, prehospital care — that compressed timeline is often the working reality of the procedure, especially in high-acuity settings.

For people who don't do this every day, the procedure itself is straightforward to describe. A clinician places a breathing tube through the vocal cords into the trachea to secure the airway and support ventilation. It's performed roughly 15 million times a year in the United States, across operating rooms, ICUs, emergency departments, and in the field. And the field's biggest recent advance — video laryngoscopy — has given clinicians a clearer, more reliable view of the airway than the older, direct line-of-sight technique. That has genuinely helped. But it's also revealed something important: even with the better view, and even in experienced hands, a meaningful share of first attempts still fail. The remaining bottleneck isn't how reliably the clinician *sees* the airway. It's the physical act of placing the tube.

That gap is what our venture exists to address. We're a concept-stage medtech company developing a clinician-supervised robotic intubation system. The architecture combines three things: a flexible robotic manipulator that helps advance the tube through a curved, variable airway; a vision and perception layer that identifies anatomical landmarks in real time; and a closed-loop controller that adjusts motion based on what's seen. The clinician stays in supervisory control throughout. What the system handles is the fine-grained physical navigation that today depends almost entirely on individual manual skill.

We are pre-clinical, and we are honest about that. Before I explain why this problem is worth solving, let me briefly introduce the team building it.

---

## Team — Clean Spoken Script

I'm Logan Kaising, and I lead the venture's clinical framing, story, and overall execution. Jiayi Cao is our CTO and owns the technical architecture end to end — the manipulator, the perception layer, and the closed-loop control that ties them together. Tyler Mackey leads product development, verification and validation, and human factors across our target settings. Koosha Kamiri owns commercial strategy — who pays, who uses it, and how it gets reimbursed. And Ali Fardoost owns the regulatory pathway and translation plan, including our device classification, software evidence, and path toward clinical translation. Five workstreams, five owners. The structure of the team mirrors the structure of the device.

That brings me to the question that motivated us in the first place: why endotracheal intubation, and why now?

---

## Unmet Need — Clean Spoken Script

The unmet need here isn't one problem. It's three connected ones, and our venture is built around all three.

The first is that **first-pass success — succeeding on the first attempt — is still not reliable enough in the settings where failure costs the most.** In the ICU, severe complications occur in up to roughly 28% of intubations: hypoxemia, hemodynamic collapse, cardiac arrest. In prehospital care, first-pass failure can approach 35%. And the data on multiple attempts is sharper still — three or more attempts carry an adjusted odds ratio of roughly 15.7 for complications. The reason matters, because it isn't just statistical; it's mechanistic. Each failed attempt actively makes the next one harder: bleeding, edema, secretions, falling oxygen, hemodynamic deterioration. A missed first attempt isn't a free retry. It's a compounding clinical event. That's why first-pass success is the endpoint that matters in these settings, and it's the endpoint our system is designed to assist.

The second is that **today's tools have improved the information layer of the procedure without solving the execution layer.** Video laryngoscopy is a real advance, with strong randomized and meta-analytic evidence behind it. Among experienced anesthetists, VL gets first-pass success to roughly 95%, compared with about 90% for direct laryngoscopy. We are not arguing against video laryngoscopy — it works. But notice where that residual 5% sits: it sits in expert hands, with the best available view of the airway. The unmet need this exposes isn't "we need a better camera." It's an execution-layer technology that can translate visual information into controlled tube placement. Closing that loop is exactly what our system is designed to do — the perception layer doesn't just inform the clinician's hand, it informs the controller's motion.

The third is that **intubation remains structurally skill-dependent in a way that more training, on its own, has not closed.** The literature suggests it takes on the order of 150 supervised intubations to reach about 95% proficiency. But emergency physicians, on average, perform only around 10 a year. The clinicians most likely to face the hardest airways — in the field, in the ED, on overnight ICU calls — are also the clinicians least likely to maintain peak manual skill on this specific procedure. Outcomes also depend on patient anatomy, airway pathology, lighting, and clinical conditions — variables no training program controls for. Our system is designed to make tube-placement execution more reproducible under clinician supervision, so the outcome depends less on how many intubations a particular clinician happened to perform last month.

So when we talk about an unmet need, we're talking about three connected ones: first-pass success that isn't reliable enough where it matters most; tools that have improved seeing without fully solving doing; and a procedure structurally tied to a manual skill that's unevenly distributed across exactly the highest-risk settings. A durable improvement has to come at the execution layer, and it has to keep the clinician in supervisory control.

---

## Transition Into the Next Presenter

To explain how today's standard of care actually breaks down step by step, what the proposed future state looks like in practice, and how our architecture closes the loop between perception and actuation, I'll hand it over to our CTO, Jiayi.

---

## Claims Checked / Preserved

- **~15 million U.S. intubations per year** — Dossier §2.1 (Durbin, *Respiratory Care* 2014; *J Acute Med* 2017). Used once in the Executive Overview as orienting scale.
- **Seconds-scale timing / RSI working window** — Dossier §2.3 and Step 3 Item 1.1 (Casey et al., *NEJM*; Merck Manual; Alvarado et al., StatPearls). Phrased as bounded framing, not as a specific countdown.
- **VL improves first-pass success but residual failure persists** — Dossier §3.1–§3.2 (DEVICE trial, Prekker *NEJM* 2023; Cochrane 2024; Carvalho *Anaesthesia* 2024). The 95%/90% comparison retains the "experienced anesthetists" qualifier.
- **Information vs. execution gap as the central thesis** — Dossier §3.2, §11.2; Step 4 narrative spine; Step 5 memory goal #2.
- **ICU severe complications up to ~28%** — Dossier §2.2 (Jaber et al., *Critical Care Medicine* 2006).
- **Prehospital first-pass failure ~35%** — Dossier §2.2, §7.2 (Haggerty et al., *Sci Transl Med* 2025).
- **Multiple-attempt cliff: AOR ~15.7 for ≥3 attempts; mechanism is compounding** — Dossier §2.2, §11.2; Step 3 Item 3.3.
- **Skill dependence: ~150 supervised intubations to reach ~95% proficiency vs. ~10/year for EM physicians** — Dossier §2.3, §11.1; Step 3 Item 3.5.
- **Clinician-supervised closed-loop navigation framing** — Step 2 §3 (Locked Messaging Posture); Dossier §8.3.
- **Concept-stage / pre-clinical posture** — Step 2 §3; Dossier §8.1.
- **Three-component architecture mention (manipulator + perception + closed-loop control)** — Dossier §5.1; Abstract. Used once at framing depth only.
- **Five-role founding-team mapping** — Step 3 Item 2.1; project role assignments.

---

## Items Removed or Softened

- **Specific countdown numbers in the hook** (e.g., "30 seconds," "45–90 seconds"). Replaced with "measured in seconds, not minutes" and "narrow working window" to stay defensible under a pointed clinical question.
- **Slide-dependent framing** ("what you'd see on screen is a concept rendering"). The bounded posture is preserved through "concept-stage" and "we are pre-clinical, and we are honest about that," without depending on a visual that this step does not produce.
- **Mechanism detail on the system** (e.g., distal-tip camera streams, kinematic correction loops, dimensional constraints). Reserved for the CTO section.
- **Named on-stage acknowledgment of UCSB SRIS or REALITI.** Step 2 marked this as a deferred framing decision; the Competitive Landscape section is the appropriate venue.
- **Quantified target performance improvements.** Held at "aims to," "is designed to," "more reproducible," consistent with Step 2 §3 and §6.
- **Generic team-credential language** ("world-class," "industry-leading," "decades of experience"). Replaced with workstream-ownership phrasing.
- **AI/ML inflation** ("AI-powered," "smart system," "AI solves intubation"). Described mechanistically as "a vision and perception layer that identifies anatomical landmarks in real time" feeding "a closed-loop controller."
- **The closing rhetorical line "the math doesn't close"** from the Step 6 self-audit. Replaced with a direct, less editorial sentence about volume mismatch — preserving the point without risking a tone that could read as dismissive of clinicians.
- **Repetition between sections.** The Executive Overview no longer carries the quantitative weight (ICU 28%, prehospital 35%, AOR 15.7, VL 95%/DL 90%, 150-vs-10) — those facts now appear only in Unmet Need, which is where the rubric expects them to land.
- **Long restatement summary at the end of Unmet Need.** Tightened to a single closing sentence so the section ends with momentum into the CTO handoff.
- **Unmet Need length flagged for Step 8 timing review, not aggressive cutting.** Because Unmet Need is the CEO section most directly tied to problem clarity and judge persuasion, any compression should preserve the three-pillar structure and prioritize trimming connectors or repeated phrasing rather than removing core evidence.
