# Claim Guardrails — CEO Sections 1–3

## 1. Purpose of This Guardrails Sheet

This sheet governs all later drafting for the CEO-owned pitch sections: Executive Overview, Team, and Unmet Need. It converts the dossier's claim-calibration logic into an operational writing control — what to say, what not to say, and how to rephrase risky claims. Any downstream agent writing narrative, slides, or speaker notes should check proposed language against this sheet before committing it. When in doubt, default to the more bounded formulation.

## 2. Locked Messaging Posture

- Venture is **concept-stage and pre-clinical**. No human clinical data exists for this device — or, notably, for any device in this class.
- System is **clinician-supervised closed-loop navigation**, not autonomous intubation.
- Central thesis is the **execution gap**: video laryngoscopy solved the visualization problem; the remaining failure mode is the physical act of tube placement under variable conditions and variable operator skill.
- Differentiation is **architectural** (continuum manipulator + ML landmark detection + closed-loop control), not monopolistic. UCSB SRIS and REALITI exist as published prior/adjacent work and must be acknowledged as such when competition comes up.
- ML capability is **a core architectural element whose performance must be matured through data scale and model refinement**, not a finished capability.
- Benchtop and mannequin feasibility from the broader field are **design-rationale signals**, not product-level performance.
- Tone: confident about direction and reasoning; honest about uncertainty and pre-clinical status.

## 3. Allowed / Preferred Claim Patterns

| Claim Area | Preferred Language | Why It Is Safe / Useful |
|---|---|---|
| Venture maturity | "Concept-stage, with a defined preclinical-to-clinical development path" | Matches actual status; standard for the field |
| Autonomy framing | "Clinician-supervised closed-loop navigation"; "automates the navigation phase under clinician supervision" | Bounded, defensible, matches design intent |
| Clinical benefit | "Aims to improve first-pass success"; "designed to reduce dependence on individual operator skill"; "targets attempt-related complications" | Goal-framed; avoids outcome guarantees |
| AI/ML framing | "ML-based anatomical landmark detection integrated with a kinematic controller" | Specifies mechanism; avoids buzzword inflation |
| Novelty / differentiation | "Distinct architectural combination within an emerging field" | Accurate; survives scrutiny from informed judges |
| Competitor posture | "No FDA-cleared robotic intubation device is currently in commercial use; our architecture is distinct from known prototypes such as UCSB SRIS and REALITI" | Signals diligence; forecloses credibility loss |
| Team credibility | "Combined hardware, software, clinical, and regulatory capabilities mapped to the specific demands of this device" | Step 1–aligned; avoids generic credential-recitation |
| Unmet-need framing | Scale × severity × setting dependence; "information improvement, not execution improvement" | Specific, quantified, mechanism-based |
| Evidence grounding | Anchor claims to DEVICE trial (Prekker, NEJM 2023), Jaber 2006, Haggerty 2025, Cochrane 2024, Carvalho 2024 | Traces to peer-reviewed record in dossier |
| Gap mechanism | "Each failed attempt degrades conditions for the next"; first-pass success is the clinically meaningful endpoint | Mechanistic, not merely statistical |

## 4. Banned / Avoid Claim Patterns

