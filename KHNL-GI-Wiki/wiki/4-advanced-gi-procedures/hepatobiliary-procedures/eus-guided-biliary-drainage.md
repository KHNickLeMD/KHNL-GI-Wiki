---
title: "EUS-Guided Biliary Drainage (EUS-BD)"
category: advanced-procedure
tags: [eus, eus-bd, eus-cds, eus-hgs, edge, biliary-drainage, biliary-obstruction, ercp, ptbd, lams, interventional-eus, asge, esge]
created: 2026-10-06
updated: 2026-12-12
quality_reviewed: 2026-12-02
verified: 2026-12-02
sources: [jges-2026-eus-biliary-drainage-consensus, asge-2024-therapeutic-eus-biliary, acg-2025-eus-quality, acg-2023-biliary-strictures, aga-2021-malignant-alimentary-tract-obstruction, esge-2026-biliary-strictures, delphi-2026-eus-cds-lams, chen-2026-biliary-drainage-trial-methodology]
---

## Contents
- [[#Definition and Techniques]]
- [[#Indications and Contraindications]]
- [[#Route Selection]]
  - [[#Failed ERCP, Native Anatomy]]
  - [[#EUS-CDS vs EUS-HGS]]
  - [[#Surgically Altered Anatomy]]
  - [[#When PTBD or Surgery Is Preferred]]
  - [[#Primary EUS-BD Instead of ERCP]]
- [[#Technique]]
  - [[#All Routes]]
  - [[#EUS-CDS With LAMS]]
- [[#ASGE 2024 Recommendations]]
- [[#Outcomes]]
- [[#Adverse Events]]
- [[#Devices, Stents, and Quality Benchmarks]]
- [[#JGES 2026 International Consensus]]

## Definition and Techniques

**EUS-guided biliary drainage (EUS-BD)** — [[endoscopic-ultrasound|endoscopic ultrasound (EUS)]] puncture of the intra- or extrahepatic ducts to drain the obstructed biliary tree from the gastrointestinal (GI) lumen, most often the stomach or duodenum ([[asge-2024-therapeutic-eus-biliary]]).
- [[ercp|Endoscopic retrograde cholangiopancreatography (ERCP)]] stays first-line (cannulation >90%).
- Percutaneous transhepatic biliary drainage (PTBD) is the traditional second line — widely available, but more adverse events (AEs): bleeding, tube dislodgment, peritonitis.

| Technique | What is created | Access route |
|---|---|---|
| **EUS-guided rendezvous** | Duct punctured with a fine-needle aspiration (FNA) needle from the upper GI tract; guidewire passed through the needle into the duodenum; scope exchanged for the duodenoscope; cannulation reattempted over or alongside the EUS-placed guidewire | Transpapillary — **no transmural stent** |
| **EUS-guided choledochoduodenostomy (EUS-CDS)** | Stent connecting the extrahepatic bile duct to the duodenum | Transmural, extrahepatic |
| **EUS-guided hepaticogastrostomy (EUS-HGS)** | Stent connecting the liver / intrahepatic ducts to the stomach | Transmural, intrahepatic |
| **EUS-guided antegrade intervention** | Stent passed from the stomach (intrahepatic access) or duodenal bulb (extrahepatic access) **across** the stricture, draining via the ampullary orifice | Antegrade, transpapillary outflow |
| **EUS-directed transgastric ERCP (EDGE)** | [[lumen-apposing-metal-stents\|Lumen-apposing metal stent (LAMS)]] placed between the gastric pouch (or jejunum) and the excluded stomach, so the duodenoscope can be advanced anterograde to the duodenum | Gastrogastrostomy / jejunogastrostomy, then conventional ERCP |
| **Endoscopic transpapillary transcystic gallbladder drainage (ET-GBD)** | Stent through the cystic duct into the gallbladder at ERCP | Transpapillary |

*Gallbladder drainage ([[eus-guided-gallbladder-drainage|EUS-guided gallbladder drainage, EUS-GBD]]) is a separate procedure with its own indications and recommendations.*

## Indications and Contraindications

**Indications** ([[acg-2025-eus-quality]]):
- Failed ERCP with an accessible ampulla.
- Inaccessible ampulla because of [[gastric-outlet-obstruction|gastric outlet obstruction (GOO)]].
- Ampulla difficult to reach after surgically altered anatomy.
- "Failed ERCP" includes both failed selective biliary cannulation **and** a major papilla that cannot be reached because of gastric or duodenal obstruction ([[asge-2024-therapeutic-eus-biliary]]).
- After enteral stent placement for GOO: EUS-BD or percutaneous transhepatic drainage are the alternatives to ERCP (ERCP still achieved 85% technical success in one retrospective series) ([[aga-2021-malignant-alimentary-tract-obstruction]]).

**Contraindications** ([[acg-2025-eus-quality]]):
- Tumor at the intended puncture site.
- Duct not visualized on EUS.
- Massive [[ascites]].
- Coagulopathy.
- Standard contraindications to endoscopy or [[endoscopy-sedation|sedation]].

**Before the procedure:**
- **Benign disease:** transmural drainage only after multidisciplinary input and patient counseling ([[asge-2024-therapeutic-eus-biliary]]).
- **Possible future surgery** (e.g., Whipple procedure) → discuss drainage options with the surgical team first; EUS-CDS can inflame the porta hepatis and complicate later surgery there ([[asge-2024-therapeutic-eus-biliary]]).
- **Ascites** → consider percutaneous drainage of the ascitic fluid before or at the time of EUS-BD or PTBD ([[asge-2024-therapeutic-eus-biliary]]).
- **Consent:** EUS-specific AEs and, where relevant, the possibility of pivoting to an EUS-guided salvage approach after failed ERCP ([[acg-2025-eus-quality]]).
- **[[antibiotic-prophylaxis-endoscopy|Antibiotic prophylaxis]]:** American College of Gastroenterology (ACG)/American Society for Gastrointestinal Endoscopy (ASGE) 2025 — strongly consider for all interventional EUS, including EUS-BD ([[acg-2025-eus-quality]]).
- **Failed cannulation by a less-experienced ERCP operator** → refer to a more experienced biliary endoscopist to reattempt cannulation before EUS-BD or PTBD ([[asge-2024-therapeutic-eus-biliary]]).
- **No urgent need to decompress** → repeat ERCP on a subsequent day (same or different provider) succeeds in the large majority; a reasonable alternative to both EUS-BD and PTBD ([[acg-2023-biliary-strictures]]). Waiting interval and success rate on [[ercp]].

## Route Selection

### Failed ERCP, Native Anatomy

Two inputs pick the route: **benign vs malignant** etiology, then **access to the major papilla** and **level of obstruction**.

```mermaid
flowchart TD
    A(["Failed ERCP, native anatomy"]) --> B(["Suggest EUS-BD over PTBD"])
    B -- "Suspected benign disease" --> C(["Suggest RV"])
    C -- "If fails" --> D(["Suggest PTBD or CDS or HGS"])
    B -- "Suspected malignant disease" --> E["Access to the major papilla"]
    E -- "Preserved" --> F["Level of biliary obstruction"]
    E -- "Obstructed" --> G["Level of biliary obstruction"]
    F -- "Proximal" --> H(["Suggest HGS or RV"])
    F -- "Distal" --> I(["Suggest CDS or HGS or RV"])
    G -- "Distal" --> J(["Suggest CDS or HGS"])
    G -- "Proximal" --> K(["Suggest HGS"])
    class A start
    class E,F,G test
    class B,C,D,H,I,J,K act
```
*Biliary drainage after failed ERCP in native anatomy*
*Source: redrawn from ASGE 2024 Figure 1*
*[[asge-2024-therapeutic-eus-biliary|ASGE 2024 Therapeutic EUS in Biliary Tract Disorders]]*
*ERCP = endoscopic retrograde cholangiopancreatography · EUS = endoscopic ultrasound · EUS-BD = EUS-guided biliary drainage · PTBD = percutaneous biliary drainage · RV = EUS-guided rendezvous procedure · CDS = EUS-guided choledochoduodenostomy · HGS = EUS-guided hepaticogastrostomy*

- **Before any branch** (ASGE 2024 Figure 1 notes): weigh age, comorbidities, prior AEs from percutaneous drains, location of the GOO, hemodynamic instability and ascites; consider EUS-GBD if the obstruction is clearly below the cystic duct insertion.
- **Suspected benign disease → rendezvous** over EUS-CDS or EUS-HGS — no transmural tract.
- **Obstructed papillary access** removes rendezvous; **proximal (hilar) obstruction → EUS-HGS** at either access state.
- **ACG 2023 agrees on direction** (Rec 11; conditional, very low): biliary stricture with ERCP indicated but unsuccessful or impossible → EUS-guided biliary access/drainage over PTBD, based on fewer AEs, **when performed by an endoscopist with substantial experience** in these procedures ([[acg-2023-biliary-strictures]]).
- **Non-US data, European Society of Gastrointestinal Endoscopy (ESGE) 2026** ([[esge-2026-biliary-strictures]]): EUS-rendezvous is **not** demonstrably better than percutaneous rendezvous — in the benign-stenosis subgroup technical success 89.2% vs 95.8%, AEs 9.8% vs 13.4%, more pancreatitis and bile leak after EUS-rendezvous; EUS-rendezvous technical success 77%–86.1% overall (92% in recent benign-stricture series).

### EUS-CDS vs EUS-HGS

**Distal malignant obstruction after failed ERCP → either route** (ASGE 2024 Rec 2) — technical success, clinical success, AEs and reintervention did not differ. Anatomy and future-surgery plans decide ([[asge-2024-therapeutic-eus-biliary]]):

| Pick **EUS-CDS** when | Pick **EUS-HGS** when |
|---|---|
| Cancerous involvement of the **stomach** compromises the puncture sites for EUS-HGS | Cancerous involvement of the **duodenum** compromises the puncture sites for EUS-CDS |
| Interfering **vasculature** compromises the puncture sites for EUS-HGS | A **pre-existing enteral stent** interferes with EUS-CDS |
| — | **GOO proximal to the pylorus** |
| — | A **proximal/hilar** biliary obstruction |
| — | Surgery is planned and the **surgeon prefers not to use the duodenum** |

- **Device availability tilts US practice toward EUS-CDS:** cautery-enhanced and smaller-caliber LAMS make it a single-step procedure; no such device is available in the United States for EUS-HGS ([[asge-2024-therapeutic-eus-biliary]]).

Feature comparison (Japan Gastroenterological Endoscopy Society [JGES] 2026 international consensus, Table 3; [[jges-2026-eus-biliary-drainage-consensus]]):

| Feature | EUS-CDS | EUS-HGS |
|---|---|---|
| Drainage route | Antegrade drainage into the duodenum | Retrograde drainage into the stomach |
| Access requirement | Requires duodenal access | Does not require duodenal access |
| Feasibility in duodenal obstruction | Limited/often not feasible | Feasible |
| Technical characteristics | LAMS enables one-step deployment | Technically more demanding; multi-step procedure |
| Common stents | LAMS or tubular covered self-expandable metallic stent | Partially covered self-expandable metallic stent or dedicated plastic stents |

**Non-US additions, ESGE 2026** — situations ASGE 2024 does not name ([[esge-2026-biliary-strictures]]):
- **Duodenal stricture present → EUS-HGS; none → either route** (Strong, moderate recommendation for an **inaccessible papilla**; after failed ERCP with an accessible papilla ESGE's statements are conditional). EUS-CDS above a duodenal stricture obstructs from food impaction — **5.04-fold relative risk of recurrent biliary obstruction** vs EUS-HGS, similar AEs.
- **Double malignant biliary + gastric outlet obstruction → EUS-BD over surgical bypass or percutaneous drainage** where expertise exists, with **EUS-HGS** carrying the lower risk of recurrent obstruction (conditional, very low).

### Surgically Altered Anatomy

**Roux-en-Y gastric bypass (RYGB) — EDGE first** ([[asge-2024-therapeutic-eus-biliary]]).

```mermaid
flowchart TD
    A(["Patients with RYGB needing ERCP"]) -- "Suspected malignant disease" --> B(["Suggest EDGE to facilitate both EUS and ERCP"])
    A -- "Suspected benign disease" --> C["Needs cholecystectomy?"]
    C -- "No" --> D(["Suggest EDGE"])
    C -- "Yes" --> E["Surgical candidate?"]
    E -- "No" --> F(["Suggest EDGE with possible EUS-GBD"])
    E -- "Yes" --> G(["Suggest LA-ERCP"])
    class A start
    class C,E test
    class B,D,F,G act
```
*Biliary drainage in patients with Roux-en-Y gastric bypass*
*Source: redrawn from ASGE 2024 Figure 2*
*[[asge-2024-therapeutic-eus-biliary|ASGE 2024 Therapeutic EUS in Biliary Tract Disorders]]*
*RYGB = Roux-en-Y gastric bypass · ERCP = endoscopic retrograde cholangiopancreatography · EDGE = EUS-directed transgastric ERCP · EUS = endoscopic ultrasound · EUS-GBD = EUS-guided gallbladder drainage · LA-ERCP = laparoscopic-assisted ERCP*

- **EDGE over enteroscopy-assisted ERCP (E-ERCP) and LA-ERCP** — superior to E-ERCP on every outcome; equivalent to LA-ERCP, with patient values and cost-effectiveness favoring EDGE.
- **EDGE specifically preferred** for a suspected ampullary lesion, malignant disease, or anticipated repeat ERCP.
- **LA-ERCP preferred when surgery is needed soon** (e.g., [[acute-cholecystitis|cholecystectomy]]) — everything under one anesthetic.
- **No safe window for EDGE** → LA-ERCP or E-ERCP.
- **Weight regain** judged not a significant concern: patients lost 6.3 lb at 52 weeks and 6.6 lb at 28 weeks after EDGE; 9% had a persistent fistula at a mean of 182 days.

**Non–gastric-bypass altered anatomy** (prior Roux-en-Y hepaticojejunostomy, pancreaticoduodenectomy, or Billroth II) ([[asge-2024-therapeutic-eus-biliary]]):
- **E-ERCP first** — lower technical and clinical success than EUS-BD, but fewer AEs and success with shorter pancreaticobiliary limbs.
- **E-ERCP fails → EUS-BD or PTBD** (comparable outcomes).
- **Plan from the records:** review imaging for dilated left hepatic ducts and the operative report for Roux-limb length, if feasible.
- Technically complex; may be best managed at tertiary referral centers.

**Non-US view — ESGE 2026, by reconstruction and etiology** ([[esge-2026-biliary-strictures]]; conditional, low unless stated):

| Reconstruction | Benign stricture | Malignant stricture |
|---|---|---|
| **Billroth II** (conditional, moderate) | ERCP with a front- or side-viewing endoscope; EUS-assisted or EUS-guided techniques if ERCP fails | Same (not split by etiology) |
| **Pancreaticoduodenectomy** | **E-ERCP first-line**; EUS-BD in selected cases (multiple biliary interventions expected, or a difficult index E-ERCP); PTBD, including percutaneous cholangioscopy, for right-sided hepatolithiasis or after other techniques fail | **E-ERCP or EUS-BD** (antegrade, EUS-HGS, or EUS-guided hepaticojejunostomy [EUS-HJS]) **first-line**, by anatomy and expertise; **PTBD second-line** |
| **RYGB** | **EDGE first-line unless there is specific E-ERCP expertise** | **EUS-BD (antegrade stenting, EUS-HGS or EUS-HJS) often preferred**; EDGE, E-ERCP and PTBD may also be considered |
| **Partial/total gastrectomy with Roux-en-Y jejunojejunal anastomosis** | **E-ERCP first-line**; EUS-BD in selected cases (multiple interventions expected); PTBD, including percutaneous cholangioscopy, for common bile duct (CBD) or intrahepatic stones or when other techniques fail | **EUS-BD (antegrade or EUS-HGS/EUS-HJS) or PTBD first-line, in expert centers** |
| **Roux-en-Y hepaticojejunostomy** | E-ERCP or EUS-BD (antegrade or EUS-HGS); EUS-directed transenteric ERCP in selected cases, particularly for postsurgical hepaticojejunostomy complications | **EUS-BD with antegrade drainage or EUS-HGS first-line** |

- ⚠ **Where ESGE differs from ASGE 2024: malignant strictures.** ASGE 2024 makes E-ERCP the initial approach for all non–gastric-bypass altered anatomy and prefers EDGE across RYGB; ESGE moves malignant strictures to EUS-BD first-line. **ASGE 2024 (US) sets the recommendation on this page.**
- **Gap ESGE fills:** gastrectomy with a Roux-en-Y jejunojejunal anastomosis is not among the reconstructions ASGE 2024 names.
- After Roux-en-Y hepaticojejunostomy ESGE prefers endoscopic over percutaneous drainage (PTBD second-line) — EUS-directed transenteric ERCP may be considered in selected cases; for malignant strictures after hepaticojejunostomy ESGE puts EUS-BD first-line, unlike ASGE's E-ERCP-first order.
- **ESGE performance data:** E-ERCP success 61.7%–75.8% with single-balloon, up to 93% with double-balloon enteroscopy (AEs 4%–6.6%); **short double-balloon scopes (<200 cm) do better** because standard ERCP accessories fit. EUS-BD in altered anatomy: technical success 97.8%, clinical 94.9%, AEs 12.8%. EDGE: ERCP success 94%–98%, AEs 14%–18%; a **20-mm LAMS dislodges less than a 15-mm one**; ESGE adds that the LAMS must be removed later to avoid weight regain.

### When PTBD or Surgery Is Preferred

**PTBD preferred over EUS-BD** (ASGE 2024 Rec 1 general concepts; [[asge-2024-therapeutic-eus-biliary]]):
- Hemodynamically unstable.
- Cannot tolerate general anesthesia.
- **Suspected malignancy as the cause of the obstruction.**
- EUS-BD not available (lack of expertise or training) — radiologically guided percutaneous intervention remains appropriate.

> [!pitfall] Suspected malignancy: the guidance points both ways
> ASGE 2024 lists suspected malignancy as a reason to prefer PTBD, yet its own Figure 1 sends suspected malignant disease to EUS-BD routes; ACG/ASGE 2025 calls EUS-BD guideline-recommended over PTBD for malignant extrahepatic obstruction after failed ERCP when expertise exists ([[acg-2025-eus-quality]]). Non-US ESGE 2026 makes EUS-BD over PTBD **Strong** only with an inaccessible papilla; after failed ERCP it *suggests* EUS-guided transmural drainage over PTBD (conditional, low) ([[esge-2026-biliary-strictures]]).

- **Surgical biliary bypass:** ASGE 2024 makes no comparison or recommendation. Only the non-US ESGE 2026 double-obstruction statement addresses it ([[#EUS-CDS vs EUS-HGS]]).
- **Perihilar malignant stricture:** ACG 2023 found insufficient evidence to recommend ERCP vs PTBD — individualize (Rec 8; [[acg-2023-biliary-strictures]]). Non-US ESGE 2026 differs, preferring ERCP or ERCP + EUS-BD over primary PTBD for palliative Bismuth III–IV disease (conditional, very low). Drainage target and stent type: [[biliary-stricture]].
- **EUS-HGS for hilar obstruction** (ESGE 2026 data): technical success 91%–100%, clinical 65%–100%, AEs 8%–35%; vs PTBD, clinical success 100% vs 75%, AEs 13% vs 58%.

### Primary EUS-BD Instead of ERCP

- ASGE 2024 addresses EUS-BD only after failed ERCP.
- **ACG/ASGE 2025:** emerging evidence supports possible primary use for **distal malignant obstruction**, with outcomes comparable with ERCP; in **benign** obstruction a multidisciplinary approach and individualized case selection matter most ([[acg-2025-eus-quality]]).
- **Non-US, ESGE 2026** (conditional, low): **ERCP stays the primary choice** for distal malignant biliary obstruction; EUS-BD an alternative only **in expert centers, in selected patients, with CBD ≥12 mm**. Randomized-trial meta-analyses show parity with ERCP, but real-world series report **7% technical failure and 30-day mortality up to 12%**; one high-volume center needed primary EUS-BD in only 6.6% ([[esge-2026-biliary-strictures]]).
- **Non-US, Delphi 2026** (Statement 6, 80.6%): primary EUS-CDS with LAMS can be considered over ERCP in selected cases where expertise exists ([[delphi-2026-eus-cds-lams]]).

> [!pitfall] Trials favor primary EUS-BD; the JGES panel still says not yet
> In five randomized trials EUS-BD technical success was equal to or higher than ERCP (significantly higher in some), with shorter procedure time and post-ERCP pancreatitis (**0% in every EUS-BD arm vs 0%–14.8%**), yet JGES 2026 holds that **EUS-BD is not a standard drainage method for unresectable malignant distal biliary obstruction (MDBO)** (strongly agree 85.7%): trial endoscopists were expert in both, and **bile peritonitis can be fatal**. Upfront use in selected situations, such as **duodenal obstruction, high post-ERCP pancreatitis risk, or failed ERCP** (also surgically altered anatomy) ([[jges-2026-eus-biliary-drainage-consensus]]).

## Technique

### All Routes

Expert techniques believed to raise technical success and cut AEs (ACG/ASGE 2025; [[acg-2025-eus-quality]]):
- **EUS guidance throughout** until stent deployment, rather than alternating EUS and endoscopic views.
- **Liver impaction technique:** pull the needle back into the liver parenchyma so the tip is impacted and the needle–guidewire angle turns obtuse → no wire kinking or shearing while steering the wire.
- **Tract dilation** with a noncautery dilator or small (6F) cystotome → avoids bleeding.
- **Fully covered metal stents** → avoid bile leak.
- **Intrascope-channel stent deployment** → avoids maldeployment.
- **Stent by route:** EUS-HGS → fully or partially covered metal stent; EUS-CDS → tubular metal stent or LAMS.
- **LAMS needs working space** in the bile duct for complete deployment of the intraductal flange; the distance varies with the prosthesis — account for it every case. ACG/ASGE gives no diameter; the duct-size numbers below are non-US.

### EUS-CDS With LAMS

Non-US Delphi consensus, 32 international (mainly European) experts, agreement 83.9%–100% per item ([[delphi-2026-eus-cds-lams]]):
- **Duct size:** recommended for CBD **≥15 mm** (Statement 13); can be considered at **≥12 and <15 mm** in selected cases when expertise is available (Statement 14). ESGE 2026: CBD ≤15 mm and operator experience ≤10 LAMS placements were risk factors for technical failure; CBD ≤15 mm was associated with misdeployment ([[esge-2026-biliary-strictures]]).
- **Stent:** small-caliber LAMS tailored to CBD diameter (Statement 15).
- **Deployment:** free-hand insertion (Statement 16); over-the-wire release only selectively in challenging scenarios (Statement 17); pure cutting current (Statement 18); intra-channel release of the proximal flange (Statement 19).
- **Setting:** fluoroscopy, to facilitate AE management (Statement 21); positioning and sedation per operator preference and local protocol (Statement 10).
- **Antibiotics:** the panel found insufficient evidence to recommend broad-spectrum prophylaxis (Statement 11) — differs from the ACG/ASGE 2025 "strongly consider", which takes the page.
- **Maldeployment:** individualized salvage focused on adequate bile duct drainage with the lowest AE risk (Statement 22); operators must know salvage modalities and AE management (Statement 20).
- **Aftercare:** oral intake within 24 h after an uncomplicated procedure (Statement 23); no routine LAMS surveillance or revision (Statement 24).

## ASGE 2024 Recommendations

Numbering is the document's own. Grading of Recommendations Assessment, Development and Evaluation (GRADE) framework; **every recommendation is conditional** — "we suggest," not "we recommend."

| # | Recommendation | Strength | Quality of evidence |
|---|---|---|---|
| 1 | Biliary obstruction + failed ERCP → **EUS-BD over percutaneous biliary drainage** to resolve biliary obstruction | Conditional recommendation | Low |
| 2 | Distal malignant biliary obstruction + failed ERCP → **either EUS-HGS or EUS-CDS** should be performed to resolve biliary obstruction | Conditional recommendation | Low |
| 3 | RYGB surgery needing biliary drainage → **EDGE over E-ERCP or LA-ERCP** in resolving biliary obstruction | Conditional recommendation | Low *(table)* / very low *(recommendation box)* |
| 4 | Biliary obstruction + non–gastric-bypass surgically altered anatomy (prior Roux-en-Y hepaticojejunostomy, pancreaticoduodenectomy, or Billroth II reconstruction) → **E-ERCP as the initial approach**; if unsuccessful → **EUS-BD or percutaneous biliary drainage** | Conditional recommendation | Very low *(table)* / low *(recommendation box)* |
| 5a | Nonsurgical candidates with [[acute-cholecystitis\|acute cholecystitis]] → **EUS-GBD over percutaneous gallbladder drainage (PT-GBD)** | Conditional recommendation | Moderate |
| 5b | Patients with acute cholecystitis who cannot undergo cholecystectomy → **EUS-GBD over ET-GBD** | Conditional recommendation | Very low |

- Summary table and recommendation boxes give **different certainty ratings for Recommendations 3 and 4**; both shown.
- Recommendations 5a and 5b: choosing EUS-GBD vs PT-GBD vs ET-GBD is on [[eus-guided-gallbladder-drainage]].

## Outcomes

ASGE 2024 evidence review ([[asge-2024-therapeutic-eus-biliary]]); odds ratio (OR) with 95% confidence interval (CI).

- Standardized trial definitions of technical success, clinical success and stent dysfunction for malignant distal biliary obstruction (a methods consensus for investigators, not a clinical guideline): [[chen-2026-biliary-drainage-trial-methodology]].

**EUS-BD vs PTBD after failed ERCP, native anatomy** — 13 studies (2 randomized controlled trials [RCTs], 11 observational), 379 vs 376 patients:

| Outcome | Result |
|---|---|
| Technical success | No difference — OR 1.39 (0.55–3.48) |
| Clinical success | Higher with EUS-BD in 10 observational studies — OR 2.53 (1.22–5.28); **no difference in the 2 RCTs** — OR 0.86 (0.24–3.17) |
| AEs | Lower with EUS-BD — RCTs OR 0.29 (0.09–0.91); observational OR 0.26 (0.12–0.56) |
| Reintervention | Less with EUS-BD — RCTs OR 0.27 (0.09–0.78); observational OR 0.07 (0.04–0.14) |
| 30-day mortality | No difference — OR 0.34 (0.09–1.19) |
| Length of stay | Shorter with EUS-BD — 11.54 vs 15.68 days (*P* < .05, 1 observational study) |

- **Cost:** no significant difference in the 1 RCT; EUS-BD less costly in 4 observational studies.
- Evidence mostly from high-volume tertiary centers.

**EUS-CDS vs EUS-HGS, distal malignant obstruction** — 13 studies (2 RCTs), 281 vs 267: no difference in technical success (OR 1.35; 0.56–3.29), clinical success (OR 1.31; 0.63–2.72), AEs (OR 0.76; 0.35–1.63) or reintervention (OR 1.83; 0.86–3.87).

**EDGE in RYGB** — 4 observational studies; 176 EDGE, 396 LA-ERCP, 172 E-ERCP:

| Comparison | Technical success | Clinical success | AEs | Procedure time |
|---|---|---|---|---|
| EDGE vs E-ERCP | OR 28.01 (5.17–151.6) | OR 26.30 (1.52–453.0) | OR 0.32 (0.11–0.93) | 34.4 min shorter (17.5–51.3) |
| EDGE vs LA-ERCP | OR 1.09 (0.01–5.55) | OR 0.90 (0.11–7.53) | OR 0.62 (0.17–2.29) | 95.1 min shorter (63.8–126.5) |

- Reintervention vs E-ERCP: OR 0.05 (0.01–0.35). EDGE cost-saving with higher effectiveness than LA-ERCP and E-ERCP.

**Non-RYGB altered anatomy** — 15 observational studies; 299 EUS-BD, 92 E-ERCP, 89 PTBD:
- **EUS-BD vs E-ERCP:** better technical (OR 5.56; 1.04–9.16) and clinical success (OR 4.08; 1.82–9.16), but **more AEs** (OR 3.24; 1.33–7.90) — mostly mild-to-moderate, from EUS-guided antegrade interventions, including passing a peroral [[cholangioscopy|cholangioscope]] through an EUS-HGS tract.
- **EUS-BD vs PTBD:** similar — technical success 92.9% vs 87.6% (*P* = .26); clinical 87.6% vs 80.8% (*P* = .44); reintervention 18.8% vs 29% (*P* = .63); AEs 18.8% vs 29% (*P* = .11).

## Adverse Events

**Rates after EUS-BD** ([[acg-2025-eus-quality]]):

| Adverse event | Rate |
|---|---|
| Overall AEs | 3%–39% (quality-indicator ceiling **<25%**) |
| Bile leak — **most common** | 3.5%–4.9% |
| Bleeding | ~4% |
| Biloma | 0.6% |
| Perforation | <1% |
| Mortality | 0.5% |

- **Severe complications and fatalities** reported, especially early in the learning curve; AEs appear **lowest with rendezvous** and **higher after hepaticogastrostomy**. Meta-analyses (500–1,500 cases each): technical success ~90%, AEs 15%–20% ([[acg-2023-biliary-strictures]]).
- **EDGE:** stent misdeployment with perforation is the most common AE — types and management on [[lumen-apposing-metal-stents]] ([[acg-2025-eus-quality]]).
- **Minimize capnoperitoneum** with minimal dilating force and carbon dioxide insufflation.
- **Actively contact patients**, ideally 2 weeks after the procedure — 15%–45% of AEs otherwise go unrecognized or unreported.

## Devices, Stents, and Quality Benchmarks

- **LAMS dysfunction after EUS-BD ~10%, reintervention 12%** (meta-analysis); **mitigated by a fully covered self-expandable metal stent (FCSEMS) or a coaxial double-pigtail plastic stent through the LAMS** (non-US ESGE 2026; [[esge-2026-biliary-strictures]]). The Delphi 2026 panel reached no consensus on the coaxial stent ([[delphi-2026-eus-cds-lams]]).

> [!pitfall] A LAMS in the bile duct can stop draining once the duct decompresses
> The **contralateral flange may contact the bile duct wall when the duct collapses**; a **coaxial double-pigtail plastic stent** may prevent this and occlusion from food reflux. CDS with the Axios system is **generally technically challenging when the bile duct is under 15 mm** ([[jges-2026-eus-biliary-drainage-consensus]]).

- **LAMS dwell time after EDGE drives fistula persistence** — threshold on [[lumen-apposing-metal-stents]].
- ASGE 2024 asks manufacturers for dedicated single-step transluminal stent delivery systems and steerable guidewires for antegrade and rendezvous procedures.

**ACG/ASGE 2025 quality targets** ([[acg-2025-eus-quality]]):

| Indicator | Grade | Target |
|---|---|---|
| Technical success of EUS-BD | 1B | >85% |
| Technical success of EDGE | 1C | >92% |
| Technical success of [[eus-guided-gallbladder-drainage\|EUS-GBD]] | 2B | >90% |
| Overall AEs, EUS-BD | 2C | <25% |
| Overall AEs, EDGE | 2C | <15% |

- Published EUS-BD technical and clinical success **90%–96%**, AEs 8%–27%; the >85% target sits below published rates because the literature comes from expert centers. Published EDGE technical success 96%–99%.

## JGES 2026 International Consensus

Non-US Delphi: 14 experts, six countries, **≥80% agreement required**; agreement as printed ([[jges-2026-eus-biliary-drainage-consensus]]). Primary-use statement: [[#Primary EUS-BD Instead of ERCP]].

| Statement | Agreement |
|---|---|
| CDS-vs-HGS preference **varies among countries** with device availability, clinical experience, degree of EUS-BD dissemination and anatomical constraints | Strongly agree 85.7% |
| Dedicated **devices and delivery systems** plus **standardized techniques** are required before EUS-BD can be a primary option; **training endoscopists skilled in both ERCP and interventional EUS is essential** | **Strongly agree 100%** |
| Malignant obstruction in surgically altered anatomy: where safety is ensured at institutions with experienced experts, **EUS-BD can be a primary drainage option** | Strongly agree **61.5%**, partially agree 30.8%, **strongly disagree 7.7%** |
| Malignant obstruction in surgically altered anatomy: **EUS-HGS with a partially covered metal stent is the commonly performed procedure**; a dedicated plastic stent is useful but available in few countries | Strongly agree 64.3% |
| Benign biliary disease in surgically altered anatomy: **no single approach is preferred** — select on institutional expertise, devices, reconstruction method and treatment strategy | Strongly agree 78.6% |
| Benign disease, EUS-BD procedure choice: individualize; **fully covered metal stent with anti-migration function, or a dedicated removable plastic stent**, may be considered | Strongly agree 76.9% |

- **Benign disease needs a removable stent** when antegrade treatment and a long-term strategy are needed (including hepaticojejunostomy after gastrectomy) — plastic stents or fully covered metal stents preferred over partially covered.
- **Antegrade stone treatment timing:** small stones **immediately** after EUS-HGS; large stones needing cholangioscopy-assisted lithotripsy usually **more than 2 weeks later**, for tract maturation.
- **Altered anatomy, malignant obstruction:** EUS-BD gave consistently higher technical success than balloon-enteroscopy-assisted ERCP (98.0% vs 65.3%, 95% vs 74%, 100% vs 68.3%), comparable outcomes, shorter procedures. **Bile duct stones:** similar efficacy and safety — balloon-enteroscopy-assisted ERCP tended toward higher complete clearance, EUS-antegrade was more efficient. EUS-BD **may not be feasible without left intrahepatic duct dilation**; with separate right and left hepaticojejunostomies a transhepatic route may not drain the right system.
- **Geography:** CDS with LAMS predominates in the US, where few endoscopists are familiar with HGS; HGS predominates in Korea, Taiwan and Japan. **No dedicated US billing code for EUS-BD** — a major barrier to adoption.
- **Proposed terminology** (not adopted): interventional EUS creates an **anastomosis, not a drainage**, named in the direction of fluid flow; an endosonographically created route (ESCR) hosts **trans-ESCR procedures** — EDGE becomes "ERCP following EUS-guided gastrogastrostomy with LAMS".

## See Also

[[ercp]], [[endoscopic-ultrasound]], [[eus-guided-gallbladder-drainage]], [[biliary-stricture]], [[cholangiocarcinoma]], [[pancreatic-cancer]], [[choledocholithiasis]], [[acute-cholangitis]], [[gastric-outlet-obstruction]], [[acute-cholecystitis]], [[cholangioscopy]], [[bariatric-surgery]], [[pancreatic-fluid-collection-drainage]], [[lumen-apposing-metal-stents]], [[antibiotic-prophylaxis-endoscopy]], [[ascites]], [[jaundice]]

---

## Sources

1. [[jges-2026-eus-biliary-drainage-consensus|International Consensus Statements on Endoscopic Ultrasound-Guided Biliary Drainage: Results From the 1st JGES International in 2025]]
2. [[asge-2024-therapeutic-eus-biliary|ASGE Guideline: Role of Therapeutic EUS in Biliary Tract Disorders (2024)]]
3. [[acg-2025-eus-quality|ACG/ASGE 2025: Quality Indicators for EUS]]
4. [[acg-2023-biliary-strictures|ACG 2023: Diagnosis and Management of Biliary Strictures]]
5. [[aga-2021-malignant-alimentary-tract-obstruction|AGA Clinical Practice Update: Endoscopic Management of Malignant Alimentary Tract Obstruction (2021)]]
6. [[esge-2026-biliary-strictures|Biliary Stricture Management: European Society of Gastrointestinal Endoscopy (ESGE) Guideline (2026)]]
7. [[delphi-2026-eus-cds-lams|EUS-Guided Choledochoduodenostomy With Lumen-Apposing Metal Stents: A Recommendation From an Expert Delphi Consensus (2026)]]
8. [[chen-2026-biliary-drainage-trial-methodology|Methodological Standards for Biliary Drainage Trials in Malignant Distal Biliary Obstruction: An International Consensus (Chen 2026)]]
