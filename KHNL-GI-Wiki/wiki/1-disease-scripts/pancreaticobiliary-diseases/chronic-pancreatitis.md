---
title: "Chronic Pancreatitis"
category: disease-script
tags: [pancreatitis, chronic, pancreas, hpb, exocrine-insufficiency, pain]
created: 2026-05-16
updated: 2026-12-19
sources: [acg-2020-chronic-pancreatitis, acg-2020-sibo, asge-2024-chronic-pancreatitis-endoscopy, apa-2014-chronic-pancreatitis, aga-2022-recurrent-pancreatitis-endoscopy, catalano-2009-rosemont-classification, esge-2026-biliary-strictures]
quality_reviewed: 2026-12-19
verified: 2026-12-19
---

## Contents
- [[#Assessment]]
  - [[#Establishing the Diagnosis]]
    - [[#Diagnostic evidence tiers]]
  - [[#Severity Assessment (M-ANNHEIM)]]
    - [[#Imaging morphology grade (Cambridge)]]
  - [[#Classification — TIGAR-O v2.0]]
- [[#Differential Diagnosis]]
- [[#Diagnostics]]
  - [[#Imaging]]
    - [[#Rosemont classification (EUS)]]
  - [[#Pancreatic function tests]]
  - [[#Genetic testing]]
  - [[#Other labs]]
- [[#Therapeutics]]
  - [[#Lifestyle]]
  - [[#Pain management]]
  - [[#Endoscopic vs surgical therapy]]
  - [[#Exocrine pancreatic insufficiency (EPI)]]
  - [[#Endocrine dysfunction (type 3c DM)]]
  - [[#Surveillance and counseling]]
- [[#See Also]]
- [[#Sources]]

## Assessment

### Establishing the Diagnosis

- Chronic pancreatitis (CP) = **pathologic fibroinflammatory syndrome of the pancreas** with persistent pathologic responses to parenchymal injury or stress in a patient with risk factors (**mechanistic** definition) — allows dx **before** the **irreversible morphologic change** the older **clinicopathologic** definition requires.
- **Cardinal features:** atrophy, fibrosis, ductal distortion/strictures, calcifications · pain (most common symptom) · [[exocrine-pancreatic-insufficiency|exocrine pancreatic insufficiency (EPI)]] · endocrine dysfunction (type 3c diabetes mellitus [DM]) · dysplasia (↑ ductal adenocarcinoma risk).

**Diagnostic algorithm (American College of Gastroenterology [ACG] 2020 — clinicopathologic model):** symptom-first; it does not stratify by etiology or clinical risk factors.

```mermaid
flowchart TD
    A(["Suspicion of chronic pancreatitis:<br/>genetic polymorphisms suggestive of CP,<br/>clinical symptoms (classic abdominal pain,<br/>exocrine insufficiency, endocrine insufficiency),<br/>or pancreatic function testing suggestive of EPI"]) --> B["Cross-sectional imaging<br/>(computed tomography [CT] scan<br/>or magnetic resonance imaging [MRI])"]
    B -- "Positive" --> P(["Consistent with<br/>chronic pancreatitis"])
    B -- "Negative: not consistent with CP" --> C["Endoscopic ultrasound (EUS)"]
    I(["Incidental findings on cross-sectional<br/>imaging suggestive of chronic pancreatitis"]) --> C
    C -- "Positive" --> P
    C -- "Negative: not consistent with CP" --> D["Secretin-enhanced magnetic resonance<br/>cholangiopancreatography (sMRCP)"]
    D -- "Positive" --> P
    D -- "Negative: not consistent with CP" --> G["Perform genetic testing<br/>for chronic pancreatitis"]
    G -- "Positive" --> H["Pancreatic histology"]
    G -- "Negative" --> N(["Not consistent with chronic pancreatitis<br/>Consider alternative diagnosis"])
    H -- "Positive" --> P
    H -- "Negative" --> N
    class A,I start
    class B,C,D,G,H test
    class P,N stop
```
*Diagnosing chronic pancreatitis by the clinicopathologic model*
*Source: redrawn from the ACG 2020 chronic pancreatitis diagnostic algorithm*
*[[acg-2020-chronic-pancreatitis|ACG 2020 Chronic Pancreatitis Guideline]]*
*CP = chronic pancreatitis · EPI = exocrine pancreatic insufficiency · CT = computed tomography · MRI = magnetic resonance imaging · EUS = endoscopic ultrasound · sMRCP = secretin-enhanced magnetic resonance cholangiopancreatography*

- Grades: CT/MRI first, EUS only if still in doubt (Rec 1, strong/low) · sMRCP if suspicion stays high (Rec 2, conditional/low) · histology when clinical and functional evidence is strong but imaging inconclusive (Rec 3, conditional/very low) ([[acg-2020-chronic-pancreatitis]]).

**Mechanistic algorithm:** concordant clinical features **plus** risk **plus** biomarkers, worked up in escalating levels a → c.

| Level | Clinical features | Risk (TIGAR-O) | Biomarkers: imaging | Biomarkers: serum and other |
|---|---|---|---|---|
| **a** | Pancreatitis-like pain · maldigestion · weight loss · glucose intolerance · older age | Alcohol/smoking · hypertriglyceridemia · other metabolic/drugs · [[acute-pancreatitis\|acute pancreatitis (AP)]] / recurrent acute pancreatitis (RAP) · obstruction (benign anatomic change, tumor) | CT scan · [[endoscopic-ultrasound\|EUS]] (± fine-needle aspiration [FNA]) | High amylase/lipase · high triglycerides · high immunoglobulin G4 (IgG4) · high glucose · low vitamins (A, D, K, B12) · tumor markers |
| **b** | Family history · early age of onset · cystic fibrosis (CF) organ involvement · syndromic features | Genetic testing (genetic counseling: risk-based) · other toxic/metabolic risks | sMRCP | Sweat chloride · exocrine function test |
| **c** | [[inflammatory-bowel-disease\|Inflammatory bowel disease (IBD)]] or evidence of IgG4 disease · clinical response to Rx? (pain management with antioxidants, improved digestion with pancreatic enzyme replacement therapy [PERT], steroid trial for autoimmune pancreatitis [AIP] type 2) | Known causes ruled out/unlikely: expand differential diagnosis · initiate low-risk therapy (lifestyle, antioxidants) · consider referral | — | Histology |

*Mechanistic approach to suspected chronic pancreatitis*
*Source: redrawn as a table from the ACG 2020 conceptual diagnostic algorithm (Figure 2, mechanistic definition)*
*[[acg-2020-chronic-pancreatitis|ACG 2020 Chronic Pancreatitis Guideline]]*
*TIGAR-O = toxic-metabolic, idiopathic, genetic, autoimmune, recurrent and severe acute pancreatitis, obstructive · AP = acute pancreatitis · RAP = recurrent acute pancreatitis · CT = computed tomography · EUS = endoscopic ultrasound · FNA = fine-needle aspiration · IgG4 = immunoglobulin G4 · CF = cystic fibrosis · sMRCP = secretin-enhanced magnetic resonance cholangiopancreatography · IBD = inflammatory bowel disease · Rx = therapy · PERT = pancreatic enzyme replacement therapy · AIP = autoimmune pancreatitis*

#### Diagnostic evidence tiers

Apply only when history/exam is suspicious for CP — pain, prior AP, PERT-responsive steatorrhea, heavy alcohol/smoking, genetic or family risk. Imaging grades: [[#Imaging morphology grade (Cambridge)]].

| Tier | Criteria |
|---|---|
| **Definitive** | **Any one of:** moderate/marked imaging morphology (ductal **and** parenchymal abnormalities) · pancreatic calcifications · histologic confirmation |
| **Probable** | (**Mild** imaging morphology **or** recurrent pseudocyst/pancreatitis) **plus** abnormal pancreatic physiology (secretin test, diabetes, steatorrhea) |
| **Insufficient** | **Equivocal** imaging morphology, **or** abdominal pain with any of: no history of pancreatitis (lipase <3× upper limit of normal [ULN]), normal imaging, family history of pancreatitis, prior [[ercp\|endoscopic retrograde cholangiopancreatography (ERCP)]] with pancreatic duct (PD) stenting, presence of TIGAR-O risk factors (smoking, alcohol) |

- **Equivocal/mild with insufficient evidence → do not label CP**; in most cases, **longitudinal follow-up with serial imaging and physiologic testing** until definitive evidence is apparent ([[apa-2014-chronic-pancreatitis]]).

### Severity Assessment (M-ANNHEIM)

Points summed across 7 domains (ACG 2020 Table 6):

| Domain | Finding → points |
|---|---|
| Pain | none without therapy **0** · RAP, pain-free between attacks **1** · no pain with therapy **2** · intermittent **3** · continuous **4** |
| Pain control | no medication **0** · nonopioid or mild opioid (World Health Organization [WHO] step 1–2) **1** · potent opioid (WHO step 3) or endoscopic intervention **2** |
| Surgical intervention | pancreatic surgery for any reason **4** |
| Exocrine insufficiency | absent **0** · mild/moderate/unproven, not needing enzymes **1** · proven by function tests, or steatorrhea >7 g fat/24 h normalized/markedly reduced by enzymes **2** |
| Endocrine insufficiency | no DM **0** · DM **4** |
| Imaging morphology (Cambridge) | normal **0** · equivocal **1** · mild **2** · moderate **3** · marked **4** |
| Severe organ complications | absent **0** · possibly reversible **2** · irreversible **4** |

**Severity bands:** A Minor 0–5 · B Increased 6–10 · C Advanced 11–15 · D Marked 16–20 · E Exacerbated >20.

#### Imaging morphology grade (Cambridge)

**Pancreas Morphology Imaging Grade (I–IV)** — scores the M-ANNHEIM imaging row and the evidence tiers (American Pancreatic Association [APA] 2014, Table 6; [[apa-2014-chronic-pancreatitis]]).

| Modality | Equivocal (I) | Mild (II) | Moderate (III) | Marked (IV) |
|---|---|---|---|---|
| **CT / MRI** — transabdominal ultrasound (US) graded the same as CT | **1** of: main duct enlarged **2–4 mm**; slight gland enlargement; heterogeneous parenchyma; small cavities **<10 mm**; irregular ducts; focal pancreatitis; increased echogenicity of main-duct wall; irregular head/body contour | **≥2** of the same list | Cannot be distinguished from mild | Moderate changes **plus ≥1** of: large cavities **>10 mm**, gland enlargement, intraductal filling defects/calculi, duct obstruction, stricture, or gross irregularity |
| **EUS** (conventional 0–9 criteria) | 0–2 features | 3–4 features | ≥5 features | — |
| **MRCP / ERCP** | **<3** abnormal side-branch changes | **≥3** abnormal side-branch changes | Abnormal main duct **+ >3** abnormal side branches | Moderate changes **plus 1** of: obstruction, filling defects, severe irregularity/dilation of the main duct |

**Abnormal duct on pancreatography** ([[apa-2014-chronic-pancreatitis]], Cambridge criteria):

- **Normal** main duct averages **3.6 / 2.7 / 1.6 mm** (head / body / tail; upper limit reported up to **6.5 / 5 / 3 mm**). Dilation **general** (>⅔ of duct) or **local** (<⅔); **severe = >1 cm**.
- Abnormal side branches: fewer, shorter, dilated or narrowed (no cut-off defined).

> [!pitfall] Never diagnose CP off the pancreatogram alone
> **81%** of a post-mortem series **without** CP had "abnormal" pancreatograms; age-related change confounds. Pair ductal findings with parenchymal change, calcification, or abnormal physiology. ([[apa-2014-chronic-pancreatitis]])

### Classification — TIGAR-O v2.0

**T**oxic-metabolic · **I**diopathic · **G**enetic · **A**utoimmune · **R**ecurrent AP · **O**bstructive (ACG 2020 Table 5)

- **Toxic-metabolic:** alcohol (3–4 drinks/d; ≥5 drinks/d), smoking (pack-years), hypercalcemia (ionized calcium [iCa] **>12.0 mg/dL** or 3 mmol/L), hypertriglyceridemia (fasting **>300 mg/dL** / nonfasting **>500 mg/dL**), medications
- **Idiopathic:** early-onset (**<35 yr**) vs late-onset (**>35 yr**)
- **Genetic:** PRSS1 ([[hereditary-pancreatitis|hereditary pancreatitis]]; autosomal dominant [AD] in the TIGAR-O checklist, "complex, low penetrance" in ACG Table 7), SPINK1 (autosomal recessive [AR]; homozygotes more severe), CFTR (cystic fibrosis or CFTR-related disorder [CFTR-RD]), CTRC, CASR, CLDN2 (alcohol accelerator), CPA1, CEL (maturity-onset diabetes of the young type 8 [MODY-8])
- **Autoimmune:** AIP type 1 (IgG4-related) / type 2 (IBD-associated)
- **Recurrent (RAP) and severe (SAP) acute pancreatitis:** biliary, post-ERCP, traumatic, undetermined
- **Obstructive:** [[pancreas-divisum|pancreas divisum]], ampullary stenosis, main-duct stones, calcifications, strictures, mass

*Full gene table (inheritance, mechanism, phenotype): [[hereditary-pancreatitis]].*

---

## Differential Diagnosis

*Workup of the recurrent acute episodes that precede CP: see [[recurrent-acute-pancreatitis]].*

- AP / RAP — precursors: ~60% of CP evolves from them; ~10% of AP and ~30% of RAP progress to CP
- **[[pancreatic-cancer|Pancreatic adenocarcinoma]]** — desmoplasia or upstream obstructive inflammation mimics CP; new-onset DM with weight loss may signal it. **All patients with suspected CP → dedicated pancreatic-protocol CT or MRI/MRCP to rule out pancreas carcinoma** ([[apa-2014-chronic-pancreatitis]])
- **[[autoimmune-pancreatitis|Autoimmune pancreatitis]]** — type 1 (IgG4-related) vs type 2
- **Intraductal papillary mucinous neoplasm (IPMN)**, acinar cell cystadenoma — see [[pancreatic-cysts]]
- Inflammation/fibrosis from long-standing DM · renal disease · immune-altering drugs (e.g., cyclosporine) · age-related atrophy/fibrosis ([[acg-2020-chronic-pancreatitis]])

---

## Diagnostics

### Imaging

| Modality | Sensitivity (95% confidence interval [CI]) | Specificity (95% CI) |
|---|---|---|
| [[endoscopic-ultrasound\|EUS]] | **81%** (70–89) | 90% (82–95) |
| MRI | 78% (69–85) | **96%** (90–98) |
| CT | 75% (66–83) | 91% (81–96) |
| ERCP | not reported | 94% (87–98) |
| Transabdominal US | not reported | **98%** (89–100) |

*Meta-analysis, suspected CP. **Sensitivities did not differ significantly**; cost, availability, invasiveness and objectivity make CT/MRI first-line ([[acg-2020-chronic-pancreatitis]]).*

- **US / CT:** best for **late** findings; **intraductal calcifications = most specific, reliable sign**; CT also shows complications and mimics ([[apa-2014-chronic-pancreatitis]]).
- **MRI / [[mri-mrcp|MRCP]]:** more sensitive than US/CT ([[apa-2014-chronic-pancreatitis]]); sMRCP shows subtle ductal change (dilated branches, ectatic duct) but never diagnoses CP alone ([[acg-2020-chronic-pancreatitis]]).
- **EUS:** also for suspected minimal-change disease; no EUS scoring system has the evidence to diagnose CP alone ([[acg-2020-chronic-pancreatitis]]). Graded by conventional criteria and **Rosemont** below.
- **Histology:** gold standard (clinicopathologic model), but sampling error, patchy disease and subjectivity — sensitivity often no better than chance.

#### Rosemont classification (EUS)

Features scored **Major A**, **Major B** or **minor**; combinations give four categories. *Feature definitions, size cut-offs, and the conventional 9-feature list with its duct diameters: [[endoscopic-ultrasound]].*

| Category | Qualifying combinations |
|---|---|
| **Consistent with CP** | **2 Major A** · **or** 1 Major A **+** Major B · **or** 1 Major A **+ ≥3 minor** |
| **Suggestive of CP** † | 1 Major A **+ <3 minor** · **or** Major B **+ ≥3 minor** · **or** **≥5 minor (any)** |
| **Indeterminate for CP** † | **3–4 minor, no major** · **or** **Major B alone** or with **<3 minor** |
| **Normal** | **≤2 minor ‡, no major features** |

- † **Not diagnoses — both need confirmation** by another study (ERCP, CT, MRI, pancreatic function testing). "Consistent with CP" counts only in a compatible clinical picture.
- ‡ ⚠ **"Normal" excludes cysts, dilated main pancreatic duct (MPD) and side branches, hyperechoic non-shadowing foci, and major features** — any one of these and the exam is **not normal**, even with ≤2 minor features.
- Expert opinion only; EUS features also arise with aging, normal variants and asymptomatic fibrosis, and interobserver agreement is poor. APA: **err toward stricter criteria** to avoid over-diagnosis and risky therapy ([[apa-2014-chronic-pancreatitis]], [[catalano-2009-rosemont-classification]]).

### Pancreatic function tests

Diagnose EPI; only complementary for diagnosing CP — EPI alone does not establish CP (Key Concept 1, [[acg-2020-chronic-pancreatitis]]).

| Test | Type | Notes |
|---|---|---|
| Cholecystokinin (CCK) stimulation | Hormonal (acinar) | Detects subtle EPI; cumbersome (Dreiling tube) |
| Secretin stimulation (endoscopic pancreatic function test, ePFT) | Hormonal (ductal) | Measures bicarbonate; not widely available |
| Fecal elastase-1 | Nonhormonal | Universally available. **<200 µg/g = high false-positive rate; <100 µg/g ↑ specificity, ↓ sensitivity** ([[acg-2020-chronic-pancreatitis]]); less specific with watery stool or small-bowel disease ([[apa-2014-chronic-pancreatitis]]) |
| ¹³C-mixed triglyceride breath test | Nonhormonal | Sensitivity ~90%; 4–6 hr; limited availability |
| Serum trypsinogen/trypsin | Nonhormonal | Easy; nonspecific — rises with pancreatic pain |

### Genetic testing

- **Recommended** with clinical evidence of a pancreatitis-associated disorder or possible CP of unclear etiology, especially younger patients (Rec 4, strong/low). Triggers: family history of pancreatic disease, disease persisting after therapy (e.g., RAP after clearing the biliary system), or age **<35 yr** ([[acg-2020-chronic-pancreatitis]]).
- Idiopathic CP, minimum panel: **PRSS1, SPINK1, CFTR, CTRC**. Genetic counselor in most cases, unless experienced nongeneticists order and interpret.

### Other labs

- Glucose — type 3c DM
- Fat-soluble vitamins, B12, zinc, magnesium — deficiency possible even without proven EPI
- IgG4 — AIP type 1

---

## Therapeutics

### Lifestyle

- **Alcohol cessation** (Rec 5, strong/very low) — may improve pain (case series); counseling after an alcoholic AP attack limited further hospitalizations and pain attacks (1 randomized controlled trial [RCT]) ([[acg-2020-chronic-pancreatitis]]).
- **Smoking cessation** (Rec 6, strong/very low) — case series: less calcification progression when stopped at diagnosis.
- **Still drinking → elective interventions (e.g., celiac plexus) only with caution**; urgent/emergent procedures for complications go ahead (Key Concept 6).

### Pain management

*All rows [[acg-2020-chronic-pancreatitis|ACG 2020]] unless marked [[asge-2024-chronic-pancreatitis-endoscopy|American Society for Gastrointestinal Endoscopy (ASGE) 2024]].*

| Option | When | Rec / grade |
|---|---|---|
| **Antioxidants** | Painful CP; benefit likely limited, mainly early disease. Optimal agent/dose unclear (positive RCT, daily: selenium 600 µg, ascorbic acid 0.54 g, β-carotene 9,000 IU, α-tocopherol 270 IU, methionine 2 g; no benefit in an alcohol-related CP RCT) | Rec 8, conditional/moderate |
| **[[celiac-plexus-block\|Celiac plexus block]]** | Selected patients (below) | Rec 10, conditional/very low · ASGE Rec 2: **EUS-guided over percutaneous** (conditional/low) |
| **Endoscopic or surgical decompression** (Puestow, Frey, Beger) | Painful CP with obstructed main duct → [[#Endoscopic vs surgical therapy]] | Rec 7, strong/moderate · ASGE Rec 1 |
| **Opiates** | Only when all other reasonable options are exhausted | Key Concept 7 |
| **Total pancreatectomy with islet autotransplantation (TPIAT)** | Highly selected refractory pain, all other measures failed; expert center, multidisciplinary evaluation | Key Concept 8 |
| Spinal cord stimulation, transmagnetic brain stimulation, radiation | Clinical research trials only | Key Concept 9 |

- **Celiac plexus block — who:** nonobstructive CP unresponsive to medical therapy or with no endoscopic/surgical option; opioid side effects or wish to avoid opioids. Relief in <60%, lasting <6 mo (ASGE 2024). **Not routine** — case by case, after discussing unclear outcomes and risks ([[aga-2022-recurrent-pancreatitis-endoscopy|American Gastroenterological Association (AGA) 2022]] best practice advice [BPA] 8). Details: [[celiac-plexus-block]].

> [!pitfall] Enzymes do not treat pancreatic pain
> ACG does not suggest PERT to improve pain (Rec 9, conditional/low); it is for EPI. ([[acg-2020-chronic-pancreatitis]])

### Endoscopic vs surgical therapy

*Governing source: [[asge-2024-chronic-pancreatitis-endoscopy|ASGE 2024]] (all recommendations **conditional**).*

> [!pearl] Ask the surgeon before the first ERCP
> Painful CP + obstructed main PD, **no contraindication to surgery → surgical evaluation *before* endoscopic management**. Contraindication to surgery, or prefers a less-invasive modality → **endoscopic management first** (Rec 1, conditional/low to moderate). ([[asge-2024-chronic-pancreatitis-endoscopy]])

- **ERCP favored** when complete clearance is likely (uncomplicated obstruction in head, neck or body); **surgery first** when endoscopy is likely to fail (tail disease, dense calcification, stone burden not amenable); **early surgery over repeated unsuccessful ERCPs**.
- **Multidisciplinary approach strongly recommended** after failed medical pain management; confirm access to an expert endoscopist, a pancreatic surgeon and lithotripsy.
- Surgery is one-time; endotherapy needs serial ERCPs over up to 12 mo. Decompression **almost never** has value when asymptomatic (some experts: younger patient, unifocal obstruction downstream of viable parenchyma) (AGA 2022).
- **Changed since ACG 2020:** ACG called endoscopic drainage reasonable first-line, with surgery after endoscopic failure (Rec 7). ASGE 2024 and AGA 2022 bring surgery forward — ASGE 2024 governs.

| Lesion | Intervention (ASGE 2024) |
|---|---|
| **MPD stones** (~60% of CP per AGA 2022; treat symptomatic obstruction) | Radiopaque **>5 mm** in head/neck/body → ERCP ± pancreatoscopy, **or** extracorporeal shock wave lithotripsy (ESWL) alone · no spontaneous clearance after ESWL despite fragments **<2–3 mm** → ERCP ± pancreatoscopy · radiopaque **<5 mm**, any radiolucent stone, or ESWL contraindicated → ERCP ± pancreatoscopy · consider ESWL for radiopaque **>10 mm** (Rec 3) |
| **MPD stricture** (dominant) | **Single** plastic stent (PS), not multiple, **largest diameter safely deployable**; reassess upsizing at 3-monthly ERCPs · **against routine fully covered self-expanding metal stents (FCSEMS)** for persistent (unresolved after 3 mo of single PS) or refractory (after 1 y) strictures (Rec 4) |
| **CP [[biliary-stricture\|benign biliary stricture]]** (~15% of advanced CP per AGA 2022) | **FCSEMS over multiple PS** (Rec 5); treat when **symptomatic or unresolved after 4 weeks** to prevent secondary biliary [[cirrhosis\|cirrhosis]]. Multiple PS may be considered if the stricture is **indeterminate** or there is a risk of **cystic duct obstruction with gallbladder in situ** ([[acute-cholecystitis\|cholecystitis]]) |
| **Pseudocyst** (symptomatic) | **Endoscopic over surgical** drainage (Rec 6); not percutaneous as sole therapy (pancreaticocutaneous fistula) — [[pancreatic-fluid-collection-drainage]] |

- **FCSEMS duration for CP biliary stricture** (not stated by ASGE): **temporary, 6–12 months** (conditional/low); position carefully to avoid obstructing the cystic duct. The 8–10 mm diameter is ESGE's general figure for benign strictures, not a CP-specific recommendation ([[esge-2026-biliary-strictures|European Society of Gastrointestinal Endoscopy (ESGE) 2026]]).

> ⚠ **Contradiction — MPD stent number and FCSEMS.** AGA 2022 BPA 6 prefers 6–12 mo of plastic stenting with **multiple parallel stents** (upsizing); FCSEMS "emerging" (fewer ERCPs, adverse events **39% vs 14%**). ASGE 2024 favors a **single** stent and suggests **against** routine FCSEMS — **ASGE 2024 governs.**

### Exocrine pancreatic insufficiency (EPI)

- **PERT suggested in CP with EPI** to improve the complications of malnutrition (Rec 11, conditional/low) — **at least 40,000–50,000 United States Pharmacopeia (USP) units of lipase with each meal, taken *during* the meal** ([[acg-2020-chronic-pancreatitis]]). Titration, product choice, acid suppression, diet: [[exocrine-pancreatic-insufficiency]].
- **[[small-intestinal-bacterial-overgrowth|Small intestinal bacterial overgrowth (SIBO)]]:** pancreatic insufficiency is a condition associated with SIBO; [[abdominal-bloating-and-distention|bloating]] is its most common symptom ([[acg-2020-sibo]]).

### Endocrine dysfunction (type 3c DM)

- Risk most likely tied to **disease duration**; body mass index (BMI) and smoking may add risk (Key Concept 4).
- Advanced CP → more often low BMI and type 3c DM from islet-cell loss (obese patients more likely have type 2 DM) ([[acg-2020-chronic-pancreatitis]]).

### Surveillance and counseling

- **No routine [[pancreatic-cancer-screening|pancreatic cancer screening]]** in CP — no evidence of benefit, even at high genetic or environmental risk (Key Concept 5).
- **Periodic malnutrition evaluation**, incl. osteoporosis testing and fat-soluble vitamins (Key Concept 10): vitamin levels and bone density at baseline, then periodically.

---

## See Also

[[acute-pancreatitis]], [[autoimmune-pancreatitis]], [[inflammatory-bowel-disease]], [[recurrent-acute-pancreatitis]], [[pancreas-divisum]], [[pancreatic-cancer]], [[pancreatic-cysts]], [[hereditary-pancreatitis]], [[exocrine-pancreatic-insufficiency]], [[biliary-stricture]], [[acute-cholecystitis]], [[endoscopic-ultrasound]], [[ercp]], [[mri-mrcp]], [[pancreatic-cancer-screening]], [[pancreatic-fluid-collection-drainage]], [[celiac-plexus-block]], [[small-intestinal-bacterial-overgrowth]], [[abdominal-bloating-and-distention]], [[proton-pump-inhibitors]], [[cirrhosis]]

---

## Sources

1. [[acg-2020-chronic-pancreatitis|ACG 2020: Chronic Pancreatitis]]
2. [[acg-2020-sibo|ACG 2020: Small Intestinal Bacterial Overgrowth]]
3. [[asge-2024-chronic-pancreatitis-endoscopy|ASGE Guideline: Role of Endoscopy in Management of Chronic Pancreatitis (2024)]]
4. [[apa-2014-chronic-pancreatitis|APA 2014: Chronic Pancreatitis — Diagnostic Guidelines]]
5. [[aga-2022-recurrent-pancreatitis-endoscopy|AGA 2022: Clinical Practice Update on the Endoscopic Approach to Recurrent Acute and Chronic Pancreatitis]]
6. [[catalano-2009-rosemont-classification|EUS-Based Criteria for the Diagnosis of Chronic Pancreatitis: The Rosemont Classification (2009)]]
7. [[esge-2026-biliary-strictures|Biliary Stricture Management: European Society of Gastrointestinal Endoscopy (ESGE) Guideline (2026)]]
