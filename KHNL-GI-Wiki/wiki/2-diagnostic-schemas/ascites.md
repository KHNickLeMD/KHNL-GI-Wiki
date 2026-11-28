---
title: "Ascites"
category: diagnostic-schema
tags: [ascites, cirrhosis, saag, paracentesis, diuretics, tips]
created: 2026-05-15
updated: 2026-11-28
quality_reviewed: 2026-11-28
verified: 2026-11-28
sources: [aasld-2021-ascites-sbp-hrs, aga-2025-ascites-cirrhosis, aga-2024-vasoactive-albumin-cirrhosis, baveno-viii-2026-portal-hypertension, baveno-vii-2022-portal-hypertension]
---

## Contents
- [[#Definition / Scope]]
  - [[#Grade and Treatment Response]]
  - [[#Refractory Ascites — Diagnostic Criteria]]
- [[#Differential Diagnosis]]
- [[#Diagnostic Algorithm]]
  - [[#Step 1: Initial Evaluation (all patients with new ascites)]]
  - [[#Step 2: Diagnostic Paracentesis]]
  - [[#Step 3: SAAG-Guided Workup]]
- [[#Key Tests]]
- [[#Red Flags / Alarm Features]]
- [[#Management]]
  - [[#Overview]]
  - [[#Dietary Sodium Restriction]]
  - [[#Diuretics (Grade 2 Ascites)]]
  - [[#Large-Volume Paracentesis (LVP) — Grade 3 and Refractory Ascites]]
  - [[#TIPS (Refractory Ascites)]]
  - [[#When TIPS Is Not an Option]]
  - [[#Liver Transplantation]]
  - [[#Nonselective Beta-Blockers (NSBBs)]]
  - [[#Hepatic Hydrothorax]]
  - [[#Inpatient Volume Overload / Refractory Anasarca]]
  - [[#Hyponatremia]]
- [[#See Also]]
- [[#Sources]]

---

## Definition / Scope

- Pathological fluid in the peritoneal cavity; in [[cirrhosis|cirrhosis]], **commonly the first decompensating event** — 5%–10% of patients with compensated cirrhosis develop it per year; 5-year survival falls from 80% to 30% ([[aasld-2021-ascites-sbp-hrs]]).
- Once ascites develops, annual mortality rises from <5% to 20% ([[aga-2025-ascites-cirrhosis]]).

### Grade and Treatment Response

American Association for the Study of Liver Diseases (AASLD) 2021 grades (Table 5) and first-line treatment (text) ([[aasld-2021-ascites-sbp-hrs]]):

| Grade (amount) | Finding | First-line treatment |
|---|---|---|
| 1 — mild | Only detected by ultrasound | None — no evidence treatment improves outcomes |
| 2 — moderate | Moderate symmetric distension of abdomen | Moderate sodium restriction + diuretics |
| 3 — large/gross | Marked distension of abdomen | Large-volume paracentesis (LVP), then sodium restriction + diuretics |

| Response category | Definition |
|---|---|
| Responsive | Fully mobilized, or limited to grade 1, with diuretics ± moderate dietary sodium restriction |
| Recurrent | Recurs on **≥3 occasions within 12 months** despite sodium restriction and adequate diuretic dosage — may be a forerunner of refractory ascites |
| Refractory (RA) | Cannot be mobilized, or early recurrence (i.e., after LVP) cannot be satisfactorily prevented by medical therapy — ~5%–10% of patients with cirrhosis and ascites; 6-month survival ~50% |

### Refractory Ascites — Diagnostic Criteria

```mermaid
flowchart TD
    A(["Grade 3 ascites while on diuretics"]) --> B["Diuretic response and complications"]
    A --> C["Urinary Na measurement"]
    A --> D["Dietary history for Na restriction"]
    B -- "No response to maximum diuretic doses,<br/>or diuretic complications" --> R["Refractory ascites"]
    C -- "Minimum urinary Na excretion" --> R
    D -- "Compliant with Na restriction" --> R
    R --> L(["LVP with albumin;<br/>monitor for PPCD"])
    L --> F["Liver dysfunction?<br/>(e.g., MELD >18)"]
    F -- "Yes" --> T(["Refer for LT"])
    F -- "No" --> S(["Consider TIPS"])
    S -.- T
    class A start
    class B,C,D,R,F test
    class L,T,S act
```
*Refractory ascites: all three criteria must be met, then treatment*
*Source: redrawn from AASLD 2021 Figure 3 (maximum diuretic doses typically furosemide 160 mg + spironolactone 400 mg)*
*[[aasld-2021-ascites-sbp-hrs|AASLD 2021 Ascites, SBP and HRS Guidance]]*
*Na = sodium · LVP = large-volume paracentesis · PPCD = post-paracentesis circulatory dysfunction · MELD = Model for End-Stage Liver Disease · LT = liver transplantation · TIPS = transjugular intrahepatic portosystemic shunt*

Operative definitions (AASLD 2021 Table 7):

| Criterion | Definition |
|---|---|
| Fails sodium restriction | 88 mmol or 2,000 mg/day ᵃ |
| Fails maximum diuretic doses | Spironolactone 400 mg/day **or** amiloride 30 mg/day, **and** furosemide 160 mg/day — **both for at least 1 week** |
| Lack of treatment response | Mean weight loss **<0.8 kg over 4 days** **and** urinary sodium less than sodium intake |
| Early recurrence | Reappearance of grade 2 or 3 ascites **within 4 weeks** of initial mobilization |

ᵃ Same 2 g as the grade-2 statement's "2 g or 90 mmol/day" — a rounding difference, not a different target.

- **Diuretic-resistant:** cannot be mobilized, or early recurrence cannot be prevented, **because of lack of response** to sodium restriction + maximal diuretics.
- **Diuretic-intractable:** same, **because diuretic-induced complications** preclude effective doses:
  - renal impairment — creatinine increase **>100% to a value >2.0 mg/dL**
  - hyponatremia — decrease **>10 mmol/L** or absolute value **<125 mmol/L**
  - hypo- or hyperkalemia — potassium **<3 mmol/L or >6 mmol/L**
  - [[hepatic-encephalopathy|hepatic encephalopathy]]
- American Gastroenterological Association (AGA) 2025 uses the same definition (Table 1) and subtypes (text) ([[aga-2025-ascites-cirrhosis]]).

---

## Differential Diagnosis

- Cirrhosis is the most common cause in the Western world (>85% of ascites — [[aga-2025-ascites-cirrhosis]]); also consider malignancy, heart failure, tuberculosis and pancreatic disease ([[aasld-2021-ascites-sbp-hrs]]).
- Sorted by serum-ascites albumin gradient (SAAG) — AASLD 2021 Table 4:

| SAAG | Meaning | Potential causes |
|---|---|---|
| **≥1.1 g/dL** | Reflects [[portal-hypertension\|portal hypertension]] (accuracy ~97%) | Cirrhosis; massive liver metastasis; liver involvement in right heart failure |
| **<1.1 g/dL** | Excludes portal hypertension | Peritoneal carcinomatosis; tuberculous peritonitis; other conditions |

- **Ascitic total protein >2.5 g/dL with SAAG ≥1.1 supports a cardiac source** ([[aasld-2021-ascites-sbp-hrs]], [[aga-2025-ascites-cirrhosis]]).
- Pancreatic origin suspected → ascitic amylase (AASLD Table 3).

---

## Diagnostic Algorithm

### Step 1: Initial Evaluation (all patients with new ascites)

AASLD 2021 Table 2 ([[aasld-2021-ascites-sbp-hrs]]):

- **History:** risk factors for chronic liver disease (alcohol, metabolic, viral hepatitis, family history), heart disease, hematologic disorder (thrombosis, excessive bleeding), thyroid or autoimmune disease, malignancy, pancreatitis, travel, tuberculosis risk factors
- **Examination:** shifting dullness; abdominal masses or tenderness; umbilical/inguinal hernias; signs of [[hepatic-hydrothorax|hepatic hydrothorax (HH)]] (decreased breath sounds or dullness); stigmata of chronic liver disease (splenomegaly, spider angioma, palmar erythema, abdominal wall collaterals); signs of heart failure or constrictive pericarditis (jugular venous distension, pulmonary congestion, pericardial rub); lymphadenopathy; sarcopenia; thyroid signs
- **Labs:** complete blood count; liver tests (international normalized ratio [INR], bilirubin, albumin); creatinine, blood urea nitrogen (BUN); serum and urine sodium and potassium; urinalysis with spot urine protein
- **Imaging:** abdominal Doppler ultrasound

### Step 2: Diagnostic Paracentesis

Who gets one:

- **All new-onset ascites accessible for sampling** ([[aasld-2021-ascites-sbp-hrs]]); AGA Best Practice Advice (BPA) 2: new-onset ascites **or admission for symptoms related to ascites or encephalopathy → as soon as possible** — paracentesis **within 12–24 hours of admission** is associated with lower hospital mortality ([[aga-2025-ascites-cirrhosis]])
- **Emergent admission** of a patient with cirrhotic ascites, even without signs of infection
- Signs, symptoms or labs suggesting infection — with infection workup; workup negative + pleural effusion → diagnostic thoracentesis
- **Tense ascites + [[aki-in-cirrhosis|acute kidney injury (AKI)]]** — to exclude [[spontaneous-bacterial-peritonitis|spontaneous bacterial peritonitis (SBP)]] as the cause ([[aasld-2021-ascites-sbp-hrs]])

Send **neutrophil (polymorphonuclear [PMN]) count, total protein, ascitic albumin with a simultaneous serum albumin, Gram stain and culture**. SAAG = serum albumin − ascitic albumin (simultaneous samples). Selective tests, bedside culture-bottle technique and periprocedural care: [[paracentesis]].

### Step 3: SAAG-Guided Workup

```mermaid
flowchart TD
    A(["Diagnostic paracentesis"]) -- "SAAG ≥1.1 g/dL" --> P["Ascitic protein"]
    A -- "SAAG <1.1 g/dL" --> D(["Peritoneal disease:<br/>cytology, AFB/ADA, abdominal imaging"])
    P -- "<2.5 g/dL" --> C(["Cirrhosis:<br/>abdominal imaging, elastography"])
    P -- "≥2.5 g/dL" --> S(["Postsinusoidal:<br/>HV Doppler, echocardiography"])
    C -.-> V(["Hepatic venogram, HVPG¹, TJLB"])
    S --> V
    D --> L(["Laparoscopy ± peritoneal biopsy"])
    class A start
    class P test
    class C,S,D,V,L act
```
*Diagnostic approach to new-onset ascites (¹ HVPG may include right heart catheterization)*
*Source: redrawn from AASLD 2021 Figure 2 (dashed arrow as in the original)*
*[[aasld-2021-ascites-sbp-hrs|AASLD 2021 Ascites, SBP and HRS Guidance]]*
*SAAG = serum-ascites albumin gradient · AFB = acid-fast bacterium · ADA = adenosine deaminase · HV = hepatic venous · HVPG = hepatic venous pressure gradient · TJLB = transjugular liver biopsy*

- Elastography: [[noninvasive-liver-disease-assessment]]. Amylase, cytology and mycobacterial culture are not routine — order by clinical context ([[aasld-2021-ascites-sbp-hrs]]).

---

## Key Tests

| Test | Threshold / Interpretation |
|------|---------------------------|
| Ascitic fluid PMN count | **>250/mm³ = SBP** (pleural fluid: spontaneous bacterial empyema [SBE]) → empirical intravenous (IV) antibiotics; management on [[spontaneous-bacterial-peritonitis]] |
| SAAG | ≥1.1 vs <1.1 g/dL — see [[#Differential Diagnosis]] |
| Ascitic total protein | >2.5 g/dL supports a cardiac source; **<1.5 g/dL** = low-protein ascites, one input to primary SBP prophylaxis (criteria on [[spontaneous-bacterial-peritonitis]]) |
| Ascitic culture | Inoculate **≥10 mL** into aerobic and anaerobic blood culture bottles at the bedside, **before antibiotics** — sensitivity **>90%** |
| 24-hour urine sodium (no renal dysfunction) | Excretion lower than intake (e.g., **80 mmol/day**) = diuretic dose insufficient; ascites persisting **despite adequate** urinary sodium = dietary indiscretion |
| Spot urine sodium/potassium (Na/K) ratio | **>1** → patient should be losing weight; if not, suspect dietary noncompliance · **≤1** → insufficient natriuresis → consider increasing diuretics |

---

## Red Flags / Alarm Features

| Feature | Concern |
|---------|---------|
| Abdominal pain, tenderness or ileus — but up to ⅓ of spontaneous infections are asymptomatic or show only encephalopathy and/or AKI | Suspect SBP → diagnostic paracentesis ([[aasld-2021-ascites-sbp-hrs]]) |
| Umbilical hernia (~20% of cirrhosis) | Incarceration, pressure necrosis, rupture, evisceration, peritonitis; a **rapid fall in ascitic volume (e.g., LVP) can paradoxically cause incarceration**. Elective repair only after ascites is controlled and nutrition optimized, multidisciplinary; uncontrolled ascites → consider TIPS before elective repair or after emergent surgery ([[aasld-2021-ascites-sbp-hrs]]) |
| Serum Na ≤130 mEq/L | Higher risk of hepatic encephalopathy (odds ratio [OR] 3.4), hepatorenal syndrome (HRS) (OR 3.5) and SBP (OR 2.4) ([[aasld-2021-ascites-sbp-hrs]]) |
| Pleural effusion | Hepatic hydrothorax vs another cause — see [[hepatic-hydrothorax]] |

---

## Management

### Overview

```mermaid
flowchart TD
    A(["Cirrhosis and ascites"]) --> B(["Sodium restriction 2,000 mg/d;<br/>dietitian consult"])
    B --> C(["Spironolactone 100 mg/d + furosemide 40 mg/d;<br/>monitor symptoms and labs"])
    C --> D(["Titrate by response and adverse effects"])
    D --> E["Refractory ascites?"]
    E -- "No" --> F(["Maintain and monitor"])
    E -- "Yes" --> G(["Paracentesis"])
    G --> H["TIPS candidate?"]
    H -- "Yes" --> I(["TIPS"])
    I -- "No improvement" --> K(["Transplant"])
    H -- "No" --> J["Transplant candidate?"]
    J -- "Yes" --> K
    J -- "No" --> L(["Palliative care;<br/>paracentesis OR alternative interventions<br/>(indwelling catheter, alfapump)"])
    class A start
    class E,H,J test
    class B,C,D,F,G,I,K act
    class L stop
```
*Management of ascites in cirrhosis (response = weight loss 0.5 kg/d without peripheral edema, 1 kg/d with edema; adverse effects = hepatic encephalopathy or other symptoms, electrolyte abnormalities, renal insufficiency; suggested ranges spironolactone 50–400 mg/d, furosemide 20–160 mg/d)*
*Source: redrawn from AGA 2025 Figure 1*
*[[aga-2025-ascites-cirrhosis|AGA 2025 Update: Ascites, Volume Overload and Hyponatremia in Cirrhosis]]*
*TIPS = transjugular intrahepatic portosystemic shunt*

### Dietary Sodium Restriction

- **Moderate restriction: 2 g or 90 mmol sodium/day** with diuretics = first line for grade 2 ([[aasld-2021-ascites-sbp-hrs]]); AGA: ideally **<2,000 mg/day**, with dietitian referral ([[aga-2025-ascites-cirrhosis]] BPA 1). Continue it in RA.
- **Don't over-restrict** — often malnourished: **≥35 kcal/kg/day** (non-obese), protein **1.2–1.5 g/kg**, micronutrient repletion ([[aga-2025-ascites-cirrhosis]]); more: [[nutrition-in-liver-disease]].
- **Fluid restriction not needed** unless moderate or severe hyponatremia (serum Na **≤125 mmol/L**) ([[aasld-2021-ascites-sbp-hrs]]) — see [[#Hyponatremia]].
- **Daily weights:** peritoneum reabsorbs only ~500 mL/day → without peripheral edema keep loss **≤0.5 kg/day** (more risks plasma-volume contraction, renal failure, hyponatremia); **with edema up to 1 kg/day** ([[aasld-2021-ascites-sbp-hrs]]).

### Diuretics (Grade 2 Ascites)

| Drug | Starting Dose | Maximum Dose | Notes |
|------|--------------|-------------|-------|
| Spironolactone | 100 mg/day | 400 mg/day | Increase stepwise, **≥72 h apart** (long half-life; full effect up to 3 days). **Once-daily morning dose** (evening dosing → nocturia) |
| Furosemide | 40 mg/day | 160 mg/day | Titrate by response and tolerability; 160 mg/day = accepted threshold for medical refractoriness |
| Torsemide or bumetanide | — | — | May improve natriuresis after a suboptimal furosemide response |

Doses: [[aasld-2021-ascites-sbp-hrs]]; morning dosing: [[aga-2025-ascites-cirrhosis]] (AGA ranges: [[#Overview]] caption).

- **Combine from the start (AGA 2025, newer — governs):** furosemide + spironolactone in a **40:100 ratio** enhances natriuresis and diuresis while maintaining normokalemia, outperforming mineralocorticoid-receptor-antagonist monotherapy or sequential use. Mild, asymptomatic ascites → low-dose diuretics or sodium restriction alone ([[aga-2025-ascites-cirrhosis]]).
  - *Contradiction:* AASLD 2021 cites trials in which a **first episode** responded adequately to an aldosterone antagonist alone, with combination better for long-standing ascites; its statement is "spironolactone **with or without** furosemide" ([[aasld-2021-ascites-sbp-hrs]]).
- **Painful gynecomastia** → switch to amiloride or eplerenone (spironolactone 100 mg ≈ eplerenone ~50 mg ≈ amiloride ~10 mg) ([[aasld-2021-ascites-sbp-hrs]] Table 6); AGA: alternatives are less effective.
- **Monitor** body weight, creatinine and sodium, especially in the first weeks; adverse effects in 20%–40% (AKI, hypo-/hyperkalemia, hyponatremia, hepatic encephalopathy, cramps). Once mobilized, **taper to the lowest dose** that keeps ascites minimal or absent ([[aasld-2021-ascites-sbp-hrs]]).
- **Severe muscle cramps:** albumin 20–40 g/week, or [[baclofen]] 10 mg/day increased by 10 mg/day weekly to 30 mg/day ([[aasld-2021-ascites-sbp-hrs]]).

**Avoid in cirrhosis with ascites** ([[aasld-2021-ascites-sbp-hrs]]):

- Nonsteroidal anti-inflammatory drugs (NSAIDs) — precipitate hyponatremia, diuretic refractoriness, AKI
- Angiotensin-converting enzyme inhibitors, angiotensin II receptor antagonists, α1-adrenergic blockers, dipyridamole
- Aminoglycosides, whenever possible
- IV contrast is **not** contraindicated — caution with impaired renal function

### Large-Volume Paracentesis (LVP) — Grade 3 and Refractory Ascites

- **LVP (arbitrarily >5 L) is first-line for grade 3 ascites and for RA**; afterwards start sodium restriction and diuretics ([[aasld-2021-ascites-sbp-hrs]]).
- **>5 L removed → IV [[albumin|albumin]] 6–8 g per liter removed** (20%–25% albumin) ([[aasld-2021-ascites-sbp-hrs]]; [[aga-2025-ascites-cirrhosis]] BPA 6). Smaller volumes: strongly consider albumin with systolic blood pressure <90 mm Hg, Na <130 mmol/L or AKI ([[aasld-2021-ascites-sbp-hrs]]).
- Post-paracentesis circulatory dysfunction risk rises with >8 L in one session; coagulopathy is not a contraindication. Full procedure: [[paracentesis]].

**Albumin and vasoconstrictors — where they do *not* belong** (AGA 2024 Clinical Practice Update, [[aga-2024-vasoactive-albumin-cirrhosis]]):

- **No albumin** in cirrhosis with **uncomplicated ascites**, hospitalized or not (BPA 6).
- **No vasoconstrictors** for uncomplicated ascites, after LVP, or in SBP (BPA 7); vasoactive drugs are for [[aki-in-cirrhosis|HRS-AKI]], not other AKI (BPA 9).
- Hospitalized with cirrhosis, ascites and AKI → **albumin is the volume expander of choice** (BPA 8).

### TIPS (Refractory Ascites)

- **[[tips|TIPS]] beats repeated LVP for ascites control**; survival advantage reported, especially in younger patients with low MELD, a smaller-diameter covered stent, and complete response ([[aasld-2021-ascites-sbp-hrs]]). More effective than paracentesis with lower mortality; refer **well-selected** patients (AGA BPA 7, [[aga-2025-ascites-cirrhosis]]).
- **Selection:** MELD **≥18 = poor candidate**; advanced age, cardiopulmonary insufficiency and sarcopenia predispose to post-TIPS complications and [[hepatic-encephalopathy|hepatic encephalopathy]] (AASLD). Small-diameter coated stent **<10 mm** preferred. Absolute contraindications, echocardiographic cut-offs, age/MELD cautions and stent sizing: [[tips]].
- **Clearance is slow** — neurohormonal suppression and diuresis take **4–6 months**; ~80% eventually clear. Keep sodium restriction; caution with diuretics after TIPS (may delay effective arterial volume refilling). **No clearance at 12 months despite a widely patent TIPS → refer for LT** ([[aasld-2021-ascites-sbp-hrs]]).
- **Ascites recurs after clearance** → TIPS venogram (Doppler may miss stenosis), revise if stenotic; then periodic Doppler surveillance ([[aasld-2021-ascites-sbp-hrs]]).

> [!pitfall] TIPS for recurrent (not yet refractory) ascites is unsettled
> AASLD 2021: early TIPS looked better than repeat LVP in one study (1-year transplant-free survival 93% vs 53%) but needs a randomized trial before it can be recommended. AGA 2025: optimal timing undefined; some panels suggest TIPS after 3 LVPs in 12 months. Baveno VIII 6.3 (non-US) recommends considering TIPS in recurrent *or* refractory ascites; the US position governs here.

### When TIPS Is Not an Option

- **Transplant candidate → LT; not a candidate → palliative care with repeated paracentesis or an alternative device** (AGA Figure 1, [[aga-2025-ascites-cirrhosis]]):
  - **Indwelling peritoneal catheter** — limited evidence; complication rates may be high (AGA). AASLD: safety and efficacy not established; average bacterial infection rate 13%.
  - **Alfapump** (implantable pump moving ascites into the bladder) — improved quality of life in randomized trials, carries infection risk; recently approved in the US, experience lacking (AGA 2025; AASLD 2021 had it unavailable in North America).
  - Peritoneovenous shunt — select patients only; limited by shunt patency, disseminated intravascular coagulation and heart failure (AGA).
  - [[baveno-viii-2026-portal-hypertension|Baveno VIII]] 6.11 (level of evidence [LoE] 3, weak) likewise allows home-based drainage devices (tunnelled peritoneal catheter or low-flow pump) when TIPS is contraindicated or failed and LT is not an option.
- **Long-term albumin — no US recommendation:** AASLD: insufficient data to recommend long-term albumin infusions in RA outside LVP ([[aasld-2021-ascites-sbp-hrs]]). *Contradiction:* Baveno VIII 6.10 (non-US, LoE 3, weak) says it **may be considered** in recurrent/refractory ascites when the patient is not a TIPS candidate; [[baveno-vii-2022-portal-hypertension|Baveno VII]] 4.4 had made no formal recommendation.

### Liver Transplantation

- **Consider [[liver-transplantation|LT]] evaluation for every patient with ascites, regardless of MELD.** AASLD: referral should be considered with grade 2 or 3 ascites, and LT in RA ([[aasld-2021-ascites-sbp-hrs]]). AGA BPA 4 prints "**refractory** ascites and/or HH" in its statement list but "ascites and/or HH" in the body, whose rationale supports the broader reading: ascites independently predicts mortality beyond MELD ([[aga-2025-ascites-cirrhosis]]).
- RA with preserved liver function may be disadvantaged by MELD-based allocation — ascites carries extra mortality ≈ **4.5 MELD points**, especially at MELD <21; hyponatremia is addressed by the MELD-sodium score ([[aasld-2021-ascites-sbp-hrs]]).

### Nonselective Beta-Blockers (NSBBs)

- [[nonselective-beta-blockers|Nonselective beta-blockers (NSBBs)]] are **not necessarily contraindicated in RA**, but use caution with systolic blood pressure **<90 mm Hg**, serum Na **<130 mmol/L**, or creatinine **>1.5 mg/dL**; may be reintroduced if circulatory dysfunction improves ([[aasld-2021-ascites-sbp-hrs]]).

### Hepatic Hydrothorax

- Managed like ascites (sodium restriction + diuretics; therapeutic thoracentesis for dyspnea/hypoxemia; TIPS or LT when refractory) — full page: [[hepatic-hydrothorax]].

### Inpatient Volume Overload / Refractory Anasarca

- **IV loop diuretics** (furosemide or bumetanide), bolus 2–3 times/day or continuous; escalate cautiously every 2–3 days, monitoring volume status, kidney function, daily weights and symptoms (AGA BPA 12).
- **Refractory anasarca** = no improvement in volume status despite maximal diuretics **and** persistent low urine sodium (AGA Table 1) → **co-manage with nephrology** (BPA 13):
  - Contraction alkalosis → add **acetazolamide**
  - Second agent with another mechanism → thiazide, e.g. **metolazone**
  - Persistent failure → **ultrafiltration**

### Hyponatremia

- **Definition:** AGA 2025 — serum Na **<130 mEq/L** ([[aga-2025-ascites-cirrhosis]]); AASLD 2021 — **≤135 mEq/L**, graded mild 126–135, moderate 120–125, severe <120 ([[aasld-2021-ascites-sbp-hrs]]).
- **Workup** (AGA BPA 8): diet and medication history (diuretics, bowel regimen), electrolytes and kidney function, gastrointestinal bleeding assessment, infection workup **including diagnostic paracentesis**, secondary causes (thyroid, adrenal). Serum osmolality not low (>280 mOsm/L) → consider pseudohyponatremia.
- **Volume status** (AGA Figure 2): hypervolemic ~90%, hypovolemic ~10%, euvolemic rare. Hypovolemic → stop diuretics/laxatives, resuscitate with 5% IV albumin or crystalloid (preferably lactated Ringer's); euvolemic → treat the specific cause ([[aasld-2021-ascites-sbp-hrs]]).

**Hypervolemic hyponatremia:**

| Situation | AGA 2025 (Figure 2; BPA 9–11) — newer, governs | AASLD 2021 |
|---|---|---|
| Asymptomatic, Na **>120 mEq/L** | Hold diuretics, beta-blockers and laxatives; **1.5 L fluid restriction if Na <125**; albumin; midodrine if systolic blood pressure <90 mm Hg or mean arterial pressure (MAP) <70 mm Hg; nonresponsive → short-course tolvaptan. Outpatient (BPA 9): fluid **1–1.5 L/day**; resume diuretics once Na stabilizes >125 | Mild (126–135): monitoring + water restriction only · Moderate (120–125): water **1,000 mL/day + stop diuretics** |
| Na **<120 mEq/L** or symptoms (hepatic encephalopathy, seizures) | **Strongly consider hospitalization**; hold diuretics, beta-blocker, laxatives; fluid below urine output; albumin; **3% hypertonic saline if severe symptoms**; hemodialysis or continuous renal replacement therapy; IV vasoconstriction to keep **MAP >75 mm Hg** | Severe (<120): more severe water restriction + albumin infusion |
| Refractory (ongoing despite maximal therapy) | Multidisciplinary, including the LT team: IV vasoconstrictor, hypertonic saline, vaptans, or renal replacement therapy → LT or palliative care | — |

*Contradiction:* fluid limit — AASLD 1,000 mL/day at Na 120–125 vs AGA 1–1.5 L/day (1.5 L at Na <125); AGA is newer and governs. Hyponatremia recurs in >50% ([[aga-2025-ascites-cirrhosis]]).

- **Correction rate** (chronic hyponatremia): **4–6 mEq/L per 24 h, not exceeding 8 mEq/L per 24 h** — osmotic demyelination syndrome (ODS) risk ([[aasld-2021-ascites-sbp-hrs]]).
- **Vaptans:** raise Na only transiently; use with caution, **≤30 days** (US Food and Drug Administration black-box warning for hepatocellular injury) — AASLD; now mainly short-term for severe hyponatremia awaiting LT — AGA.
- **Hypertonic saline:** short-term only, for symptomatic or severe hyponatremia or imminent LT; Na <120 mEq/L at LT raises ODS risk — multidisciplinary care ([[aasld-2021-ascites-sbp-hrs]]).
- Hypotension (systolic blood pressure <90 mm Hg): NSBBs may need to be held, with endoscopic management of high-risk varices if they cannot be resumed ([[aga-2025-ascites-cirrhosis]]).

---

## See Also

[[paracentesis]], [[cirrhosis]], [[tips]], [[spontaneous-bacterial-peritonitis]], [[aki-in-cirrhosis]], [[portal-hypertension]], [[hepatic-encephalopathy]], [[liver-transplantation]], [[alcohol-associated-liver-disease]], [[nutrition-in-liver-disease]], [[noninvasive-liver-disease-assessment]], [[albumin]], [[hepatic-hydrothorax]], [[variceal-upper-gi-bleeding]], [[nonselective-beta-blockers]]

---

## Sources

1. [[aasld-2021-ascites-sbp-hrs|AASLD 2021: Diagnosis, Evaluation, and Management of Ascites, SBP, and HRS in Cirrhosis]]
2. [[aga-2025-ascites-cirrhosis|AGA Clinical Practice Update on the Management of Ascites, Volume Overload, and Hyponatremia in Cirrhosis: Expert Review]]
3. [[aga-2024-vasoactive-albumin-cirrhosis|AGA Clinical Practice Update on the Use of Vasoactive Drugs and Intravenous Albumin in Cirrhosis: Expert Review (2024)]]
4. [[baveno-viii-2026-portal-hypertension|Baveno VIII — Advancing Consensus in Portal Hypertension (2026)]]
5. [[baveno-vii-2022-portal-hypertension|Baveno VII — Renewing Consensus in Portal Hypertension (2022)]]
