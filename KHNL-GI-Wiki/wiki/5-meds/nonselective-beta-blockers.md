---
title: "Nonselective Beta-Blockers (NSBBs)"
category: med
tags: [nsbb, carvedilol, propranolol, nadolol, portal-hypertension, csph, cirrhosis, varices, variceal-bleeding, decompensation, cacld]
created: 2026-09-21
updated: 2026-11-29
quality_reviewed: 2026-11-29
verified: 2026-11-29
sources: [acg-2026-preventive-care-cirrhosis, asge-2026-esophageal-gastric-varices, aasld-2023-portal-hypertension, baveno-viii-2026-portal-hypertension, baveno-vii-2022-portal-hypertension]
---

Nonselective beta-blockers (NSBBs) lower portal pressure in [[cirrhosis]]. Two groups:

- **Conventional NSBB (cNSBB)** — **propranolol**, **nadolol**.
- **Carvedilol** — NSBB **plus** anti-α-1-adrenergic activity. **Preferred NSBB for portal hypertension** ([[aasld-2023-portal-hypertension]] Guidance Statement (GS) 1).

Modern indication: **clinically significant portal hypertension (CSPH)**, not only varices; goal = **preventing decompensation**, not only bleeding ([[aasld-2023-portal-hypertension]] GS 11, 12).

