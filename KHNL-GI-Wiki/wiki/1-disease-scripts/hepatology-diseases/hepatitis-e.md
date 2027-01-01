---
title: "Hepatitis E"
category: disease-script
tags: [hepatitis-e, hev, viral-hepatitis, hepatology, transplant, immunosuppression, ribavirin, pregnancy]
created: 2026-11-17
updated: 2027-01-01
quality_reviewed: 2027-01-01
verified: 2027-01-01
sources: [easl-2018-hepatitis-e]
---

*Hepatitis E virus (HEV) infection — acute (usually self-limiting) and chronic (immunosuppressed only). Guidance below is the European Association for the Study of the Liver (EASL) 2018 guideline ([[easl-2018-hepatitis-e]]), which deliberately covers zoonotic genotype 3 and 4 disease in developed countries; management of genotype 1/2 outbreaks in resource-limited settings is deferred to the World Health Organization (WHO).*

*EASL grades: evidence **A** (meta-analyses, systematic reviews or high-quality randomised controlled trials) · **B** (single randomised controlled trial or multiple non-randomised studies) · **C** (small/retrospective studies, registries); recommendation **1 = strong** ("should", "recommends") · **2 = weak** ("may", "suggests"). Recommendations are unnumbered.*

## Contents
- [[#Assessment]]
  - [[#Establishing the Diagnosis]]
  - [[#Severity Assessment]]
  - [[#Classification / Typing]]
- [[#Differential Diagnosis]]
- [[#Diagnostics]]
  - [[#Serology and Nucleic Acid Testing]]
  - [[#Extrahepatic Disease]]
  - [[#Blood Supply]]
- [[#Therapeutics]]
  - [[#Acute Infection]]
  - [[#Chronic Infection in Solid Organ Transplant Recipients]]
  - [[#Chronic Infection in Other Immunosuppressed Patients]]
  - [[#Extrahepatic Disease Treatment]]
  - [[#Prevention]]
- [[#See Also]]
- [[#Sources]]

## Assessment

### Establishing the Diagnosis

- **Test every patient with hepatitis for HEV as part of the first-line virological investigation, irrespective of travel history (A1)** — not only after hepatitis A, B and C are negative; locally acquired genotype (gt) 3 is now the commonest cause of acute viral hepatitis in many European countries.
- **Diagnose HEV infection with serology *and* nucleic acid amplification testing (NAT) for HEV ribonucleic acid (RNA) in combination (A1).** A negative polymerase chain reaction (PCR) does not exclude acute infection.
- **Diagnose chronic HEV infection by NAT (A1)** — serum or plasma, and where possible stool.

> [!pitfall] In the immunosuppressed, serology can be falsely reassuring
> Anti-HEV immunoglobulin M (IgM) and immunoglobulin G (IgG) are often undetectable in patients with chronic hepatitis E despite active replication — diagnose by NAT, never by serology alone ([[easl-2018-hepatitis-e]]).

#### Who to test

| Setting | Grade |
|---|---|
| Any patient with biochemical evidence of hepatitis — test as first-line virology, irrespective of travel history | A1 |
| Symptoms consistent with acute hepatitis | A1 |
| Suspected [[drug-induced-liver-injury\|drug-induced liver injury (DILI)]] | A1 |
| Travellers with hepatitis returning from areas endemic for gt 1 or 2 | A1 |
| Unexplained flare of chronic liver disease | C2 |
| Decompensated chronic liver disease\* | — |
| Neuralgic amyotrophy (NA)\* | B1 |
| Guillain-Barré syndrome (GBS)\* | B1 |
| Encephalitis / myelitis\* | C2 |
| Unexplained acute neurology with a raised alanine aminotransferase (ALT)\*\* | — |
| Abnormal liver function tests after receiving blood products | A1 |
| Immunosuppressed with unexplained abnormal liver function tests / persistently abnormal ALT\*\*\* | A1 |

\*Test at disease onset, irrespective of ALT results. \*\*Test at disease onset, if ALT is abnormal. \*\*\*ALT above the limit of normal on more than one occasion.
"—" = listed in EASL's suggested-testing table without a graded recommendation.

```mermaid
flowchart TD
    A(["Elevated liver enzymes"]) -- "immunocompetent" --> B["Anti-HEV IgM (and IgG)<br/>and HEV RNA"]
    A -- "immunocompromised" --> C["HEV RNA ± serology"]
    B -- "positive" --> D(["Acute hepatitis E"])
    C -- "positive" --> E(["HEV infection"])
    D --> F["Pre-existing chronic liver disease?"]
    F --> G["Acute on chronic liver failure?"]
    G --> H(["Transplant centre? Ribavirin?"])
    E --> I["HEV RNA positive >3 months?"]
    I --> J(["Chronic hepatitis E"])
    D --> K["Extrahepatic manifestation?"]
    E --> K
    class A start
    class B,C,F,G,I,K test
    class D,E,H,J act
```

*Diagnostic algorithm for HEV infection*
*Source: redrawn from the EASL 2018 diagnostic algorithm (guideline Fig. 1)*
*[[easl-2018-hepatitis-e|EASL Clinical Practice Guidelines on Hepatitis E Virus Infection]]*
*HEV = hepatitis E virus · IgM = immunoglobulin M · IgG = immunoglobulin G · RNA = ribonucleic acid*

### Severity Assessment

- gt 3: silent in the vast majority; **probably <5% symptomatic** (raised liver enzymes, jaundice, fatigue, itching, nausea).
- Monitor confirmed acute hepatitis E with **ALT, aspartate aminotransferase (AST), bilirubin, international normalized ratio (INR)**; without other chronic disease, liver enzymes + liver function parameters suffice.
- Clinically apparent gt 3/4 disease skews to older men (English series: M:F 3:1, median age 63 y).
- **[[acute-liver-failure|Acute liver failure (ALF)]] is rare** with gt 3 (German series: HEV probable cause in 10% of 80 ALF patients).
- **Pre-existing chronic liver disease** — can cause [[acute-on-chronic-liver-failure|acute-on-chronic liver failure (ACLF)]], more severe in the elderly. In European (French/UK) decompensated chronic liver disease, HEV was uncommon (11/343) and did not change mortality. gt 1 super-infection (Asia): mortality 0–67%; ~70% at 12 mo in an Indian study.
- **[[liver-disease-in-pregnancy|Pregnancy]] (gt 1/2)** — mortality **~25%** (fulminant hepatic failure, eclampsia, haemorrhage), high perinatal mortality. **High-dependency care; transfer to a [[liver-transplantation|liver transplant]] unit if liver failure occurs (A1).** No data support ribavirin (potentially teratogenic). With gt 3/4, only a few case reports in pregnancy; no excess maternal mortality observed.

### Classification / Typing

| Genotype | Host / transmission | Geography | Clinical profile |
|---|---|---|---|
| gt 1, 2 | Obligate human pathogens; faecal-oral via contaminated water | gt 1 Asia and Africa; gt 2 Africa and Mexico | Brief, self-limiting hepatitis in young adults; clinical attack rate on exposure ~1 in 5; **chronic infection not reported to date** |
| gt 3, 4 | Zoonotic — pigs, wild boar, deer; undercooked pork products, shellfish, irrigated produce, blood products | gt 3 dominant in Europe, almost universal in South America; gt 4 now the commonest human genotype in eastern China | **The only genotypes causing chronic infection to date** |
| gt 5, 6 | Wild boar | — | Reported only in wild boar |
| gt 7 | Camels | — | One human case, in a patient who regularly consumed camel meat and milk |
| gt 8 | Camels | — | — |

**Acute vs chronic**
- **Acute** — self-limiting. Immunity **not sterilising**; re-infection possible, symptomatic hepatitis less likely.
- **Chronic** — persistent replication, **gt 3/4 only, immunosuppressed only**. Classic definition 6 months; no spontaneous clearance seen between 3 and 6 months in a transplant study (a few cases since), so in solid organ transplant (SOT) recipients **viraemia >3 months can be regarded as chronic and considered for treatment**.
- **Who becomes chronic:** SOT recipients (one-third resolve, the rest become chronic; smaller studies report <50% progression), haematological disorders, human immunodeficiency virus (HIV), heavy immunosuppression for rheumatic disease. SOT risk factors: **low lymphocyte count at diagnosis**; **[[tacrolimus]] rather than [[calcineurin-inhibitors|cyclosporine A]]**. HIV: mostly at **CD4⁺ T-cell count <200/mm³**.
- Only ~one-third of chronically infected SOT recipients symptomatic (mainly fatigue); liver enzymes normal or mildly raised. Fibrosis can progress rapidly to [[cirrhosis]], decompensation and death; **can regress after clearance**.

## Differential Diagnosis

*Workup: see [[abnormal-liver-chemistries]].*

| Setting | Differential |
|---|---|
| Acute infection\* | [[drug-induced-liver-injury\|DILI]] · [[autoimmune-hepatitis\|autoimmune hepatitis]] · acute hepatitis E · sero-negative hepatitis · Epstein-Barr virus (EBV) hepatitis · acute [[chronic-hepatitis-b\|hepatitis B]] · acute hepatitis A · acute [[hepatitis-c\|hepatitis C]] · cytomegalovirus (CMV) hepatitis |
| Chronic infection in the immunosuppressed | Graft rejection · DILI · recurrence of primary liver pathology in liver transplant recipients · graft vs host disease · intercurrent infections (e.g. sepsis) · chronic hepatitis E · EBV and CMV reactivation |

\*In order of frequency as seen at a rapid-access jaundice clinic in south-west England.

- **DILI is the key mimic** — in a UK criterion-referenced DILI cohort, **13% actually had gt 3 hepatitis E**; polypharmacy, DILI and hepatitis E all cluster in the elderly.
- **False-positive HEV serology:** "sticky" cross-reacting antibodies (older patients presenting with autoimmune hepatitis) and EBV infection.

## Diagnostics

### Serology and Nucleic Acid Testing

- **Incubation ~15–60 days.** HEV RNA in blood and stool from ~3 weeks post-infection; **viraemia ~3–6 weeks**, **stool shedding ~4–6 weeks**.
- HEV RNA appears shortly before symptoms; antibodies around clinical onset — IgM first, then IgG. **IgM short-lived** (usually ≤3–4 months, up to a year); IgG long lasting.
- NAT detects all four human genotypes; **analytical sensitivity can be <10 IU/ml**; sequencing gives the genotype.
- **Anti-HEV IgM alone is not robust enough for diagnosis** (assay specificity is not optimal); serology without NAT relies on IgM plus rising IgG.
- In chronic infection, viral load tracks response to reduced immunosuppression or antivirals and detects relapse.
- **Antigen assays** can diagnose acute and chronic infection; may persist for months after ribavirin-induced RNA clearance; diagnostic role not yet determined.
- **Immunohistochemistry** for HEV open reading frame 2 (ORF2) protein can make a histopathological diagnosis.

| Infection status | Positive markers |
|---|---|
| Current — acute | HEV RNA · HEV RNA + anti-HEV IgM · HEV RNA + anti-HEV IgG\* · HEV RNA + anti-HEV IgM + anti-HEV IgG · anti-HEV IgM + anti-HEV IgG (rising) · HEV antigen |
| Current — chronic | HEV RNA (± anti-HEV) ≥3 months · HEV antigen |
| Past | Anti-HEV IgG |

\*Patients with re-infection are typically anti-HEV IgM negative, but IgG and PCR positive.

### Extrahepatic Disease

HEV-associated neurological injury: liver tests usually only modestly abnormal, mostly anicteric, sometimes normal — hence testing at onset irrespective of liver tests (see *Who to test* above).

| System | Syndromes | Notes |
|---|---|---|
| Neurological | **Causality supported:** NA · GBS · meningoencephalitis/encephalitis-myelitis. **Not yet established:** mononeuritis multiplex · myositis · Bell's palsy, vestibular neuritis, peripheral neuropathy | **>90% immunocompetent**; acute *and* chronic infection. HEV at onset in **5–11%** of GBS (case-control studies) |
| Renal (causality supported) | Membranoproliferative and membranous glomerulonephritis (± cryoglobulinaemia) · immunoglobulin A (IgA) nephropathy | Immunocompetent and immunosuppressed. **Renal function and proteinuria improve after HEV clearance** (spontaneous or treated) |
| Haematological | Thrombocytopenia · monoclonal immunoglobulin · cryoglobulinaemia · aplastic anaemia · haemolytic anaemia | Mild thrombocytopenia common, occasionally severe. Monoclonal immunoglobulin in 25% of acute HEV (UK study), significance uncertain. Anaemias: case reports only |
| Other | Acute pancreatitis · arthritis · myocarditis · autoimmune thyroiditis | Pancreatitis: **gt 1 only** (55 cases), usually mild — none with gt 3/4. Rest: case reports only. Henoch-Schönlein purpura and myasthenia gravis also described; causality not established |

- **EASL suggests testing patients with HEV infection for proteinuria (C2);** new-onset proteinuria in acute or chronic HEV **may be considered for renal biopsy (C2)**.

> [!pearl] Bilateral shoulder pain and abnormal liver tests in a middle-aged man
> In one centre's experience that triad is highly predictive of HEV infection. HEV-associated NA has a distinct phenotype — bilateral brachial plexus involvement, more extensive damage, and damage outside the plexus, particularly the phrenic nerve ([[easl-2018-hepatitis-e]]).

### Blood Supply

- Transfusion-transmitted HEV is mostly asymptomatic; **the risk is chronic infection in an immunosuppressed recipient** — easily missed (no symptoms, minor persistent liver test abnormalities, possibly delayed for months). Recipient anti-HEV IgG does not necessarily protect.
- **Minimum infective dose 2 × 10⁴ IU HEV RNA** (English series) and **3.6 × 10⁴ IU** (Japanese analysis).
- **Blood donor services should screen donors for HEV by NAT, informed by local risk-assessment and cost-effectiveness studies, which may vary considerably by location (A1).** Infected donors usually have normal liver tests and are often IgM/IgG negative.
- Liver/kidney graft transmission extremely rare; **no current recommendations for organ donor screening**.

## Therapeutics

### Acute Infection

- **Acute HEV infection does not usually require antiviral therapy (Statement, A)** — almost all clear spontaneously.
- **Ribavirin may be considered in severe acute hepatitis E or ACLF (C2).** Dose and duration in ALF not defined; effect on morbidity unknown.
- Corticosteroids for HEV-related ALF: **insufficient evidence**.

### Chronic Infection in Solid Organ Transplant Recipients

```mermaid
flowchart TD
    A(["Chronic HEV infection"]) --> B["Reduction of immunosuppression"]
    B --> C(["HEV clearance"])
    B -- "no HEV clearance" --> D["3-month course of<br/>ribavirin monotherapy"]
    D -- "serum and stool HEV RNA negative" --> C
    D -- "relapse after ceasing ribavirin" --> E["6-month course of<br/>ribavirin monotherapy"]
    D -- "non-response or intolerant" --> G
    E -- "persistent replication in serum or relapse" --> G["PEGylated interferon for 3 months in liver transplant patients;<br/>no alternative available therapy in other transplant patients"]
    G -- "serum and stool HEV RNA negative" --> C
    class A start
    class B,D,E,G act
    class C stop
```

*Treatment algorithm for chronic HEV infection*
*Source: redrawn from the EASL 2018 treatment algorithm (guideline Fig. 2)*
*[[easl-2018-hepatitis-e|EASL Clinical Practice Guidelines on Hepatitis E Virus Infection]]*
*HEV = hepatitis E virus · RNA = ribonucleic acid*

- **Decrease immunosuppression at diagnosis, if possible (B1)** — clears HEV in **~30%** (lower tacrolimus trough and steroid dose in spontaneous clearers).
- **HEV replication persisting 3 months after detection of HEV RNA → ribavirin monotherapy for 12 weeks (B1).**
- **End of therapy: check HEV RNA in serum *and* stool (B1); undetectable in both → stop ribavirin (C2).** Stool RNA persisting despite negative serum → ↑ risk of viraemic relapse.
- **Still detectable in serum and/or stool after 12 weeks → may continue a further 3 months (6 months overall) (C2).**
- **Liver transplant recipients not responding to ribavirin → consider [[peginterferon-alfa-2a|PEGylated interferon-α]] (C2)**, 3-month course. **Generally contraindicated in kidney, pancreas, heart and lung transplant recipients** (raises acute rejection risk).
- Unknown (Statements, C): optimal duration if RNA positive at 4 or 8 weeks but negative at 12; best approach for non-responders and relapsers after retreatment.

**Ribavirin — dosing, safety, response**
- No placebo-controlled trials. Multicentre retrospective series, **59 SOT recipients**: median **600 mg/day (range 29–1,200)** for median **3 months (range 1–18)** → **sustained virological response (SVR) 78%**; relapsers retreated for 6 months achieved SVR. SVR did not differ between ≤3 and >3 months of therapy.
- Adverse effects: dose-dependent anaemia, dry cough, skin reactions. **Dose adaptations considering haemoglobin and estimated glomerular filtration rate are strongly recommended** (renal impairment and anaemia common).
- SVR predictors: **high lymphocyte count**; **HEV RNA fall ≥0.5 log₁₀ IU/ml at day 7**. Ribavirin trough level does not predict.
- No other antiviral proven; [[direct-acting-antivirals|sofosbuvir]] activity shown in vitro only; role of sofosbuvir and immunoglobulins undetermined.
- In vitro, mTOR inhibitors increase and [[mycophenolate-mofetil|mycophenolate]] suppresses HEV replication (clinical relevance undetermined); mycophenolate-treated patients can still develop chronic hepatitis E.

### Chronic Infection in Other Immunosuppressed Patients

- Haematological disorders and HIV: PEGylated interferon-α, ribavirin, or the combination has been effective in case reports and small series. **9 of 12 stem-cell transplant recipients treated with ribavirin achieved SVR.**

### Extrahepatic Disease Treatment

- **Antiviral treatment is suggested for chronic HEV infection with associated glomerular disease (C2).**
- Cryoglobulinaemia in chronic HEV disappears after antiviral therapy.
- Treatment of most other extrahepatic manifestations remains to be determined.

### Prevention

- **Immunocompromised individuals and those with chronic liver disease should avoid undercooked meat (pork, wild boar and venison) and shellfish (B1).**
- **EASL suggests immunocompromised patients consume meat only if thoroughly cooked to at least 70 °C (B2).**
- Advising the **general population** to avoid undercooked pork is **not currently justified**.
- Stool is highly infectious → **strict hygiene should be considered** to prevent spread (e.g. hospitals, nursing homes).
- **Vaccine** — licensed in China only (2011); **97% efficacy against symptomatic acute hepatitis**; not sterilising; seems safe in pregnancy. Efficacy against gt 3, and long-term efficacy and safety in chronic liver disease and the immunosuppressed, not yet determined.

## See Also

[[abnormal-liver-chemistries]], [[acute-liver-failure]], [[acute-on-chronic-liver-failure]], [[cirrhosis]], [[drug-induced-liver-injury]], [[autoimmune-hepatitis]], [[chronic-hepatitis-b]], [[hepatitis-c]], [[liver-disease-in-pregnancy]], [[liver-transplantation]], [[tacrolimus]], [[calcineurin-inhibitors]], [[mycophenolate-mofetil]], [[peginterferon-alfa-2a]], [[direct-acting-antivirals]]

---

## Sources

1. [[easl-2018-hepatitis-e|EASL Clinical Practice Guidelines on Hepatitis E Virus Infection]]
