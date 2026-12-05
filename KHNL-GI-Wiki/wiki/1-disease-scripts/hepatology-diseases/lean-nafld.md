---
title: "Lean NAFLD / Lean MASLD"
category: disease-script
tags: [nafld, masld, lean-nafld, nash, steatosis, fibrosis, fib-4, elf, vcte, mre, liver, hpb, aga, clinical-practice-update]
created: 2026-09-20
updated: 2026-12-05
quality_reviewed: 2026-12-05
verified: 2026-12-05
sources: [aga-2022-lean-nafld, aasld-2023-nafld, aga-2021-lifestyle-modification-nafld]
---

## Contents
- [[#Assessment]]
  - [[#Establishing the Diagnosis]]
  - [[#Severity Assessment]]
- [[#Differential Diagnosis]]
  - [[#Table 1 — Potential Secondary Causes of Fatty Liver in Lean Individuals]]
- [[#Diagnostics]]
  - [[#Table 2 — Stepwise Approach to Ruling Out Alternative Causes]]
  - [[#Alcohol Assessment]]
  - [[#Noninvasive Tests]]
  - [[#Liver Biopsy]]
  - [[#Genetic Testing]]
- [[#Therapeutics]]
  - [[#Lifestyle]]
  - [[#Pharmacotherapy]]
  - [[#Cardiometabolic Risk Modification]]
  - [[#HCC Surveillance]]
  - [[#Monitoring Intervals]]
- [[#See Also]]
- [[#Sources]]

---

*Lean nonalcoholic fatty liver disease (NAFLD) is the normal-body mass index (BMI) phenotype of [[nafld-masld|NAFLD/metabolic dysfunction-associated steatotic liver disease (MASLD)]]. This page covers what is lean-specific; general definition, nomenclature, cut-points and pharmacotherapy live on [[nafld-masld]].*

*[[aga-2022-lean-nafld]] = 15 numbered Best Practice Advice (BPA) statements, **ungraded** (no evidence grade or strength attached). BPA numbers below are the source's own.*

---

## Assessment

### Establishing the Diagnosis

**Definition (BPA 1)** — NAFLD in a person without an overweight or obese BMI; cut-point depends on race:

| Race | BMI defining lean NAFLD |
|---|---|
| **Non-Asian** | **<25 kg/m²** |
| **Asian** | **<23 kg/m²** |

- Basis: Centers for Disease Control and Prevention and World Health Organization (WHO) normal BMI **18.5–24.9 kg/m²**; WHO lower cutoffs for Asian ancestry (overweight **23–27.5**, obesity **>27.5 kg/m²**).
- "Lean NAFLD" preferred over "nonobese NAFLD."
- [[aasld-2023-nafld]] uses the same cut-points (<25 kg/m², or <23 kg/m² in Asian individuals).
- Earlier American Gastroenterological Association (AGA) update ([[aga-2021-lifestyle-modification-nafld]]) defined *normal-weight* NAFLD as **≤25 / ≤23 kg/m²** (its abstract box prints 26 / 24); the 2022 definition above is newer and wins.
- **7%–20%** of NAFLD patients are lean.

> [!pearl] Lean NAFLD is not benign
> Mostly milder fibrosis at baseline, yet vs overweight/obese NAFLD: higher liver-related death (small biopsy cohort, median 8.4 y) and higher risk of severe liver disease (Swedish registry, nearly 20 y); risk is independent of weight gain — stratify every lean patient with noninvasive tests ([[aga-2022-lean-nafld]]).

**Who to screen (BPA 4, 5):**

- **Lean general population — do not screen** (low prevalence).
- **Lean, age >40 y, with type 2 diabetes mellitus (T2DM) — consider screening**, then risk-stratify for advanced fibrosis.
- **Consider NAFLD at any BMI** with metabolic disease (T2DM, dyslipidemia, hypertension), elevated liver biochemical tests, or incidental hepatic steatosis. Initial workup is the same as nonlean; abnormal liver tests get the standard evaluation ([[abnormal-liver-chemistries]]).
- American Association for the Study of Liver Diseases (AASLD) 2023 (not lean-specific) agrees: no general population-based screening (Guidance Statement [GS] 9); screen patients with diabetes for advanced fibrosis (GS 4), as well as other high-risk groups — medically complicated obesity, family history of cirrhosis, more than mild alcohol use (GS 11). AGA 2022 cites the older AASLD 2018 guidance as not endorsing NAFLD screening.

### Severity Assessment

**Risk-stratify every lean patient for hepatic fibrosis to identify advanced fibrosis or [[cirrhosis]] (BPA 3).** Pathway: fibrosis-4 index (FIB-4) first; indeterminate → a second noninvasive test (NIT), Enhanced Liver Fibrosis (ELF) test or vibration-controlled transient elastography (VCTE).

```mermaid
flowchart TD
    A(["Suspected lean NAFLD<br/>(imaging or comorbidities)"]) -- "Aspartate aminotransferase (AST) or<br/>alanine aminotransferase (ALT) abnormal" --> D["Rule out other liver diseases:<br/>drug-induced liver injury (DILI), viral hepatitis,<br/>hemochromatosis, autoimmune hepatitis, cholestasis"]
    A -- "AST or ALT normal" --> E["Consider alternative diagnoses<br/>(Table 1)"]
    D --> E
    E --> F["Diagnose lean NAFLD:<br/>cardiometabolic risk factor assessment"]
    F --> H(["Aggressive risk factor modification"])
    F --> I["Assess for high-risk NAFLD:<br/>FIB-4"]
    I -- "≥2.67" --> M(["Referral to hepatology"])
    I -- "1.3–2.66" --> N["2nd NIT: ELF or VCTE"]
    I -- "&lt;1.3" --> U(["Weight loss 3%–5% + exercise;<br/>reassess in 1–2 years"])
    N -- "ELF ≥9.8 or VCTE ≥8.6 kPa" --> M
    N -- "ELF &lt;9.8 or VCTE &lt;8.6 kPa" --> U
    M --> Q["Assess for at-risk nonalcoholic steatohepatitis (NASH)<br/>and confirm fibrosis: liver biopsy vs NIT for at-risk NASH<br/>(FAST, NIS-4, magnetic resonance elastography (MRE),<br/>MAST, MEFIB-4, cT1) or for fibrosis (VCTE, MRE)"]
    Q -- "Confirmed or high risk" --> T(["Weight loss 3%–5%, exercise, avoid fructose<br/>Consider vitamin E or pioglitazone<br/>Consider clinical trials<br/>Reassess and monitor progression 6–12 months"])
    Q -- "Low risk" --> U
    class A start
    class D,E,F,I,N,Q test
    class H,M,T,U act
```
*Staging and management of suspected lean NAFLD (the source also draws an unlabeled dashed line from the FIB-4 1.3–2.66 branch to hepatology referral)*
*Source: redrawn from Figure 1 of AGA 2022 lean NAFLD update*
*[[aga-2022-lean-nafld|AGA 2022 Lean NAFLD Clinical Practice Update]]*
*NAFLD = nonalcoholic fatty liver disease · AST = aspartate aminotransferase · ALT = alanine aminotransferase · DILI = drug-induced liver injury · FIB-4 = fibrosis-4 index · NIT = noninvasive test · ELF = Enhanced Liver Fibrosis · VCTE = vibration-controlled transient elastography · NASH = nonalcoholic steatohepatitis · MRE = magnetic resonance elastography · FAST = FibroScan–AST · MAST = MR imaging–AST · MEFIB-4 = MRE + FIB-4*

> [!pitfall] 8.6 kPa is the lean pathway only
> This lean pathway refers at **VCTE ≥8.6 kPa or ELF ≥9.8**. The newer, not lean-specific [[aasld-2023-nafld]] pathway (Figure 2, used on [[nafld-masld]]) bands VCTE **<8.0 / 8–12 / >12 kPa** and ELF **<7.7 / 7.7–9.8 / >9.8**, and refers both intermediate and high bands to gastroenterology/hepatology.

**Sequential testing (BPA 11):** if NITs (e.g., FIB-4, NAFLD fibrosis score [NFS]) are indeterminate, do a second NIT (e.g., transient elastography [TE] or MRE) to confirm stage and prognosis.
- Rationale: 2 serologic tests, or serologic + imaging, cut indeterminate results; FIB-4 → TE raised the advanced-fibrosis detection rate nearly 7-fold in patients with T2DM in English primary care. Lean-specific data limited.

---

## Differential Diagnosis

*Workup: see [[abnormal-liver-chemistries]].*

**BPA 7:** rule out other causes of liver disease, including other causes of fatty liver — human immunodeficiency virus (HIV), lipodystrophy, lysosomal acid lipase deficiency, familial hypobetalipoproteinemia, and medication-induced hepatic steatosis (methotrexate, amiodarone, tamoxifen, steroids).
- Contributors to lean NAFLD itself: diet (high-fructose or high-fat), fat distribution (visceral obesity), body composition (lipodystrophy in HIV and non-HIV persons).
- Use a stepwise exclusion (Table 2), especially when cardiometabolic risk factors are absent.

### Table 1 — Potential Secondary Causes of Fatty Liver in Lean Individuals

| Liver-related | Systemic |
|---|---|
| **Specific liver conditions**<br/>· Chronic [[hepatitis-c\|hepatitis C]] (especially genotype 3)<br/>· [[wilson-disease\|Wilson's disease]]<br/>· [[alpha-1-antitrypsin-deficiency-liver-disease\|A1 antitrypsin]]<br/>· Liver diseases of pregnancy — [[acute-fatty-liver-of-pregnancy\|acute fatty liver of pregnancy]]; HELLP (hemolysis, elevated liver enzymes, low platelet count) syndrome<br/>· [[drug-induced-liver-injury\|Drug-induced liver injury]] (drugs listed in Table 2) | **Endocrine** — hypothyroidism; hypopituitarism; polycystic ovary syndrome; growth hormone insufficiency<br/>**Other genetic disorders** — lysosomal acid lipase deficiency; familial hypobetalipoproteinemia B; abetalipoproteinemia; urea cycle disorders; hereditary fructose intolerance; glycogen storage disease; fatty acid oxidation disorders; autosomal recessive carbamoyl phosphate synthetase I deficiency<br/>**Environmental toxins** — metals (arsenic, cadmium, mercury, lead); chloralkenes (vinyl chloride, trichloroethylene, perchloroethylene); herbicides, pesticides<br/>**Nutritional effects** — total parenteral nutrition; malnutrition/kwashiorkor disease; acute weight loss (e.g. [[bariatric-surgery\|bariatric surgery]], prolonged fasting); [[short-bowel-syndrome\|short bowel syndrome]]; [[celiac-disease\|celiac disease]] |

Abnormal aminotransferases also prompt exclusion of viral hepatitis, [[hereditary-hemochromatosis|hemochromatosis]], [[autoimmune-hepatitis|autoimmune hepatitis]] and cholestasis (flowchart above).

---

## Diagnostics

### Table 2 — Stepwise Approach to Ruling Out Alternative Causes

**Consider these more common alternative diagnoses in most lean patients with suspected NAFLD:**

| Diagnosis | Diagnostic tool | Clinical management |
|---|---|---|
| Covert [[alcohol-associated-liver-disease\|alcohol use]] | Alcohol Use Disorders Identification Test; carbohydrate-deficient transferrin; phosphatidylethanol | Alcohol cessation counseling |
| [[hepatitis-c\|Hepatitis C]] | Hepatitis C antibody / RNA | [[direct-acting-antivirals\|Direct-acting antiviral]] therapy |
| [[celiac-disease\|Celiac disease]] | Tissue transglutaminase/immunoglobulin A (IgA) level | Gluten-free diet |
| Hypothyroidism | Thyroid-stimulating hormone level | Levothyroxine |
| [[drug-induced-liver-injury\|Drug-induced liver injury]] | Review medications: methotrexate, amiodarone, corticosteroids, valproic acid, tetracycline, amphetamines; HIV medications (combination antiretroviral therapy [cART]: didanosine, stavudine, zidovudine) | Consider alternative medications, if possible |

**Consider these additional alternative diagnoses depending on clinical suspicion:**

| Clinical scenario | Diagnosis | Diagnostic tool | Clinical management |
|---|---|---|---|
| Muscle weakness and/or neurologic symptoms; low alkaline phosphatase level | [[wilson-disease\|Wilson's disease]] | Ceruloplasmin (low); 24-h urinary copper level | Copper chelation therapy |
| Chronic obstructive pulmonary disease; family history | α-1 antitrypsin deficiency | Genetic testing | α-1 antitrypsin protein infusions; lung/liver transplantation |
| Pregnancy | [[acute-fatty-liver-of-pregnancy\|Acute fatty liver of pregnancy]]; HELLP syndrome | Liver biochemical tests; hepatic ultrasound; platelet count | Delivery |
| Irregular menses; hirsutism; acne; male-pattern baldness; infertility | Polycystic ovary syndrome | Testosterone; luteinizing hormone; follicle-stimulating hormone | Hormonal birth control |
| Reduced muscle strength; short stature; dyslipidemia | Hypopituitarism / growth hormone deficiency | Low growth hormone | Referral to endocrinologist |
| Lipid abnormalities | Hypobetalipoproteinemia | Low triglycerides, apolipoprotein B (apoB), low-density lipoprotein (LDL) levels; genetic testing | Vitamin E supplementation |
| Lipid abnormalities | *ABHD5* insufficiency | Elevated triglycerides and LDL levels | Family counseling |
| Hepatomegaly; microvesicular steatosis; splenomegaly; malabsorption; steatorrhea; lipid abnormalities | Lysosomal acid lipase deficiency | High LDL; low high-density lipoprotein level; lysosomal acid lipase enzyme activity | Sebelipase alfa treatment |
| Lipodystrophy | Familial partial lipodystrophy syndromes; secondary lipodystrophy from HIV | Low leptin | Leptin replacement therapy |
| Muscle weakness and fatigue | Mitochondrial disorders | Elevated lactate | Dietary restriction/supplementation |
| Mental status changes | Urea cycle disorders (e.g. ornithine transcarbamylase deficiency or carbamoyl phosphate synthetase I deficiency) | High blood ammonia | Prevent excess ammonia formation |

### Alcohol Assessment

**Query alcohol consumption patterns routinely in all patients with lean NAFLD (BPA 6)** — underreported alcohol likely causes misdiagnosis of lean NAFLD.

- Usual cutoff for alcohol-related liver disease rather than NAFLD: average **>14 drinks/week (women) or >21 drinks/week (men)**.
- Intake below that likely still contributes to liver fat: drinking days/week, maximum drinks in 24 h and binge drinking each raise the odds of NAFLD → ask about pattern, not just total.
- Biomarkers to exclude alcohol overuse: urine ethyl glucuronide (detects within **3–5 days**), blood phosphatidylethanol (within **1–2 weeks**).

### Noninvasive Tests

*NIT categories, general cut-points, and the cross-disease framework: [[noninvasive-liver-disease-assessment]] and [[liver-stiffness-measurement]].*

**Performance in lean patients:**

| Test | Lean-specific evidence |
|---|---|
| FIB-4, NFS | Similar in lean and obese (despite BMI being an NFS input); high negative predictive value → good for **ruling out** advanced fibrosis |
| VCTE | Similar in lean and obese |
| MRE | Thought less affected by BMI/body habitus; **consider as confirmatory fibrosis test when available**; not studied in lean NAFLD |
| ELF | Not tested in lean NAFLD; may be used as a confirmatory prognostic test until more data. Meta-analysis (not lean-specific): low cutoff **7.7** → sensitivity 0.93 for excluding fibrosis; high cutoff **9.80** → specificity 0.86 for diagnosing fibrosis |

**At-risk NASH tests** (NASH with ≥F2 fibrosis — the trial and drug-target population); **none evaluated in lean NAFLD**:

| Test | Components | Area under the receiver operating characteristic curve (AUROC) |
|---|---|---|
| **FAST** (FibroScan–AST) | Controlled attenuation parameter + TE liver stiffness + AST | 0.80–0.85 |
| **MAST** (magnetic resonance [MR] imaging–AST) | Magnetic resonance imaging-proton density fat fraction + MRE stiffness + AST | 0.93 derivation / 0.86 validation |
| **NIS-4** | miR-34a-5p, α-2 macroglobulin, YKL-40, glycated hemoglobin | 0.80 (discovery cohort) |
| **MEFIB-4** | MRE + FIB-4 | High accuracy, excellent positive predictive value for ≥F2 |

### Liver Biopsy

**Consider [[liver-biopsy|biopsy]], as the reference standard, when there is uncertainty about the contributing cause of liver injury and/or the stage of fibrosis (BPA 9).**

- When other causes cannot be excluded by routine testing; helps with rarer causes (Table 2).
- Sample **≥2 cm** long preferred; stage/activity by Brunt criteria and Kleiner score.
- Limits: invasive, sampling error, intra- and interobserver variability.

### Genetic Testing

**Evidence is inadequate to support routine testing for genetic variants in lean NAFLD (BPA 8).**

- Main variants: *PNPLA3* I148M, *TM6SF2* E167K, *MBOAT7*, *GCKR*, *HSD17B13* (*HSD17B13* protective).
- Polygenic risk scores: investigational, not for clinical use; routine genotyping not advised.
- [[aasld-2023-nafld]] agrees for lean NAFLD: genetic testing not currently recommended (does not alter management); uncommon genetic conditions (lipodystrophy, lysosomal acid lipase deficiency, hypobetalipoproteinemia) considered in selected patients.

---

## Therapeutics

### Lifestyle

**Lifestyle intervention — exercise, diet modification, avoidance of fructose- and sugar-sweetened drinks — targeting a modest weight loss of 3%–5% is suggested (BPA 12).** General weight-loss ladder: [[nafld-masld]].

- Asian 12-month randomized trial: almost half of nonobese patients reached NAFLD remission at **3%–5%** loss; obese patients needed **7%–10%** for the same rate.
- [[aga-2021-lifestyle-modification-nafld]] (normal-weight NAFLD, BPA 5): same 3%–5% hypocaloric target; resolution in **50%** at 3%–5% loss and **70%** at 7%–10%; durability and effect of regain unknown.
- Exercise reduces liver fat independent of weight loss.
- Fructose: juice/soft-drink intake was the single independent factor for NAFLD in young nonobese people without metabolic risk factors (up to **4-fold** risk) → limit fructose, especially in younger lean patients.
- Best diet type in lean NAFLD not established.
- **Differs from [[aasld-2023-nafld]] (newer):** recommending weight loss *may not be appropriate* for lean patients, but dietary modification and exercise may be beneficial (narrative text, not a numbered guidance statement). Both endorse diet and exercise; only AGA 2022 sets a 3%–5% weight-loss target.

### Pharmacotherapy

Many NASH drug trials exclude lean patients → evidence in lean NASH is inadequate.

| Agent | BPA 13 — may be considered in lean persons with | Dose | Cautions |
|---|---|---|---|
| **Vitamin E** | **Biopsy-confirmed NASH**, **without T2DM or cirrhosis** | **800 IU daily** | Possible increase in all-cause mortality, hemorrhagic shock (as printed in the source), prostate cancer |
| **Pioglitazone** | **Biopsy-confirmed NASH without cirrhosis** | **30 mg orally daily** | Weight gain, peripheral edema, heart failure, fractures — individualize |

- Either agent **only with biopsy-confirmed NASH**.
- **[[glp-1-receptor-agonists|Glucagon-like peptide-1 (GLP-1) receptor agonists]] and sodium-glucose cotransporter-2 inhibitors (BPA 14):** role in lean NAFLD not fully defined; **premature for treating lean NASH**, but may be considered for managing comorbid metabolic conditions such as T2DM. General MASLD drug indications: [[nafld-masld]].

### Cardiometabolic Risk Modification

**Evaluate lean patients with NAFLD routinely for comorbid T2DM, dyslipidemia and hypertension (BPA 2); treat modifiable cardiovascular risk factors.** Cardiometabolic risk factor assessment → aggressive risk factor modification (flowchart).
- Data mixed: some studies show fewer cardiometabolic risk factors than nonlean NAFLD; others show similar or more risk factors and more cardiovascular events than overweight/obese NAFLD.

### HCC Surveillance

**[[hcc-surveillance|Hepatocellular carcinoma (HCC) surveillance]] with abdominal ultrasound ± serum α-fetoprotein twice per year is suggested in lean NAFLD with clinical markers compatible with cirrhosis (BPA 15).**
- Weigh age, health status and comorbidities, functional status, and willingness to screen and to be treated if HCC is found.

### Monitoring Intervals

**Serum indices (NFS, FIB-4) and imaging (TE, MRE) may replace biopsy for fibrosis staging and follow-up (BPA 10)** — at diagnosis, then every **6 months to 2 years** depending on fibrosis stage and response to intervention:

| Situation | Repeat NIT |
|---|---|
| **F2 or greater** | every **6 months to 1 year** |
| **F0 or F1** | every **1–2 years** |

Flowchart-specific reassessment intervals (low risk vs confirmed/high-risk NASH): see the flowchart under [[#Severity Assessment]].

---

## See Also

[[nafld-masld]], [[obesity]], [[abnormal-liver-chemistries]], [[noninvasive-liver-disease-assessment]], [[liver-stiffness-measurement]], [[liver-biopsy]], [[hcc-surveillance]], [[hepatocellular-carcinoma]], [[cirrhosis]], [[alcohol-associated-liver-disease]], [[drug-induced-liver-injury]], [[hepatitis-c]], [[celiac-disease]], [[wilson-disease]], [[alpha-1-antitrypsin-deficiency-liver-disease]], [[hereditary-hemochromatosis]], [[autoimmune-hepatitis]], [[acute-fatty-liver-of-pregnancy]], [[direct-acting-antivirals]], [[bariatric-surgery]], [[glp-1-receptor-agonists]], [[semaglutide]]

---

## Sources

1. [[aga-2022-lean-nafld|AGA Clinical Practice Update: Diagnosis and Management of Nonalcoholic Fatty Liver Disease in Lean Individuals: Expert Review (2022)]]
2. [[aasld-2023-nafld|AASLD Practice Guidance on the Clinical Assessment and Management of Nonalcoholic Fatty Liver Disease (2023)]]
3. [[aga-2021-lifestyle-modification-nafld|AGA Clinical Practice Update on Lifestyle Modification Using Diet and Exercise to Achieve Weight Loss in the Management of Nonalcoholic Fatty Liver Disease: Expert Review (2021)]]
