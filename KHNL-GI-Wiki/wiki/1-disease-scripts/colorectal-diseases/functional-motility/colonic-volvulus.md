---
title: "Colonic Volvulus"
category: disease-script
tags: [colonic-volvulus, sigmoid-volvulus, cecal-volvulus, large-bowel-obstruction, detorsion, colonoscopy]
created: 2026-06-22
updated: 2026-12-27
sources: [asge-2020-acpo-volvulus]
quality_reviewed: 2026-12-27
verified: 2026-12-27
---

# Colonic Volvulus

Mechanical **twisting (torsion) of a redundant colon segment along its mesenteric axis**, producing closed-loop large-bowel obstruction. Most common in the **sigmoid** colon, less often the **cecum** ([[asge-2020-acpo-volvulus|American Society for Gastrointestinal Endoscopy (ASGE) 2020]]).

## Contents
- [[#Assessment]]
  - [[#Establishing the Diagnosis]]
  - [[#Severity Assessment]]
  - [[#Classification / Typing]]
- [[#Differential Diagnosis]]
- [[#Diagnostics]]
- [[#Therapeutics]]
  - [[#Sigmoid Volvulus]]
  - [[#Cecal Volvulus]]
- [[#See Also]]
- [[#Sources]]

## Assessment

### Establishing the Diagnosis
- Presenting symptoms: nausea, vomiting, abdominal pain, [[abdominal-bloating-and-distention|distention]], obstipation
- Risk factors: long redundant colon with a narrow mesenteric attachment, [[chronic-idiopathic-constipation|constipation]], colonic dysmotility, prior abdominal surgery
- Delay in diagnosis carries substantial morbidity and mortality — recognize and treat early

### Severity Assessment

- **Immediate surgical referral** (any one):
  - Signs of peritonitis or perforation — ASGE recommends surgery *(Rec 4, +++)*
  - Recurrent, or unsuccessful, nonoperative decompression (guideline text)
- **Uncomplicated** = none of the above; this decides scope vs. surgery in sigmoid volvulus
- **Cecal volvulus:** surgery first, whatever the severity
- ASGE 2020 gives no staging system, torsion-degree cutoff or colonic-diameter threshold for volvulus (unlike cecal diameter in [[acute-colonic-pseudo-obstruction|acute colonic pseudo-obstruction (ACPO)]])

### Classification / Typing
- **Sigmoid volvulus** — most common site; adult men **>70 y**, African Americans, diabetes or neuropsychiatric disorders
- **Cecal volvulus** — less common; younger females

## Differential Diagnosis
*Workup: see [[nausea-and-vomiting]] for the broader obstruction evaluation.*
- Mechanical obstruction other than volvulus (e.g. [[colorectal-cancer|malignant obstruction]], benign [[colonic-stricture|stricture]])
- [[acute-colonic-pseudo-obstruction]] (functional dilatation, no twist)

## Diagnostics
- **Contrast-enhanced computed tomography (CT)** — preferred study for **both** cecal and sigmoid volvulus, having replaced abdominal radiographs and water-soluble contrast enemas. For sigmoid volvulus: **near 100% sensitivity, >90% specificity**
- **CT findings:** dilated colon with the **mesenteric whirl sign** — versus ACPO, where CT shows colonic dilatation with a possible transition zone and no obvious mechanical cause
- **Abdominal radiograph** — diagnostic in **60%** of sigmoid volvulus; less reliable than CT
- **Endoscopy** ([[colonoscopy|flexible sigmoidoscopy]]) — sigmoid volvulus shows **two points of abruptly twisted or converging mucosa**, with the colon between the distal and proximal points of torsion dilated by closed-loop obstruction. Endoscopy is therapeutic *and* allows assessment of colon viability

## Therapeutics

```mermaid
flowchart TD
    A(["Colonic volvulus on CT"]) --> B["Peritonitis, perforation, or recurrent<br/>or unsuccessful nonoperative decompression?"]
    B -- "Yes (Rec 4; guideline text)" --> C(["Immediate surgical management"])
    B -- "No (guideline text)" --> D["Which segment?"]
    D -- "Cecum (Rec 3)" --> E(["Surgery as initial treatment;<br/>avoid endoscopic intervention"])
    D -- "Sigmoid (Rec 1)" --> F(["Flexible sigmoidoscopic detorsion"])
    F -- "Unsuccessful (guideline text)" --> C
    F -- "Successful (Recs 1 and 2)" --> G(["Consider decompression tube;<br/>surgical consultation during index admission"])
    G -- "Surgical candidate (guideline text)" --> H(["Elective sigmoid colectomy during that<br/>admission or shortly after"])
    class A start
    class B,D test
    class C,E,F,G,H act
```
*Segment- and severity-based management of colonic volvulus*
*Source: built from [[asge-2020-acpo-volvulus]] Recommendations 1 to 4 and its endoscopic-treatment and recurrence text (the guideline's Figure 1 is the broader acute-colonic-distention algorithm)*
*[[asge-2020-acpo-volvulus|ASGE Guideline on the Role of Endoscopy in the Management of Acute Colonic Pseudo-Obstruction and Colonic Volvulus (2020)]]*
*CT = computed tomography · Rec = ASGE recommendation*

### Sigmoid Volvulus
- **Initial treatment, if uncomplicated:** endoscopy *(ASGE Rec 1, "we suggest", ++)*
  - Flexible sigmoidoscopy ± decompression tube is "first-line" in the guideline text
- **Success 55–94%** across series
  - Predictors of success (single-center, 21 patients): no abdominal tenderness, laxative use, prior open abdominal surgery
- **Decompression tube** after successful detorsion: should be considered *(Rec 1)*
  - Maintains reduction, continues decompression, lowers recurrence risk; no randomized data
- **Recurrence after successful endoscopic decompression: up to 86%**
  - 168-patient cohort: 84% within a median 58 days (median 2 recurrences); smaller series 46.2% (6 of 13)
- **Definitive treatment:** surgical consultation during the index admission *(ASGE Rec 2, "we suggest", +++)*
  - Recurrent volvulus has high mortality → elective **sigmoid colectomy** generally recommended in surgical candidates, **during the index admission or shortly thereafter**
- **Not a surgical candidate:** **percutaneous endoscopic colostomy (PEC)** or percutaneous endoscopic sigmoidopexy, fixing the segment to the anterior abdominal wall
  - Suggested options (case series), not an ASGE recommendation
  - Relatively high immediate and delayed serious adverse events: infection, tube migration, perforation, obstruction, abdominal-wall bleeding, death
  - PEC: **~21% morbidity, ~5% mortality**
- **Children:** endoscopic detorsion also preferred (efficacy 47% in an early series; all 13 cases in a later one)
  - Recurrence up to **100%**; rectal tube while awaiting surgery is common practice

> [!howto] Detorsing a sigmoid volvulus
> 1. Advance the endoscope to the point of obstruction.
> 2. Gently attempt to pass through the twisted segment.
> 3. If through, decompress the dilated segment aggressively; this often results in spontaneous detorsion.
> 4. After successful detorsion, consider a decompression tube proximal to the point of torsion. ([[asge-2020-acpo-volvulus|ASGE 2020]])

### Cecal Volvulus
- **Surgery is the initial treatment; avoid endoscopic intervention** *(ASGE Rec 3, "we recommend", +++)*
  - Endoscopic reduction is rarely effective, with higher perforation risk
- **PEC of the cecum (PEC-cecum)**, placed endoscopically or radiographically: the guideline text says it can be used in cecal volvulus
  - Not part of Rec 3; no selection criteria given. Detail on [[acute-colonic-pseudo-obstruction]]
- ASGE 2020 gives no detorsion success or recurrence rate for cecal volvulus

## See Also
[[acute-colonic-pseudo-obstruction]], [[colonoscopy]], [[colonic-stricture]], [[chronic-idiopathic-constipation]], [[nausea-and-vomiting]], [[abdominal-bloating-and-distention]], [[colorectal-cancer]], [[colon-ischemia]]

---

## Sources

1. [[asge-2020-acpo-volvulus|ASGE Guideline on the Role of Endoscopy in the Management of Acute Colonic Pseudo-Obstruction and Colonic Volvulus (2020)]]
