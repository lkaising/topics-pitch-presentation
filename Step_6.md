# Step 6 — Text-Only CEO Spoken Narrative Drafts

## Purpose of This Draft

This draft defines the division of labor across the three CEO-owned sections. The Executive Overview hooks and orients the audience, the Team section gives a short named credibility bridge, and the Unmet Need section becomes the strongest, most evidence-driven part of the CEO segment, organized around three concrete unmet needs and tied directly to how the proposed system responds to each.

## Drafting Assumptions

- The venture is **concept-stage and pre-clinical**. No human clinical data exists for this device, and none exists for any device in this class.
- The system is framed as **clinician-supervised closed-loop navigation**, not autonomous intubation.
- The central thesis is the **execution gap**: video laryngoscopy meaningfully improved how clinicians see the airway; the residual failure mode is the physical act of tube placement under variable anatomy and skill.
- The CEO frames the opportunity, the team, and the problem. The **CTO owns** the detailed Current Scenario → Future State and the technical architecture deep dive. The Executive Overview includes only enough device description for judges to picture the concept.
- A **concept rendering** of the device may exist as a visual aid. The spoken language is written so it works either with or without an image, but if an image is referenced, it is framed as a "concept rendering," never as a built or validated device.
- **No slide design, layout, or visual planning is produced in this step.** The output is spoken narrative in paragraph form.
- **Timing language is bounded.** The hook avoids any specific countdown number; the source materials support "seconds-scale, not minutes-scale" and the rapid-sequence working window without committing to a debatable hard limit.
- **Quantitative claims live in Unmet Need.** The Executive Overview is freed to function as a hook and an orientation, not a mini-version of the problem section.

---

## 1. Executive Overview Draft

### Working Headline

**Closing the Loop on Airway Management — From Better Visualization to Better Execution**

### Main Point

Endotracheal intubation is a high-stakes, time-compressed airway procedure performed in millions of patients every year, in settings ranging from the operating room to the back of an ambulance. The field's biggest recent advance — video laryngoscopy — has improved how reliably clinicians see the airway, and that has helped. But the remaining failure mode is no longer visualization; it is the physical execution of tube placement under variable anatomy, variable conditions, and variable operator skill. Our venture is a concept-stage medtech company developing a clinician-supervised robotic intubation system designed to address that execution gap.

### Supporting Facts / Context

- Intubation unfolds on a seconds-scale timeline, not a minutes-scale one. After a critically ill patient is induced and paralyzed, a narrow working window opens before laryngoscopy begins.
- Endotracheal intubation places a breathing tube through the vocal cords into the trachea to secure the airway and support ventilation.
- The procedure is performed across the OR, the ICU, the emergency department, and prehospital settings — a wide range of clinical environments.
- The current standard of care is direct laryngoscopy and, increasingly, video laryngoscopy. VL is a real improvement on visualization.
- The proposed system has three components: a **flexible robotic manipulator** that assists with advancing the endotracheal tube; a **vision and perception layer** that identifies airway landmarks in real time; and a **closed-loop controller** that adjusts motion based on visual feedback. The clinician remains in supervisory control.

### Spoken Narrative Draft

Endotracheal intubation isn't a procedure that gives clinicians the luxury of time. After a critically ill patient is induced and paralyzed, the airway has to be secured in a narrow working window — measured in seconds, not minutes — and the patient cannot ventilate themselves until the tube is in place. In the settings that matter most — the ICU, the emergency department, prehospital care — that compressed timeline is the baseline condition of the procedure, not the exception.

For people who don't do this every day, the procedure itself is straightforward to describe. A clinician places a breathing tube through the vocal cords into the trachea to secure the airway and support ventilation. It is performed roughly fifteen million times a year in the United States across operating rooms, ICUs, emergency departments, and in the field. And the field's biggest recent advance has been video laryngoscopy — a tool that gives the clinician a clearer, more reliable view of the airway than the older, direct line-of-sight technique. That has genuinely helped. But it has also revealed something important. Even with the better view, and even with experienced operators, a meaningful share of first attempts still fail. The remaining bottleneck is no longer how reliably the clinician *sees* the airway. It's the physical act of placing the tube.

That gap is what our venture exists to address. We are a concept-stage medtech company developing a clinician-supervised robotic intubation system — and here's how to picture it. The system has three components working together. A flexible robotic manipulator helps advance the endotracheal tube through the airway — flexible, because the airway is curved and variable. A vision and perception layer uses machine learning to identify the key anatomical landmarks — the epiglottis, the glottic opening, the trachea — in real time. And a closed-loop controller adjusts the manipulator's motion based on what the perception layer is seeing. What you'd see on screen is a concept rendering, not a built or validated device — we are pre-clinical and we are honest about that. The clinician stays in the loop the whole time: supervising, intervening, exercising clinical judgment. What the system handles is the fine-grained physical navigation that today depends almost entirely on the operator's individual manual skill.

### Transition to Team

Before I walk you through why this problem is worth solving, let me briefly introduce the team that's building it. Each of us owns one of the workstreams a device like this actually has to carry through to clinical translation.

---

## 2. Team Draft

