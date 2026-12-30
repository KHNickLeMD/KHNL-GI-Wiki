---
title: "LI-RADS"
category: concept
tags: [li-rads, hcc, liver, imaging, mri, ct, ceus, surveillance, cirrhosis, hpb]
created: 2026-06-01
updated: 2026-12-30
sources: [aasld-2023-hcc, acg-2024-focal-liver-lesions, nccn-2026-hcc, acr-2018-li-rads-ct-mri-core, acr-2024-li-rads-us-surveillance-core, acr-li-rads-lexicon]
---

**Liver Imaging Reporting and Data System (LI-RADS)** is the standardized framework for reporting liver observations on contrast-enhanced computed tomography (CT)/magnetic resonance imaging (MRI) in patients **at risk for [[hepatocellular-carcinoma|hepatocellular carcinoma (HCC)]]**. Each observation gets a probability category (LR-1 → LR-5, plus LR-M and LR-TIV) that maps directly to a management action — allowing HCC to be diagnosed **noninvasively, without biopsy**, in the at-risk population ([[aasld-2023-hcc]] Guidance Statement [GS] 16a; [[nccn-2026-hcc]]).

## Contents

- [[#Applicability]]
- [[#Major Features]]
  - [[#Assigning a Category — CT/MRI Diagnostic Table]]
  - [[#LR-5 Criteria by Size]]
  - [[#What the Criteria Can and Cannot Do]]
- [[#Categories and Management]]
  - [[#Categories Assigned Before the Table]]
  - [[#Ancillary Features and Tiebreaks]]
- [[#Imaging Modality]]
- [[#Pitfalls]]
- [[#See Also]]
- [[#Sources]]

---

## Applicability

LI-RADS is valid **only** in the at-risk population (Figure 7, [[aasld-2023-hcc]]).

| Apply LI-RADS | Do **not** apply (→ diagnosis requires pathology) |
|---|---|
| **[[cirrhosis\|Cirrhosis]]** of any etiology (except the exclusions at right) | Non-cirrhotic patients **without** chronic hepatitis B virus (HBV) infection |
| [[chronic-hepatitis-b\|Chronic HBV]] at intermediate/high HCC risk (**PAGE-B ≥10**) | Cirrhosis from **congenital hepatic fibrosis** or **vascular/cardiogenic** causes; age **<18 y** ([[nccn-2026-hcc]]) |
| Current or prior history of HCC | Non-cirrhotic HBV with PAGE-B ≤9 (not validated) |

- **US guideline difference:** the American College of Radiology (ACR) LI-RADS v2018 core applies the system to **any** chronic HBV infection (including adult liver transplant candidates and recipients), with no PAGE-B cut-point ([[acr-2018-li-rads-ct-mri-core]]); the American Association for the Study of Liver Diseases (AASLD) 2023 restricts non-cirrhotic HBV to PAGE-B ≥10.

- Evidence for the HBV cut-point: in 280 patients with non-cirrhotic HBV, an LR-5 observation was HCC with **>90%** probability when **PAGE-B ≥10** (intermediate–high risk).
- **GS 17 (Level 1, Strong):** absent cirrhosis or at-risk chronic HBV, HCC diagnosis **must be confirmed by pathology** — noninvasive imaging criteria have insufficient accuracy.
- **GS 16c (Level 3, Weak):** AASLD advises **against** biomarkers — alpha-fetoprotein (AFP) alone or liquid biopsy — to make the diagnosis of HCC.

---

## Major Features

Four major features drive categorization; size is the fifth axis, because imaging accuracy falls off in lesions <2 cm.

| Major feature | Definition as given by AASLD 2023 / National Comprehensive Cancer Network (NCCN) |
|---|---|
| **Arterial phase hyperenhancement (APHE)** | **Nonrim** APHE — required for LR-5. Rim APHE points away from HCC (see LR-M) |
| **Nonperipheral washout** | Hypoenhancement on portal venous or delayed phase, not peripheral |
| **Enhancing capsule** | Enhancing rim around the observation on portal venous/delayed phase |
| **Threshold growth** | **≥50% size increase of a mass in ≤6 months** ([[acr-2018-li-rads-ct-mri-core]]). Simplified in v2018, and now **the same definition in AASLD, OPTN and LI-RADS**. Growth falling short of it is **subthreshold growth** — not a major feature, but an ancillary feature favoring malignancy |

- APHE + washout are the features **most strongly associated** with HCC, with high specificity and positive predictive value (PPV) in lesions **≥1 cm** ([[aasld-2023-hcc]]).
- LI-RADS also supplies separate criteria for **major vascular invasion** (→ LR-TIV), because tumor in the vein may not show the parenchymal features ([[nccn-2026-hcc]]).

### Assigning a Category — CT/MRI Diagnostic Table

Read down the two APHE columns, across to the observation size, then down to the count of **additional** major features (enhancing capsule, nonperipheral washout, threshold growth). This is the grid that assigns LR-3, LR-4, and LR-5.

| Additional major features | No APHE, <20 mm | No APHE, ≥20 mm | Nonrim APHE, <10 mm | Nonrim APHE, 10–19 mm | Nonrim APHE, ≥20 mm |
|---|---|---|---|---|---|
| **None** | LR-3 | LR-3 | LR-3 | LR-3 | **LR-4** |
| **One** | LR-3 | LR-4 | LR-4 | **LR-4 *or* LR-5** † | **LR-5** |
| **≥ Two** | LR-4 | LR-4 | LR-4 | **LR-5** | **LR-5** |

*LI-RADS CT/MRI diagnostic table for observations in at-risk patients*
*Source: table from the AASLD 2023 HCC guidance LI-RADS classification figure (ACR Committee on LI-RADS)*
*[[aasld-2023-hcc|AASLD 2023 HCC Guidance]]*
*LI-RADS = Liver Imaging Reporting and Data System · LR = LI-RADS category · APHE = arterial phase hyperenhancement · CT = computed tomography · MRI = magnetic resonance imaging · ACR = American College of Radiology*

† **The one split cell — nonrim APHE, 10–19 mm, exactly one additional feature.** The category turns on *which* feature it is: **LR-4 if the feature is an enhancing "capsule"**; **LR-5 if it is nonperipheral "washout" *or* threshold growth**. This is the combination rule that decides biopsy-vs-no-biopsy in the size band where it matters most.

- **APHE must be *nonrim*** to enter the right-hand columns; rim APHE points to LR-M, not to this grid.
- An observation with **no APHE** can never be LR-5 by this table, whatever its size or feature count — the ceiling is LR-4.
- **LR-1, LR-2, LR-M and LR-TIV are not assigned from this table** — see [[#Categories Assigned Before the Table]].

### LR-5 Criteria by Size

| Observation size | Requirement for LR-5 |
|---|---|
| **≥20 mm** | APHE **+ any 1** additional major feature (washout, enhancing capsule, *or* threshold growth) |
| **10–19 mm** | APHE **+ washout *or* threshold growth**, *or* APHE **+ 2** additional major features |
| **<10 mm** | No LR-5 criteria proposed — too small to characterize definitively |

*Qualifier — GS 13 is a **surveillance-recall** statement, not a CT/MRI one.* [[aasld-2023-hcc]] GS 13 (Level 3, Strong) advises repeat short-interval **ultrasound + AFP in ~3–6 months** for a **<1 cm lesion seen on abdominal ultrasound**; stability across **≥2** follow-up ultrasounds may return the patient to semiannual surveillance (GS 13a, Level 5, Weak). It does not prescribe follow-up for a <10 mm observation already characterized on multiphasic CT/MRI. Recall pathways live on [[hcc-surveillance]].

### What the Criteria Can and Cannot Do

- Built for **specificity**: in the at-risk population, an observation meeting the criteria may be treated as HCC without confirmatory [[liver-biopsy|biopsy]] (LR-5 probability in [[#Categories and Management]]).
- Sensitivity is only **modest** — **failing** to meet criteria does **not** exclude HCC; those lesions get individualized workup (further imaging or biopsy) via multidisciplinary discussion ([[nccn-2026-hcc]]). AASLD 2023, the higher-priority source, instead calls the criteria **highly sensitive and specific** for HCC in cirrhosis, with apparently acceptable accuracy in non-cirrhotic HBV ([[aasld-2023-hcc]]).
- Before **systemic therapy**, consider biopsy even with a radiographic diagnosis: the criteria were validated mostly in early-stage disease, and in a 418-patient United Kingdom (UK) audit **~7%** of radiographically diagnosed HCC proved to be [[cholangiocarcinoma|cholangiocarcinoma (CCA)]] or mixed HCC-CCA ([[nccn-2026-hcc]]).

---

## Categories and Management

| Category | HCC probability | Management |
|---|---|---|
| **LR-NC** — Not categorizable | — | Repeat or alternative diagnostic imaging in **≤3 months** ([[acr-2018-li-rads-ct-mri-core]]) |
| **LR-1** — Definitely benign | — | Return to semiannual [[hcc-surveillance\|surveillance]] |
| **LR-2** — Probably benign | — | Return to semiannual surveillance; consider repeat diagnostic imaging in **≤6 months** ([[acr-2018-li-rads-ct-mri-core]]) |
| **LR-3** — Intermediate | **~30%** | Repeat cross-sectional imaging (CT or MRI) in **3–6 months** (GS 19, Level 2, Weak); return to surveillance if stable over serial exams |
| **LR-4** — Probably HCC | **~75%** | Multidisciplinary discussion; repeat contrast-enhanced MRI (CE-MRI)/multiphasic CT **within 3 months** *or* immediate biopsy (GS 20, Level 2, Strong). **Biopsy preferred when an immediate diagnosis would change management** (GS 20a) |
| **LR-5** — Definitely HCC | **95–99%** | **HCC confirmed — no biopsy required.** Multidisciplinary discussion for tailored workup; biopsy optional for confirmation or molecular analysis (GS 21, Level 3, Weak) |
| **LR-M** — Probably or definitely malignant, **not HCC-specific** | **93–100% malignant** on tissue sampling but only **29–44% HCC** | **Biopsy** — risk of mixed tumors and non-HCC malignancy (GS 22, **Level 1, Strong**). Rim APHE suggests non-HCC malignancy, e.g. [[cholangiocarcinoma]] |
| **LR-TIV** — Tumor in vein | PPV for HCC lower than LR-5 | Multidisciplinary discussion; **biopsy recommended** |

*Per [[aasld-2023-hcc]] (HCC probabilities from the guidance text; GS 19–22), LR-NC and LR-2 rows per [[acr-2018-li-rads-ct-mri-core]]. LR-5 is the point at which HCC is treated as diagnosed — stage-directed therapy lives on [[hepatocellular-carcinoma]].*

*The diagnostic table above (AASLD 2023 Figure 6) assigns only LR-3, LR-4 and LR-5. **LR-1, LR-2, LR-M, LR-TIV and LR-NC are assigned before that table**, from the criteria below ([[acr-2018-li-rads-ct-mri-core]]).*

*Treated HCC after ablation, embolization or radiation is categorized with the separate LR-TR algorithm: see [[li-rads-treatment-response]].*

### Categories Assigned Before the Table

| If… | Category |
|---|---|
| Cannot be categorized because of **image degradation or omission** | **LR-NC** |
| **Definite tumor in vein (TIV)** — unequivocal enhancing soft tissue in vein, whether or not a parenchymal mass is seen | **LR-TIV** |
| **Definitely benign** | **LR-1** |
| **Probably benign** | **LR-2** |
| **Probably or definitely malignant but not HCC-specific** (e.g. targetoid) | **LR-M** |
| None of the above | Use the diagnostic table |

**LR-M criteria** — a **targetoid mass**, OR a **nontargetoid mass** with ≥1 of: **infiltrative appearance** · **marked diffusion restriction** · **necrosis or severe ischemia** · another feature the radiologist judges to suggest non-HCC malignancy (**specify in the report**) — with **no tumor in vein** and **not meeting LR-5 criteria**. A targetoid appearance **suggests non-HCC malignancy but does not exclude HCC**.

**LR-1 / LR-2 entities** — cyst · [[hepatic-hemangioma|hemangioma]] · perfusion alteration (e.g. arterioportal shunt) · hepatic fat deposition or sparing · hypertrophic pseudomass · confluent fibrosis or focal scar: **LR-1 when definite, LR-2 when probable**. **Spontaneous disappearance** is LR-1. LR-2 also covers a **distinctive nodule**: a **solid nodule <20 mm**, distinctive against the background nodules, with **no major HCC feature, no LR-M feature and no ancillary feature of malignancy** (commonly T1 hyperintense, T2 hypointense, siderotic, or hepatobiliary-phase hyperintense). **At ≥20 mm it becomes LR-3 or higher.** Neither list is exhaustive.

> [!pitfall] Adenoma and FNH are not LR-1
> Nodules with features suggestive of **[[focal-nodular-hyperplasia|focal nodular hyperplasia]] or [[hepatocellular-adenoma|hepatocellular adenoma]] usually should be LR-3**; with caution they may be LR-2; **they should never be LR-1** ([[acr-2018-li-rads-ct-mri-core]]).

### Ancillary Features and Tiebreaks

Optional, at the radiologist's discretion, for detection, confidence or **category adjustment** ([[acr-2018-li-rads-ct-mri-core]]):

- **≥1 feature favoring malignancy → upgrade one category, ceiling LR-4.** **Ancillary features can never upgrade to LR-5.**
- **≥1 feature favoring benignity → downgrade one category.**
- **Both → do not adjust.** Absence of a feature is **never** grounds to adjust in the other direction.

| Favoring malignancy (not HCC-specific) | Favoring HCC specifically | Favoring benignity |
|---|---|---|
| Ultrasound visibility as a discrete nodule · **subthreshold growth** · restricted diffusion · mild–moderate T2 hyperintensity · corona enhancement · fat sparing in a solid mass · iron sparing in a solid mass · transitional-phase hypointensity · hepatobiliary-phase hypointensity | Nonenhancing "capsule" · nodule-in-nodule · mosaic architecture · blood products in mass · fat in mass more than adjacent liver | **Size stability ≥2 years** · size reduction · parallels blood pool · undistorted vessels · iron in mass more than liver · marked T2 hyperintensity · hepatobiliary-phase isointensity |

**Definitions that change a call** — the full term list is on [[acr-li-rads-lexicon]]; these are the ones whose exact wording decides a category:

| Term | Definition (2021 lexicon) |
|---|---|
| **Size** | **Largest outer-edge-to-outer-edge** dimension — not an inner-edge or mean diameter |
| **Growth** | Definite size increase **of a mass** that cannot be explained **only** by technique differences, artifact, measurement error, or interval hemorrhage |
| **Threshold growth** | **≥50% in ≤6 months** |
| **Subthreshold growth** | **Any of** — increase **<50% over any time period** · **any** increase over **>6 months** · **a new mass of any size** |
| **Size stability ≥2 years** | **No** change on serial exams **≥2 years apart** |
| **Washout** | Hyper→hypo **or** iso→hypo relative to liver. **With a hepatobiliary agent it must be assessed *before* the transitional phase.** On CEUS a third pattern counts: **hypo → unequivocally more hypo** |
| **Fade** | Hyper → **iso or minimally hyper** in all later phases. **Fade is not washout** and does not satisfy the washout feature |
| **Capsule** | **Smooth, uniform, sharp** border around **most or all** of an observation |
| **Mass** vs **nodule** vs **observation** vs **lesion** | Mass **distorts or destroys** parenchyma; **nodule = a spherical or oval mass**; an **observation** is merely an area distinctive at imaging; a **lesion** is an observation that represents a real pathologic abnormality |

> [!pitfall] A new mass is subthreshold growth, not threshold growth
> Appearing where there was nothing is explicitly one of the three limbs of **subthreshold** growth — an ancillary feature favouring malignancy — **not** the ≥50%-in-≤6-months major feature. The other trap is time, not size: a **60% increase measured over 8 months is subthreshold**, because any increase over an interval longer than 6 months is ([[acr-li-rads-lexicon]]).

**Tiebreaks always go to the lower-certainty category:** unsure between LR-1 and LR-2 → **LR-2**; unsure between LR-4 and LR-5 → **LR-4**; unsure of hepatocellular origin → **LR-M**; **unsure about tumor in vein → do *not* call LR-TIV**. Unsure about any major or ancillary feature → **treat the feature as absent**.

- Where biopsy is done: sensitivity **70–93%**, falling to **~60%** in tumors **<2 cm**; a negative biopsy does **not** exclude HCC and should be repeated if findings are inconclusive and the lesion is still not LR-5. Complication risk (seeding, bleeding) **~3%**, lower with coaxial needle technique ([[aasld-2023-hcc]]; see [[liver-biopsy]]).

---

## Imaging Modality

- **GS 18 (Level 1, Strong):** noninvasive diagnosis rests on **dynamic contrast-enhanced MRI or multiphasic CT** ([[aasld-2023-hcc]]).
- **MRI:** sensitivity 82%, specificity 92%. **CT:** sensitivity 66%, specificity 91%. Both equally recommended.
- Extracellular and hepatobiliary MRI contrast agents equally recommended.
- **Contrast-enhanced ultrasound (CEUS)** is second-line — acceptable specificity for LR-5, but limited by operator dependency, patient/tumor visualization factors, absent full staging data, and insufficient information for treatment planning; use when MRI/CT are unavailable, inconclusive, or contraindicated, particularly when biopsy is not feasible.
- **CEUS is not recommended by NCCN** for whole-liver assessment, surveillance, or staging — only as a problem-solving tool for indeterminate nodules at centers of expertise ([[nccn-2026-hcc]]).
- LI-RADS is the *diagnostic* step downstream of screening ultrasound. The **surveillance** exam has its own companion system — **LI-RADS US Surveillance v2024** (US-1/2/3 categories and the VIS-A/B/C visualization scores) — which lives on [[hcc-surveillance]]. ⚠ Its tiebreak runs the **opposite** way to the diagnostic one above: unsure → take the category with **greater** suspicion, to maximize sensitivity ([[acr-2024-li-rads-us-surveillance-core]]).

---

## Pitfalls

- An incidental lesion in a patient **without known liver disease** is worked up as a [[focal-liver-lesions|focal liver lesion]]; a lesion in a cirrhotic liver is referred to AASLD HCC guidance ([[acg-2024-focal-liver-lesions]]).
- **LR-M ≠ benign** — it means "malignant but not HCC-specific," and it mandates biopsy.
- **LR-3 is a mixed bag** — it ranges from benign lesions to dysplastic nodules to HCC; most but not all LR-4s are HCC ([[acr-2018-li-rads-ct-mri-core]]).
- **AFP does not categorize an observation** — >40% of HCC have a normal AFP, and AFP rises in intrahepatic [[cholangiocarcinoma|CCA]], [[gastric-adenocarcinoma|gastric cancer]], and germ cell tumors. Non-characteristic imaging → biopsy, **independent of AFP** ([[aasld-2023-hcc]]).

## See Also

[[hepatocellular-carcinoma]], [[hcc-surveillance]], [[focal-liver-lesions]], [[liver-biopsy]], [[cirrhosis]], [[portal-hypertension]], [[chronic-hepatitis-b]], [[cholangiocarcinoma]], [[hepatic-hemangioma]], [[focal-nodular-hyperplasia]], [[hepatocellular-adenoma]], [[liver-transplantation]], [[mri-mrcp]], [[li-rads-treatment-response]]

---

## Sources

1. [[aasld-2023-hcc|AASLD Practice Guidance: Prevention, Diagnosis, and Treatment of Hepatocellular Carcinoma (2023)]]
2. [[acg-2024-focal-liver-lesions|ACG Clinical Guideline: Focal Liver Lesions (2024)]]
3. [[nccn-2026-hcc|NCCN Clinical Practice Guidelines in Oncology: Hepatocellular Carcinoma (2026)]]
4. [[acr-2018-li-rads-ct-mri-core|ACR CT/MRI LI-RADS v2018 Core]]
5. [[acr-2024-li-rads-us-surveillance-core|ACR LI-RADS Ultrasound Surveillance v2024 Core]]
6. [[acr-li-rads-lexicon|ACR LI-RADS Lexicon Table (2021 definitions)]]
