---
title: "Treat-to-Target in IBD (STRIDE-II)"
category: concept
tags: [ibd, crohns, ulcerative-colitis, treat-to-target, stride, endoscopic-healing, calprotectin, crp, pediatric-ibd]
created: 2026-09-09
updated: 2027-01-02
quality_reviewed: 2027-01-02
verified: 2027-01-02
sources: [ioibd-2021-stride-ii, ecco-esgar-2025-ibd-diagnostics-monitoring-part-1]
---

Treat-to-target framework for [[crohns-disease|Crohn's disease (CD)]] and [[ulcerative-colitis|ulcerative colitis (UC)]] from the International Organization for the Study of Inflammatory Bowel Disease (IOIBD) Selecting Therapeutic Targets in Inflammatory Bowel Disease (STRIDE)-II consensus: treat to defined objective targets, re-assess at a defined time, and consider changing treatment when the target is not reached. Written for **clinical practice, not the trial setting**; adapt to the individual patient and local resources.

---

## Contents
- [[#The Target Sequence]]
- [[#Targets and Their Definitions]]
  - [[#Fecal Calprotectin — Which Cutoff]]
  - [[#Endoscopic Healing — How to Assess]]
- [[#Not Formal Targets — Transmural and Histologic Healing]]
- [[#Monitoring Schedule]]
- [[#Time to Target by Drug]]
- [[#What Changed from STRIDE-I]]
- [[#How the Statements Were Rated]]
- [[#Acknowledged Gaps]]
- [[#See Also]]
- [[#Sources]]

---

## The Target Sequence

```mermaid
flowchart TD
    A(["Active inflammatory bowel disease (IBD)"]) -- "Therapy according to risk" --> B["Short-term: symptomatic response"]
    B --> C["Short-term: symptomatic remission +<br/>normalization of C-reactive protein (CRP)"]
    C --> D["Intermediate: decrease in calprotectin<br/>to acceptable range;<br/>normal growth in children"]
    D --> E["Long-term: endoscopic healing,<br/>normalized quality of life (QoL),<br/>absence of disability"]
    E --> F(["Consider, but not formal targets:<br/>CD — transmural healing<br/>UC — histological healing"])
    B -- "Targets not reached" --> A
    C -- "Targets not reached" --> A
    D -- "Targets not reached" --> A
    E -- "Targets not reached" --> A
    class A start
    class B,C,D,E test
    class F stop
```
*Treatment targets in Crohn's disease and ulcerative colitis, short-term to long-term*
*Source: redrawn from Figure 2 of STRIDE-II*
*[[ioibd-2021-stride-ii|IOIBD 2021 STRIDE-II]]*
*IBD = inflammatory bowel disease · CRP = C-reactive protein · QoL = quality of life · CD = Crohn's disease · UC = ulcerative colitis*

- **Figure and voted statements differ on timing:** the figure puts symptomatic remission + CRP in **short-term** and normal growth in **intermediate**; the statements call remission **intermediate** and growth **long-term**. The target table below follows the statements.
- General scheme only: elevated serum or fecal biomarkers may at times suffice to revise treatment; at other times endoscopy is needed to document extent and severity before a major treatment change.

---

## Targets and Their Definitions

*Agreement = mean score of all voters on a 1–10 scale (10 = complete agreement) / % of votes scoring 7–10, with the recommendation (Rec) number from STRIDE-II Table 2 — see [[#How the Statements Were Rated]].*

| Target (timeframe) | [[crohns-disease\|Crohn's disease]] | [[ulcerative-colitis\|Ulcerative colitis]] | Agreement |
|---|---|---|---|
| **Clinical response** — *immediate*; consider changing treatment if not achieved | Decrease of **≥50% in 2-item patient-reported outcome (PRO2)** (abdominal pain and stool frequency); in children decrease in **Pediatric Crohn's Disease Activity Index (PCDAI) ≥12.5 points**, **weighted PCDAI (wPCDAI) ≥17.5 points** | Decrease of **≥50% in PRO2** (rectal bleeding and stool frequency); in children decrease in **Pediatric Ulcerative Colitis Activity Index (PUCAI) ≥20 points** | 9.0 / 94 (Rec 1) · definition 8.3 / 84 (Rec 2) |
| **Clinical remission** — *intermediate (medium-term)*; consider changing treatment if not achieved | PRO2 (**abdominal pain ≤1 and stool frequency ≤3**) or **Harvey-Bradshaw Index (HBI) <5**; in children **PCDAI <10** (or **<7.5** excluding the height item) or **wPCDAI <12.5** | PRO2 (**rectal bleeding = 0 and stool frequency = 0**) or **partial Mayo <3 with no individual subscore >1**; in children **PUCAI <10** | 8.7 / 94 (Rec 3) · definition 8.5 / 81 (Rec 4) |
| **Normalization of CRP and fecal calprotectin** — *intermediate*; consider changing treatment if not achieved | CRP **below the upper limit of normal**; fecal calprotectin (FC) **to 100–250 μg/g** | CRP **below the upper limit of normal**; FC **to 100–250 μg/g** | 8.2 / 80 (Rec 12) |
| **Endoscopic healing** — *long-term*; consider changing treatment if not achieved | **Simple Endoscopic Score for Crohn's Disease (SES-CD) <3 points** *or* **absence of ulcerations** (e.g. SES-CD ulceration subscore = 0) | **Mayo endoscopic subscore (MES) = 0** *or* **Ulcerative Colitis Endoscopic Index of Severity (UCEIS) ≤1** | 8.7 / 87 (Rec 7) · definition 8.5 / 85 (Rec 9) |
| **Restoration of normal growth (children)** — *long-term*; consider changing treatment if not achieved | Applies to both diseases | Applies to both diseases | 9.3 / 98 (Rec 6) |
| **Absence of disability and normalized health-related quality of life** — *long-term*; consider changing treatment if not achieved | Applies to both diseases | Applies to both diseases | 7.7 / 75 (Rec 13) |
| **Clinical response or remission are insufficient as long-term targets** | — | — | 8.3 / 80 (Rec 5) |

- **Time to each target varies by drug and mechanism of action** — see [[#Time to Target by Drug]].
- Two candidate targets were **balloted and rejected**: absence of health-related **fatigue** (47% agreement) and absence of health-related **anxiety and depression** (37%). Fifteen recommendations were drafted; 13 were endorsed.
- Still assess fatigue, depression, anxiety, sexual dysfunction and body image regularly, although none is a formal target.

### Fecal Calprotectin — Which Cutoff

- **The endorsed target is a range (100–250 μg/g), and the number you pick depends on the outcome you want:**
  - **<100 μg/g** — proposed for reflecting **deep healing** (endoscopic *and* transmural) or **histological healing**.
  - **<250 μg/g** — reflects **less stringent outcomes** (e.g. MES of 0 or 1 in UC).

> [!pitfall] 100–250 μg/g is a gray zone in CD
> In CD, given FC's low reliability, values of 100–250 μg/g are a gray zone, and even values **<600 μg/g** can still be associated with minimal inflammation ([[ioibd-2021-stride-ii]]).

- **CD:**
  - FC generally outperforms CRP for endoscopic activity: pooled **sensitivity 82%, specificity 72%, area under the curve (AUC) 0.84**.
  - Elevated FC → **53%–83% probability of relapse over the next 2–3 months**.
  - FC **12 weeks** after starting treatment predicts long-term clinical outcomes.
  - Systematic review and Delphi process supported **150 μg/g to identify endoscopic healing**.
- **UC, post-induction FC:**
  - **≤168 μg/g** → sustained clinical response at 1 year (sensitivity 83%, specificity 74%).
  - **≤121 μg/g** → endoscopic healing (sensitivity 79%, specificity 57%).
  - Two measurements **1 month apart** may best predict flares before symptoms.
- **CRP:** higher specificity, low sensitivity.
  - Normal CRP after starting treatment = minimal obligatory short- to medium-term target, insufficient longer term.
  - In CD, low CRP → lower relapse risk (**AUC 0.70–0.72**); **normalization at 8–14 weeks** predicts remission at 1 year and [[anti-tnf-agents|anti–tumor necrosis factor (TNF)]] success at 2 years.
  - In CD, **CRP >5 mg/dL at week 22** predicts secondary loss of response to anti-TNF.
- **Combining targets beats any single one:**
  - CRP + FC outperformed FC alone for predicting endoscopic healing after 48 weeks of adalimumab (CALM post hoc).
  - Adding CRP to FC raised specificity for mucosal inflammation from **87% to 100%**.
  - No ulcerations *plus* clinical remission (deep remission) → fewer treatment adjustments, hospitalizations and surgeries than endoscopic healing alone (EXTEND post hoc).

### Endoscopic Healing — How to Assess

- **Sigmoidoscopy or [[colonoscopy]].** When not feasible, alternatives **in CD** are **[[capsule-endoscopy|capsule endoscopy]]** or **[[device-assisted-enteroscopy|balloon enteroscopy]]**. *(agreement 8.3 / 86, Rec 8)*
- Score definitions and the full index tables live on [[ibd-endoscopic-scoring]].
- CD: endoscopic healing suits the longer term; in the short term, endoscopic response may suffice.
- CD definitions that prevailed in the systematic review and Delphi group (the voted target remains **SES-CD <3 points** or no ulcerations):
  - **Endoscopic response:** >50% decrease in SES-CD or Crohn's Disease Endoscopic Index of Severity (CDEIS).
  - **Endoscopic remission:** SES-CD ≤2 points, or CDEIS <3 and lack of ulcerations (including aphthous ulcers).
- In UC, endoscopic healing "is commonly defined as **MES ≤1**, but complete endoscopic healing (**MES 0**) is associated with superior disease outcomes."

---

## Not Formal Targets — Transmural and Histologic Healing

Neither is a treatment target in CD or UC. Each is an **adjunct to endoscopic remission representing a deeper level of healing**, in one disease only, with different force:
- **Transmural healing — CD: *should* be used** as an adjunct (agreement 7.5 / 77, Rec 11).
- **Histologic remission — UC: *could* be used** as an adjunct (agreement 7.7 / 80, Rec 10).

| | Why not a formal target |
|---|---|
| **Transmural healing** (assessed by computerized tomography enterography [CTE], magnetic resonance enterography [MRE], or [[intestinal-ultrasound\|bowel ultrasound]]) | Ileocolonoscopy cannot be repeated frequently and may not be feasible in proximal small-bowel disease; in the prospective ImageKids study of 240 children with CD, **mismatch between endoscopic and transmural healing was not uncommon**; currently available treatments have limited ability to achieve transmural healing → cross-sectional imaging is an **adjuvant** assessment |
| **Histologic remission — CD** | No well-validated, reliable, accepted measuring tool; insufficient data to justify intensifying immunosuppression to reach it; treatments are of limited effectiveness — **only 13%** of patients with CD on long-term anti-TNF regimens achieved histologic remission |
| **Histologic remission — UC** | Added benefit over macroscopic healing for long-term remission and cancer prevention has been shown, but it is a **high hurdle**: only **one-third** of patients with UC who had endoscopic healing in the ACT trials had histologic remission, and macroscopic–microscopic concordance held only at the extremes (remission and severe disease), reflecting poor interobserver reliability |

The **ultimate** target may be complete deep healing (clinical remission + complete endoscopic healing + histological healing + transmural healing), but the incremental gain, the therapy-related risks, and the costs are unestablished, and it is **not achievable in most patients with currently available treatments**.

---

## Monitoring Schedule

STRIDE-II sets the targets but no monitoring calendar. A European (non-US) [[ecco-esgar-2025-ibd-diagnostics-monitoring-part-1|guideline, Part 1 (2025)]], from the European Crohn's and Colitis Organisation (ECCO), European Society of Gastrointestinal and Abdominal Radiology (ESGAR), European Society of Pathology (ESP) and International Bowel Ultrasonography Group (IBUS), gives one. It combines patient-reported outcomes (PRO), biomarkers, endoscopy and intestinal ultrasound (IUS) or MRE. EL = evidence level; % = agreement.

```mermaid
flowchart TD
    A(["Baseline assessment"]) -- "UC" --> U["Early response assessment within 12 weeks:<br/>clinic (PRO) + biomarkers (CRP and/or FC)<br/>+ endoscopy + histology, or IUS"]
    A -- "CD" --> C["Early response assessment within 12 weeks:<br/>clinic (PRO) + biomarkers (CRP and/or FC)<br/>+ cross-sectional imaging (MRE or IUS)"]
    C --> E(["Endoscopic evaluation within 12 months"])
    class A start
    class U,C test
    class E act
```
*Monitoring of active IBD after treatment initiation or optimization*
*Source: redrawn from Figure 2 of the ECCO-ESGAR-ESP-IBUS 2025 Part 1 guideline (Recs 8, 11, 12)*
*[[ecco-esgar-2025-ibd-diagnostics-monitoring-part-1|ECCO-ESGAR-ESP-IBUS 2025 Part 1]]*
*IBD = inflammatory bowel disease · UC = ulcerative colitis · CD = Crohn's disease · PRO = patient-reported outcome · CRP = C-reactive protein · FC = fecal calprotectin · IUS = intestinal ultrasound · MRE = magnetic resonance enterography*

- **Within 12 weeks** of starting or optimizing treatment: early response assessment, interpreted against the prior baseline. UC: Rec 8, EL1 (ultrasonographic EL2), 92%. CD: Rec 12, EL1 (imaging EL2), 89%; endoscopic response assessment **within 12 months** (EL1).
- **In remission, every 6–12 months**, assess for subclinical inflammation:

| | UC | CD |
|---|---|---|
| Tools | Clinic (PRO) **and** biomarkers (FC) **and/or** IUS | Clinic (PRO) **and** biomarkers (CRP and/or FC) **and** cross-sectional imaging (IUS or MRE) |
| Endoscopy | Only if findings are discordant, when considering treatment withdrawal, and for dysplasia surveillance | Same as UC |
| Recommendation | Rec 9 (EL3, 94%): suggests monitoring for relapse based on risk stratification; no interval in the statement (6–12 months is from Figure 3) | Rec 14 (EL3, 86%): suggests proactive monitoring every 6–12 months |

*Monitoring of IBD in clinical remission*
*Source: redrawn from Figure 3 of the ECCO-ESGAR-ESP-IBUS 2025 Part 1 guideline (Recs 9, 14)*
*[[ecco-esgar-2025-ibd-diagnostics-monitoring-part-1|ECCO-ESGAR-ESP-IBUS 2025 Part 1]]*
*UC = ulcerative colitis · CD = Crohn's disease · PRO = patient-reported outcome · CRP = C-reactive protein · FC = fecal calprotectin · IUS = intestinal ultrasound · MRE = magnetic resonance enterography*

- **Deeper healing (ECCO Rec 13, 92%):**
  - Transmural remission in CD, independent of endoscopic remission, is associated with better long-term outcomes (EL3).
  - UC with histological activity despite endoscopic remission has a higher relapse risk (EL4).
  - Treatment adjustment and re-evaluation to achieve these goals "might be considered" (EL5).

---

## Time to Target by Drug

Mean **weeks** from treatment start to each goal (Delphi-like process + systematic review), i.e. how long to allow before assessing each target.

- **Not voted on:** cumulative evidence and expert opinion, not practice recommendations.
- Given the paucity of high-quality data, treat the numbers "merely as a rough estimate of experts' opinion."

**Crohn's disease** (n = 39)

| Treatment | Clinical response | Clinical remission | Normalization of CRP/erythrocyte sedimentation rate (ESR) | Decrease of FC | Endoscopic healing |
|---|---|---|---|---|---|
| Oral [[corticosteroids-ibd\|steroids]] / exclusive enteral nutrition (EEN) | 2 | 4 | 5 | 8 | 13 |
| Budesonide | 3 | 6 | 8 | 10 | 15 |
| [[thiopurines\|Thiopurines]] | 11 | 15 | 15 | 17 | 24 |
| [[methotrexate\|Methotrexate]] | 9 | 14 | 14 | 15 | 24 |
| Anti-TNF | 2–4 | 4–6 | 9 | 11 | 17 |
| [[vedolizumab\|Vedolizumab]] | 11 | 17 | 15 | 17 | 24 |
| [[il-23-and-il-12-23-inhibitors\|Ustekinumab]] | 7 | 13 | 11 | 14 | 19 |

**Ulcerative colitis** (n = 36)

| Treatment | Clinical response | Clinical remission | Normalization of CRP/ESR | Decrease of FC | Endoscopic healing |
|---|---|---|---|---|---|
| Oral [[mesalamine-5-asa\|5-aminosalicylic acid (5-ASA)]] | 4 | 8 | 8 | 10 | 13 |
| Oral steroids | 2 | 2 | 5 | 8 | 11 |
| Locally active steroids (beclomethasone dipropionate, budesonide MMX) | 3 | 8 | 8 | 9 | 13 |
| Thiopurines | 11 | 15 | 15 | 15 | 20 |
| Adalimumab | 6 | 11 | 10 | 12 | 14 |
| Infliximab | 5 | 10 | 9 | 11 | 13 |
| Vedolizumab | 9 | 14 | 14 | 15 | 18 |
| [[jak-inhibitors\|Tofacitinib]] | 6 | 11 | 9 | 11 | 14 |

*"Decrease of FC" = below a desired threshold — see [[#Fecal Calprotectin — Which Cutoff]].*

---

## What Changed from STRIDE-I

- **Kept:** clinical remission and endoscopic healing as long-term targets.
- **Added:** clinical response and remission, plus **CRP normalization**, as immediate and short-term targets.
- **Added:** calprotectin reduction to an acceptable range as a **formal intermediate target**.
- **Added:** restored **quality of life** and **absence of disability** as long-term targets.
- **Added:** pediatric targets (PCDAI, wPCDAI, PUCAI) and **normal growth**.
- **Added:** estimated time to target by treatment.
- **Newly recognized:** transmural healing (CD) and histological healing (UC) as **adjunctive measures**, not formal targets.

---

## How the Statements Were Rated

- Basis: systematic review (end of 2013 to **July 2019**; 435 manuscripts included) plus a Delphi-like process; **70 of 89** invited IOIBD members voted.
- **Endorsement:** ≥75% of voters scoring **7–10** (1 = do not agree at all, 10 = agree completely); statements failing after 2 rounds were excluded.
- Published "strength of recommendation" = **mean agreement score** on that scale. No Grading of Recommendations Assessment, Development and Evaluation (GRADE) certainty or strength label is assigned.

---

## Acknowledged Gaps

| Domain | Gap |
|---|---|
| **Patient-reported outcomes** | PRO2 was assembled from existing measures to meet regulatory trial requirements; not psychometrically developed |
| **Health-related quality of life** | Instruments are research tools, too cumbersome for routine practice |
| **Histology and transmural healing** | Unclear whether the benefit justifies the extra treatment needed to reach them |
| **Endoscopic healing** | **Thresholds for endoscopic remission and response remain un-validated** |

---

## See Also

[[crohns-disease]], [[ulcerative-colitis]], [[inflammatory-bowel-disease]], [[ibd-endoscopic-scoring]], [[intestinal-ultrasound]], [[capsule-endoscopy]], [[device-assisted-enteroscopy]], [[anti-tnf-agents]], [[vedolizumab]], [[thiopurines]], [[methotrexate]], [[corticosteroids-ibd]], [[il-23-and-il-12-23-inhibitors]], [[jak-inhibitors]], [[mesalamine-5-asa]], [[nutrition-in-ibd]], [[colonoscopy]]

---

## Sources

1. [[ioibd-2021-stride-ii|STRIDE-II: An Update on the Selecting Therapeutic Targets in Inflammatory Bowel Disease (STRIDE) Initiative of the International Organization for the Study of IBD (IOIBD): Determining Therapeutic Goals for Treat-to-Target strategies in IBD]]
2. [[ecco-esgar-2025-ibd-diagnostics-monitoring-part-1|ECCO-ESGAR-ESP-IBUS Guideline on Diagnostics and Monitoring of Patients with Inflammatory Bowel Disease: Part 1 — Initial Diagnosis, Monitoring of Known IBD, Detection of Complications (2025)]]
