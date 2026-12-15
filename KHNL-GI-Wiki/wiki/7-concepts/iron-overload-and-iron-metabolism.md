---
title: "Iron Overload and Iron Metabolism"
category: concept
tags: [iron, hepcidin, ferroportin, transferrin, ferritin, transferrin-saturation, iron-overload, hemochromatosis]
created: 2026-05-19
updated: 2026-12-15
sources: [acg-2019-hereditary-hemochromatosis, aasld-2011-hemochromatosis, aga-2023-acute-hepatic-porphyria]
quality_reviewed: 2026-11-13
verified: 2026-12-15
---

Mechanisms of iron handling and the laboratory thresholds used to detect overload. The disease itself is on [[hereditary-hemochromatosis]].

## Contents
- [[#Iron Absorption Physiology]]
- [[#Hepcidin–Ferroportin Axis]]
- [[#Primary Iron Overload]]
- [[#Secondary Iron Overload]]
- [[#Laboratory Assessment]]
  - [[#Tests and Thresholds]]
  - [[#Reference Values]]
  - [[#What an Abnormal Screen Triggers]]
- [[#See Also]]
- [[#Sources]]

## Iron Absorption Physiology

- Absorption occurs primarily in the **second portion of the duodenum**, as heme and non-heme iron ([[acg-2019-hereditary-hemochromatosis]])
- Body iron stores regulated at the level of intestinal absorption; **no physiologic route of iron excretion** except blood loss — menses, sloughing of senescent intestinal mucosal or epidermal cells
- Heme iron: absorbed by mechanisms not yet fully understood
- Non-heme iron (predominantly ferric) follows the pathway below

```mermaid
flowchart TD
    A(["Dietary non-heme iron (Fe³⁺)<br/>second portion of duodenum"]) -- "reduced to Fe²⁺ by duodenal<br/>cytochrome B (dcytb)" --> B["Apical uptake into the enterocyte by<br/>divalent metal transporter 1 (DMT1)"]
    B -- "stored bound to ferritin" --> C(["Eliminated when the enterocyte<br/>is sloughed"])
    B -- "transferred across the<br/>basolateral surface" --> D["Export by ferroportin-1 (FPN1)"]
    D -- "re-oxidised to Fe³⁺ by hephaestin" --> E(["Binds transferrin; diferric transferrin<br/>delivers iron to the bone marrow<br/>and other sites of utilisation"])
    F["Hepcidin, made in the liver"] -- "binds FPN1 → internalised<br/>and degraded → egress blocked" --> D
    class A start
    class B,D,F test
    class E act
    class C stop
```
*Intestinal absorption of non-heme iron and its control by hepcidin*
*Source: redrawn from the ACG 2019 overview of intestinal iron absorption*
*[[acg-2019-hereditary-hemochromatosis|ACG 2019 Hereditary Hemochromatosis Guideline]]*
*dcytb = duodenal cytochrome B · DMT1 = divalent metal transporter 1 · FPN1 = ferroportin-1*

## Hepcidin–Ferroportin Axis

- Hepcidin: 25-amino acid peptide hormone made mainly in the liver; key regulator of body iron stores
- Binds FPN1 on enterocytes, hepatocytes, and macrophages → FPN1 internalization and degradation → reduced iron export → decreased circulating iron
- Hepcidin upregulated by: iron loading, inflammatory cytokines (chronic inflammation → anemia via increased hepcidin)
- Hepcidin downregulated by: [[iron-deficiency-anemia|iron deficiency]], ineffective erythropoiesis, hypoxia ([[aasld-2011-hemochromatosis]]), alcohol (ethanol-mediated downregulation of transcription factor regulating hepcidin), low hepcidin levels in [[nafld-masld|nonalcoholic fatty liver disease (NAFLD)]]/dysmetabolic iron overload
- Iron-induced hepcidin expression runs through **bone morphogenetic protein 6 (BMP6)** → SMAD-dependent activation of hepcidin transcription; **hemojuvelin is the BMP6 co-receptor** that facilitates BMP6 binding — loss of it markedly decreases BMP6 signaling and causes iron overload ([[aasld-2011-hemochromatosis]])
- Iron sensing: HFE binds either transferrin receptor 1 (TfR1) or transferrin receptor 2 (TfR2). As transferrin saturation rises, diferric transferrin displaces HFE from TfR1, freeing it to bind TfR2; the HFE–TfR2 complex is thought to drive hepcidin expression ([[aasld-2011-hemochromatosis]])
- Iron-induced injury: iron-dependent lipid peroxidation impairs mitochondrial, microsomal and lysosomal membranes → hepatocyte injury/death → activated Kupffer cells release profibrogenic cytokines → stellate cells lay down collagen → fibrosis ([[aasld-2011-hemochromatosis]])

## Primary Iron Overload

- *HFE* mutations → defective BMP6/TFR1 interaction → insufficient hepcidin synthesis relative to iron stores → unregulated intestinal iron absorption; the causative mutation is **C282Y** (type 1a)
  - **H63D** does not cause significant iron overload but may act as a cofactor, mainly with C282Y (C282Y/H63D = type 1b, compound heterozygote); **S65C** is a polymorphism without clinical significance. Neither homozygous nor heterozygous H63D or S65C causes pathologic iron overload ([[acg-2019-hereditary-hemochromatosis]])
- HJV (*hemojuvelin*, type 2A) and HAMP (*hepcidin*, type 2B) mutations → most severe hepcidin deficiency → juvenile hemochromatosis
- TFR2 mutations (type 3) → impaired hepcidin synthesis via transferrin signaling
- FPN mutations (type 4) → autosomal dominant; either loss of iron export function (4A) or resistance to hepcidin (4B)

## Secondary Iron Overload

- Acquired hepcidin deficiency from disorders of erythropoiesis or increased red blood cell (RBC) turnover (iron-loading anemias)
- Parenteral iron loading (transfusions, iron-dextran) — chronic [[hemin]] therapy is another parenteral iron source (9% iron by weight; [[aga-2023-acute-hepatic-porphyria]])
- Chronic liver disease (reduced hepatic hepcidin synthesis)
- Insulin resistance / NAFLD (dysmetabolic iron overload syndrome) — hepcidin downregulation via insulin signaling pathways
- Histologic distinction from HFE-related hereditary hemochromatosis (HH): iron in Kupffer cells/reticuloendothelial system (secondary) vs. periportal hepatocytes sparing Kupffer cells (HFE-HH)

## Laboratory Assessment

### Tests and Thresholds

| Test | How it is derived | Threshold and what it means |
|---|---|---|
| **Transferrin saturation (TS)** | serum iron ÷ total iron-binding capacity (TIBC) × 100; TIBC = serum iron + unsaturated iron-binding capacity (UIBC) | **Preferred initial screening test; fasting not required.** **>45%** identifies **97.9%–100%** of C282Y homozygotes — but a small proportion of HH patients (younger, earlier-stage) have TS **<45%**, and iron overload can exist with an **elevated serum ferritin (SF) and a normal TS**, particularly in non–HFE iron overload |
| **SF** | intracellular iron-storage protein | **Normal = <200 ng/mL in premenopausal women, <300 ng/mL in men and postmenopausal women.** A normal SF **plus** TS <45% has a **97% negative predictive value** for excluding iron overload — measured in individuals **<35 years of age** ([[aasld-2011-hemochromatosis\|AASLD 2011]]). Excellent predictor of advanced fibrosis; poor specificity as a screening test |
| **SF >1,000 ng/mL** | — | In C282Y homozygotes, SF **>1,000 ng/mL** *with* elevated aminotransferases *and* a platelet count **<200 × 10⁹/L** predicts [[cirrhosis\|cirrhosis]] in **>80%** — the three in combination. Neither guideline gives an aminotransferase cut-off beyond "elevated". The [[liver-biopsy\|biopsy]] decision that hangs off this threshold lives on [[hereditary-hemochromatosis]] |
| **UIBC** | inverse of TS; one-step automated test | **<26 µmol/L** → sensitivity 90%, specificity 90% for C282Y homozygosity; comparable to TS as an alternative screening test |
| **Hepatic iron concentration (HIC)** | direct measurement on liver biopsy, µmol/g dry weight | **>71 µmol/g** distinguishes homozygous HH from compound heterozygote HH or secondary overload |
| **Hepatic iron index (HII)** | HIC ÷ age in years | **≥1.9** distinguishes homozygotes from compound heterozygotes and secondary overload |

> [!pitfall] A high ferritin is usually not iron overload
> SF rises without increased iron stores in necroinflammatory liver disease — [[alcohol-associated-liver-disease|alcoholic liver disease]], [[chronic-hepatitis-b|hepatitis B]] and [[hepatitis-c|hepatitis C]], NAFLD — in lymphoma and neoplastic disease, and in non-hepatic chronic inflammatory conditions. In the general population, iron overload is **not** the most common cause of an elevated ferritin ([[aasld-2011-hemochromatosis]]).

### Reference Values

| Measurement | Normal | Asymptomatic HH | Symptomatic HH |
|---|---|---|---|
| Serum iron (µg/dL) | 60–80 | 150–280 | 180–300 |
| TS (%) | 20–50 | 45–100 | 80–100 |
| SF, men (µg/L) | 20–200 | 150–1,000 | 500–6,000 |
| SF, women (µg/L) | 15–150 | 120–1,000 | 500–6,000 |
| HIC (µg/g dry weight) | 300–1,500 | 2,000–10,000 | 8,000–30,000 |
| HIC (µmol/g dry weight) | 5–27 | 36–179 | 140–550 |
| HII | <1.0 | >1.9 | >1.9 |
| Perls' Prussian blue stain | 0–1+ | 2+ to 4+ | 3+, 4+ |

*Values from [[aasld-2011-hemochromatosis|AASLD 2011]]. Where it and the newer [[acg-2019-hereditary-hemochromatosis|ACG 2019]] differ on what counts as a normal ferritin, the ACG cut-offs in the table above govern.*

### What an Abnormal Screen Triggers

- **TS ≥45% and/or an elevated SF → *HFE* genotyping** ([[acg-2019-hereditary-hemochromatosis]]; [[aasld-2011-hemochromatosis]] grades the same step 1B). TS <45% **and** a normal SF → no further evaluation.
- With suggestive symptoms, physical findings or family history, order both together rather than relying on either alone (1B); confirm an elevated TS with a **second determination**, optionally fasting ([[aasld-2011-hemochromatosis]]).
- A TS cut-off of 45% is chosen for sensitivity; its specificity and positive predictive value are lower than higher cut-offs, so it also flags minor secondary iron overload and some C282Y heterozygotes ([[aasld-2011-hemochromatosis]]).
- ACG 2019 writes the screening cut-off as **>45%** in its text and **≥45%** in its algorithm; treat 45% as the action point.
- Genotype then drives everything downstream — the full algorithm, the biopsy decision and treatment are on [[hereditary-hemochromatosis]].

## See Also

[[hereditary-hemochromatosis]], [[iron-deficiency-anemia]], [[nafld-masld]], [[alcohol-associated-liver-disease]], [[hepatitis-c]], [[chronic-hepatitis-b]], [[cirrhosis]], [[drug-induced-liver-injury]], [[liver-biopsy]], [[hemin]]

---

## Sources

1. [[acg-2019-hereditary-hemochromatosis|ACG 2019: Hereditary Hemochromatosis]]
2. [[aasld-2011-hemochromatosis|AASLD 2011: Diagnosis and Management of Hemochromatosis]]
3. [[aga-2023-acute-hepatic-porphyria|AGA 2023: Diagnosis and Management of Acute Hepatic Porphyrias]]
