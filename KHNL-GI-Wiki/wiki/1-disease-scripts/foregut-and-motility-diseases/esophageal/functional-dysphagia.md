---
title: "Functional Dysphagia"
category: disease-script
tags: [esophagus, dgbi, dysphagia, flip, functional, rome-v]
created: 2026-11-05
updated: 2026-12-27
sources: [rome-v-2026-functional-esophageal-disorders]
quality_reviewed: 2026-12-27
verified: 2026-12-27
---

## Contents
- [[#Assessment]]
  - [[#Establishing the Diagnosis]]
  - [[#Epidemiology]]
  - [[#Mechanism]]
- [[#Differential Diagnosis]]
- [[#Diagnostics]]
  - [[#FLIP panometry]]
- [[#Therapeutics]]
- [[#See Also]]
- [[#Sources]]

---

## Assessment

### Establishing the Diagnosis

Functional dysphagia is **the sensation of food sticking or passing abnormally through the esophagus in the absence of structural, mucosal, or major motor abnormality** that could explain it. It is an esophageal disorder of gut–brain interaction (E-DGBI) ([[disorders-of-gut-brain-interaction]]) and **the least common of the five**.

**Rome V criteria (A5)** ([[rome-v-2026-functional-esophageal-disorders]]):

> Must include **all** of the following:
> 1. **Sense of solid and/or liquid foods sticking to, lodging in, or passing abnormally through the esophagus**
> 2. **Absence of evidence that esophageal mucosal or structural abnormality is the cause of the symptom** — a normal esophagram with a tablet/marshmallow, or a normal functional lumen imaging probe (FLIP) study, may be supportive
> 3. Absence of evidence that **[[gerd|gastroesophageal reflux disease (GERD)]]** (abnormal endoscopy ≥Los Angeles [LA] grade B esophagitis, or reflux burden by Lyon Consensus 2.0) **or nonreflux esophagitis** is the cause of the symptoms
> 4. **Absence of disorders of esophagogastric junction (EGJ) obstruction and/or disorders of esophageal peristalsis** — [[achalasia]], conclusive [[esophagogastric-junction-outflow-obstruction|EGJ outflow obstruction (EGJOO)]], absent contractility, [[hypercontractile-esophagus|hypercontractile esophagus]], [[distal-esophageal-spasm|distal esophageal spasm]] — **except [[ineffective-esophageal-motility|ineffective esophageal motility (IEM)]]**, per [[chicago-classification-v4|Chicago Classification version 4.0]]. A **normal solid test meal during high-resolution manometry (HRM) may be supportive**.
>
> Criteria fulfilled for the past 3 months, symptom onset ≥6 months before diagnosis, frequency **at least once a week**.

- Reflux-burden cut-offs (criterion 3, Lyon Consensus 2.0): [[ambulatory-reflux-monitoring]]
- Manometric criteria for criterion 4 exclusions: [[chicago-classification-v4]]
- **IEM does not exclude the diagnosis** — not consistently associated with symptom generation or bolus stasis

> [!pearl] This is the one E-DGBI with no antisecretory-therapy requirement
> Functional chest pain, functional heartburn, reflux hypersensitivity and globus all require symptoms to persist despite **8 weeks of optimized antisecretory therapy**. **Functional dysphagia does not** ([[rome-v-2026-functional-esophageal-disorders]]).

### Epidemiology

**A shrinking diagnosis** — true prevalence uncertain.

- Early surveys: **7%–8%** of dysphagia unexplained
- Global Rome IV–based survey (nearly 55,000 people): **3.2%** prevalence (3.5% female, 2.9% male) — likely included **oropharyngeal or structural causes not systematically excluded**
- Large tertiary referral series: **only 2.4% of 694 patients** had persistent dysphagia despite negative testing (FLIP not used)
- True prevalence likely even lower; expected to keep falling as FLIP is used earlier

### Mechanism

Heightened esophageal perception rather than structural abnormality:

- Mild bolus stasis and ineffective swallows occur in **asymptomatic** individuals, and dry solid boluses may need multiple swallows even in health — physiologic vs pathologic transit is hard to define.
- Major motor disorders correlate strongly with impaired bolus transit; **normal motility or IEM may be seen with significant dysphagia and normal objective findings** — on upright high-resolution impedance manometry with 200 mL water, dysphagia was reported by **23%–25%** of those with normal motility or IEM despite no stasis or pressurization.
- In a subset of patients with functional dysphagia, **distensibility is impaired despite normal bolus transit metrics**; nadir impedance during provocative swallows correlates with narrow luminal areas — less esophageal stretch may underlie perceived bolus arrest.
- **Hypervigilance, anxiety and fear of swallowing or choking** contribute to symptom severity regardless of whether organic abnormalities are present; rates of depression and somatization are higher, and acute stress can transiently disrupt esophageal motility.

---

## Differential Diagnosis

*Workup: see [[dysphagia]].*

- **Oropharyngeal dysphagia** — a thorough history must exclude it; videofluoroscopy is the test of choice when suspected
- [[globus|Globus]], xerostomia, odynophagia — symptom mimics
- [[eosinophilic-esophagitis|Eosinophilic esophagitis (EoE)]] — a key exclusion; **biopsies may miss it** if taken on proton pump inhibitor (PPI) therapy or in fibro-stenotic phenotypes; deeper muscular inflammation can also contribute, often with spastic motor patterns or EGJ outflow obstruction
- **Other mucosal disease without visible endoscopic findings** — lichen planus, pemphigus, pemphigoid, [[lymphocytic-esophagitis|lymphocytic esophagitis]]
- [[gerd|GERD]] — may occasionally present solely with dysphagia, or cause a subtle stricture
- Subtle [[esophageal-stricture|strictures]] or obstructive lesions, incl. **[[hiatal-hernia|paraesophageal hernias]]** — may be missed on endoscopy; found on barium study
- [[achalasia]], conclusive [[esophagogastric-junction-outflow-obstruction|EGJOO]], absent contractility, hypercontractile esophagus, distal esophageal spasm — exclusionary major motor disorders
- **Opioid-induced esophageal dysfunction** — see below

> [!pitfall] Ask about opioids every time
> **Opioid use has emerged as a significant factor** contributing to esophageal dysmotility, esophageal outflow obstruction and heightened symptom reporting, and **should be routinely queried** during clinical evaluation ([[rome-v-2026-functional-esophageal-disorders]]).

---

## Diagnostics

Diagnose **only after comprehensive exclusion** of mucosal, structural and major motor abnormalities. Rome V: motor testing with HRM **complemented by FLIP or timed barium esophagogram (TBE)**.

```mermaid
flowchart TD
    A(["Dysphagia (warning sign)"]) --> B["Upper endoscopy with biopsy"]
    B -- "Abnormality" --> C(["Evaluate and treat accordingly"])
    B -- "No abnormality" --> D["Reflux testing (Lyon 2.0) and motility testing<br/>(Chicago 4.0: HRM ± FLIP or TBE)"]
    D -- "Abnormality" --> E(["Evaluate and treat accordingly"])
    D -- "No abnormality" --> F(["Esophageal disorder of gut–brain interaction"])
    class A start
    class B,D test
    class C,E act
    class F stop
```
*Rome V pathway for dysphagia*
*Source: redrawn from the dysphagia arm of Rome V Figure 1*
*[[rome-v-2026-functional-esophageal-disorders|Functional Esophageal Disorders (Rome V, 2026)]]*
*HRM = high-resolution manometry · FLIP = functional lumen imaging probe · TBE = timed barium esophagogram*

| Test | What it contributes |
|---|---|
| [[upper-endoscopy\|Upper endoscopy]] **with mucosal biopsies** | GERD and EoE are the key exclusions — typically ruled out by antisecretory therapy plus endoscopy with biopsy. **Biopsies are essential:** lichen planus, pemphigus, pemphigoid and lymphocytic esophagitis occur without visible endoscopic findings |
| **Barium study with a solid bolus** (tablet, cookie, marshmallow); upright timed esophagram | Subtle strictures, obstructive lesions and paraesophageal hernias missed at endoscopy; EGJ obstruction |
| **Videofluoroscopy** | Test of choice when **oropharyngeal** dysphagia is suspected |
| [[high-resolution-manometry\|HRM]] per Chicago Classification version 4.0 | Excludes major motor disorders (adjunctive evidence now required for EGJ outflow and peristaltic abnormalities). **Provocative maneuvers** (multiple rapid swallows, test meals, rapid drink challenge) detect subtle dysfunction; **complementary, not required** |
| [[ambulatory-reflux-monitoring\|Reflux monitoring off PPI therapy]] | May be needed to rule out GERD |
| [[flip-panometry\|FLIP]] | Mechanical or functional outflow resistance not seen on manometry — see below. **Not mandatory** (not available everywhere) |

*Tests used to exclude organic disease before diagnosing functional dysphagia*
*Source: built from the Clinical Evaluation and Justification for Criteria Change sections of the Rome V functional dysphagia chapter*
*[[rome-v-2026-functional-esophageal-disorders|Functional Esophageal Disorders (Rome V, 2026)]]*
*GERD = gastroesophageal reflux disease · EoE = eosinophilic esophagitis · EGJ = esophagogastric junction · HRM = high-resolution manometry · PPI = proton pump inhibitor · FLIP = functional lumen imaging probe*

### FLIP panometry

Real-time assessment of EGJ opening, wall distensibility, secondary peristalsis and contractile response to distension.

- **Yield when HRM is normal:** abnormal in **17 of 34** symptomatic patients (one study); **up to 32% of 164** (another) — undetected EGJ obstruction or abnormal contractility
- Some Rome IV "functional dysphagia" had **EGJ abnormalities or borderline achalasia-like patterns**
- **Normal FLIP** (adequate EGJ opening, distensibility, peristaltic response) **effectively rules out mechanical causes; supports perceptual origin**
- **Dallas Classification:** **negative endoscopy + normal FLIP metrics** (cut-offs on [[flip-panometry]]) → functional dysphagia likely, **can be diagnosed earlier in the workup**

---

## Therapeutics

Functional dysphagia often follows a **benign, self-limited course**.

- **Mild cases — reassurance and simple strategies suffice:** upright eating, thorough chewing, liquid chasers.
- **A short course of acid suppression** may be helpful, particularly if reflux is suspected. Rome V does not specify a duration.
- **Neuromodulators** — tricyclic antidepressants and others may relieve symptoms in selected patients, **although not definitively proven**. Rome V's trial table includes no functional dysphagia patients: no specific agent or dose.
- **Empiric bougie dilation to 50 to 54 Fr has shown benefit in 68% to 85% of patients** with unexplained food dysphagia, likely by addressing subtle **proximal** esophageal abnormalities missed on routine testing.
  - **Unlike balloon dilation at the EGJ, which has shown limited utility** in this setting.
  - FLIP can **target dilation** to subtle obstruction or wall stiffness (reduced EGJ distensibility, abnormal compliance) — see [[esophageal-dilation]]
- **[[brain-gut-behavioral-therapy|Gastrointestinal cognitive behavioral therapy (GI-CBT)]]** — psychoeducation, diaphragmatic breathing, fear-exposure — may be effective in patients with **maladaptive beliefs, symptom-specific anxiety, or other psychological comorbidity**. Gut-directed hypnotherapy may offer additional benefit by reducing visceral hypersensitivity and hypervigilance.

---

## See Also

[[dysphagia]], [[functional-chest-pain]], [[functional-heartburn]], [[reflux-hypersensitivity]], [[globus]], [[disorders-of-gut-brain-interaction]], [[gerd]], [[upper-endoscopy]], [[high-resolution-manometry]], [[flip-panometry]], [[chicago-classification-v4]], [[esophageal-dilation]], [[achalasia]], [[esophagogastric-junction-outflow-obstruction]], [[ineffective-esophageal-motility]], [[hypercontractile-esophagus]], [[distal-esophageal-spasm]], [[eosinophilic-esophagitis]], [[lymphocytic-esophagitis]], [[esophageal-stricture]], [[hiatal-hernia]], [[ambulatory-reflux-monitoring]], [[brain-gut-behavioral-therapy]]

---

## Sources

1. [[rome-v-2026-functional-esophageal-disorders|Functional Esophageal Disorders (Rome V, 2026)]]