### Working Headline

**Five Workstreams, Five Owners**

### Main Point

The founding team is structured around the workstreams a hardware-plus-perception-plus-control medical device has to translate from concept to clinic — clinical framing, technical architecture, product development, commercial strategy, and regulatory pathway. Each member owns one. The point is fit, not credentials.

### Supporting Facts / Role Logic

- **Logan Kaising — CEO** — clinical framing, venture story, overall execution.
- **Jiayi Cao — CTO** — technical architecture across hardware (continuum manipulator and frame), perception (ML-based landmark detection), and closed-loop control.
- **Tyler Mackey — Product / R&D Lead** — product development, verification and validation, human factors across the relevant clinical settings.
- **Koosha Kamiri — Business / Strategy Lead** — customer and end-user definition, market segmentation, pricing, reimbursement.
- **Ali Fardoost — Regulatory / Execution Lead** — FDA classification, Class II and software-as-a-medical-device pathway, evidence package, development milestones.

### Spoken Narrative Draft

I'm Logan Kaising, and I lead the venture's clinical framing, external story, and execution. Jiayi Cao is our CTO and owns the technical architecture end to end — the manipulator, the perception layer, and the closed-loop control that ties them together. Tyler Mackey leads product development, verification and validation, and human factors. Koosha Kamiri owns commercial strategy — who pays, who uses it, and how it gets reimbursed. And Ali Fardoost owns the regulatory pathway and translation plan, including our Class II and software-as-a-medical-device strategy. Five workstreams, five owners. The structure of the team mirrors the structure of the device.

### Transition to Unmet Need

Which brings me to the question that motivated us to build this venture in the first place: why endotracheal intubation, and why now? The answer comes down to three specific unmet needs that the current standard of care has not closed.

---

## 3. Unmet Need Draft

### Working Headline

**Three Unmet Needs the Current Standard of Care Has Not Closed**

### Main Point

The unmet need in airway management is not one problem; it is three connected ones. First, first-pass intubation success is still not reliable enough in the high-risk settings where the consequences of failure are largest. Second, today's tools — including video laryngoscopy — have improved the *information* available to the clinician without solving the *execution* of tube placement. Third, the procedure remains structurally dependent on a manual skill that is hard to develop and harder to maintain in the clinicians who need it most. A durable improvement in airway management has to address all three, and our system is designed to address them at the execution layer, under clinician supervision.

### Supporting Facts

- **Volume:** approximately **15 million intubations per year** in the United States (defensible range 13–20 million).
- **ICU severity:** severe complications occur in **up to ~28%** of ICU intubations — including hypoxemia, hemodynamic collapse, and cardiac arrest.
- **Prehospital severity:** first-pass failure approaches **~35%** in prehospital care.
- **Multiple-attempt cliff:** three or more attempts carry an **adjusted odds ratio of ~15.7** for complications. ED data show complications increase significantly when more than one attempt is required (p < 0.0001).
- **Mechanism:** each failed attempt is not a neutral retry — it actively degrades airway conditions for the next (bleeding, edema, secretions, desaturation, hemodynamic deterioration).
- **Video laryngoscopy benefit:** VL improves first-pass success — **~95% (VL) vs. ~90% (DL)** among experienced anaesthetists — but residual failure persists even in expert hands.
- **Skill dependence:** approximately **150 supervised intubations** to reach ~95% proficiency, vs. emergency physicians performing a median of only **~10 intubations per year**.

### Spoken Narrative Draft

There are three unmet needs that motivated this venture, and I want to walk through each one.

The first is that **first-pass success — succeeding on the first attempt — is still not reliable enough in the settings where failure costs the most.** In the ICU, severe complications occur in up to roughly twenty-eight percent of intubations: hypoxemia, hemodynamic collapse, cardiac arrest. In prehospital care, first-pass failure can approach thirty-five percent. And the data on multiple attempts is sharper still. Three or more attempts carry an adjusted odds ratio of roughly fifteen-point-seven for complications. Emergency department studies show complication rates rise significantly the moment more than one attempt is required. And the reason matters: it isn't just statistical, it's mechanistic. Each failed attempt actively makes the next one harder. Bleeding, edema, secretions, falling oxygen, hemodynamic deterioration — every miss degrades the airway you're about to attempt again. So a missed first attempt is not a free retry. It is a compounding clinical event. That's why first-pass success is the clinical endpoint that matters in these settings — and our system is designed to assist with controlled, repeatable first-attempt navigation, directly targeting the metric the literature points at as the right one.

The second unmet need is that **today's tools have improved the information layer of the procedure but not the execution layer.** Video laryngoscopy has been a real advance, with strong randomized and meta-analytic evidence behind it. Among experienced anaesthetists, VL gets first-pass success to roughly ninety-five percent, compared with about ninety percent for direct laryngoscopy. We are not arguing against video laryngoscopy. It works. But notice where that residual five percent sits — it sits in expert hands, with the best available view of the airway. The unmet need this exposes is not "we need a better camera." It's an execution-layer technology that can translate visual information into controlled tube placement. And that is exactly what closing the loop means for our system: the perception layer doesn't just inform the clinician's hand, it directly informs the controller's motion. We aim to convert better information into better execution, rather than asking the operator to bridge that gap manually under time pressure.

