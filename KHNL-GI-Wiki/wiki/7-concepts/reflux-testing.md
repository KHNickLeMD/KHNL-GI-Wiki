---
title: "Reflux Testing"
category: concept
tags: [gerd, reflux, ph-monitoring, impedance, manometry, endoscopy, diagnostics]
created: 2026-05-15
updated: 2026-12-02
sources: [acg-2021-gerd, asge-2024-gerd, acg-2020-esophageal-physiologic-testing, aga-2024-upper-endoscopy-quality, acg-2025-egd-quality, afs-2022-egj-integrity-classification]
quality_reviewed: 2026-12-02
verified: 2026-12-02
---

*Which objective test to order for suspected or refractory [[gerd|gastroesophageal reflux disease (GERD)]], when, and whether on or off acid suppression — plus endoscopic grading of the antireflux barrier.*

- Interpretation thresholds (acid exposure time [AET], reflux-episode counts, baseline impedance, symptom-association cut-offs; Lyon Consensus 2.0) live on [[ambulatory-reflux-monitoring]].

## Contents
- [[#Why Test]]
- [[#Test Selection: Which Test, When]]
  - [[#Key Concepts (ACG 2021, ungraded)]]
  - [[#Off vs On Antisecretory Therapy]]
  - [[#Symptom-Category Routing (ACG 2020)]]
- [[#Reflux Monitoring Modalities]]
- [[#Endoscopic Evaluation of the GEJ]]
  - [[#Erosive Esophagitis: Los Angeles (LA) Grade]]
  - [[#Gastroesophageal Flap Valve: Hill Grade]]
  - [[#EGJ Integrity: AFS Grade (LDF)]]
  - [[#Mucosal Cleanliness]]
- [[#High-Resolution Manometry]]
- [[#Rumination and Supragastric Belching]]
- [[#CYP2C19 Genotyping]]
- [[#See Also]]
- [[#Sources]]

---

## Why Test

- Symptoms and [[proton-pump-inhibitors|proton pump inhibitor (PPI)]] response are **not** diagnostic: empiric PPI trial 78% sensitive / 54% specific for GERD (80% sensitive for [[noncardiac-chest-pain|noncardiac chest pain]]); GERD Questionnaire (GERDQ) ≥9 66% sensitive / 64% specific ([[acg-2020-esophageal-physiologic-testing]]).
- [[upper-endoscopy|Endoscopy]]: high specificity, low sensitivity — only 20–30% of partial PPI responders have mucosal breaks ([[acg-2020-esophageal-physiologic-testing]]).
- **Objective confirmation of GERD is required before any endoscopic or surgical antireflux therapy** ([[acg-2021-gerd]], [[asge-2024-gerd]]).
- Esophagogastroduodenoscopy (EGD) precedes physiologic testing; **no test without a clear question** it will answer ([[acg-2020-esophageal-physiologic-testing]]).

---

## Test Selection: Which Test, When

Graded recommendations, [[acg-2021-gerd]]:

| Clinical situation | What to do | Strength / Quality |
|---|---|---|
| Classic heartburn/regurgitation, no alarm features | **8-week empiric PPI**, once daily before a meal — a treatment trial, not a diagnostic test | Strong / Moderate |
| Symptoms respond to the 8-week trial | Attempt PPI **discontinuation** | Conditional / Low |
| Inadequate response to 8 weeks, or symptoms return when PPI stopped | Diagnostic EGD, ideally **after PPIs stopped 2–4 weeks** | Strong / Low |
| [[dysphagia\|Dysphagia]] or other alarm features (weight loss, gastrointestinal [GI] bleeding); multiple [[barretts-esophagus\|Barrett's]] risk factors | **EGD first** | Strong / Low |
| Chest pain without heartburn, cardiac disease excluded | Objective testing — EGD and/or reflux monitoring | Conditional / Low |
| GERD suspected but unclear, and EGD shows no objective evidence | [[ambulatory-reflux-monitoring\|Reflux monitoring]] **off** therapy | Strong / Low |
| Known **Los Angeles (LA) grade C or D** esophagitis, or **long-segment Barrett's** | **Do not** perform off-therapy reflux monitoring solely to diagnose GERD — already established | Strong / Low |
| Any | **No barium swallow solely** as a diagnostic test for GERD | Conditional / Low |
| Any | **No high-resolution manometry (HRM) solely** as a diagnostic test for GERD (key concept) | — |
| Refractory symptoms, GERD not established by a prior pH study or by EGD showing long-segment Barrett's or LA grade C/D | pH monitoring **off** PPI — wireless capsule, catheter pH, or catheter pH-impedance | Conditional / Low |
| Established GERD, inadequate response to **twice-daily** PPI | **pH-impedance on** PPI | Conditional / Low |

- American College of Gastroenterology (ACG) 2021 GERD diagnosis algorithm (empiric PPI → EGD off PPI → reflux monitoring off therapy), refractory-GERD definition and management ladder: [[gerd]].

### Key Concepts (ACG 2021, ungraded)

- **Refractory GERD, EGD not yet done off PPI** → EGD with esophageal biopsies after stopping PPI, ideally 2–4 weeks — biopsy even if the mucosa looks normal.
- Refractory GERD with **normal EGD and normal reflux monitoring** → esophageal manometry; manometry also before surgical or endoscopic treatment.
- **Negative test → stop the drug.** Normal off-PPI pH study, or normal on-PPI pH-impedance including a negative symptom index (SI) and symptom association probability (SAP) → stop PPIs unless another indication exists.
- **Extraesophageal symptoms** not responding to twice-daily PPI → EGD, ideally off PPI 2–4 weeks; normal → consider reflux monitoring. Erosive esophagitis does **not** prove the extraesophageal symptoms are reflux — pH-impedance may still be needed. Oropharyngeal/pharyngeal pH monitoring not routinely recommended; salivary pepsin not recommended. Workup: [[extraesophageal-reflux]].

### Off vs On Antisecretory Therapy

| | **Off therapy** | **On therapy** |
|---|---|---|
| Who | Unproven GERD, unclear diagnosis, or before antireflux surgery / endoscopic therapy | Proven GERD (erosive esophagitis, Barrett's, or prior positive off-PPI study) with symptoms not responding to PPI |
| PPI handling | **Stop PPI 7 days** before the study | **PPI twice daily** through the study |
| Modality | Wireless capsule (48–96 h), catheter pH, or catheter pH-impedance | Catheter **pH-impedance** — impedance required |
| Why | Documents abnormal acid reflux where it has never been shown | pH alone has very low yield — **<10%** of patients on twice-daily PPI have persistently abnormal acid reflux; impedance adds weakly acidic/nonacid reflux and symptom correlation |

*Both columns: [[acg-2021-gerd]].*

### Symptom-Category Routing (ACG 2020)

```mermaid
flowchart TD
    A(["Esophageal symptoms"]) --> B["Endoscopy: mucosal and mechanical processes"]
    B -- "Reflux suspected, esophageal" --> C(["PPI trial, if not done earlier"])
    B -- "Reflux suspected, extraesophageal" --> D["Reflux monitoring: abnormal reflux burden, reflux-symptom association"]
    C --> D
    D -- "Unproven GERD" --> E["Test OFF PPI: pH impedance, wireless pH or catheter pH"]
    D -- "Proven GERD" --> F["Test ON PPI: pH impedance"]
    E --> G["High-resolution manometry / high-resolution impedance manometry"]
    F --> G
    B -- "Atypical (belching, rumination)" --> G
    G -- "Reflux pathway" --> H["Provocative: multiple rapid swallows for peristaltic reserve; rapid drink challenge for outflow obstruction"]
    G -- "Atypical pathway" --> I["Postprandial monitoring: rumination, supragastric belching"]
    B -- "Obstructive" --> J(["Obstructive arm: see dysphagia"])
    class A start
    class B,D,E,F,G,H,I test
    class C act
    class J stop
```
*Reflux and atypical arms of the esophageal-testing scheme*
*Source: redrawn from ACG 2020 Figure 1 (obstructive arm on [[dysphagia]])*
*[[acg-2020-esophageal-physiologic-testing|ACG 2020 Clinical Use of Esophageal Physiologic Testing]]*
*PPI = proton pump inhibitor · GERD = gastroesophageal reflux disease*

- PPI trial: pragmatic start for typical symptoms **without alarm features**, but never conclusive evidence of GERD.
- ACG 2020 Recommendations 5–11 (monitoring over questionnaires, PPI response or EGD alone; wireless vs catheter; antireflux-surgery predictors) with grades: [[ambulatory-reflux-monitoring]].
- **Extraesophageal reflux:** pH-impedance **off** acid suppression over laryngoscopy (Rec 13, Strong / Low); up-front monitoring off acid suppression over an empiric PPI trial when there are no concurrent typical reflux symptoms (Rec 14, Conditional / Very low). Laryngoscopy vs reflux monitoring: 86% sensitive, **9% specific**.

---

## Reflux Monitoring Modalities

| Modality | What it measures | Duration | Order it when |
|---|---|---|---|
| Catheter pH (transnasal) | AET; symptom correlation | 24 h | Off-PPI testing — listed beside wireless and pH-impedance ([[acg-2021-gerd]]); pH alone misses weakly acidic/nonacid reflux, bolus clearance and proximal extent |
| Wireless pH capsule | AET across consecutive days | 48–96 h | Off-therapy testing; infrequent or day-to-day variable symptoms; catheter not tolerated |
| Catheter pH-impedance | Acid, weakly acidic and nonacid reflux; bolus clearance; proximal extent; baseline impedance; symptom association | 24 h | On-therapy testing (required); belching or rumination suspected; extraesophageal evaluation |

- **No capsule system exists for impedance** — it needs a transnasal catheter ([[acg-2021-gerd]]).
- Most reliable variables on either system: total AET and the composite DeMeester score ([[acg-2021-gerd]]). ACG 2021 does not give the DeMeester components or cut-off.

---

## Endoscopic Evaluation of the GEJ

Careful endoscopic evaluation, reporting and **photo-documentation** of the following — Strong / Very low ([[asge-2024-gerd]]):

| Element | Reporting system | Criteria |
|---|---|---|
| Erosive esophagitis | LA grade A–D | Below |
| [[barretts-esophagus\|Barrett's esophagus]] | Prague C&M | [[barretts-esophagus]] |
| Peptic stricture | If present | — |
| [[hiatal-hernia\|Hiatal hernia]] | Dimensions (axial length, cm) | [[hiatal-hernia]] |
| Gastroesophageal junction (GEJ) integrity | Hill grade or American Foregut Society (AFS) grade, in **forward view and retroflexion** | Below — both |
| GEJ landmarks | Top of gastric folds, Z-line, diaphragmatic impression | — |
| Prior fundoplication | Describe if present | — |

- **Confirmed GERD, hiatal hernia ≤2 cm + Hill I/II, meeting specific criteria** → evaluation for [[transoral-incisionless-fundoplication|transoral incisionless fundoplication (TIF)]]; **>2 cm + Hill III/IV** → evaluation for combined TIF + hiatal hernia repair (cTIF) in a multidisciplinary review ([[asge-2024-gerd]]) — criteria and pathway on [[antireflux-surgery]].

### Erosive Esophagitis: Los Angeles (LA) Grade

| LA grade | Criterion (modified LA, as printed in the figure panels) |
|---|---|
| **A** | ≥1 mucosal breaks, **<5 mm** long, not extending between the tops of 2 folds |
| **B** | ≥1 mucosal breaks, **>5 mm** long, not extending between the tops of 2 folds |
| **C** | ≥1 mucosal breaks **continuous between the tops of 2 folds**, **<75%** of the circumference |
| **D** | ≥1 mucosal breaks continuous between the tops of 2 folds, **≥75%** of the circumference |

*See Figure 2 in [[aga-2024-upper-endoscopy-quality|American Gastroenterological Association (AGA) 2024 Upper Endoscopy Quality]] for example images of grades A–D.*

- Criteria: AGA 2024 Figure 2. [[acg-2025-egd-quality|ACG/American Society for Gastrointestinal Endoscopy (ASGE) 2025]] Figure 2 prints grade A as **≤5 mm** (AGA: <5 mm), so a break of exactly 5 mm is grade A in one figure and unassigned in the other.
- **What the grade means for testing** (ACG/ASGE 2025):
  - **LA B, C or D → GERD diagnosed; no reflux monitoring needed to confirm.**
  - **LA A → not sufficient** for a definitive diagnosis — not reliably distinguished from normal; seen in 5%–7.5% of healthy subjects.
- Older wording: ACG 2021 calls LA B diagnostic only with typical symptoms and PPI response (its Figure 1 still counts LA B as GERD confirmed); ACG 2020 classed LA A **and B** as insufficient. ACG/ASGE 2025 is the newer rule. Lyon 2.0 view: [[ambulatory-reflux-monitoring]].

### Gastroesophageal Flap Valve: Hill Grade

| Hill grade | Criterion (as printed in the figure panels) |
|---|---|
| **1 (I)** | Prominent fold of the cardia along the lesser curve, closely apposed to the endoscope |
| **2 (II)** | Gastroesophageal flap valve (GEFV) present but transiently opens and closes with respiration |
| **3 (III)** | GEFV barely visible; fails to close around the endoscope |
| **4 (IV)** | GEFV absent; GEJ continuously open; hiatal hernia always present |

*See Figure 2 in AGA 2024 for retroflexed example images of Hill grades 1–4.*

- Criteria: AGA 2024 Figure 2; [[asge-2024-gerd]] writes the grades I–IV and does not reproduce the criteria. Decision use: hernia size + Hill grade (above).
- **Limitations** ([[afs-2022-egj-integrity-classification]]): grades the valve only; hernia parameters vague and **not used to separate grades**; no definition of a competent valve; grades I and II both normal; **no endoscopic technique specified**.

### EGJ Integrity: AFS Grade (LDF)

The AFS revision grades the **whole esophagogastric junction (EGJ)**, not the valve alone, on three measured parameters — the **LDF components** ([[afs-2022-egj-integrity-classification]]):

- **L** — hiatal hernia **axial length in cm**, Z-line to diaphragmatic imprint, measured in the **forward** view.
- **D** — **largest hiatal aperture in cm**, in **retroflexion**, by comparison with the scope shaft (**1 conventional scope diameter ≈ 1 cm** — know your scope diameter).
- **F** — flap valve **present (F+)** or **absent (F−)**.

| | **Grade 1**<br/>Intact | **Grade 2**<br/>Partial disruption | **Grade 3**<br/>Moderate disruption | **Grade 4**<br/>Complete disruption |
|---|---|---|---|---|
| **Axial length (L)** | None (0 cm) | None (0 cm) | 0–2 cm | **>2 cm** |
| **Aperture (D)** | Snug to scope, 1 cm | Loose, 1–2 cm | Open, 2–3 cm | Wide open, **>3 cm** |
| **Flap valve (F)** | Present, full lip, **omega shape ~270°** (F+) | **Absent** — thinning, flattening of the lip (F−) | Absent (F−) | Absent (F−) |
| **LDF notation** | **L0, D1, F+** | **L0, D1-2, F−** | **L0-2, D2-3, F−** | **L>2, D>3, F−** |
| **Color code** | Green | Yellow | Orange | Red |

![[egj-integrity-2022-afs-ldf-grades-08.png|700x400]]
*AFS grades 1 (intact, green) to 4 (complete disruption, red), left to right: retroflexed view, schematic of hiatus level and flap valve, and LDF values*
*Source: figure 5 of the AFS 2022 white paper*
*[[afs-2022-egj-integrity-classification|AFS 2022 Endoscopic Classification of EGJ Integrity]]*
*AFS = American Foregut Society · EGJ = esophagogastric junction · LDF = axial length, aperture diameter, flap valve*

**Assigning the grade:**

- **Grade by the *most* disrupted parameter.** Example from the paper: axial length 1.5 cm (grade 3) + 4 cm aperture (grade 4) → **grade 4**.
- **Any axial hernia length → at least grade 3.**

> [!pitfall] A hiatal hernia with a "normal" flap valve is not an AFS grade
> Endoscopists often report a hernia length plus a Hill grade I valve; under AFS any axial length forces at least grade 3 ([[afs-2022-egj-integrity-classification]]). Report one scale, with its measurements.

- **Hill II falls within AFS grade 1.** AFS grade 2 has **no Hill equivalent** — loss of the flap valve before any herniation. AFS 3 resembles Hill III, with measured disruption.
- **Not yet validated** — validation against the presence and severity of GERD is the society's first stated future direction. The ≤2 cm + Hill rule above remains the decision rule.

> [!howto] Grading the EGJ so it is reproducible
> 1. **Insufflate 30–45 s**, or until the **gastric fundus rugal folds flatten**.
> 2. **Retroflex**; pull the tip gently along the **lesser curvature** to provoke sliding herniation and widen the aperture.
> 3. Read **D** off the scope shaft, and watch for **real-time involution of the Z-line** as the sign of herniation.
> 4. **Return to forward view** and measure **L**, Z-line to diaphragmatic indentation.
> 5. **Photo-document the view showing the greatest disruption.**
>
> Without steps 1–2 the EGJ is often **under-graded** ([[afs-2022-egj-integrity-classification]]).

![[egj-integrity-2022-insufflation-sequence-06.png|700x465]]
*EGJ (a) on entry to the stomach, (b) folds and Z-line involuting with further insufflation, (c) large diaphragmatic aperture after full insufflation with provocative maneuvers, (d) large crural separation at laparoscopy*
*Source: figure 3 of the AFS 2022 white paper*
*[[afs-2022-egj-integrity-classification|AFS 2022 Endoscopic Classification of EGJ Integrity]]*
*EGJ = esophagogastric junction*

- **Report nomenclature:** in retroflexion name greater/lesser curvature and anterior/posterior walls; valve has a **lip** and a **body**; valve **length** = diaphragmatic impression to Z-line. Post-surgical valves: [[antireflux-surgery]].

### Mucosal Cleanliness

- Ensure adequate inspection and cleanliness — existing scales: **Barcelona scale**, **Toronto Upper GI Cleaning Score** — so precancerous lesions are detected before definitive management decisions ([[asge-2024-gerd]]).

---

## High-Resolution Manometry

- **Not a diagnostic test for GERD** (above) — it rules out mimics and checks peristalsis.
- **Before antireflux surgery or endoscopic therapy:** [[high-resolution-manometry|HRM]] to exclude [[achalasia]] and absent contractility; in [[ineffective-esophageal-motility|ineffective esophageal motility]], add provocative testing (e.g., multiple rapid swallows) for contractile reserve ([[acg-2021-gerd]]). 3% of patients having HRM before planned fundoplication had achalasia-spectrum disorders ([[acg-2020-esophageal-physiologic-testing]]). Pre-operative framework: [[hrm-antireflux-surgery]].
- **Hiatal hernia detection** (100 patients, surgical reference): HRM 94.3% sensitive / 91.5% specific vs endoscopy 96.2% / 74.5% and barium 69.8% / 97.9% — the tests are complementary ([[acg-2020-esophageal-physiologic-testing]]).
- [[flip-panometry|Functional lumen imaging probe (FLIP)]] complements HRM for esophageal motility disorders with obstructive symptoms and borderline HRM findings (Conditional / Low); it does not replace HRM. In GERD, FLIP use is in its infancy ([[acg-2020-esophageal-physiologic-testing]]).

---

## Rumination and Supragastric Belching

Both mimic refractory GERD and are picked up by reflux testing ([[acg-2020-esophageal-physiologic-testing]]).

| | [[rumination-syndrome\|Rumination syndrome]] | Supragastric belching |
|---|---|---|
| Clinical criteria | Rome IV — diagnosis essentially clinical | Rome IV — bothersome repetitive belching >3 days/week, criteria met for 3 months, onset ≥6 months before |
| Confirm with | High-resolution impedance manometry (HRIM) with postprandial monitoring, if clinically necessary — Rec 15, Conditional / Low | pH-impedance (gold standard) — Rec 16, Conditional / Very low |
| On pH-impedance | Not distinguishable from GERD by standard reflux metrics | Rapid impedance rise from intraesophageal air; almost exclusively upright (37.8 ± 6.1/h vs 0.9 ± 0.5/h supine), suppressed in sleep |

- Repetitive belching **on questioning** (vs pH-impedance as reference): 93.4% sensitive, 75% specific for supragastric belching.
- HRIM criteria and protocol: [[rumination-syndrome]]. Other PPI-refractory mimics: [[functional-heartburn|functional heartburn]], [[reflux-hypersensitivity|reflux hypersensitivity]].

---

## CYP2C19 Genotyping

Not a GERD diagnostic test — it explains a poor PPI response.

- **Suboptimal clinical response to PPI → test CYP2C19 polymorphism and adjust PPI dose and selection** — Conditional / Very low ([[asge-2024-gerd]]).
- Phenotypes: poor, intermediate, normal (wild-type), rapid, ultrarapid.
- Rapid vs poor metabolizers: **odds ratio 1.6** for PPI refractoriness in reflux esophagitis; GERD resolution (reflux esophagitis + nonerosive reflux disease) 52.2% vs 61.3%.
- Which agent to switch to: [[proton-pump-inhibitors]], [[potassium-competitive-acid-blockers]].

---

## See Also

[[gerd]], [[ambulatory-reflux-monitoring]], [[extraesophageal-reflux]], [[laryngopharyngeal-symptoms]], [[noncardiac-chest-pain]], [[dysphagia]], [[upper-endoscopy]], [[high-resolution-manometry]], [[hrm-antireflux-surgery]], [[flip-panometry]], [[chicago-classification-v4]], [[barretts-esophagus]], [[hiatal-hernia]], [[antireflux-surgery]], [[transoral-incisionless-fundoplication]], [[achalasia]], [[ineffective-esophageal-motility]], [[rumination-syndrome]], [[functional-heartburn]], [[reflux-hypersensitivity]], [[disorders-of-gut-brain-interaction]], [[proton-pump-inhibitors]], [[potassium-competitive-acid-blockers]]

---

## Sources

1. [[acg-2021-gerd|ACG 2021 Clinical Guideline: Diagnosis and Management of GERD]]
2. [[asge-2024-gerd|ASGE 2024: Diagnosis and Management of GERD]]
3. [[acg-2020-esophageal-physiologic-testing|ACG 2020: Clinical Use of Esophageal Physiologic Testing]]
4. [[aga-2024-upper-endoscopy-quality|AGA Clinical Practice Update on High-Quality Upper Endoscopy: Expert Review (2024)]]
5. [[acg-2025-egd-quality|ACG/ASGE 2025: Quality Indicators for Upper GI Endoscopy]]
6. [[afs-2022-egj-integrity-classification|The American Foregut Society White Paper on the Endoscopic Classification of Esophagogastric Junction Integrity (2022)]]
