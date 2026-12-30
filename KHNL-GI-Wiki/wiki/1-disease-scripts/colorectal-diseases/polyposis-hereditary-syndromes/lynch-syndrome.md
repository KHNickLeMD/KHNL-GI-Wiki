---
title: "Lynch Syndrome"
category: disease-script
tags: [lynch, hnpcc, mmr, msi, hereditary-crc, endometrial-cancer, oncology, genetic-testing, colorectal-cancer]
created: 2026-05-19
updated: 2026-12-30
sources: [acg-2015-hereditary-gi-cancer, aga-2015-lynch-syndrome, usmstf-2014-lynch-syndrome, usmstf-2017-bmmrd, asge-2022-pancreatic-cancer-screening, nccn-2026-colon-cancer, aga-2020-young-adult-onset-crc]
---

## Contents
- [[#Assessment]]
  - [[#Establishing the Diagnosis]]
  - [[#Severity Assessment]]
  - [[#Classification / Typing]]
- [[#Differential Diagnosis]]
- [[#Diagnostics]]
  - [[#Tumor Testing]]
  - [[#Germline Testing]]
  - [[#Relevant Risk Prediction Tools]]
- [[#Therapeutics]]
  - [[#Colorectal Cancer Surveillance and Prevention]]
  - [[#Extracolonic Cancer Surveillance]]
  - [[#Chemoprevention]]
  - [[#Advanced/Metastatic Disease]]
  - [[#Genetic Counseling]]
- [[#See Also]]
- [[#Sources]]

## Assessment

### Establishing the Diagnosis

Lynch syndrome (LS), formerly hereditary nonpolyposis [[colorectal-cancer|colorectal cancer]] (HNPCC): most common hereditary colorectal cancer (CRC) syndrome; often underdiagnosed [[aga-2015-lynch-syndrome]].

- Autosomal dominant; germline pathogenic variant in a DNA mismatch repair (MMR) gene (**MLH1, MSH2, MSH6, PMS2**) or an MSH2-silencing **EPCAM** deletion
- Lifetime risk up to **80% CRC**, up to **60% endometrial cancer** [[aga-2015-lynch-syndrome]]

**Universal tumor testing of every new CRC**: immunohistochemistry (IHC) for MMR proteins **or** microsatellite instability (MSI) testing

- American Gastroenterological Association (AGA) 2015: *Strong recommendation, moderate quality* [[aga-2015-lynch-syndrome]]; also [[acg-2015-hereditary-gi-cancer|American College of Gastroenterology (ACG) 2015]]
- **All ages, including elderly** (result matters to relatives) [[aga-2015-lynch-syndrome]]
  - Older [[usmstf-2014-lynch-syndrome|US Multi-Society Task Force on Colorectal Cancer (USMSTF) 2014]] also allowed testing only CRC at **≤70 y**, plus >70 y with a concerning family history (Strong; level III, moderate)
- Set up systematic follow-up of every positive result; IHC needs trained pathologists [[aga-2015-lynch-syndrome]]

**Who needs genetic evaluation** (any one) [[usmstf-2014-lynch-syndrome]] *(Strong; level III, moderate)*, [[acg-2015-hereditary-gi-cancer]]:

- MMR-deficient tumor without BRAF mutation or MLH1 promoter methylation
- Known family MMR gene mutation
- **≥5%** LS probability on a prediction model
- Amsterdam criteria or revised Bethesda guidelines met
- Uterine cancer diagnosed **<50 y** (USMSTF)

**AGA clinical decision support tool** [[aga-2015-lynch-syndrome]]:

```mermaid
flowchart TD
    A(["Any new colorectal cancer"]) --> B["Tumor testing for MSI or IHC"]
    B --> C(["Normal"])
    B -- "IHC abnormal:<br/>missing MLH1" --> H["MLH1 promoter methylation<br/>or BRAF"]
    B -- "IHC abnormal: missing<br/>PMS2 (and MLH1 present),<br/>MSH2, or MSH6" --> L["Germline genetic testing"]
    B -- "MSI high" --> L
    H -- "MLH1 promoter hypermethylated<br/>or BRAF mutation present" --> K(["Likely sporadic colorectal cancer<br/>Consider other familial<br/>cancer syndromes"])
    H -- "BRAF negative or MLH1<br/>promoter not hypermethylated" --> L
    L -- "Positive for Lynch mutation" --> S(["Colonoscopy every 1–2 years<br/>Consider aspirin<br/>Germline genetic testing<br/>for 1st-degree relatives"])
    L -- "Negative" --> T(["Consider other familial<br/>cancer syndromes"])
    class A start
    class B,H,L test
    class S act
    class C,K,T stop
```
*Lynch syndrome workup after any new colorectal cancer*
*Source: redrawn from the AGA 2015 Lynch syndrome clinical decision support tool (left side)*
*[[aga-2015-lynch-syndrome|AGA 2015 Lynch Syndrome Guideline]]*
*MSI = microsatellite instability · IHC = immunohistochemistry · MLH1, MSH2, MSH6, PMS2 = DNA mismatch repair genes*

```mermaid
flowchart TD
    M(["Family history suggestive<br/>of Lynch syndrome, but:<br/>no personal history of cancer,<br/>no known family history of<br/>Lynch mutation, and<br/>tumor tissue from affected<br/>relative not available"]) --> N["Predictive model"]
    N -- "> 5% probability" --> L["Germline genetic testing"]
    N -- "≤ 5% probability" --> T(["Consider other familial<br/>cancer syndromes"])
    L -- "Positive for Lynch mutation" --> S(["Colonoscopy every 1–2 years<br/>Consider aspirin<br/>Germline genetic testing<br/>for 1st-degree relatives"])
    L -- "Negative" --> T
    class M start
    class N,L test
    class S act
    class T stop
```
*Lynch syndrome workup from a suggestive family history alone*
*Source: redrawn from the AGA 2015 Lynch syndrome clinical decision support tool (right side)*
*[[aga-2015-lynch-syndrome|AGA 2015 Lynch Syndrome Guideline]]*

**Shortcuts past the model** [[aga-2015-lynch-syndrome]]:

- First-degree relative (FDR) with known LS mutation → test for **that mutation**
- Unknown mutation but affected relative's tumor available → test **that tumor** first
- High risk (e.g., Amsterdam criteria met) → may go **directly to germline testing**

**Amsterdam criteria** (*all* required) ([[acg-2015-hereditary-gi-cancer]]):

| Criterion | Amsterdam I | Amsterdam II |
|---|---|---|
| Relatives | ≥3 with CRC | ≥3 with LS cancer (CRC, endometrial, small bowel, ureter, renal pelvis) |
| Relationship | one is FDR of the other two | same |
| Generations | ≥2 successive | same |
| Age | ≥1 CRC <50 y | ≥1 LS cancer <50 y |
| Familial adenomatous polyposis (FAP) | excluded | excluded in CRC case(s), if any |
| Tumors | verified by pathology | verified whenever possible |

**Revised Bethesda guidelines**: test tumor for MSI if **any one** ([[acg-2015-hereditary-gi-cancer]]):

1. CRC **<50 y**
2. Synchronous or metachronous CRC or other LS-related tumor*, **any age**
3. CRC with MSI-high histology† **<60 y**
4. CRC + **≥1 FDR** with LS-related cancer, one of the cancers **<50 y**
5. CRC + **≥2 first- or second-degree relatives** with LS-related cancer, any age

- \* Colorectal, endometrial, gastric, ovarian, pancreas, ureter/renal pelvis, biliary tract, brain (usually glioblastoma), small bowel, sebaceous adenomas, keratoacanthomas
- † Tumor-infiltrating lymphocytes, Crohn's-like lymphocytic reaction, mucinous/signet-ring differentiation, or medullary growth

**3-question CRC risk screen**: any "yes" → full family history evaluation ([[acg-2015-hereditary-gi-cancer]]):

1. FDR diagnosed **<50 y** with colorectal cancer, or cancer of uterus, ovary, stomach, small intestine, urinary tract, bile ducts, pancreas, or brain?
2. You had CRC **or** colorectal polyps **<50 y**?
3. **≥3 relatives** with CRC?

### Severity Assessment

Risk is **gene-specific**; cumulative CRC risk ([[acg-2015-hereditary-gi-cancer]] Table 5):

| Gene | Male | Female | Average age at diagnosis |
|---|---|---|---|
| MLH1/MSH2 | 27–74% | 22–61% | 27–60 y |
| MSH6 | 22–69% | 10–30% (male + female 12%) | 50–63 y |
| PMS2 | 20% | 15% | 47–66 y |
| Sporadic | 4.8% | 4.8% | 69 y |

- USMSTF 2014 differs: MSH6 male 22%, female 10%, combined **18%**; MLH1/MSH2 female 22–53% (ACG 2015 is newer)
- MSH6/PMS2: later onset, lower penetrance → later [[colonoscopy]] start is an option

### Classification / Typing

By causative gene [[usmstf-2014-lynch-syndrome]]:

| Gene | Share of LS families | Identifying feature |
|---|---|---|
| **MLH1** + **MSH2** | up to 90% of mutations | MLH1 loss: exclude sporadic silencing first |
| **MSH6** | ~10% | Later-onset colorectal and endometrial cancer |
| **PMS2** | 6% | Under-detected (PMS2 pseudogenes confound testing) |
| **EPCAM** deletion | — | Silences MSH2 → MSH2 lost on IHC. Sparing MSH2 promoter: colon-only phenotype; including it: full LS |

- Muir-Torre syndrome: LS variant with sebaceous neoplasms or keratoacanthomas (MSH2 most common)

---

## Differential Diagnosis

*Workup: see [[colorectal-polyposis]].*

- **Sporadic MMR-deficient CRC**: somatic MLH1 methylation / BRAF V600E
- **Lynch-like syndrome**: MMR-deficient tumor without a sporadic explanation (with MLH1 loss: no BRAF mutation and/or MLH1 promoter hypermethylation), no germline mutation found (about half have biallelic somatic MLH1 or MSH2 mutations) → keep suspicion of LS (isolated MSH2, MSH6 or PMS2 loss); families with a suspicious clinical history plus tumor MMR deficiency → counsel periodic repeat genetic assessment as new data emerge [[usmstf-2014-lynch-syndrome]]
- **[[bmmrd-syndrome|Constitutional mismatch repair deficiency (CMMRD/BMMRD)]]**: *biallelic* germline MMR mutations (autosomal recessive); childhood CRC, brain tumors, hematologic malignancy, café-au-lait macules; MMR protein loss in **normal and tumor** tissue [[usmstf-2017-bmmrd]]
- [[familial-adenomatous-polyposis]]: many more polyps
- [[mutyh-associated-polyposis]]: recessive; overlaps attenuated FAP
- [[serrated-polyposis-syndrome]]

---

## Diagnostics

### Tumor Testing

- **IHC** (MLH1, MSH2, MSH6, PMS2) or **MSI**: AGA makes **no recommendation** between them (or both); choose by local expertise [[aga-2015-lynch-syndrome]]
  - ACG 2015: IHC often easier, may be more feasible; test the **preoperative biopsy** if possible (informs surgery) [[acg-2015-hereditary-gi-cancer]]
- **MSI sensitivity is gene-dependent**: 80–91% for MLH1/MSH2, only **55–77% for MSH6/PMS2** [[acg-2015-hereditary-gi-cancer]]
- **MSI grading** (share of markers unstable) [[usmstf-2014-lynch-syndrome]]:
  - MSI-high: **≥30%**
  - MSI-low: **<30%** (significance controversial)
  - Microsatellite stable: none
- **MLH1 loss on IHC → BRAF V600E or MLH1 promoter methylation testing**, not direct germline testing *(Conditional, very low)* [[aga-2015-lynch-syndrome]]
  - ~75% of CRCs lacking MLH1 are sporadic
  - Either positive → LS extremely unlikely
  - Both negative → germline testing
  - Caveat: some LS tumors are positive; misses no more than 10% of LS, likely far fewer
- **IHC pattern → germline gene** [[usmstf-2014-lynch-syndrome]]:

| Protein loss | Likely cause | Germline test (USMSTF 2014 Table 8) |
|---|---|---|
| MLH1 + PMS2 | sporadic, or germline MLH1 | consider BRAF / MLH1 promoter methylation first → MLH1 if no BRAF mutation and no hypermethylation (or testing not done) |
| MLH1 alone | germline MLH1 | MLH1 |
| PMS2 alone | germline PMS2, rarely MLH1 | PMS2 → if negative, MLH1 |
| MSH2 + MSH6 | germline MSH2 or EPCAM, rarely MSH6 | consider MSH2 → if negative, EPCAM → if negative, MSH6 |
| MSH2 alone | germline MSH2 | MSH2 → if negative, EPCAM |
| MSH6 alone | germline MSH6, less likely MSH2 | MSH6 → if negative, MSH2 |

### Germline Testing

- Genes: MLH1, MSH2, MSH6, PMS2, and/or EPCAM, or the gene indicated by IHC [[acg-2015-hereditary-gi-cancer]]
- No tumor available → germline testing of an unaffected at-risk relative if **PREMM1,2,6 ≥5%** (a Lynch mutation prediction model) [[acg-2015-hereditary-gi-cancer]]
- Interpretation [[usmstf-2014-lynch-syndrome]]:
  - Family mutation known and absent → LS excluded
  - Family mutation unknown, no mutation found or variant of uncertain significance → **inconclusive**; LS not excluded
- **[[early-onset-colorectal-cancer|CRC at 18 to <50 y]]**: germline testing (targeted genes or multiplex panel) **regardless of family history**, ideally before surgery because it affects the operation ([[aga-2020-young-adult-onset-crc]] Best Practice Advice 2 and 4)

### Relevant Risk Prediction Tools

**Performance for diagnosing LS** ([[usmstf-2014-lynch-syndrome]] Table 7):

| Strategy | Sensitivity | Specificity |
|---|---|---|
| Amsterdam II | 0.22 | 0.98 |
| Revised Bethesda | 0.82 | 0.77 |
| MMRpredict | 0.69 | 0.90 |
| MMRpro | 0.89 | 0.85 |
| PREMM1,2,6 | 0.90 | 0.67 |
| Tumor MSI | 0.85 | 0.90 |
| Tumor IHC | 0.83 | 0.89 |

| Model | Inputs | Note |
|---|---|---|
| **[PREMM1,2,6](http://premm.dfci.harvard.edu)** | proband, sex, personal/family history of colorectal, endometrial, other LS cancers | gives MLH1/MSH2/MSH6 probability |
| **MMRpro** | colorectal/endometrial history, ages, MMR test results if any | also projects cancer risk in carriers |
| **MMRpredict** | sex, age at CRC, proximal vs distal, multiple CRCs, endometrial cancer in an FDR, FDR ages at CRC | only for patients **with** CRC |

**Suggestive family history, no personal cancer** [[aga-2015-lynch-syndrome]] *(both Conditional, very low)*:

- Offer a risk model rather than doing nothing
- Offer a risk model rather than direct germline testing (depends on test cost)
- Use PREMM1,2,6 or MMRpro (neither preferred); not MMRpredict
- **>5% → germline testing** (MLH1, MSH2, MSH6, PMS2)
  - Threshold modeled in 25-year-olds; could be **lower** in middle age and as testing gets cheaper
  - ACG and USMSTF word it as **≥5%**

---

## Therapeutics

### Colorectal Cancer Surveillance and Prevention

**[[colonoscopy|Colonoscopy]] surveillance**:

| | [[acg-2015-hereditary-gi-cancer\|ACG 2015]] | [[aga-2015-lynch-syndrome\|AGA 2015]] | [[usmstf-2014-lynch-syndrome\|USMSTF 2014]] |
|---|---|---|---|
| Start | **20–25 y** | 20–25 y or 5 y before youngest family CRC diagnosis, whichever first (conventional practice, ungraded) | 20–25 y, or 2–5 y before youngest family CRC if that was <25 y |
| Interval | at least every **2 y**; consider **annual** in confirmed carriers | every **1–2 y** | every 1–2 y; consider annual in carriers |
| MSH6 / PMS2 start | consider 25–30 y (both) | no data | consider **30 y** MSH6, **35 y** PMS2 |
| Grade | Strong; moderate (screening), very low (annual, start age) | surveillance: Strong, moderate; interval: Conditional, low | Strong; level III, moderate |

- Later MSH6/PMS2 start does **not** apply if the family has early-onset cancer; gene-specific surveillance is unstudied

> [!pearl] Short interval because dwell time is short
> Few adenomas (usually <10), but polyp-to-cancer dwell ~**35 months** vs 10–15 y sporadically. Lesions often proximal, sometimes flat, with villous features, high-grade dysplasia, infiltrating lymphocytes ([[acg-2015-hereditary-gi-cancer]]).

**Surgery for CRC or endoscopically unresectable neoplasia**

- **Colectomy with ileorectal anastomosis (IRA)** preferred; segmental colectomy if unsuitable for total colectomy **and** regular postoperative surveillance *(Conditional, moderate)* [[acg-2015-hereditary-gi-cancer]]
- Consider less extensive surgery if **>60–65 y** or **sphincter dysfunction** *(Strong; level III, moderate)* [[usmstf-2014-lynch-syndrome]]
- **Rectal cancer**: discuss total proctocolectomy with ileal pouch-anal anastomosis, especially if younger [[usmstf-2014-lynch-syndrome]], [[acg-2015-hereditary-gi-cancer]]

| Metachronous cancer risk after | 10 y | 20 y | 30 y |
|---|---|---|---|
| Segmental resection | 16% | 41% | — |
| Proctectomy for rectal cancer (colon cancer) | 19% | 47% | 69% |

- After total/subtotal colectomy: **0–3.4%** [[usmstf-2014-lynch-syndrome]]

- Counsel on trade-off [[acg-2015-hereditary-gi-cancer]]:
  - Life expectancy gained with total vs hemicolectomy: **2.3 y at age 27, 1.0 at 47, 0.3 at 67**
  - Quality of life similar; function (stool frequency, social impact) worse after subtotal colectomy
- **Normal colon, known carrier**: discuss prophylactic colectomy as alternative to surveillance (rarely chosen; e.g., very high familial CRC burden, difficult colonoscopy) [[acg-2015-hereditary-gi-cancer]]

### Extracolonic Cancer Surveillance

**Cumulative risk** ([[acg-2015-hereditary-gi-cancer]] Table 7):

| Cancer | Risk | Mean age |
|---|---|---|
| Endometrial: MLH1/MSH2 | 14–54% | 48–54 y |
| Endometrial: MSH6 | 16–71% | 53–54 y |
| Endometrial: PMS2 | 15% | 49–50 y |
| Ovary | 3.4–22% | 42–54 y |
| Urinary tract | 0.2–25.5% | 52–57 y |
| Stomach | 0.2–13% (much lower now in North America, Western Europe) | 49–55 y |
| Small bowel | 0.4–12% | 46–51 y |
| Sebaceous neoplasm | 9% | 51–54 y |
| Pancreas | 0.4–3.7% | 51.5–56.5 y |
| Brain | 1.2–3.7% | 50–55 y |

- Sebaceous adenoma or keratoacanthoma = LS-related tumor → consider LS evaluation

**Endometrium and ovary**

- Annual **endometrial biopsy + transvaginal ultrasound** from **30–35 y** until risk-reducing surgery or if deferred *(Conditional, very low)* [[acg-2015-hereditary-gi-cancer]]
  - USMSTF 2014 includes pelvic examination with the sampling
  - Do not rely on ultrasound alone (endometrial sampling detects more)
- **Hysterectomy + bilateral salpingo-oophorectomy** after childbearing, optimally **40–45 y** *(Conditional, low)* [[acg-2015-hereditary-gi-cancer]]
  - USMSTF 2014: after childbearing or at age 40

**Stomach and small bowel**

- Consider baseline **[[upper-endoscopy|esophagogastroduodenoscopy (EGD)]] with gastric biopsy at 30–35 y**; treat [[helicobacter-pylori-infection|H. pylori]] *(Conditional, very low)* [[acg-2015-hereditary-gi-cancer]]
- Repeat every **3–5 y** may be considered **if family history of gastric or duodenal cancer**
  - USMSTF 2014: every **2–3 y** based on patient risk factors (ACG is newer)
- Routine small bowel screening **not recommended** [[usmstf-2014-lynch-syndrome]]; most LS small bowel cancers are duodenal or ileal, reachable at EGD and colonoscopy with ileal intubation
- [[gastric-adenocarcinoma|Gastric cancer]] in LS is mostly intestinal type

**Urinary tract, pancreas, prostate, breast**

- Screening beyond population recommendations **not recommended unless family history of that cancer** *(Conditional, low)* [[acg-2015-hereditary-gi-cancer]]
  - USMSTF 2014 differs: consider annual **urinalysis** from 30–35 y regardless of family history (expert consensus, low); ACG governs
  - Urine cytology: sensitivity 29%, many false positives
- **[[pancreatic-cancer|Pancreas]]**: surveil only with a **first- or second-degree relative with pancreatic cancer** ([[pancreatic-cancer-screening]])
  - Annual [[endoscopic-ultrasound|endoscopic ultrasound (EUS)]] and/or magnetic resonance imaging (MRI) from **50 y, or 10 y before the youngest affected relative** *(Conditional, very low)* [[acg-2015-hereditary-gi-cancer]]
  - Experienced center, ideally under research conditions
  - [[asge-2022-pancreatic-cancer-screening|American Society for Gastrointestinal Endoscopy (ASGE) 2022]] agrees; EUS may be preferred when it can be combined with screening EGD/colonoscopy

### Chemoprevention

**Aspirin**: trial dose was **600 mg/d for up to 4 y** (CAPP2 trial)

| Source | Position |
|---|---|
| **[[aga-2015-lynch-syndrome\|AGA 2015]]** | **Suggests offering** *(Conditional, low)*; no mortality benefit data |
| **[[acg-2015-hereditary-gi-cancer\|ACG 2015]]** | May decrease risk; not robust enough to recommend standard use *(Conditional, moderate)* |
| **[[usmstf-2014-lynch-syndrome\|USMSTF 2014]]** | Consideration after discussing patient-specific risks, benefits, uncertainties (level I, moderate) |

- **Optimal dose and frequency unknown**; individualize by bleeding risk (excess vs placebo: 1% gastrointestinal bleeding, <1% stroke; not significant) [[aga-2015-lynch-syndrome]]

**Lifestyle** (colorectal adenoma risk in LS) [[acg-2015-hereditary-gi-cancer]]:

- Smoking: current hazard ratio (HR) **6.1**, past **3.0** vs never
- Body mass index **>25 kg/m²**: HR **8.7** in men; no increase in women

### Advanced/Metastatic Disease

LS tumors are typically MSI-high (MSI-H) / MMR deficient, making immunotherapy relevant. Regimens and staging: [[colorectal-cancer]].

- One MMR/MSI result serves both LS screening and immunotherapy selection, so every colon cancer is tested ([[nccn-2026-colon-cancer]])
- **MSI-H stage II tumors generally do not benefit from single-agent fluoropyrimidine adjuvant therapy** ([[nccn-2026-colon-cancer]])

### Genetic Counseling

[[usmstf-2014-lynch-syndrome]]:

- **Pre- and post-test counseling**: personal/family history, education, psychosocial issues, informed consent (cost, genetic discrimination), result disclosure, recontact for new findings
- Genetic Information Nondiscrimination Act (2008) protects health insurance and employment in most patients, **not** military personnel or disability, long-term care, or life insurance
- Offer mutation-specific testing to **all at-risk relatives**

---

## See Also

[[colorectal-polyposis]], [[bmmrd-syndrome]], [[familial-adenomatous-polyposis]], [[mutyh-associated-polyposis]], [[colorectal-cancer]], [[early-onset-colorectal-cancer]], [[colorectal-cancer-screening]], [[colonoscopy]], [[upper-endoscopy]], [[serrated-polyposis-syndrome]], [[gastric-adenocarcinoma]], [[pancreatic-cancer]], [[pancreatic-cancer-screening]], [[endoscopic-ultrasound]], [[helicobacter-pylori-infection]]

---

## Sources

1. [[acg-2015-hereditary-gi-cancer|ACG 2015: Genetic Testing and Management of Hereditary Gastrointestinal Cancer Syndromes]]
2. [[aga-2015-lynch-syndrome|American Gastroenterological Association Institute Guideline on the Diagnosis and Management of Lynch Syndrome]]
3. [[usmstf-2014-lynch-syndrome|Genetic Evaluation and Management of Lynch Syndrome: A Practice Guideline from the American College of Gastroenterology]]
4. [[usmstf-2017-bmmrd|USMSTF 2017: Recommendations on Surveillance and Management of Biallelic Mismatch Repair Deficiency (BMMRD) Syndrome]]
5. [[asge-2022-pancreatic-cancer-screening|ASGE Guideline on Screening for Pancreatic Cancer in Individuals with Genetic Susceptibility: Summary and Recommendations (2022)]]
6. [[nccn-2026-colon-cancer|NCCN Clinical Practice Guidelines in Oncology: Colon Cancer (Version 2.2026)]]
7. [[aga-2020-young-adult-onset-crc|AGA 2020 Clinical Practice Update: Young Adult–Onset Colorectal Cancer Diagnosis and Management]]