| Claim Area | Avoid This Language | Why It Damages Credibility | Preferred Replacement |
|---|---|---|---|
| Autonomy | "Fully autonomous intubation"; "replaces the clinician"; "no human input needed" | Overclaims scope; misaligns with supervised-autonomy design | "Clinician-supervised closed-loop navigation" |
| Outcome guarantees | "Eliminates human error"; "prevents failed intubation"; "guarantees first-pass success" | Cannot be supported by any evidence; an experienced judge will reject | "Aims to / is designed to reduce dependence on operator skill" |
| Clinical readiness | "Clinically ready"; "validated in patients"; "proven safe and effective" | False — no human data exists in this class | "Concept-stage, pre-clinical, with a defined development path" |
| Novelty | "Revolutionary"; "first-ever"; "never been attempted" | Contradicts REALITI and UCSB SRIS published record | "Distinct architectural combination in an emerging field" |
| Competitive absence | "No robotic intubation solution exists"; "no competitors" | Directly contradicts published record; fatal credibility hit | "No FDA-cleared system in commercial use; distinct architecture from known prototypes" |
| AI/ML inflation | "AI-powered"; "AI solves intubation"; "smart / intelligent system" | Vague, undifferentiated, invites skepticism about technical literacy | "ML-based landmark detection feeding a kinematic controller" |
| Visualization-only framing | "Better view equals better intubation"; "a better camera" | Collapses the thesis; reduces the venture to a VL variant | Execution-gap framing: information vs. execution |
| Feasibility as performance | "Our system achieves X% accuracy in the airway" | Conflates field-level benchtop signals with product performance | "Supports plausibility of the architecture; product performance to be established" |
| Hand-wave quantification | "Millions fail"; "huge problem"; "many patients affected" | Vague numbers signal weak diligence | ~15M/year; up to 28% ICU complications; ~35% prehospital first-pass failure; AOR ~15.7 for ≥3 attempts |
| Sweeping team claims | "World-class team"; "industry leaders"; "decades of experience" | Generic; unsupported; bad pattern for a fictitious startup | Capability-to-task mapping per Step 1 |

## 5. CEO Section-Specific Guardrails

### Executive Overview
- **Emphasize:** the execution-gap thesis; scale × severity × setting dependence of the problem; the architectural answer stated at a single-sentence level; clinician-supervised framing.
- **Do not overstate:** clinical readiness, autonomy, absence of competitors, or quantified outcome improvements.
- **Tone:** Confident, thesis-driven, concise. Frame the opportunity; do not oversell it.

### Team
- **Emphasize:** how the founding team's combined hardware (continuum-manipulator mechanics), software (ML perception, closed-loop control), clinical (airway and critical-care), commercial, and regulatory (Class II, SaMD) capabilities map to the specific demands of building and translating this device.
- **Do not overstate:** individual fame, past exits not directly relevant to airway / surgical robotics / ML, or generic "world-class" descriptors.
- **Tone:** Credible, specific, execution-oriented. Capability-to-task language, not résumé language.

### Unmet Need
- **Emphasize:** quantified scale (~15M intubations/year in the U.S.); severity in high-stakes settings (up to ~28% ICU complication rate; ~35% prehospital first-pass failure); the multiple-attempt cliff (AOR ~15.7 for ≥3 attempts); VL's real but incomplete gains (~95% vs. ~90% first-pass in experienced hands, per the DEVICE trial and 2024 meta-analyses); the structural nature of skill dependence (~150 supervised intubations to reach ~95% proficiency; EM physicians perform ~10/year).
- **Do not overstate:** that VL has "failed" (it has improved outcomes); that the problem is unsolved (it is under-solved in specific settings); or that current tools are globally inadequate (they are inadequate in identifiable, high-risk, low-volume contexts).
- **Tone:** Evidence-led, specific, cited. Every quantified claim should trace to a source in the dossier.

## 6. Deferred Framing Decisions

The following are intentionally left open and must not be locked in CEO drafting at this stage:

- Whether to use the **time-pressure hook** (e.g., a 45–90 second total window or 30-second attempt limit) as an Executive Overview opener. Treat as a candidate framing only; do not build the narrative around it yet.
- Whether and how to name specific launch settings (ICU, ED, prehospital) as primary market-entry targets in the CEO sections — business lead owns the final call.
- Whether to quantify specific target performance improvements on-slide. Default to "aims to" language until a concrete target is set.
- Whether to acknowledge UCSB SRIS and REALITI explicitly on-stage within the CEO sections, or defer named acknowledgment to the competitive-landscape section.
- Team member identities, titles, and credential specifics.

## 7. Bottom-Line Rule for Later Drafting

Before any CEO-section sentence is committed, it must pass three tests. **One — is the claim bounded?** Does it use "aims to," "designed to," "concept-stage," or "clinician-supervised" where it should? **Two — is the claim grounded?** Does it trace to a specific fact in the dossier or to the Step 1 functional brief? **Three — is the claim defensible under a pointed industry-judge question?** If a sentence would collapse under "prove it," rewrite it using the preferred language in Section 3.