## Contents
- [[#Mechanism]]
- [[#Who Gets Them]]
  - [[#Step 1 — Establish CSPH]]
  - [[#Step 2 — Compensated cirrhosis with CSPH]]
  - [[#Step 3 — Other indications]]
  - [[#High-risk varices — the definition behind the varix-based indications]]
- [[#Dosing and Titration]]
  - [[#Titration targets and their qualifiers]]
- [[#Carvedilol vs Conventional NSBB]]
- [[#Contraindications]]
- [[#Stop, Hold, and Restart Rules]]
- [[#When to Stop Permanently]]
- [[#Where the Guidelines Differ]]
- [[#See Also]]
- [[#Sources]]

---

## Mechanism

| Agent | Mechanism ([[aasld-2023-portal-hypertension]] Table 3) |
|---|---|
| Propranolol, nadolol | ↓ cardiac output (β-1 blockade → ↓ heart rate and contractility) **plus** splanchnic arterial vasoconstriction (β-2 blockade → unopposed α-adrenergic vasoconstriction) |
| Carvedilol | The above **plus** ↓ intrahepatic vascular resistance (anti-α-1-adrenergic activity; text adds nitric oxide release) |

- Carvedilol → significantly greater [[hepatic-venous-pressure-gradient\|hepatic venous pressure gradient (HVPG)]] reduction than propranolol/nadolol, at low doses ([[aasld-2023-portal-hypertension]]).
- Also a higher potential to cause systemic hypotension ([[aasld-2023-portal-hypertension]]).

---

## Who Gets Them

### Step 1 — Establish CSPH

**CSPH = HVPG ≥10 mm Hg** ([[aasld-2023-portal-hypertension]] GS 4; [[acg-2026-preventive-care-cirrhosis]]). Any one of these is sufficient without HVPG:

| Route | Criterion | Source |
|---|---|---|
| Clinical / endoscopic / imaging | Clinical decompensation, **gastroesophageal varices at endoscopy**, or portosystemic collaterals / hepatofugal flow on imaging | [[aasld-2023-portal-hypertension]] GS 6 |
| [[liver-stiffness-measurement\|Liver stiffness measurement (LSM)]] by vibration-controlled transient elastography (TE) + platelets | **LSM ≥25 kPa** irrespective of platelets · **LSM 20–24.9 kPa + platelets <150 K/mm³** · **LSM 15–19.9 kPa + platelets <110 K/mm³** | [[aasld-2023-portal-hypertension]] GS 7 |
| Gastric or ectopic varices | Indicate CSPH | [[aasld-2023-portal-hypertension]] GS 40 |
| [[portal-hypertensive-gastropathy\|Portal hypertensive gastropathy (PHG)]] | Greater than mild PHG → presume CSPH | [[aasld-2023-portal-hypertension]] GS 48 |

- **Rule-out:** **LSM ≤15 kPa *and* platelets ≥150 ×10⁹/L** rule out CSPH (negative predictive value >90%) ([[baveno-viii-2026-portal-hypertension]] 1.15).
- Baveno VIII also accepts **spleen stiffness measurement (SSM; 100 Hz probe) >55 kPa** to establish CSPH (1.16c).
- **No CSPH → no NSBB** to prevent decompensation ([[aasld-2023-portal-hypertension]] GS 9). Repeat LSM by TE + platelets **annually** to identify who should start NSBB or need screening endoscopy ([[aasld-2023-portal-hypertension]]).

### Step 2 — Compensated cirrhosis with CSPH

- **AASLD GS 12:** NSBBs (**preferably carvedilol 12.5 mg/day**) should be considered in compensated advanced chronic liver disease (cACLD) with CSPH to prevent decompensation ([[aasld-2023-portal-hypertension]]).
- **ASGE 2026 (conditional, low quality):** suggests **carvedilol, with surveillance endoscopies at least every 12 months** ([[asge-2026-esophageal-gastric-varices]]).
- **ACG 2026 Rec 6 (conditional, low):** suggests carvedilol to reduce the incidence of **first-episode [[ascites]]** ([[acg-2026-preventive-care-cirrhosis]]).

```mermaid
flowchart TD
    A(["Compensated cirrhosis / cACLD"]) --> B["CSPH present?<br/>(criteria in Step 1)"]
    B -- "No — NSBB not recommended (AASLD GS 9)" --> C(["No NSBB<br/>Repeat LSM + platelets annually (AASLD text)"])
    B -- "Yes — NSBB, preferably carvedilol (AASLD GS 12; ASGE)" --> D["Can receive and tolerate NSBB?"]
    D -- "Yes — ASGE recommendation" --> E(["Carvedilol<br/>+ endoscopy at least every 12 months, band ligation as needed"])
    D -- "No — ASGE patient selection" --> F(["Endoscopy at least every 12 months<br/>band ligation as needed"])
    class A start
    class B,D test
    class E,F act
    class C stop
```
*NSBB decision in compensated cirrhosis*
*Source: built from AASLD 2023 Guidance Statements 9 and 12 (plus its annual-LSM text) and the ASGE 2026 cACLD + CSPH recommendation and its patient-selection text (neither guideline has a flowchart for this pathway)*
*[[aasld-2023-portal-hypertension|AASLD 2023 Portal Hypertension Guidance]] · [[asge-2026-esophageal-gastric-varices|ASGE 2026 Varices Guideline]]*
*cACLD = compensated advanced chronic liver disease · CSPH = clinically significant portal hypertension · NSBB = nonselective beta-blocker · LSM = liver stiffness measurement · GS = Guidance Statement*

> [!pearl] Carvedilol does not replace surveillance endoscopy
> In the two newer trials behind carvedilol's decompensation and mortality benefit, patients also had endoscopy every 6–12 months with band ligation as needed; 16%–20% on carvedilol developed high-risk varices needing banding ([[asge-2026-esophageal-gastric-varices]]).

- Trial caveats ([[aasld-2023-portal-hypertension]]): CSPH in the key trial was HVPG-confirmed, not selected noninvasively; most had untreated [[hepatitis-c|hepatitis C]] before all-oral [[direct-acting-antivirals|direct-acting antivirals]]; ongoing alcohol use not assessed.

### Step 3 — Other indications

| Setting | Recommendation | Source |
|---|---|---|
| **High-risk esophageal varices**, primary prophylaxis | **Carvedilol or [[endoscopic-band-ligation\|endoscopic variceal ligation (EVL)]]** (strong, moderate); either acceptable first line, choice by tolerance, comorbidities, endoscopy access | [[acg-2026-preventive-care-cirrhosis]] Rec 4 |
| Decompensated, never bled, **not** on NSBB | Annual screening endoscopy; high-risk varices → NSBB or band ligation, **NSBB (incl. carvedilol) preferred** — benefits beyond bleeding prevention | [[aasld-2023-portal-hypertension]] GS 22, 23 |
| **Gastric or ectopic varices** | Consider NSBB to prevent rebleeding and decompensation; investigate for [[portal-vein-thrombosis\|portal vein thrombosis (PVT)]] | [[aasld-2023-portal-hypertension]] GS 40 |
| After endoscopic cyanoacrylate injection (ECI) for gastric varices | **Add NSBB** to prevent rebleeding, absent contraindications | [[aasld-2023-portal-hypertension]] GS 46 |
| After [[variceal-upper-gi-bleeding\|acute variceal haemorrhage]], no [[tips\|transjugular intrahepatic portosystemic shunt (TIPS)]] | **Start NSBB at discontinuation of vasoactive therapy** (GS 33) — once oral intake tolerated; stop vasoactive therapy with NSBB start, **not later than day 5** | [[aasld-2023-portal-hypertension]] |
| **Secondary prophylaxis**, no preemptive TIPS | **NSBB + band ligation** (GS 38). Propranolol, nadolol or carvedilol may be used | [[aasld-2023-portal-hypertension]] |
| Bleed despite primary prophylaxis with propranolol/nadolol | Check adherence and dose; consider adding isosorbide mononitrate, **switching to carvedilol**, or adding simvastatin | [[aasld-2023-portal-hypertension]] |
| PHG | Greater than mild → consider NSBB to prevent decompensation (GS 48). **NSBB to prevent rebleeding** from PHG and portal hypertension-related polyps (GS 50); transfusion-dependent despite NSBB → consider TIPS (GS 51) | [[aasld-2023-portal-hypertension]] |
| [[hepatocellular-carcinoma\|Hepatocellular carcinoma (HCC)]] with CSPH (incl. varices) | NSBB for primary prophylaxis and decompensation prevention, absent contraindications | [[aasld-2023-portal-hypertension]] GS 53 |
| Occlusive bland or malignant PVT with varices | NSBB or band ligation; **NSBB preferred** | [[aasld-2023-portal-hypertension]] GS 54 |
| **Pregnancy** | Medium/large varices → NSBB or band ligation; **band ligation preferred with cherry red spots or red wale signs**. Weak evidence: carvedilol causes less fetal growth retardation than propranolol (cardiac use) | [[aasld-2023-portal-hypertension]] |
| Vascular liver disease ([[budd-chiari-syndrome\|Budd-Chiari syndrome]], [[porto-sinusoidal-vascular-disorder\|porto-sinusoidal vascular disorder]]) | Evidence insufficient to prefer carvedilol over cNSBB | [[baveno-viii-2026-portal-hypertension]] 8.9 |

### High-risk varices — the definition behind the varix-based indications

| Source | High-risk esophageal varices |
|---|---|
| [[aasld-2023-portal-hypertension\|AASLD 2023]] | Moderate/large, **or** any size with red wale marks, **or** any size in Child-Turcotte-Pugh (CTP) class C |
| [[asge-2026-esophageal-gastric-varices\|ASGE 2026]] | Moderate/large, **or** any size with high-risk stigmata (red wale signs, cherry-red spots) |
| [[acg-2026-preventive-care-cirrhosis\|ACG 2026]] | Large and/or red wale markings |

- Decompensated cirrhosis: **small** high-risk varices → NSBB is the only technically feasible option ([[aasld-2023-portal-hypertension]]).
- High-risk **cardiofundal** (gastroesophageal varices type 2 [GOV2] / isolated gastric varices type 1 [IGV1]) = **≥10 mm, red wale signs, or CTP B/C**; NSBB contraindicated or not tolerated → ECI may be considered for primary prophylaxis ([[aasld-2023-portal-hypertension]] GS 41).

---

## Dosing and Titration

[[aasld-2023-portal-hypertension]] Table 3 (blank nadolol cells read as shared with propranolol; [[asge-2026-esophageal-gastric-varices|ASGE 2026]] also titrates "other beta-blockers" to resting heart rate 55–60).

| Drug | Starting dose | Titration | Maximal dose | Goal |
|---|---|---|---|---|
| **Propranolol** | **20–40 mg twice daily** | ↑ **every 2–3 days** to goal | No ascites **320 mg/day**; ascites **160 mg/day** | **Heart rate 55–60 bpm** if tolerated; **systolic blood pressure (SBP) ≥90 mm Hg** |
| **Nadolol** | **20–40 mg at bedtime** | As propranolol | No ascites **160 mg/day**; ascites **80 mg/day** | As propranolol |
| **Carvedilol** | **6.25 mg once daily** | ↑ to **6.25 mg twice daily after 3 days** | **12.5 mg/day** (higher for **nonhepatic** indications) | **No heart-rate goal**; **SBP ≥90 mm Hg** |

- Common adverse effects: fatigue, bradycardia, dyspnea, orthostasis, hypotension, constipation.
- **Maintenance:** indefinitely or until [[tips|TIPS]] or [[liver-transplantation|liver transplant]] (Table 3).

### Titration targets and their qualifiers

**Carvedilol:**
- AASLD text: start **6.25 mg/day**; if tolerated → **12.5 mg/day after 2–3 days** (single dose or 6.25 mg twice daily). **Lower starting doses may be more appropriate in CTP B and C** (amount not stated).
- ASGE: start **3.125 mg twice daily or 6.25 mg daily**; titrate up as blood pressure allows, keeping **SBP >90 mm Hg and mean arterial pressure (MAP) >65**; daily or twice daily.
- Not tolerated, or SBP <90 mm Hg in compensated cirrhosis → **down-titrate to 6.25 mg daily** ([[aasld-2023-portal-hypertension]]). ACG: 6.25 mg can be used if 12.5 mg not tolerated; relative effectiveness unknown.
- **12.5 mg/day for portal hypertension** — AASLD GS 2 maintenance 6.25–12.5 mg/day; ASGE maximum 12.5 mg/day for this indication; ACG optimal dose 12.5 mg daily (or divided). Higher only for a nonhepatic reason (arterial hypertension, cardiac disease) — AASLD: up to **25 mg/day** for blood-pressure control.

> [!pitfall] Don't titrate carvedilol to pulse
> Carvedilol has no heart-rate goal ([[aasld-2023-portal-hypertension]] Table 3); its effect is independent of heart rate, so pulse targets are not appropriate. **Withhold it for symptomatic bradycardia** ([[acg-2026-preventive-care-cirrhosis]]).

**Propranolol / nadolol:**
- **Heart rate 55–60 bpm, only if tolerated.** **SBP ≥90 mm Hg** = floor to maintain, not a target.
- **Maximum dose halves with ascites** (propranolol 320 → 160; nadolol 160 → 80 mg/day). Carvedilol's cap does not change.

---

## Carvedilol vs Conventional NSBB

**Prefer carvedilol** ([[aasld-2023-portal-hypertension]] GS 1) — greater portal pressure reduction in head-to-head comparisons, trend to better tolerance, simpler administration, possible ascites prevention, potential survival advantage.

**Use propranolol or nadolol instead when arterial pressure is low even on low-dose carvedilol** — cNSBBs usually have lesser effects on arterial pressure ([[aasld-2023-portal-hypertension]]). In vascular liver disease, evidence is insufficient to prefer carvedilol over other cNSBB ([[baveno-viii-2026-portal-hypertension]] 8.9).

---

## Contraindications

[[aasld-2023-portal-hypertension]] Box 3 (GS 13, for cACLD with CSPH: do not give NSBBs with asthma, advanced heart block or bradyarrhythmias; caution with relative contraindications):

| Absolute | Relative |
|---|---|
| Asthma | Psoriasis |
| **2nd- and 3rd-degree atrioventricular block** (without implanted pacemaker) | Peripheral arterial disease |
| Sick sinus syndrome | Chronic obstructive pulmonary disease (COPD) |
| **Extreme bradycardia (<50 bpm)** | Pulmonary artery hypertension (controversial) |
| | Insulin-dependent diabetes mellitus (masks hypoglycaemia symptoms) |
| | Raynaud syndrome |

- **[[asge-2026-esophageal-gastric-varices|ASGE 2026]]** (undivided list): **hypotension (SBP <90 mm Hg)**, **severe asthma**, **severe COPD**, **[[aki-in-cirrhosis|acute kidney injury (AKI)]]**, **bradycardia (resting heart rate <55 bpm)**. Patients may also not tolerate dizziness and fatigue.
- **Cannot receive or tolerate NSBB** → endoscopy at least every 12 months, band ligation as needed (ASGE; flowchart above). High-risk varices → **EVL** ([[aasld-2023-portal-hypertension]] GS 19).

---

## Stop, Hold, and Restart Rules

| Trigger | Action | Source |
|---|---|---|
| **Persistent SBP <90 mm Hg** or **severe adverse effects** | **Dose-reduce or discontinue**; discontinuation → **endoscopy** for high-risk varices needing band ligation | [[aasld-2023-portal-hypertension]] GS 24 |
| Persistent **MAP <65 mm Hg** | Dose-reduce or discontinue | [[baveno-viii-2026-portal-hypertension]] 4.6 |
| **Hepatorenal syndrome–AKI (HRS-AKI)** | Dose-reduce or discontinue | [[baveno-viii-2026-portal-hypertension]] 4.6 |
| Symptomatic bradycardia on carvedilol | Withhold | [[acg-2026-preventive-care-cirrhosis]] |
| **HRS-AKI resolved and/or blood pressure recovered** | **Re-initiate and/or re-titrate** | [[baveno-viii-2026-portal-hypertension]] 4.7 |

- **Ascites, even refractory, is not itself a stop trigger** ([[aasld-2023-portal-hypertension]]): the early mortality signal used unusually high doses (160 mg long-acting propranolol/day); later studies show NSBBs safe and potentially beneficial. **SBP <90 mm Hg may attenuate the survival benefit** (possibly via ↓ renal perfusion → HRS-AKI).

---

## When to Stop Permanently

[[aasld-2023-portal-hypertension]] lists thresholds for stopping NSBB after recompensation as a research need (Box 4). Baveno VIII: stop only in **recompensated** patients with **confirmed CSPH resolution** ([[baveno-viii-2026-portal-hypertension]] 7.18), by any one of:

| Method | Threshold | Source |
|---|---|---|
| HVPG **measured off carvedilol/cNSBB** | **<10 mm Hg** | [[baveno-viii-2026-portal-hypertension]] 7.16 |
| LSM alone | **<10 kPa** | [[baveno-viii-2026-portal-hypertension]] 7.19 |
| LSM + SSM | **LSM <15 kPa *and* SSM <25 kPa** | [[baveno-viii-2026-portal-hypertension]] 7.19 |

- Recompensation = **all** of: aetiology removed/controlled/suppressed; ascites resolved off diuretics and no hepatic encephalopathy off treatment; no recurrent variceal bleeding (if bleeding was the decompensating event); sustained **>6 consecutive months**; liver tests improved to **CTP A5/A6** ([[baveno-viii-2026-portal-hypertension]] 7.4).

---

## Where the Guidelines Differ

| Decision | Page follows | Differing position |
|---|---|---|
| Endoscopy while on carvedilol for CSPH | **At least every 12 months** ([[asge-2026-esophageal-gastric-varices\|ASGE 2026]], newer) | AASLD GS 14: NSBB obviates further screening endoscopy |
| Surveillance when NSBB contraindicated / not tolerated | **At least every 12 months** (ASGE 2026) | AASLD GS 17, 18: no varices every 2 years (3 if aetiology controlled); varices every 1 year (2 if controlled) |
| Bradycardia contraindication | **<55 bpm** (ASGE 2026) | AASLD Box 3: extreme bradycardia <50 bpm |
| High-risk varices, primary prophylaxis | Carvedilol **or** EVL ([[acg-2026-preventive-care-cirrhosis\|ACG 2026]] Rec 4) | AASLD GS 23 (decompensated): NSBB preferred |
| cACLD + CSPH | Carvedilol + endoscopy every 6–12 months (ASGE 2026 Table 9) | ASGE 2014: EVL or NSBB |
| Noninvasive CSPH rule-in | AASLD GS 7 LSM + platelet bands (US) | Baveno VIII 1.16: ANTICIPATE/NICER probability ≥75%, LSM ≥25 kPa (viral/alcohol-related, or non-obese [[nafld-masld\|metabolic dysfunction-associated steatotic liver disease]]), or SSM >55 kPa — the LSM 15–24.9 kPa + platelet bands are not among them |
| Ascites + varices | Varix-based US rules above | Baveno VIII 4.4: **any** varices + ascites → carvedilol/cNSBB, carvedilol preferred |
| Pregnancy | AASLD (Step 3) | Baveno VIII 8.18 (vascular liver disease panel): prophylaxis follows non-pregnant principles, including propranolol |
| Stopping after aetiology removal | Confirmed CSPH resolution (Baveno VIII 7.18) | Baveno VII 3.9: no evident CSPH (LSM <25 kPa) → repeat endoscopy after 1–2 years; no varices → may stop |

---

## See Also

[[portal-hypertension]], [[cirrhosis]], [[variceal-upper-gi-bleeding]], [[endoscopic-band-ligation]], [[portal-hypertensive-gastropathy]], [[ascites]], [[hepatic-venous-pressure-gradient]], [[liver-stiffness-measurement]], [[tips]], [[aki-in-cirrhosis]], [[spontaneous-bacterial-peritonitis]], [[hepatocellular-carcinoma]], [[portal-vein-thrombosis]], [[porto-sinusoidal-vascular-disorder]], [[budd-chiari-syndrome]], [[liver-transplantation]]

---

## Sources

1. [[asge-2026-esophageal-gastric-varices|ASGE Guideline on Management of Esophageal and Gastric Varices in Patients With Cirrhosis (2026)]]
2. [[aasld-2023-portal-hypertension|AASLD 2023 Practice Guidance on Portal Hypertension and Varices in Cirrhosis]]
3. [[baveno-viii-2026-portal-hypertension|Baveno VIII — Advancing Consensus in Portal Hypertension (2026)]]
4. [[baveno-vii-2022-portal-hypertension|Baveno VII — Renewing Consensus in Portal Hypertension (2022)]]
5. [[acg-2026-preventive-care-cirrhosis|ACG Clinical Guideline: Preventive Care for Patients With Cirrhosis (2026)]]
