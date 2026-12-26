---
title: "Hepatic Hemangioma"
category: disease-script
tags: [hemangioma, liver, hpb, focal-liver-lesion, benign-liver, mri, cavernous-hemangioma, kasabach-merritt, sclerosed-hemangioma]
created: 2026-05-07
updated: 2026-12-26
quality_reviewed: 2026-12-26
verified: 2026-12-26
sources: [acg-2024-focal-liver-lesions]
---

# Hepatic Hemangioma

---

## Contents
- [[#Assessment]]
  - [[#Establishing the Diagnosis]]
  - [[#Severity Assessment]]
  - [[#Classification / Typing]]
- [[#Differential Diagnosis]]
- [[#Diagnostics]]
  - [[#Diagnostic Pathway]]
  - [[#Modality Performance]]
  - [[#MRI / CT Hallmarks]]
  - [[#Biopsy]]
- [[#Therapeutics]]
  - [[#Follow-Up — Almost Never]]
  - [[#When to Treat (KC 29)]]
  - [[#How to Treat]]
  - [[#Hormones and Contraception]]
- [[#See Also]]
- [[#Sources]]

---

## Assessment

### Establishing the Diagnosis

**Hepatic hemangioma:** the most common benign **noncystic** liver lesion — occurs in **up to 20% of the population**, female preponderance **4:1** ([[acg-2024-focal-liver-lesions]]). Benign mesenchymal vascular lesion: clusters of blood-filled cavities lined by endothelium, ranging from a few millimetres to **>20 cm**.

- Believed to arise from a **congenital abnormality in vasculogenesis**, growing slowly from birth
- Enlargement is due to **progressive ectasia of the vasculature**, not hypertrophy of the lesion

**Presentation:**

- **Usually asymptomatic** — detected incidentally on imaging
- Larger lesions: pain, poor appetite, abdominal fullness
- **Kasabach–Merritt syndrome:** rare consumptive coagulopathy — **thrombocytopenia, systemic bleeding, disseminated intravascular coagulation (DIC)** — usually seen in **giant cavernous** hemangiomas
- **Spontaneous rupture is exceedingly rare**

### Severity Assessment

No grading system — hemangioma is benign. Management turns on imaging confirmation, malignancy risk ([[cirrhosis]], [[chronic-hepatitis-b|chronic hepatitis B]]) and lesion complications.

### Classification / Typing

**Three classic types — cavernous, capillary, and sclerosed** ([[acg-2024-focal-liver-lesions]]); *giant cavernous* is a size-defined subtype of the cavernous form.

| Type | Size | Imaging behaviour | Why it matters |
|---|---|---|---|
| **Cavernous** | classic ultrasound (US) appearance usually seen **<3 cm** | Homogeneous hyperechoic with posterior acoustic enhancement on US; **"avascular" on color Doppler** (slow flow in large vascular spaces); T2 light-bulb bright; peripheral nodular → centripetal fill-in | Classic type |
| **Giant cavernous** | **>10 cm** (some authors use >4–5 cm) | Same features, but may also show **calcification, large central non-enhancement, heterogeneous post-contrast enhancement** | Asymptomatic large cavernous (generally >10 cm): **no resection** (key concept [KC] 28) |
| **Capillary ("flash-filling")** | usually **<1 cm** | Rapid **homogeneous** arterial-phase enhancement on computed tomography (CT)/[[mri-mrcp\|magnetic resonance imaging (MRI)]], persisting on portal venous and delayed phases; **may show vascular flow on US** (smaller vascular spaces) | Unlike cavernous, not "avascular" on US |
| **Sclerosed** (thrombosed / hyalinized) | — | Usually a **degenerated cavernous** hemangioma with large amounts of fibrosis. **Thick peripheral rim** enhancement early, progressive enhancement that is **non-centripetal and non-nodular**; **heterogeneous** on T2; **increasing** restricted diffusion at high b-value; **upstream capsular retraction** | Mimics [[cholangiocarcinoma\|intrahepatic cholangiocarcinoma (iCCA)]] or hypovascular metastasis — a diagnostic dilemma |

*See Figures 7 (flash-filling and classic cavernous) and 8 (sclerosed) in [[acg-2024-focal-liver-lesions]] for example MRI images.*

---

## Differential Diagnosis

*Workup & imaging comparison: see [[focal-liver-lesions]].*

- **[[focal-nodular-hyperplasia|Focal nodular hyperplasia]] (FNH)** — homogeneous arterial hyperenhancement → isoenhancing on portal venous/delayed phases; central scar; almost always **hyperintense on the 20-minute hepatobiliary phase (HBP)**
- **[[hepatocellular-adenoma|Hepatocellular adenoma]]** — usually devoid of signal on HBP MRI; hormonal risk factors
- **[[hepatocellular-carcinoma|Hepatocellular carcinoma (HCC)]]** — always top of the differential with underlying liver disease. Early in malignant development a lesion can **mimic** a hemangioma — the reason cirrhosis or hepatitis B changes follow-up
- **Hepatic metastases** — history of malignancy; suspected metastases → MRI with hepatobiliary contrast + diffusion-weighted imaging (DWI) (KC 32)
- **iCCA / hypovascular metastasis** — share the rim-enhancement + capsular-retraction pattern of a **sclerosed hemangioma**; careful comparison with prior imaging (stable lesion, or a typical hemangioma in the same location) is required
- **Hepatic angiosarcoma** — rare, aggressive; multiple masses to a single heterogeneous mass; CT usually hypoenhancing on all postcontrast phases (unless hemorrhage), MRI heterogeneous on all sequences
- **Hepatic epithelioid hemangioendothelioma** — rare; stage with whole-body contrast-enhanced CT or MRI; resect whenever possible, and if not feasible, [[liver-transplantation|liver transplantation]] offers the best survival even with extrahepatic disease (KC 34–35)

---

## Diagnostics

### Diagnostic Pathway

```mermaid
flowchart TD
    A(["Suspected hemangioma on US"]) --> B["All KC 24a criteria met?<br/>Echogenic, avascular, less than 2 cm,<br/>well-defined borders, normal liver,<br/>no medical history or risk factors<br/>for liver disease or malignancy"]
    B -- "Yes (KC 24a)" --> D["Hemangioma on imaging"]
    B -- "No (KC 24b)" --> C["Multiphasic contrast-enhanced imaging:<br/>contrast-enhanced ultrasound (CEUS),<br/>CT or MRI"]
    C -- "Confirmed (KC 24b)" --> D
    C -- "Not confirmed (KC 25)" --> M(["Monitor + multidisciplinary tumor board<br/>(imaging usually every 3–6 months)"])
    D -- "No cirrhosis or other malignancy risk (KC 27a)" --> N(["No follow-up imaging, any size,<br/>incl. pregnancy (KC 27b, 28)"])
    D -- "Cirrhosis or other malignancy risk,<br/>e.g. hepatitis B (KC 27a)" --> S(["Follow-up imaging as for focal liver lesions<br/>in the AASLD HCC Guidance"])
    class A start
    class B,C,D test
    class N,S act
    class M stop
```
*Suspected hepatic hemangioma: imaging workup and follow-up*
*Source: built from American College of Gastroenterology (ACG) 2024 Key Concepts 24a, 24b, 25, 27a, 27b and 28 and Figure 1a (3–6 months when diagnosis not made)*
*[[acg-2024-focal-liver-lesions|ACG 2024 Focal Liver Lesions Guideline]]*
*KC = key concept · CEUS = contrast-enhanced ultrasound · CT = computed tomography · MRI = magnetic resonance imaging · HCC = hepatocellular carcinoma · AASLD = American Association for the Study of Liver Diseases · US = ultrasound · ACG = American College of Gastroenterology*

- US alone is sometimes diagnostic, but most suspected hemangiomas need cross-sectional imaging — especially with hepatitis B, cirrhosis or a history of malignancy

### Modality Performance

| Modality | Sensitivity | Specificity |
|---|---|---|
| **MRI** (best) | 92%–100% | 85.7%–99.4% |
| **CT** | 98.3% | **55.0%** |
| **CEUS** | accuracy 97.3% (other series: accuracy 92.7%; diagnostic rate 90.2%) | — |

*Diagnostic performance for hepatic hemangioma. ([[acg-2024-focal-liver-lesions]])*

### MRI / CT Hallmarks

- **T2-weighted:** markedly **hyperintense** ("light-bulb bright")
- **Non-contrast:** hypodense on CT / T1-hypointense on MRI
- **Arterial phase:** peripheral **nodular** enhancement
- **Portal venous / delayed phases:** progressive **centripetal fill-in**, following the arterial blood pool
- **Diffusion:** hyperintense on **low** b-value DWI with **decreasing** signal as b-value increases — useful in atypical lesions

### Biopsy

- **[[liver-biopsy|Biopsy]] should be avoided when possible** because of bleeding risk (KC 26) — hemangiomas are "do not touch" lesions since imaging is near-diagnostic
- Reported bleeding risk **0.15%** when small-gauge needles are used
- Occasionally required for a **sclerosed** hemangioma that cannot be separated from malignancy

---

## Therapeutics

### Follow-Up — Almost Never

- Who needs follow-up: [[#Diagnostic Pathway]]
- **Asymptomatic hemangiomas: no intervention or follow-up regardless of size**
- **The exception — malignancy risk:**
  - **Confirmed** hemangioma with cirrhosis or risk of HCC (KC 27a): follow-up imaging as recommended for focal liver lesions in the American Association for the Study of Liver Diseases (AASLD) HCC Guidance — lesions can mimic hemangioma early in malignancy development
  - **Suspected** hemangioma in cirrhosis or chronic hepatitis B meeting criteria for [[hcc-surveillance|HCC surveillance]] (Rec 11, strong recommendation, low quality of evidence): continued imaging surveillance **every 3–6 months for at least 1 year**

### When to Treat (KC 29)

> [!pitfall] Do not operate for discomfort or anxiety
> Avoid surgery — including for giant cavernous hemangiomas — when discomfort and anxiety are the main indication: these symptoms nearly always recur ([[acg-2024-focal-liver-lesions]]).

The clearest indications for treatment are **complications of the lesion**, all of which are rare:

- Rupture
- Intratumoral hemorrhage
- Consumptive coagulopathy (**Kasabach–Merritt**)
- Organ or vessel compression

Figure 1a says only "symptomatic" → resection or alternative therapy; the text and KC 29 define indications as the complications above.

### How to Treat

- **Surgery** — open or laparoscopic; **enucleation** is the most common operation, non-anatomical resection second. Lesions **>15 cm** are more likely to have surgical complications (blood loss, transfusion, prolonged recovery)
- **Complications but not a surgical candidate** (anatomy or comorbidity) — options are **[[radiofrequency-ablation|ablation]] (radiofrequency or microwave) for lesions <3.5 cm**, radiation therapy, **transarterial embolization**, and — in a few reports of life-threatening Kasabach–Merritt — **liver transplantation**. Decide these at a **multidisciplinary tumor board** (KC 30)

### Hormones and Contraception

- No clear causative link between hemangioma and female sex hormones → **oral contraceptive pill (OCP) use and pregnancy need not be avoided** in patients with hemangiomas ([[acg-2024-focal-liver-lesions]])

---

## See Also

[[focal-liver-lesions]], [[focal-nodular-hyperplasia]], [[hepatocellular-adenoma]], [[hepatic-cysts]], [[hepatocellular-carcinoma]], [[hcc-surveillance]], [[cholangiocarcinoma]], [[li-rads]], [[mri-mrcp]], [[liver-biopsy]], [[radiofrequency-ablation]], [[liver-transplantation]], [[cirrhosis]], [[chronic-hepatitis-b]]

---

## Sources

1. [[acg-2024-focal-liver-lesions|ACG Clinical Guideline: Focal Liver Lesions (2024)]]