The third unmet need is that **intubation remains structurally skill-dependent in a way that more training, on its own, has not closed.** The literature suggests it takes on the order of a hundred and fifty supervised intubations to reach about ninety-five percent proficiency. But emergency physicians, on average, perform only around ten a year. The math doesn't close. The clinicians most likely to face the hardest airways — in the field, in the ED, on overnight ICU calls — are also the clinicians least likely to maintain peak manual skill on the procedure. And outcomes also depend on patient anatomy, airway pathology, lighting, and clinical setting — variables no training program controls for. Our system is designed to make tube-placement execution more reproducible under clinician supervision, so the outcome depends less on how many intubations a particular clinician happened to perform last month.

So when we talk about an unmet need, we're really talking about three connected ones: first-pass success that isn't reliable enough where it matters most, current tools that have improved seeing without fully solving doing, and a procedure that remains structurally tied to a manual skill that's unevenly distributed across the highest-risk settings. The durable improvement has to come at the execution layer, and it has to keep the clinician in supervisory control.

### Transition to CTO / Current Scenario → Proposed Future State

To explain how today's standard of care actually breaks down step by step, what the proposed future state looks like in practice, and how our architecture closes the loop between perception and actuation, I'll hand it over to our CTO, Jiayi.

---

## Self-Audit

- **Separation of Executive Overview and Unmet Need.** The Executive Overview no longer carries quantitative burden. It hooks (time pressure), orients (what the procedure is, where it happens, what the current standard is), states the gap (execution, not visualization), introduces the device at a picture-level, and hands off. The Unmet Need section is now the only place where ICU complication rates, prehospital first-pass failure, the AOR ~15.7 multiple-attempt finding, the VL-vs-DL ~95%/~90% comparison, and the ~150-vs-~10 skill-dependence numbers appear. The two sections share a thesis, not a body of evidence.
- **Bounded timing hook.** The hook says "measured in seconds, not minutes" and references a "narrow working window" after induction and paralysis. No specific countdown number is asserted, which protects against the anesthesiologist-side critique that the relevant per-attempt window in practice is often closer to the ~90-second end of the rapid-sequence range.
- **System description added without stealing the CTO's section.** The Executive Overview now includes a short three-component picture of the device — flexible manipulator, ML perception layer, closed-loop controller, with the clinician in supervisory control — and explicitly frames any visual aid as a concept rendering, not a prototype or validated device. The CTO retains the substantive Current Scenario → Future State narrative, the architectural rationale, and the technical mechanisms; the CEO version is a one-paragraph orientation that lets the audience picture the venture before the team and unmet-need sections land.
- **Team section shortened and humanized.** The section is now five workstream-ownership sentences using each team member's actual name (Logan Kaising, Jiayi Cao, Tyler Mackey, Koosha Kamiri, Ali Fardoost) rather than role labels. It avoids the banned generic phrasing ("world-class team," "industry leaders," "decades of experience") and the awkward "not as a generic medtech team" construction. As written it should run roughly 30–45 seconds spoken — a credibility bridge, not a résumé block.
- **Unmet Need rebuilt into the strongest section.** It is now structured around three explicitly named unmet needs (first-pass reliability in high-risk settings; information vs. execution; structural skill dependence). Each need carries its own concrete evidence and is closed with a one-sentence link to how the proposed system responds to it ("aims to assist," "is designed to," "we aim to convert"). The mechanism behind the multiple-attempt cliff is stated explicitly so the AOR figure lands as causal logic rather than as a standalone statistic.
- **Step 2 claim guardrails.** Concept-stage and pre-clinical posture is stated in the Executive Overview. Autonomy is framed as clinician-supervised throughout. ML is described mechanistically (landmark detection feeding a controller), not as "AI-powered." Outcome language is bounded ("aims to," "is designed to," "targets," "would support"). VL is described as "a real advance" and "it works"; the section explicitly says "we are not arguing against video laryngoscopy." Differentiation is implicit at the architectural level only; named competitor acknowledgment is deferred to the later competitive-landscape section per Step 2.
- **Claims and numbers to check before slide planning.**
  - The "fifteen million" figure now appears in the Executive Overview as orientation context. Confirm this single instance is acceptable up front, or move it to Unmet Need only if the team prefers to keep all numbers in one place.
  - The "experienced anaesthetists" qualifier on the ~95%/~90% VL-vs-DL comparison must be retained on slide and in delivery; the figure does not generalize to unselected operators or settings.
  - The "the math doesn't close" line in Unmet Need 3 is rhetorically sharp. It is intended to land as honest, not dismissive of clinicians; confirm that delivery preserves that tone.
  - The phrase "what you'd see on screen is a concept rendering, not a built or validated device" should be retained whether or not a rendering is ultimately included on the slide. If no concept image is shown, the line can be lightly trimmed to "this is a design concept, not a built or validated device" without losing the bounded posture.
  - Names and any titles attached to the team members should be verified against the final venture roster before this draft is committed to slides.
