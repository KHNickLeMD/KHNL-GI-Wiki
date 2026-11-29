---
title: "Acute Liver Failure"
category: disease-script
tags: [acute-liver-failure, alf, liver, hepatology, transplant, liver-transplant-referral]
created: 2026-05-15
updated: 2026-11-29
quality_reviewed: 2026-11-29
verified: 2026-11-29
sources: [acg-2023-alf, aga-2017-acute-liver-failure, acg-2016-liver-disease-pregnancy, aasld-ast-2025-liver-transplant-candidate-evaluation, aasld-2011-alf, de-martin-2021-surfasa-acute-severe-aih, easl-2018-hepatitis-e, easl-2025-autoimmune-hepatitis]
---

## Contents
- [[#Assessment]]
  - [[#Establishing the Diagnosis]]
  - [[#Severity Assessment]]
  - [[#Classification / Typing (O'Grady)]]
- [[#Differential Diagnosis]]
- [[#Diagnostics]]
  - [[#Initial Labs (All Patients)]]
  - [[#Imaging]]
  - [[#Additional Workup for Transplant Candidates]]
  - [[#Liver Biopsy]]
  - [[#Etiology-Specific Clues]]
- [[#Therapeutics]]
  - [[#General Supportive Care]]
  - [[#Etiology-Specific Treatments]]
  - [[#Liver Transplantation]]
  - [[#High-Volume Plasma Exchange and Liver Support Devices]]

## Assessment

### Establishing the Diagnosis

**Definition (US and Europe)** — acute liver failure (ALF) needs **all** of ([[acg-2023-alf]]):

1. Illness duration **<26 weeks**
2. No preexisting liver disease or [[cirrhosis]] — exceptions that can present acutely on advanced fibrosis: [[autoimmune-hepatitis|autoimmune hepatitis (AIH)]], [[budd-chiari-syndrome|Budd-Chiari syndrome (BCS)]], [[wilson-disease|Wilson disease]]
3. Any degree of [[hepatic-encephalopathy|hepatic encephalopathy (HE)]]
4. Coagulopathy: international normalized ratio (INR) **≥1.5**

**Referral and transfer:**

- Hepatology/gastroenterology consult as soon as ALF is identified; communicate early with the transplant center ([[acg-2023-alf]], key concept)
- **Refer every ALF patient to a liver transplant center for urgent evaluation** (Rec 3, Strong, Level 2); transplant centers should respond promptly to transfer requests (Rec 4, Strong, Level 5) ([[aasld-ast-2025-liver-transplant-candidate-evaluation]])
- Encephalopathy in acute liver injury → transfer to a transplant center; acetaminophen (N-acetyl-p-aminophenol, APAP)–induced ALF progresses especially fast ([[acg-2023-alf]])
- About one-third undergo [[liver-transplantation|liver transplantation (LT)]] and one-third recover ([[aasld-ast-2025-liver-transplant-candidate-evaluation]]); [[acg-2023-alf]] puts LT at about half

> [!pearl] Refer before ALF criteria are met
> Referral should happen in the first few hours after presentation, before formal ALF criteria are met — complications of the disease can make transfer unsafe ([[aasld-ast-2025-liver-transplant-candidate-evaluation]]).

```mermaid
flowchart TD
    A(["Emergency department presentation"]) --> B["First 2–4 h: initial stabilization and investigations<br/>Contact transplant center<br/>Consider intensive care unit (ICU) transfer if HE"]
    B --> C["ICU transfer and transfer to transplant center"]
    C --> D["First 4–12 h: psychiatry, social work and hepatobiliary surgery consults to determine transplant eligibility<br/>Metabolic panel, INR, phosphate every 6 h<br/>Glucose and neuro checks every hour<br/>Cerebral edema precautions"]
    D -- "Transplant eligible" --> E(["Listing"])
    D -- "Transplant ineligible or improvement" --> F(["Supportive management"])
    class A start
    class B,C,D test
    class E act
    class F stop
```
*Timeline from presentation to listing in acute liver failure*
*Source: redrawn from ACG 2023 Figure 1*
*[[acg-2023-alf|ACG 2023 Acute Liver Failure Guideline]]*
*ICU = intensive care unit · HE = hepatic encephalopathy · INR = international normalized ratio*

### Severity Assessment

**[[hepatic-encephalopathy|HE]] grade drives the next step** (West Haven criteria; [[acg-2023-alf]] Table 7):

| Grade | Features | Management in ALF |
|---|---|---|
| 1 | Trivial lack of awareness, shortened attention span, impaired addition/subtraction, altered sleep rhythm | Contact transplant center and start transfer; baseline computed tomography (CT) head |
| 2 | Lethargy/apathy, disorientation for time, personality change, inappropriate behavior, dyspraxia, asterixis | ICU transfer; neuro checks q1h |
| 3 | Somnolence to semistupor, responsive to stimuli, confusion, gross disorientation, bizarre behavior | Intubate if appropriate; repeat CT head; sedation — avoid opioids and benzodiazepines, consider propofol (short half-life) |
| 4 | Coma | Repeat CT head; consider intracranial pressure (ICP) monitor if transplant candidate; start treatment for cerebral edema |

**Prognostic models — who will not recover without LT** ([[acg-2023-alf]] Table 11):

| Model | Criteria | Sensitivity | Specificity |
|---|---|---|---|
| **King's College Criteria (KCC), APAP** | Arterial pH <7.3 after resuscitation **or** lactate >3 mmol/L **or** all of: HE >grade 3 + creatinine >3.4 mg/dL + INR >6.5 | 65% | 93% |
| **KCC, non-APAP** | INR >6.5 **or** 3 of 5: etiology indeterminate or [[drug-induced-liver-injury\|drug-induced liver injury (DILI)]] · age >40 · [[jaundice]]-to-encephalopathy time >7 days · total bilirubin >17.4 mg/dL · INR >3.5 | 68% | 82% |
| **Model for End-Stage Liver Disease (MELD)** (INR, bilirubin, creatinine; formula on [[cirrhosis]]) | >33 APAP-induced; >32 non-APAP | 74% | 67% |
| **Clichy** (France) | HE + factor V <20% if age <30, or factor V <30% if age >30 | 56% APAP / 50% non-APAP | — |
| **Escudie** (mushrooms) | Ingestion-to-diarrhea interval <8 h **or** prothrombin index <10% of normal (≈INR >6) ≥4 days after ingestion | — | — |

- **KCC:** good specificity, limited sensitivity — a negative KCC does not rule out death without LT; adding lactate raised sensitivity to 91%. KCC is more accurate in APAP-ALF, MELD in non-APAP ALF.
- **Clichy:** Table 11 labels 56%/50% sensitivity, the text calls them low specificity; either way it performs poorly and is not widely used in the US.
- **Escudie:** start LT evaluation before HE develops — do not wait for encephalopathy.
- **Swansea criteria** ([[acute-fatty-liver-of-pregnancy|acute fatty liver of pregnancy (AFLP)]]): ≥6 of 14 findings with no other cause — list on [[liver-disease-in-pregnancy]].

**MELD cut-offs — three sources, not interchangeable:**

- **MELD >25** or KCC met → high risk of poor outcome; use **either** KCC or MELD ([[acg-2023-alf]] Rec 10, conditional, low)
- **MELD 30.5** (fixed cut-off) → higher scores predict need for LT; American Gastroenterological Association (AGA) suggests MELD **rather than** KCC ([[aga-2017-acute-liver-failure]] Rec 5, conditional, very low)
- Thresholds across published studies were not standardized (25–37) ([[acg-2023-alf]])
- Pooled sensitivity/specificity, KCC vs MELD: 59%/79% vs 74%/67% (American College of Gastroenterology (ACG) meta-analysis, 23 studies, 2,153 patients); 61%/86% vs 77%/72% (AGA, 8 and 6 studies) — hence AGA's view that MELD optimizes specificity without losing significant sensitivity

### Classification / Typing (O'Grady)

| Type | Time frame (onset of HE) | Typical etiologies | Cerebral edema risk | Risk of death |
|---|---|---|---|---|
| Hyperacute | <7 days | APAP, [[hepatitis-a\|hepatitis A virus (HAV)]], [[hepatitis-e\|hepatitis E virus (HEV)]], ischemic injury | High | Low |
| Acute | 7–21 days | [[chronic-hepatitis-b\|hepatitis B virus (HBV)]] | Intermediate | Intermediate |
| Subacute | >21 days and <26 weeks | Non-APAP DILI | Low | High |

- Acute and subacute overlap, which limits their clinical usefulness ([[acg-2023-alf]] Table 4).

> [!pitfall] Subacute ALF is not chronic liver failure
> Lowest cerebral-edema risk but poorest outcome without LT — do not mistake it for chronic liver failure ([[acg-2023-alf]]).

---

## Differential Diagnosis

*Workup: see [[abnormal-liver-chemistries]].*

ALF is most often confused with acutely decompensated cirrhosis (far more common in a hospitalized patient with liver failure) and [[acute-on-chronic-liver-failure|acute-on-chronic liver failure (ACLF)]]; management differs fundamentally ([[acg-2023-alf]] Table 6):

| Feature | ALF | ACLF |
|---|---|---|
| Age | Younger | Older |
| Chronic liver disease | Absent | Present; signs of [[portal-hypertension\|portal hypertension]] |
| Precipitants (by frequency) | DILI, viral hepatitis, AIH | Infection, alcohol, gastrointestinal (GI) bleeding |
| Clinical signs | Liver injury, INR >1.5, HE | Coagulopathy, raised bilirubin, shock, multiorgan dysfunction |
| Liver biopsy | Necrosis and collapse | Fibrosis |
| Central nervous system (CNS) | Raised ICP; early continuous renal replacement therapy (CRRT) for HE | HE responds to lactulose/[[rifaximin]] |
| Renal failure | Hypoperfusion, acute tubular necrosis (ATN) | [[aki-in-cirrhosis\|Hepatorenal syndrome–acute kidney injury (HRS-AKI)]] |
| Respiratory | Acute respiratory distress syndrome (ARDS) rare | ARDS common |
| LT | KCC, MELD; Status 1A listing | MELD; no priority in MELD system |

- **Decompensated cirrhosis:** [[ascites]], variceal hemorrhage, HE in a patient with cirrhosis
- **Imaging:** shrunken liver, regenerative nodules and irregular surface suggest chronic disease — but the ALF liver can also look shrunken from massive collapse ([[acg-2023-alf]])

---

## Diagnostics

### Initial Labs (All Patients)

[[acg-2023-alf]] Table 8:

| Group | Tests |
|---|---|
| General | Complete blood count (CBC), comprehensive metabolic panel (CMP), Mg, phosphate, lactate dehydrogenase (LDH), creatine kinase (CK) · INR, prothrombin time (PT), fibrinogen · arterial blood gas (ABG), arterial lactate · blood and urine cultures · ABO type and screen · serum beta–human chorionic gonadotropin (beta-hCG) in all females |
| Viral | HAV immunoglobulin M (IgM), hepatitis B surface antigen (HBsAg), hepatitis B core IgM (HBcIgM), HBV polymerase chain reaction (PCR), [[hepatitis-c\|hepatitis C virus (HCV)]] PCR, HEV PCR (if endemic) · Epstein-Barr virus (EBV), cytomegalovirus (CMV), herpes simplex virus (HSV), varicella-zoster virus (VZV) PCR |
| Toxicology | Serum acetaminophen, serum salicylate (ASA), urine drug screen · urine ethyl glucuronide (ETG) or serum phosphatidyl ethanol (PETH), with psychosocial assessment, if alcohol-associated disease is suspected |
| Autoimmune | Antinuclear antibody (ANA), F-actin · immunoglobulin G (IgG), IgM, IgA |
| Metabolic | Ceruloplasmin, ferritin |

**AGA 2017 positions on specific tests** ([[aga-2017-acute-liver-failure]]; the newer ACG 2023 panel above governs where they differ):

- **Wilson disease** — Rec 1: **against** routine testing of all patients (conditional, very low) — low prevalence → **low positive predictive value**; ceruloplasmin, copper and 24-h urine copper all have high false-positive and false-negative rates (low ceruloplasmin is common in ALF of other causes — [[acg-2023-alf]]). Serum copper >200 µg/dL: sensitivity 75%, specificity 96% (one study). Test when suspicion is high: it changes post-transplant management and family screening, not ALF care.
- **VZV** — Rec 3: **against** routine testing of **immunocompetent** patients (conditional, very low) — no evaluable data (10 case reports, 2 non-immunocompromised).
- **HSV** — Rec 2: test and treat (conditional, very low). 1% of 513 adults seropositive; in confirmed HSV ALF, IgM positive in 2 of 4, **HSV DNA in 4 of 4**.
- **HEV in pregnancy** — Rec 4: test pregnant women with ALF (conditional, very low); HEV-ALF mortality in pregnancy 56% (range 33%–71%, five Indian studies; AGA), "as high as 25%" ([[acg-2023-alf]]). [[easl-2018-hepatitis-e|European Association for the Study of the Liver (EASL) 2018]] tests everyone with hepatitis regardless of travel (A1); US positions govern.
- **Autoantibodies** — Rec 7: test for AIH (conditional, very low); positive in 93% of AIH patients meeting prior criteria.

### Imaging

- All patients: electrocardiogram (ECG), chest X-ray, abdominal ultrasound with Doppler, CT head if encephalopathy; consider contrast imaging ([[acg-2023-alf]] Table 8)

### Additional Workup for Transplant Candidates

- Labs: human immunodeficiency virus (HIV), QuantiFERON Gold, cryptococcal antigen, treponemal antibody, second ABO type and screen
- Imaging: contrast imaging if renal function allows; transthoracic echocardiogram (TTE); repeat CT head with any change in mental status; consider ICP monitor
- Consults: psychiatry, social work, hepatobiliary surgery ([[acg-2023-alf]] Table 8)

### Liver Biopsy

- **Not routine** ([[acg-2023-alf]]; [[aga-2017-acute-liver-failure]] Rec 6 suggests against, conditional, very low). AGA: diagnosis changed in 18% (effect on treatment not reported); bleeding and death risk not insignificant with coagulopathy
- **Uses:** exclude infiltrative disease or malignancy; identify a contraindication to LT; diagnose AIH, which may respond to immunosuppression and spare LT
- **Route:** [[liver-biopsy|transjugular liver biopsy (TJLB)]] suggested over other methods (key concept)
- **Prognosis:** hepatocellular necrosis predicts death — TJLB may help decide whether and when to transplant in non-APAP ALF; >50% necrosis → 3-fold mortality (AGA), but no quality data on using biopsy to decide on LT

### Etiology-Specific Clues

[[acg-2023-alf]] Table 5 and text:

| Etiology | Distinctive features |
|---|---|
| APAP | Hyperacute; often >10 g (single overdose or over several days); transaminases often >3,000 U/L, relatively low bilirubin; hypoglycemia, lactic acidosis, renal failure within 72–96 h; level may be undetectable |
| Idiosyncratic DILI | Acute-to-subacute; bilirubin generally >15 mg/dL; aminotransferases generally <1,000 IU/L; antimicrobials, then complementary and alternative medications, most common |
| HBV | HBsAg and HBV DNA may be undetectable at presentation; up to 75% need LT or die |
| Wilson disease | Young; Coombs-negative hemolytic anemia; rapid renal failure; modest transaminase rise; alkaline phosphatase (ALP) normal or very low (often <40 IU/L) |
| AIH | Subacute; ANA, anti–smooth muscle actin, raised IgG; biopsy: centrilobular hemorrhagic or confluent necrosis, plasma cells; up to 60% of indeterminate ALF probably AIH |
| Mushroom (Amanita) | Gastroenteritis 6–12 h after ingestion → quiescent 24–36 h → liver and multiorgan failure at 4–7 days |
| BCS | Abdominal pain + [[ascites]]; transaminases in the 1000s, aspartate aminotransferase (AST) > alanine aminotransferase (ALT); check for a hypercoagulable disorder |
| Hemolysis, elevated liver enzymes and low platelets (HELLP) / AFLP | Third trimester or immediately postpartum; median AST/ALT >10× upper limit of normal (ULN); half of ALF in pregnancy has other causes, mostly APAP |
| Ischemic | Heart failure, sepsis, trauma, major surgery; AST >10,000 IU/L; bilirubin and INR may worsen as transaminases improve |
| Malignant infiltration | Lymphoma/leukemia, breast, colon; hepatomegaly; mixed pattern, raised ALP and gamma-glutamyl transferase (GGT), transaminases ~40× ULN; liver or marrow biopsy; 85% die within 3 weeks |

---

## Therapeutics

### General Supportive Care

All from [[acg-2023-alf]] unless stated.

**CNS and ICP:**

- Grade ≥2 HE → ICU; grade 3–4 → intubate for airway protection
- Lactulose (oral) only while alert enough to protect the airway (grade 1–2); stop in grade 3–4 and ahead of LT (bowel distension). No conclusive evidence for or against lactulose or [[rifaximin]] in ALF
- **Early CRRT for hyperammonemia** in grade ≥2 HE, even without conventional renal replacement therapy (RRT) indications (Rec 1, conditional, very low)
- Raised ICP — first line: hyperosmolar therapy (mannitol, hypertonic saline), hyperventilation, CRRT
  - 3% saline: 250–500 mL bolus, or infusion keeping serum Na <160 mmol/L
  - A Na target of 145–150 mmol/L is common practice — ACG found no supporting literature
  - Avoid hyponatremia; correct no faster than 6–8 mmol/L in 24 h
- ICP monitor and hypothermia: no conclusive evidence for routine use; monitoring may be considered at expert centers in highly selected patients; hypothermia did not improve overall survival
- ⚠ [[aga-2017-acute-liver-failure]] Rec 8 suggests **against empiric** ICP-lowering treatment (conditional, very low): 5 randomized controlled trials (RCTs; 410 patients) of hypothermia, hypertonic saline, L-ornithine L-aspartate, intravenous (IV) mannitol or hyperventilation — no mortality benefit. The newer ACG guideline cites reviews favoring general use of ICP-lowering strategies and lists cerebral-edema treatment for grade 4 HE.

**Coagulopathy:**

- **No routine correction** without active bleeding or an impending high-risk procedure (Rec 2, conditional, very low) — INR does not reflect bleeding risk
- [[cirrhosis-hemostasis|Viscoelastic tests]] may assess coagulopathy more accurately; more data needed before uniform use
- Before high-risk procedures (e.g., ICP monitor): fresh frozen plasma (FFP), platelets and factor VII have been used

**Infection:**

- **No prophylactic antimicrobials** (Rec 3, conditional, low) — no fall in bloodstream infection or 21-day mortality
- Signs often absent (fever and leukocytosis absent in up to 30%) → assess early; regular surveillance cultures (blood, urine, sputum; optimal frequency unknown)
- Procalcitonin: insufficient evidence as an infection marker
- Clinical deterioration → consider empiric antibiotics and antifungals

**Hemodynamics and kidneys:**

- IV fluids for hypotension → **norepinephrine** first-line if refractory (Rec 4, strong, moderate) → add **vasopressin** if unresponsive (Rec 5, conditional, low); mean arterial pressure (MAP) to keep cerebral perfusion pressure 60–80 mmHg
- RRT early for acute kidney injury (AKI), electrolyte/metabolic derangement or volume overload; CRRT over intermittent hemodialysis

**Nutrition and metabolic:**

- Hypoglycemia: continuous dextrose 10% to keep glucose 150–180 mg/dL; mental-status checks every 1–2 h
- Avoid hypotonic fluids (hyponatremia, cerebral edema); Mg and phosphorus every 8–12 h
- [[nutrition-in-liver-disease|Enteral nutrition]] if oral intake is not expected within 5–7 days; protein 1.0–1.5 g/kg/day
- Ammonia >150 µmol/L: consider delaying protein for 24–48 h, then restart at 1.0 g/kg/day with ammonia monitoring

### Etiology-Specific Treatments

**APAP:**

- Activated charcoal 1–2 g/kg, single dose, if ingestion within 4 h ([[acg-2023-alf]], key concept)
- **Early N-acetylcysteine (NAC)** in suspected APAP toxicity (Rec 6, strong, low) — start as soon as toxicity is suspected, without waiting for results ([[acg-2023-alf]]); [[aga-2017-acute-liver-failure]] Rec 10 also recommends NAC (strong, very low)
- Rumack-Matthew nomogram guides single time-point ingestions; less useful for repeated or sustained-release ingestion

| NAC regimen | Schedule | Total |
|---|---|---|
| Standard IV | 150 mg/kg over 1 h → 50 mg/kg over 4 h → 100 mg/kg over 16 h | 300 mg/kg |
| Extended IV (Fontana 2008, for ALF) | 50 mg/kg over 4 h → 125 mg/kg over 19 h → 100 mg/kg over 24 h × 2 days or until INR <1.5 | — |
| Oral (72 h) | 140 mg/kg load → 70 mg/kg every 4 h × 17 doses | 1,330 mg/kg |
| Amanita poisoning (IV) | 150 mg/kg over 15 min → 50 mg/kg over 4 h → 100 mg/kg over 16 h; APAP-style dosing also acceptable | — |

- Duration individualized (key concept): continuing past the protocol may be based on persistent INR >1.5 and encephalopathy. Usual endpoint INR <1.5; alternatives: ALT <50% of peak (or 3 consecutive values <1,000 IU/L), INR <2, undetectable APAP ([[acg-2023-alf]] Table 10 and text)

**Non-APAP ALF and idiosyncratic DILI:**

- **IV NAC in non-APAP ALF** (Rec 7, strong, moderate) — transplant-free survival 52% vs 30% in early coma grade (I–II) ([[acg-2023-alf]])
  - [[aga-2017-acute-liver-failure]] Rec 11 made **no recommendation** (NAC only within trials): 2 RCTs (228 patients), no overall mortality effect; post hoc benefit confined to stage 1–2 HE. ACG 2023 governs.
- DILI: stop the drug immediately; corticosteroids may help with hypersensitivity or autoimmune features (typical culprits minocycline, nitrofurantoin); LiverTox.nih.gov for drug data

**Viral:**

- **HBV reactivation:** start **entecavir- or tenofovir-based** therapy (Rec 8, strong, low); benefit less clear in primary infection (low viral load, immune-mediated injury)
- [[hepatitis-d|Hepatitis D virus (HDV)]] superinfection: no effective therapy beyond HBV antivirals; interferon contraindicated in ALF
- **HSV or VZV:** **empiric IV acyclovir** with grade 2 HE and suggestive features until PCR is obtained (key concept) — do not wait for confirmatory serology. Resistance up to 10% in the immunocompromised → IV foscarnet
- **CMV:** IV ganciclovir · **EBV:** acyclovir or ganciclovir
- **HEV:** supportive; no proven benefit of peginterferon or ribavirin in ALF — LT is the only treatment ([[acg-2023-alf]]); AGA 2017 likewise states there is no treatment. [[easl-2018-hepatitis-e|EASL 2018]]: ribavirin may be considered in severe acute hepatitis E or ACLF (C2).

**Mushroom poisoning (Amanita):** ([[acg-2023-alf]])

- Call poison control; gastric lavage within 1 h if no contraindication (recent surgery, GI hemorrhage, altered mental status); activated charcoal 50 g every 4 h or 25 g every 2 h (12.5 g hourly for tolerability)
- IV fluids to urine output 100–200 mL/h for up to 4–5 days
- **IV silibinin dihemisuccinate as soon as possible** (Rec 9, conditional, very low): within the first 24 h, 20–50 mg/kg/day for 48–96 h, or 5 mg/kg over 1 h then 20 mg/kg/day for 6 days or until transaminases normalize. Not US Food and Drug Administration (FDA)–approved
- **IV penicillin G** if silibinin unavailable (results inferior): continuous infusion 1,000,000 IU/kg on day 1, 1,500,000 IU/kg on days 2 and 3
- IV NAC (table above); hemodialysis, hemoperfusion and plasmapheresis of little benefit

**Wilson disease:**

> [!pearl] Wilson ALF: start LT evaluation at diagnosis
> Medical therapy rarely stabilizes it — chelators (D-penicillamine, trientine) are ineffective in acute decompensation, and plasmapheresis, albumin dialysis, plasma exchange or continuous hemofiltration only temporize ([[acg-2023-alf]]).

- Post-LT patient survival, United Network for Organ Sharing (UNOS) 1987–2008: adults 88.3% at 1 year, 86% at 5 years ([[acg-2023-alf]])

**[[autoimmune-hepatitis|AIH]]:** ([[acg-2023-alf]])

- Acute severe AIH (AS-AIH) = jaundice, no cirrhosis, INR ≥1.5, symptom onset <26 weeks; progresses to ALF in 3%–6%
- **IV corticosteroids** (key concept); for AS-AIH without ALF, prednisone or prednisolone 0.5–1 mg/kg or 60 mg total daily in adults. Must not delay LT evaluation — up to 48% of treated patients need LT
- AS-AIH progressed to ALF → **early LT evaluation**; budesonide and tacrolimus not supported; surveil for infection on steroids
- SURFASA score within 3 days of starting steroids identifies non-responders who should be referred for LT

**SURFASA score** ([[de-martin-2021-surfasa-acute-severe-aih]]):

> **SURFASA = −6.80 + 1.92 × (D0-INR) + 1.94 × (∆%3-INR) + 1.64 × (∆%3-bilirubin)**

- **D0** = the day corticosteroids are **started**, not admission; **∆%3 = (D3 − D0) / D0**. The multivariate model enters the two ∆%3 predictors as **thresholds — ∆%3-bilirubin ≥ −8% and ∆%3-INR ≥ 0.1%** — and the paper does not state outright whether the formula takes them as yes/no terms or as the continuous value (its Methods assign point scores to "the presence of each co-variable").

| SURFASA | Meaning |
|---|---|
| **< −0.9** | Probability of corticosteroid response >75%; LT-free survival 92% |
| **≥ −0.9** | Non-response predicted; LT-free survival 23% |
| **−0.9 to 1.75** | Not discriminant — the score does not decide this patient |
| **> 1.75** | 85%–100% probability of death or LT |

- At −0.9: sensitivity 84%, specificity 88%, positive predictive value 75%, negative predictive value 93%; area under the receiver operating characteristic curve 0.93 (83-patient derivation), 0.95 (42-patient internal validation). Gain over D0-INR or D0-MELD alone was numerical, not significant
- Transaminases do not track response here (unlike chronic AIH); 1 vs 0.5 mg/kg/day steroid made no difference to transplant or death
- ⚠ Retrospective, 23 French centres, internal validation only; upper band >1.5 in the Results, >1.75 in the Discussion. ACG 2023 calls the cohort AS-AIH without ALF, yet 19 of 128 (15%) presented with ALF and HE. [[easl-2025-autoimmune-hepatitis|EASL 2025]] cites only the >1.75 band.

**Pregnancy-related ALF (HELLP/AFLP):** ([[acg-2023-alf]])

- Obstetric emergency: **prompt delivery** + multidisciplinary supportive care
- No improvement after delivery → prompt LT evaluation (suggested); abnormalities can persist for weeks after delivery
- Hepatic bleeding, hematoma or rupture (especially HELLP) may need urgent surgery. Details: [[liver-disease-in-pregnancy]]

**[[budd-chiari-syndrome|BCS]]:** ([[acg-2023-alf]])

- **IV heparin** first, absent contraindications
- Fails anticoagulation → **[[tips|transjugular intrahepatic portosystemic shunt (TIPS)]]** or direct intrahepatic portocaval shunt, preferred over surgical shunts; polytetrafluoroethylene stent preferred (fewer occlusions)
- Angioplasty is particularly effective for membranous-web obstruction
- No response to medical and interventional therapy → LT; post-LT survival similar whether listed Status 1A or not (82% vs 86% at 1 year)

**Ischemic hepatitis:** restore hemodynamics (vasopressors as needed); NAC helped in two case reports, and 8 of 9 spontaneous survivors in a 55-patient ALF Study Group report had received it — not yet supported in larger numbers; LT usually not indicated ([[acg-2023-alf]]).

**Malignant infiltration:** malignancy-directed treatment; LT generally not performed ([[acg-2023-alf]]).

**Indeterminate ALF:**

- On expert re-review, nearly half of "indeterminate" cases had a cause, mostly APAP or AIH ([[acg-2023-alf]])
- Liver biopsy may be warranted; steroids did not improve survival in indeterminate cases
- Consider NAC with low-grade (stage 1–2) HE — indeterminate cases may be APAP-related ([[aga-2017-acute-liver-failure]]); otherwise LT, as spontaneous survival is poor ([[acg-2023-alf]])

### Liver Transplantation

All from [[acg-2023-alf]].

- ALF is listed as **UNOS Status 1A** (Table 6); neither ACG 2023 nor [[aasld-ast-2025-liver-transplant-candidate-evaluation|American Association for the Study of Liver Diseases/American Society of Transplantation (AASLD/AST) 2025]] prints the Status 1A criteria
- Candidacy: multidisciplinary transplant-team decision (hepatology, surgery, psychiatry/social work), medical and psychosocial; no data on alcohol-use-disorder recurrence after LT for ALF — gather collateral history
- **Absolute contraindication:** brain death. **Relative:** multiorgan dysfunction, sepsis, ARDS, [[acute-pancreatitis|pancreatitis]], cancer
- No timely deceased-donor graft (18.2% of Status 1A patients died or became too sick): **living donor LT** may be considered at experienced centers (survival similar to deceased-donor LT); **ABO-incompatible grafts** suggested in a rapidly declining patient (older series: inferior survival, more antibody-mediated rejection)
- Outcomes: 1-year survival 79% (Europe), 84% (US); about 75% at 5 years; most deaths in the first months
- Two-stage LT and auxiliary grafts: experimental, not routine

### High-Volume Plasma Exchange and Liver Support Devices

- **Insufficient evidence for or against routine use** of high-volume plasma exchange (HVPE) or artificial/bioartificial liver support ([[acg-2023-alf]], key concept)
- HVPE (8–12 L or 15% of ideal body weight, with FFP): associated with better transplant-free survival; applicability across etiologies uncertain
- Devices (Molecular Adsorbent Recirculating System, Single-Pass Albumin Dialysis, Prometheus; bioartificial): none FDA-approved — investigational or compassionate use; the only RCT (102 patients) improved 6-month survival only in APAP-ALF
- [[aga-2017-acute-liver-failure]] Rec 9: **no recommendation** — trials only; 7 RCTs (415 patients) showed no survival gain; costly, resource-intensive, potentially toxic

---

## See Also

[[acute-on-chronic-liver-failure]], [[hepatic-encephalopathy]], [[liver-transplantation]], [[wilson-disease]], [[autoimmune-hepatitis]], [[budd-chiari-syndrome]], [[drug-induced-liver-injury]], [[liver-disease-in-pregnancy]], [[acute-fatty-liver-of-pregnancy]], [[acute-pancreatitis]], [[cirrhosis]], [[abnormal-liver-chemistries]], [[ascites]], [[jaundice]], [[portal-hypertension]], [[aki-in-cirrhosis]], [[hepatitis-a]], [[chronic-hepatitis-b]], [[hepatitis-c]], [[hepatitis-d]], [[hepatitis-e]], [[liver-biopsy]], [[cirrhosis-hemostasis]], [[nutrition-in-liver-disease]], [[rifaximin]], [[tips]]

---

## Sources

1. [[acg-2023-alf|ACG 2023: Acute Liver Failure]]
2. [[aga-2017-acute-liver-failure|AGA Institute Guidelines for the Diagnosis and Management of Acute Liver Failure (2017)]]
3. [[acg-2016-liver-disease-pregnancy|ACG Clinical Guideline: Liver Disease and Pregnancy (2016)]]
4. [[aasld-ast-2025-liver-transplant-candidate-evaluation|AASLD AST 2025: Practice Guideline on Adult Liver Transplantation — Candidate Evaluation]]
5. [[aasld-2011-alf|AASLD Position Paper: The Management of Acute Liver Failure — Update 2011]] (historical)
6. [[de-martin-2021-surfasa-acute-severe-aih|Early Liver Transplantation for Corticosteroid Non-Responders with Acute Severe Autoimmune Hepatitis: The SURFASA Score]]
7. [[easl-2018-hepatitis-e|EASL Clinical Practice Guidelines on Hepatitis E Virus Infection (2018)]]
8. [[easl-2025-autoimmune-hepatitis|EASL Clinical Practice Guidelines on the management of autoimmune hepatitis (2025)]]
