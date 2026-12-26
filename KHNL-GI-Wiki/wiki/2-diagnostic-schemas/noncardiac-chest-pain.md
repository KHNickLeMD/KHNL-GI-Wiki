---
title: "Noncardiac Chest Pain"
category: diagnostic-schema
tags: [chest-pain, esophagus, dgbi, gerd, motility, rome-v]
created: 2026-11-05
updated: 2026-12-26
sources: [rome-v-2026-functional-esophageal-disorders]
quality_reviewed: 2026-12-26
verified: 2026-12-26
---

## Contents
- [[#Definition / Scope]]
- [[#Differential Diagnosis]]
- [[#Diagnostic Algorithm]]
- [[#Key Tests]]
- [[#Red Flags / Alarm Features]]
- [[#See Also]]
- [[#Sources]]

---

## Definition / Scope

- **Noncardiac chest pain (NCCP)** — broad umbrella; functional chest pain is a subset within it ([[rome-v-2026-functional-esophageal-disorders]])
- [[functional-chest-pain|Functional chest pain]] is the [[disorders-of-gut-brain-interaction|esophageal disorder of gut–brain interaction (E-DGBI)]] endpoint of this schema; its Rome V diagnostic criteria and treatment are on that page

> [!pitfall] History does not reliably separate cardiac pain
> History and physical do not reliably separate esophageal from cardiac chest pain. Proceed with esophageal workup only after confirmation (typically from the cardiologist or primary care physician) that symptoms are unrelated to concurrent or new coronary artery disease ([[rome-v-2026-functional-esophageal-disorders]]).

---

## Differential Diagnosis

| Cause | Share of NCCP |
|---|---|
| [[gerd\|Gastroesophageal reflux disease (GERD)]] | **~50%–60%** |
| Esophageal motility disorder | **15%–18%** |
| Functional chest pain | **32%–35%** |

- **Motor disorders that exclude functional chest pain** ([[chicago-classification-v4|Chicago Classification version 4.0]]): [[achalasia]], conclusive [[esophagogastric-junction-outflow-obstruction|esophagogastric junction outflow obstruction (EGJOO)]], absent contractility, [[hypercontractile-esophagus|hypercontractile esophagus]], [[distal-esophageal-spasm|distal esophageal spasm]]
  - [[ineffective-esophageal-motility|Ineffective esophageal motility]] is **not** exclusionary; inconclusive EGJOO may coexist with functional chest pain
- [[eosinophilic-esophagitis|Eosinophilic esophagitis (EoE)]] — especially **chest pain during eating**, which may be a surrogate for [[dysphagia]]
- [[reflux-hypersensitivity|Reflux hypersensitivity]] — heartburn or chest pain with normal endoscopy and physiologic acid exposure, but a positive reflux–symptom association
- **Abelchia** (retrograde cricopharyngeal dysfunction / inability to belch) — under-recognized motility disorder; chest pain with **audible gurgling noises in the chest**; see [[abdominal-bloating-and-distention]]
- Psychiatric comorbidity (anxiety, depression, somatization) — **present in up to 75% of NCCP patients**; chest pain is a common feature of panic attacks

---

## Diagnostic Algorithm

```mermaid
flowchart TD
    A(["Retrosternal chest pain"]) --> B["Rule out cardiac causes<br/>(all patients with chest pain)"]
    B --> C["Warning sign?"]
    C -- "Yes: dysphagia ± weight loss,<br/>or chest pain with eating" --> E["Endoscopic visualization<br/>(add biopsy if dysphagia or chest pain with eating)"]
    C -- "No warning signs on history and exam<br/>suggesting a cardiac issue or gastrointestinal malignancy" --> D["8-week proton pump inhibitor (PPI) trial"]
    D -- "Response" --> R(["Evaluate and treat accordingly;<br/>consider endoscopy for screening and<br/>esophageal function testing to confirm diagnosis"])
    D -- "No response" --> E
    E -- "Abnormality identified" --> T(["Evaluate and treat accordingly"])
    E -- "No abnormality" --> F["Esophageal function testing:<br/>reflux testing per Lyon 2.0 (wireless pH / 24-hour pH-impedance)<br/>motility testing per Chicago v4.0: high-resolution manometry (HRM)<br/>± functional lumen imaging probe (FLIP) / timed barium esophagram (TBE)"]
    F -- "Abnormality identified" --> T
    F -- "No abnormality" --> G(["E-DGBI: functional chest pain,<br/>or reflux hypersensitivity if positive reflux–symptom association"])
    class A start
    class B,C,D,E,F test
    class R,T act
    class G stop
```
*Noncardiac chest pain workup — chest-pain branches of the Rome V E-DGBI algorithm*
*Source: redrawn from Rome V functional esophageal disorders Figure 1; end point split per its reflux hypersensitivity definition*
*[[rome-v-2026-functional-esophageal-disorders|Rome V 2026: Functional Esophageal Disorders]]*
*PPI = proton pump inhibitor · HRM = high-resolution manometry · FLIP = functional lumen imaging probe · TBE = timed barium esophagram · E-DGBI = esophageal disorder of gut–brain interaction*

- **Most NCCP patients have normal motor function** — consider [[high-resolution-manometry|HRM]] once GERD has been comfortably ruled out
- **Functional chest pain is a diagnosis of exclusion** — no definitive clinical test confirms esophageal origin of chest pain
- An E-DGBI diagnosis rests on endoscopy and esophageal function testing; after a PPI response, **consider** both (Figure 1)

---

## Key Tests

| Test | Use in NCCP |
|---|---|
| Cardiac evaluation | **First step** in all patients with chest pain |
| 8-week optimized [[proton-pump-inhibitors\|PPI]] or [[potassium-competitive-acid-blockers\|potassium-competitive acid blocker (PCAB)]] trial | Simple, cost-effective given the high GERD prevalence in NCCP |
| [[upper-endoscopy\|Upper endoscopy]] | Role unclear on limited data, but has exclusionary value; indications as for GERD. Biopsy with dysphagia (Figure 1); for the functional chest pain criteria, **biopsy (to rule out EoE) required only if chest pain is meal related** — Rome IV required it for all |
| [[ambulatory-reflux-monitoring\|Ambulatory reflux monitoring]] | PPI nonresponders with persisting GERD suspicion — **off acid suppression**. **No method shown superior**: pH, combined pH-impedance, or prolonged wireless pH beyond 24 hours, per availability and interpreting expertise |
| HRM per Chicago Classification version 4.0 | Exclude major motor disorders, once GERD is ruled out |

- **Endoscopy:** Los Angeles (LA) grade B or higher esophagitis = GERD, not functional chest pain
- **Lyon Consensus 2.0 acid exposure time (AET)**, by test:
  - Wireless pH off PPI: GERD = AET **>6% on ≥2 days**; excluded = AET **<4% on all days** with negative symptom association
  - 24-h pH-impedance off PPI: AET **<4% and <40** reflux episodes rules out GERD; AET **>6% and >80** episodes suggests GERD; 4%–6% inconclusive
  - Full thresholds on [[reflux-testing]]

---

## Red Flags / Alarm Features

- **Any cardiac feature** — rule out cardiac causes in every patient with chest pain before esophageal workup
- **Dysphagia, with or without weight loss** — skip the PPI trial; endoscopy with biopsy first
- **Chest pain with eating** — skip the PPI trial; endoscopy with biopsy
- Warning signs on history or exam suggesting **gastrointestinal malignancy** — no empiric PPI trial

---

## See Also

[[functional-chest-pain]], [[gerd]], [[reflux-hypersensitivity]], [[functional-heartburn]], [[globus]], [[functional-dysphagia]], [[disorders-of-gut-brain-interaction]], [[dysphagia]], [[achalasia]], [[esophagogastric-junction-outflow-obstruction]], [[eosinophilic-esophagitis]], [[upper-endoscopy]], [[ambulatory-reflux-monitoring]], [[reflux-testing]], [[high-resolution-manometry]], [[chicago-classification-v4]], [[abdominal-bloating-and-distention]], [[proton-pump-inhibitors]], [[potassium-competitive-acid-blockers]]

---

## Sources

1. [[rome-v-2026-functional-esophageal-disorders|Functional Esophageal Disorders (Rome V, 2026)]]
