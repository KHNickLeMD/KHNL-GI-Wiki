---
title: "Pancreatic Cysts"
category: disease-script
tags: [pancreatic-cysts, ipmn, mcn, serous-cystadenoma, pseudocyst, spn, pancreas, eus-fna, mrcp, surveillance, pancreatic-cancer]
created: 2026-05-19
updated: 2026-12-14
quality_reviewed: 2026-11-30
verified: 2026-12-14
sources: [acg-2018-pancreatic-cysts, colan-hernandez-2020-eus-fna-panc-cyst-antibiotics, asge-2015-antibiotic-prophylaxis, aga-2015-asymptomatic-neoplastic-pancreatic-cysts, iap-2024-kyoto-ipmn, aga-2026-older-adult-cyst-hcc-surveillance, acg-2025-eus-quality]
---

Heterogeneous lesions, mostly found incidentally on cross-sectional imaging: non-neoplastic (pseudocysts), mucinous neoplasms with malignant potential (intraductal papillary mucinous neoplasms [IPMNs], mucinous cystic neoplasms [MCNs]), and non-mucinous neoplasms (serous cystadenomas [SCAs], solid pseudopapillary neoplasms [SPNs], cystic neuroendocrine tumors). Management = cyst typing + risk stratification ([[acg-2018-pancreatic-cysts]]).

## Contents
- [[#Assessment]]
  - [[#Establishing the Diagnosis]]
  - [[#Classification / Typing]]
  - [[#Severity Assessment]]
- [[#Differential Diagnosis]]
- [[#Diagnostics]]
  - [[#Imaging]]
  - [[#EUS-FNA and Cyst Fluid Analysis (Rec 6 — Conditional/VLow)]]
  - [[#Cyst Ablation]]
- [[#Therapeutics]]
  - [[#Who Does Not Need Further Evaluation or Surveillance (Recs 4 & 5)]]
  - [[#Surveillance Program — Who, What, How Often (Recs 9, 13, 14)]]
  - [[#When to Refer to Multidisciplinary Group and Consider Surgery (Rec 11 — Strong/VLow)]]
  - [[#When to Stop Surveillance (Recs 15 & 16)]]
  - [[#Where AGA 2015 Differs — and Why This Page Follows ACG]]
  - [[#Post-Surgical Surveillance (Recs 17–20)]]
- [[#See Also]]
- [[#Sources]]

---

## Assessment

### Establishing the Diagnosis

- **Frequency:** 2.4–13.5% prevalence in asymptomatic populations; 40% on magnetic resonance imaging (MRI) in patients >70 y scanned for other reasons; cysts >2 cm only 0.8%. Most incidental cysts are side-branch IPMNs.
- **Low baseline risk:** Surveillance, Epidemiology, and End Results (SEER) estimate — 0.25% probability of malignancy at time of imaging; conversion to invasive cancer 0.24%/y.
- **Symptoms:** most cysts are asymptomatic — use caution attributing symptoms to a cyst (Rec 1; Conditional, very low quality).
- **Imaging:** MRI/[[mri-mrcp|magnetic resonance cholangiopancreatography (MRCP)]] first; [[endoscopic-ultrasound|endoscopic ultrasound (EUS)]] ± fine-needle aspiration (FNA) when the diagnosis is unclear or high-risk features are present (see [[#Imaging]]).
- Approach per [[acg-2018-pancreatic-cysts|American College of Gastroenterology (ACG) 2018]] Figure 1:

```mermaid
flowchart TD
    S(["Cyst seen on imaging"]) -- "Radiographic diagnosis of a non-neoplastic cyst<br/>or classic imaging features of a serous cystadenoma<br/>(microcystic appearance with a central stellate scar)" --> NF(["No further evaluation<br/>unless symptomatic"])
    S --> J["Is there obstructive jaundice?<br/>Associated solid mass?"]
    S --> P["Is there a history of pancreatitis?"]
    J -- "Yes" --> R1(["Refer to multidisciplinary group<br/>and consider EUS ± FNA"])
    P -- "Yes: probable pseudocyst" --> PC(["Follow clinically"])
    P -- "Yes: concern for cystic neoplasm as a cause<br/>for acute pancreatitis (unusual cystic features<br/>or present at initial onset of acute pancreatitis)" --> E1(["EUS ± FNA and consider referral<br/>to a multidisciplinary group"])
    J -- "No" --> F(["Check main duct, cyst size<br/>and duct caliber (next flowchart)"])
    P -- "No" --> F
    class S start
    class J,P test
    class R1,PC,E1,F act
    class NF stop
```
*Approach to a patient with a pancreatic cyst: first branch points*
*Source: redrawn from the ACG 2018 pancreatic cyst approach algorithm, with its footnotes*
*[[acg-2018-pancreatic-cysts|ACG 2018 Pancreatic Cysts Guideline]]*
*EUS = endoscopic ultrasound · FNA = fine-needle aspiration*

- Occasionally benign lesions look solid; diagnosis unclear → EUS ± FNA (Figure 1 footnote).

```mermaid
flowchart TD
    F0(["No jaundice, solid mass<br/>or pancreatitis"]) --> F1["Any of: main duct diameter > 5 mm,<br/>cyst ≥ 3 cm, change in main duct<br/>caliber with upstream atrophy?"]
    F1 -- "Yes" --> E2(["EUS ± FNA and consider referral<br/>to multidisciplinary group"])
    E2 --> H["Is there main duct involvement or<br/>patulous ampulla? Cytology with<br/>high-grade dysplasia or pancreatic<br/>cancer? Mural nodule?"]
    H -- "Yes" --> R2(["Refer to multidisciplinary group"])
    H -- "No" --> M6(["MRI in 6 months"])
    F1 -- "No" --> Z["What is the size<br/>of the largest cyst?"]
    Z -- "< 1 cm" --> M2(["MRI in 2 years"])
    Z -- "1–2 cm" --> M1(["MRI in 1 year"])
    Z -- "2–3 cm" --> Q["Is the cyst clearly<br/>IPMN or MCN?"]
    Q -- "Yes" --> ME(["MRI or EUS in 6–12 months"])
    Q -- "No" --> E3["EUS ± FNA"]
    E3 -- "IPMN/MCN" --> ME
    E3 -- "Serous cystadenoma" --> NF2(["No further evaluation<br/>unless symptomatic"])
    class F0 start
    class F1,H,Z,Q,E3 test
    class E2,R2,M6,M2,M1,ME act
    class NF2 stop
```
*Approach to a pancreatic cyst without jaundice, solid mass or pancreatitis*
*Source: redrawn from the ACG 2018 pancreatic cyst approach algorithm*
*[[acg-2018-pancreatic-cysts|ACG 2018 Pancreatic Cysts Guideline]]*
*EUS = endoscopic ultrasound · FNA = fine-needle aspiration · MRI = magnetic resonance imaging · IPMN = intraductal papillary mucinous neoplasm · MCN = mucinous cystic neoplasm*

### Classification / Typing

| Cyst type | Clinical | Imaging | Aspirate | Malignant potential |
|---|---|---|---|---|
| **Pseudocyst** | [[acute-pancreatitis\|Acute]] and/or [[chronic-pancreatitis\|chronic pancreatitis]] | Fluid ± debris | Brown; high amylase/lipase; low carcinoembryonic antigen (CEA) | None |
| **SCA** | 75% women; 6th decade | Microcystic/honeycomb (oligocystic less common); central scar in <30% | Low CEA, low amylase/lipase | Serous cystadenocarcinoma 0.1% (>2,500 SCAs) |
| **[[intraductal-papillary-mucinous-neoplasm\|IPMN]], side branch** | Men = women; 7th decade; most common incidental cyst; may be multifocal | Communicates with the main pancreatic duct (MPD) | High CEA, high amylase | Low risk of progression |
| **IPMN, main duct** | Much less common | Dilated MPD, may be segmental; patulous orifice in 50% | — | High-grade dysplasia (HGD) or cancer in 38–68% of resected specimens |
| **IPMN, mixed** | Rare | Side-branch + main-duct IPMN | — | Same as main duct |
| **MCN** | Almost exclusively women; 5th–7th decade | Body/tail; unilocular ± septations or wall calcification; no MPD communication (histology: ovarian-type stroma) | High CEA, variable amylase | HGD/cancer in 10% of 90 resected; none if <3 cm with normal serum carbohydrate antigen 19-9 (CA 19-9) and no concerning features |
| **SPN** | 10:1 women:men; most in their 20s (wide age range) | Single, anywhere in pancreas; small = solid, larger = mixed solid-cystic | — | Aggressive in ~10% (vascular 4.6%, lymph node 1.6%, distant metastases 7.7%); 5-y disease-specific survival >98% |
| **Cystic pancreatic [[gastroenteropancreatic-neuroendocrine-tumors\|neuroendocrine tumor]]** | Usually non-functioning; men = women; 5th–6th decade; sporadic or multiple endocrine neoplasia type 1 (MEN1) | Solid, cystic or mixed | Low CEA, low amylase/lipase; neuroendocrine cytology | Not stated |

*Pancreatic cyst types and their distinguishing features*
*Source: ACG 2018 Table 2, with risk figures from its text*
*[[acg-2018-pancreatic-cysts|ACG 2018 Pancreatic Cysts Guideline]]*
*SCA = serous cystadenoma · IPMN = intraductal papillary mucinous neoplasm · MCN = mucinous cystic neoplasm · SPN = solid pseudopapillary neoplasm · CEA = carcinoembryonic antigen · MPD = main pancreatic duct · HGD = high-grade dysplasia · CA 19-9 = carbohydrate antigen 19-9 · MEN1 = multiple endocrine neoplasia type 1*

- **Pseudocyst vs neoplasm:** a neoplasm causes unexplained pancreatitis in up to 20% of people >40 y; uncertain → EUS-FNA. Symptomatic pseudocysts → most treated by endoscopic drainage instead of surgery.
- **Macrocystic SCA** can mimic IPMN/MCN → cyst fluid analysis to confirm.
- **IPMN (any type), meta-analysis of 3,236:** pooled cumulative HGD or cancer 0.02% / 3.12% / 7.77% at 1 / 5 / 10 y (low risk) vs 1.95% / 9.77% / 24.68% (high risk = mural nodule or dilated MPD).
- **Concomitant cancer** anatomically separate from the cyst occurs with IPMN (2% in ~350 patients; 4% over 17 y), not MCN → image the whole parenchyma. IPMN risk criteria, Kyoto intervals and resection: [[intraductal-papillary-mucinous-neoplasm]].
- **Cystic neuroendocrine tumor:** EUS-FNA often needed for diagnosis.

### Severity Assessment

Three ACG lists for IPMN/MCN overlap but are not the same ([[acg-2018-pancreatic-cysts]]):

| Feature | Table 3 high-risk (Rec 14: increased surveillance or referral) | Rec 11 (Strong, very low quality): EUS ± FNA and/or multidisciplinary referral | Rec 10 (Conditional, very low quality): short-interval MRI or EUS ± FNA |
|---|---|---|---|
| [[jaundice\|Jaundice]] secondary to the cyst | ✓ | ✓ | — |
| Acute pancreatitis secondary to the cyst | ✓ | ✓ | — |
| Serum CA 19-9 elevated, no benign cause (Rec 11: "significantly elevated") | ✓ | ✓ | — |
| Mural nodule or solid component, in the cyst **or** parenchyma | ✓ | ✓ | — |
| MPD diameter **>5 mm** | ✓ | ✓ | — |
| Change in main duct caliber with upstream atrophy | ✓ | — | — |
| Focal pancreatic duct dilation concerning for main-duct IPMN or an obstructing lesion | — | ✓ | — |
| Size **≥3 cm** | ✓ | ✓ | — |
| Growth **≥3 mm/y** (Rec 10 prints **>3 mm/y**) | ✓ | — | ✓ |
| New-onset or worsening diabetes mellitus (DM) | — | — | ✓ |
| HGD or [[pancreatic-cancer\|pancreatic cancer]] on cytology | ✓ | ✓ | — |

*Concerning features in IPMN/MCN and the action each list triggers*
*Source: ACG 2018 Table 3 and Recommendations 10, 11 and 14*
*[[acg-2018-pancreatic-cysts|ACG 2018 Pancreatic Cysts Guideline]]*
*CA 19-9 = carbohydrate antigen 19-9 · MPD = main pancreatic duct · IPMN = intraductal papillary mucinous neoplasm · MCN = mucinous cystic neoplasm · DM = diabetes mellitus · HGD = high-grade dysplasia · EUS = endoscopic ultrasound · FNA = fine-needle aspiration · MRI = magnetic resonance imaging*

> [!pitfall] Growth is a Rec 10 trigger, not Rec 11
> Rec 11 omits growth rate. Rapid growth → short-interval MRI or EUS ± FNA within 6 months; referral if concerning features or ongoing rapid growth follow. Figure 2 refers straight away only for growing cysts ≥2 cm (surveillance table below; [[acg-2018-pancreatic-cysts]]).

- **Supporting data:** mural nodule odds ratio (OR) 9.3 for HGD/cancer; MPD >6 mm OR 7.27 (ACG chooses a conservative >5 mm cutoff); CA 19-9 >37 U/mL sensitivity 40%, specificity 89%, OR 4.34.
- **Size ≥3 cm:** many such cysts may still be surveyed absent other features — referral is to discuss surgery vs surveillance.
- **Growth:** ≥2 mm/y carried higher risk in two retrospective studies; interobserver variability in cyst size can reach 4 mm.
- **DM:** ~1% of adults >50 y with new-onset DM develop pancreatic cancer within 3 y → MRI or EUS at 6 months; cyst size stable, or no concerning features → back to standard surveillance.

---

## Differential Diagnosis

*Workup: see the flowcharts under [[#Establishing the Diagnosis]].*

- **Cyst types** (pseudocyst, SCA, IPMN, MCN, SPN, cystic neuroendocrine tumor) and their distinguishing features: [[#Classification / Typing]].
- **Very rare cysts, no known malignancy risk:** simple cysts with true epithelial lining, lymphoepithelial cysts, mucinous non-neoplastic cysts.
- **Mimics:** pancreatic ductal adenocarcinoma and the extremely rare acinar cell carcinoma with cystic degeneration.

---

## Diagnostics

### Imaging

| Modality | Role | Performance |
|---|---|---|
| **MRI/MRCP** | Test of choice (Rec 2; Conditional, very low quality): no radiation; best for MPD–cyst communication; better than computed tomography (CT) for internal morphology; insensitive for calcification | Cyst type 40–50%; benign vs malignant 55–76% (Rec 3); IPMN vs other cysts sensitivity 96% |
| **Pancreatic-protocol CT** | Excellent alternative when MRI not possible (Rec 2) | Benign vs malignant 71–80%; MPD communication sensitivity 80% |
| **EUS without FNA** | Alternative when MRI not possible; not first-line for a small cyst with clear diagnosis and no concerning features; more accurate than MRI for mural nodules | Benign vs malignant 65–96% |
| **Positron emission tomography (PET)/CT** | Insufficient evidence for routine use | — |
| **[[ercp\|Endoscopic retrograde cholangiopancreatography (ERCP)]]** | No longer recommended for diagnosis or surveillance; limited role in main-duct IPMN | — |

*Imaging modalities for pancreatic cysts*
*Source: ACG 2018 Recommendations 2–3 and summary of evidence*
*[[acg-2018-pancreatic-cysts|ACG 2018 Pancreatic Cysts Guideline]]*
*MRI = magnetic resonance imaging · MRCP = magnetic resonance cholangiopancreatography · MPD = main pancreatic duct · CT = computed tomography · EUS = endoscopic ultrasound · FNA = fine-needle aspiration · IPMN = intraductal papillary mucinous neoplasm · PET = positron emission tomography · ERCP = endoscopic retrograde cholangiopancreatography*

- **Indeterminate cyst** → second imaging modality or EUS cyst fluid analysis (Rec 2). Imaging alone (MRI, CT or EUS without FNA) is limited for cyst type and malignancy (Rec 3).
- **Nodule vs mucin on EUS:** mucin = smooth, well-defined hyperechoic rim with hypoechoic center; true nodule = ill-defined borders, isoechoic or hyperechoic center. Contrast-enhanced EUS also helps but is not Food and Drug Administration (FDA)-approved for this.
- Adding EUS ± FNA to CT or MRI raised diagnostic accuracy for cystic neoplasms by 36% and 54%. Technique: [[endoscopic-ultrasound]].

### EUS-FNA and Cyst Fluid Analysis (Rec 6 — Conditional/VLow)

- **When:** diagnosis unclear **and** result likely to alter management (Rec 6; Conditional, very low quality). Not for a classic pseudocyst or SCA.

| Test | Use | Performance |
|---|---|---|
| **CEA** | Mucinous (IPMN/MCN) vs other cysts (Rec 6) | Cutoff 192 ng/mL: sensitivity 63%, specificity 93%. >800 ng/mL (mucinous) or <5 ng/mL (non-mucinous): specificity >95%, sensitivity 50% |
| **Amylase** | Exclude pseudocyst | <250 IU/L excludes pseudocyst in 98% |
| **Cytology** | HGD or cancer when imaging alone is insufficient to warrant surgery (Rec 7; Conditional, very low quality) | Pancreatic cancer: sensitivity 64.8%, specificity 90.6%; only 34% of samples adequately cellular |
| **KRAS and/or GNAS mutation** | Identify IPMN/MCN when diagnosis unclear and result would change management (Rec 8; Conditional, very low quality) | Sensitivity 84–96%, specificity 80–100% (highly sensitive techniques); better combined with clinical features; costly |

*Cyst fluid tests after EUS-FNA*
*Source: ACG 2018 Recommendations 6–8 and summary of evidence*
*[[acg-2018-pancreatic-cysts|ACG 2018 Pancreatic Cysts Guideline]]*
*CEA = carcinoembryonic antigen · IPMN = intraductal papillary mucinous neoplasm · MCN = mucinous cystic neoplasm · HGD = high-grade dysplasia · SCA = serous cystadenoma*

> [!pearl] Cyst fluid CEA and mutations type the cyst, not its grade
> CEA cannot identify HGD or cancer (sensitivity 65%, specificity 66% in 504 patients), and KRAS/GNAS testing has not helped determine cancer risk — send cytology for that ([[acg-2018-pancreatic-cysts]]).

- Other fluid markers (CA 72-4, CA 125, CA 19-9, CA 15-3): less accurate than CEA, not routine. EchoBrush cytology brush: not recommended (variable results, high adverse-event rate in some studies).
- **Antibiotic prophylaxis:** American Society for Gastrointestinal Endoscopy (ASGE) 2015 *suggests* antibiotics before EUS-FNA of pancreatic or peripancreatic cysts (ASGE Rec 7; Low quality), often continued 3–5 days. A later randomized controlled trial (RCT) ([[colan-hernandez-2020-eus-fna-panc-cyst-antibiotics|Colán-Hernández 2020]], n=226) found placebo non-inferior to ciprofloxacin (infection 0.44%, the one case on placebo), and the newer [[acg-2025-eus-quality|ACG/ASGE 2025 EUS quality indicators]] rate prophylaxis **not routinely indicated** for pancreatic cystic lesions (Table 4) — consider it in immunosuppressed patients, numerous comorbidities, incompletely aspirated cysts, or ascites. Detail: [[antibiotic-prophylaxis-endoscopy]].

### Cyst Ablation

- Ethanol ± paclitaxel: resolution in 33–79%; adverse events ~12% (fever, abdominal pain, pancreatitis, peritonitis, splenic and [[portal-vein-thrombosis|portal vein thrombosis]]).
- Not shown to remove progression risk (one cancer after alcohol ablation); IPMN cancer risk elsewhere in the gland → surveillance still needed.
- **Insufficient evidence for routine use**; consider only if the patient refuses or is not a candidate for surgery, ideally in a clinical trial.

---

## Therapeutics

### Who Does Not Need Further Evaluation or Surveillance (Recs 4 & 5)

- **Not medically fit for surgery** → no further evaluation of an incidental cyst, whatever its size (Rec 4; Strong, low quality). Exception: symptomatic cysts (e.g., palliative stenting for jaundice).
- **Asymptomatic pseudocyst** (initial imaging + clinical history) or **very-low-risk cyst such as SCA** → no treatment or further evaluation (Rec 5; Conditional, low quality). SCA must show classic features (microcystic, central stellate scar); unclear → EUS-FNA with cyst fluid analysis first.

### Surveillance Program — Who, What, How Often (Recs 9, 13, 14)

- **Who:** surgically fit patients with asymptomatic presumed IPMN or MCN (Rec 9; Conditional, very low quality). Before starting, weigh malignancy risk, life expectancy, comorbidity and surgical candidacy; the value of surveillance is unproven.
- **Modality:** MRCP preferred; EUS if the patient cannot or chooses not to have MRI (Rec 13; Conditional, very low quality).
- **Interval:** by largest cyst size when no concerning features are present (Rec 14; Conditional, very low quality):

| Largest Cyst Size | Initial Surveillance Interval | If Stable Size and Appearance | If Growth ≥3 mm/year |
|---|---|---|---|
| <1 cm | MRI q2 years × 4 years | Consider lengthening of interval imaging | Consider shorter interval with MRI or EUS±FNA within 6 months; if stable → MRI in 1 year, then return to original surveillance based on cyst size |
| 1–2 cm | MRI q1 year × 3 years | MRI q2 years × 4 years; if stable, consider lengthening of interval | Consider shorter interval with MRI or EUS±FNA within 6 months; if stable → MRI in 1 year, then return to original surveillance based on cyst size |
| 2–3 cm | MRI or EUS q6–12 months × 3 years | MRI q1 year × 4 years; if stable, consider lengthening of interval | Refer to multidisciplinary group and consider EUS±FNA |
| >3 cm | Consider referral to multidisciplinary group, and MRI alternating with EUS q6 months × 3 years | MRI alternating with EUS q year × 4 years; if stable, consider lengthening of interval | Refer to multidisciplinary group and consider EUS±FNA |

*Surveillance of presumed IPMN or MCN by largest cyst size*
*Source: redrawn as a table from ACG 2018 Figure 2*
*[[acg-2018-pancreatic-cysts|ACG 2018 Pancreatic Cysts Guideline]]*
*MRI = magnetic resonance imaging · EUS = endoscopic ultrasound · FNA = fine-needle aspiration · IPMN = intraductal papillary mucinous neoplasm · MCN = mucinous cystic neoplasm*

- **Same modality each time** (Figure 2 footnote): MRI size agreement between radiologists kappa 0.59 (median difference 4 mm); CT vs MRI median difference 1.5 mm.

> [!pitfall] Kyoto IPMN intervals are not the US standard
> The non-US [[iap-2024-kyoto-ipmn|International Association of Pancreatology (IAP) 2024 Kyoto]] guideline uses different IPMN size bands (<20, 20–<30, ≥30 mm) and intervals, and allows stopping for a stable cyst <20 mm after 5 y. ACG 2018 governs this page; Kyoto detail: [[intraductal-papillary-mucinous-neoplasm]].

### When to Refer to Multidisciplinary Group and Consider Surgery (Rec 11 — Strong/VLow)

- **IPMN/MCN with any Rec 11 feature** (jaundice, pancreatitis or raised CA 19-9 from the cyst; nodule/solid component; MPD >5 mm; focal duct dilation; ≥3 cm; HGD/cancer on cytology — table under [[#Severity Assessment]]) → EUS ± FNA and/or multidisciplinary referral (Strong, very low quality).
- **Jaundice from the cyst** → urgent referral; **HGD or cancer on cytology** → urgent referral to a multidisciplinary pancreatic group.
- **SPN** → refer to a multidisciplinary group for resection (Rec 12; Strong, low quality), at a high-volume center.
- Multidisciplinary input changed the plan from surgery to surveillance in 30%. Threshold for distal pancreatectomy (body/tail) may be lower than for pancreaticoduodenectomy (head).
- **Where:** tertiary center, high-volume surgeon — pancreaticoduodenectomy mortality ~11–15% low-volume/inexperienced vs ~1–5% high-volume.

### When to Stop Surveillance (Recs 15 & 16)

**ACG 2018:**

- **No longer a surgical candidate** → stop (Rec 15; Strong, very low quality).
- **>75 y** → reasonable to assess the utility of ongoing surveillance; **76–85 y** → individualized, with an informed discussion of surgery, personal morbidity/mortality and risk of progression (Rec 16; Conditional, very low quality).
- Stable cysts with no concerning features → intervals may be lengthened; insufficient evidence to stop after 5 y in a still surgically fit patient.

**Older adults and comorbidity — [[aga-2026-older-adult-cyst-hcc-surveillance|American Gastroenterological Association (AGA) 2026 Clinical Practice Update (CPU)]]** — newer US position where it differs from ACG; ungraded Best Practice Advice (BPA), expert opinion:

| Situation | AGA 2026 advice |
|---|---|
| Significant comorbidity = **age-adjusted Charlson comorbidity index (AACCI) ≥3–5**, any age, incidental cyst (esp. low risk) | Counsel **against** routine surveillance (BPA 1) |
| **>65 y**, cyst **≤15 mm**, stable **5 y**, no worrisome features/high-risk stigmata (IAP definitions) | **Consider stopping** after detailed shared decision-making (BPA 2) |
| **>75 y**, cyst **<30 mm**, stable **5 y**, no worrisome features/high-risk stigmata | Discuss the questionable value; **may stop** if the patient understands the small population-specific risk of cancer or HGD (BPA 3) |
| New significant comorbidity that may preclude resection, at any point — even with prior worrisome features/high-risk stigmata, if no HGD or cancer | Discuss stopping (BPA 4) |

*When to stop surveillance of a pancreatic cyst in older or comorbid adults*
*Source: AGA 2026 CPU Best Practice Advice 1–4*
*[[aga-2026-older-adult-cyst-hcc-surveillance|AGA 2026 CPU: Pancreatic Cyst and HCC Surveillance in Older Adults]]*
*AACCI = age-adjusted Charlson comorbidity index · BPA = Best Practice Advice · IAP = International Association of Pancreatology · HGD = high-grade dysplasia*

- **Stable** = no growth of **3 mm or more per year or 6 mm or more in 2 years** (BPAs 2–3).
- Authors' reading of the AACCI range: **≥5** = strong indicator to stop; **3–4** = detailed discussion.
- **Contradiction:** ACG 2018 finds insufficient evidence to stop after 5 y in fit patients; AGA 2026 (newer, US) allows it in older adults with small stable cysts. Kyoto (non-US) uses a stable cyst <20 mm after 5 y, or life expectancy <10 y. Pathway (its figure draws ≥65/≥75 where BPAs say >65/>75): [[aga-2026-older-adult-cyst-hcc-surveillance#PCL Surveillance Algorithm (Figure 1)|AGA 2026 Figure 1]].

### Where AGA 2015 Differs — and Why This Page Follows ACG

[[aga-2015-asymptomatic-neoplastic-pancreatic-cysts|AGA 2015]] (asymptomatic neoplastic cysts only) sets different thresholds; ACG 2018 is newer in the same tier and governs this page.

| Decision | ACG 2018 — this page | AGA 2015 (all Conditional, very low quality unless stated) |
|---|---|---|
| EUS-FNA trigger | **Any one** Rec 11 feature | **At least 2** of size ≥3 cm, dilated MPD, solid component (Rec 3) |
| Surveillance interval | Size-stratified, MRI q2 y (<1 cm) to MRI/EUS q6 months (>3 cm) | MRI at 1 y, then q2 y to 5 y if unchanged (Rec 2: cysts <3 cm without solid component or dilated duct; its Summary: "cyst of any size") |
| Stopping | No longer a surgical candidate; assess at >75 y | No significant change after 5 y, or no longer a surgical candidate (Rec 6) |
| Surgery | Multidisciplinary referral on any Rec 11 feature | Solid component **and** dilated duct, and/or concerning EUS-FNA (Rec 7) |
| Expert center for surgery | Tertiary, high-volume center | Yes (Rec 8 — the only **Strong** recommendation) |
| After resection | All resected IPMN surveyed (Rec 19) | Invasive cancer or dysplasia → MRI q2 y (Rec 9); no HGD/malignancy → against routine surveillance (Rec 10; applies only without mixed-duct IPMN or strong family history) |

*ACG 2018 vs AGA 2015 on asymptomatic neoplastic cysts*
*Source: ACG 2018 Recommendations 11, 14–16, 19 and AGA 2015 Recommendations 2–3, 6–10*
*[[aga-2015-asymptomatic-neoplastic-pancreatic-cysts|AGA 2015 Asymptomatic Neoplastic Pancreatic Cysts Guideline]] · [[acg-2018-pancreatic-cysts|ACG 2018 Pancreatic Cysts Guideline]]*
*ACG = American College of Gastroenterology · AGA = American Gastroenterological Association · EUS = endoscopic ultrasound · FNA = fine-needle aspiration · MPD = main pancreatic duct · MRI = magnetic resonance imaging · IPMN = intraductal papillary mucinous neoplasm · HGD = high-grade dysplasia*

- **AGA features (unselected cysts):** size ≥3 cm ~3× and solid component ~8× malignancy risk; dilated duct had no significant association but was kept from resected-IPMN series. AGA gives no diameter for "dilated".
- AGA 2015 decision tool (differs from its own Rec 7): [[aga-2015-asymptomatic-neoplastic-pancreatic-cysts#Clinical Decision Support Tool|AGA 2015 decision support tool]].

### Post-Surgical Surveillance (Recs 17–20)

| Resected lesion | Follow-up (ACG 2018) |
|---|---|
| SCA, pseudocyst, other benign cyst | None (Rec 17; Strong, very low quality) |
| MCN without pancreatic cancer (low-, intermediate- or high-grade dysplasia) | None (Rec 18; Strong, low quality) |
| MCN with invasive cancer | No new MCN risk, but ~25% recurrence of the original cancer → pancreatic cancer surveillance for 5 y, none after |
| IPMN, any | Surveillance required (Rec 19; Strong, very low quality) |
| IPMN with pancreatic cancer | Recurrence 17–65% → per pancreatic cancer guidelines |
| IPMN with HGD | Recurrence 13–31% → MRI or EUS every 6 months |
| IPMN with low- or intermediate-grade dysplasia | Recurrence 0–22%; insufficient evidence to support no surveillance. No remnant IPMN → MRI every 24 months; remnant IPMN → by largest remnant cyst (surveillance table above), shortest interval (e.g., 1.5 cm → yearly) |
| SPN | Yearly for at least 5 y, then eventual cessation (Rec 20; Conditional, very low quality) |

*Post-resection follow-up by final pathology*
*Source: ACG 2018 Recommendations 17–20 and summary of evidence*
*[[acg-2018-pancreatic-cysts|ACG 2018 Pancreatic Cysts Guideline]]*
*SCA = serous cystadenoma · MCN = mucinous cystic neoplasm · IPMN = intraductal papillary mucinous neoplasm · HGD = high-grade dysplasia · MRI = magnetic resonance imaging · EUS = endoscopic ultrasound · SPN = solid pseudopapillary neoplasm*

**AGA 2026 after resection** (newer US position where it differs):
- **No HGD or cancer** → remnant cysts per BPAs 2–3 (counting pre-resection surveillance), with a discussion of stopping after 5 y of stability (BPA 5). Authors: expert opinion, not fully aligned with international guidelines.
- **HGD** → MRI/MRCP every 6 months for 2 y, then annually, while a candidate for completion pancreatectomy (BPA 6).
- **Cancer** → remnant surveillance per oncologic guidelines (BPA 6).
- **Resected HGD or cancer** → discuss stopping with oncology after 5 y of remnant stability without worrisome features/high-risk stigmata (BPA 6). Pathway: [[aga-2026-older-adult-cyst-hcc-surveillance#PCL Surveillance Algorithm (Figure 1)|AGA 2026 Figure 1B]].

---

## See Also

[[intraductal-papillary-mucinous-neoplasm]], [[acute-pancreatitis]], [[chronic-pancreatitis]], [[pancreatic-cancer]], [[pancreatic-cancer-screening]], [[endoscopic-ultrasound]], [[ercp]], [[mri-mrcp]], [[antibiotic-prophylaxis-endoscopy]], [[gastroenteropancreatic-neuroendocrine-tumors]], [[portal-vein-thrombosis]], [[jaundice]]

---

## Sources

1. [[acg-2018-pancreatic-cysts|ACG 2018: Diagnosis and Management of Pancreatic Cysts]]
2. [[colan-hernandez-2020-eus-fna-panc-cyst-antibiotics|Colán-Hernández 2020: Antibiotic Prophylaxis Is Not Required for EUS-FNA of Pancreatic Cystic Lesions (RCT)]]
3. [[asge-2015-antibiotic-prophylaxis|ASGE Guideline: Antibiotic Prophylaxis for GI Endoscopy (2015)]]
4. [[aga-2015-asymptomatic-neoplastic-pancreatic-cysts|AGA Institute Guideline on the Diagnosis and Management of Asymptomatic Neoplastic Pancreatic Cysts (2015)]]
5. [[iap-2024-kyoto-ipmn|International Evidence-Based Kyoto Guidelines for the Management of Intraductal Papillary Mucinous Neoplasm of the Pancreas (2024)]]
6. [[aga-2026-older-adult-cyst-hcc-surveillance|AGA Clinical Practice Update on Surveillance of Pancreatic Cystic Lesions and Hepatocellular Carcinoma in Older Adults: Expert Review (2026)]]
7. [[acg-2025-eus-quality|ACG/ASGE 2025: Quality Indicators for EUS]]
