---
title: "Electrosurgery in Therapeutic Endoscopy"
category: concept
tags: [electrosurgery, electrocautery, esu, current-density, monopolar, bipolar, soft-coagulation, endocut, dispersive-pad, third-space-endoscopy]
created: 2026-09-03
updated: 2026-11-28
quality_reviewed: 2026-11-28
verified: 2026-11-28
sources: [aga-2026-electrosurgery]
---

Conversion of high-frequency alternating current from an **electrosurgical unit (ESU)** into thermal energy at target tissue. Home for electrosurgical principles, settings and safety used in [[polypectomy]], [[endoscopic-mucosal-resection|endoscopic mucosal resection (EMR)]], [[endoscopic-submucosal-dissection|endoscopic submucosal dissection (ESD)]], [[ercp|sphincterotomy]] and [[argon-plasma-coagulation|argon plasma coagulation (APC)]]. Per [[aga-2026-electrosurgery]]: 13 Best Practice Advice (BPA) statements, **no formal evidence grades** (no systematic reviews performed).

> [!pearl] The dial is only one input
> Tissue effect follows **current density**; device, technique and tissue all change it — so **changing ESU settings alone may not achieve the desired tissue effect** (BPA 3, [[aga-2026-electrosurgery]]); so does a gas vs fluid environment (BPA 8).

## Contents
- [[#Principles]]
  - [[#Terminology]]
  - [[#Tissue Effect — Cut vs Coagulation]]
  - [[#Waveforms — Duty Cycle and Crest Factor]]
  - [[#Monopolar vs Bipolar]]
  - [[#Current Density]]
  - [[#Tissue Resistance Is Not Constant]]
- [[#The Electrosurgical Unit]]
  - [[#Analog vs Microprocessor-Controlled Generators]]
  - [[#Settings by Indication and Manufacturer]]
  - [[#Factors That Change Tissue Effect at a Fixed Setting]]
- [[#Patient and Team Safety]]
  - [[#Pre-Procedure Timeout and Room Setup]]
  - [[#Dispersive Electrode (Return Pad)]]
  - [[#Implantable Cardiac Devices]]
- [[#Operational Environment — Gas vs Fluid]]
- [[#Application-Specific Practice]]
  - [[#Polypectomy]]
  - [[#Post-EMR Margin Ablation]]
  - [[#Soft Coagulation — Hemostasis and Deep Injury]]
  - [[#Hot Forceps Avulsion for Non-Lifting Fibrosis]]
  - [[#Argon Plasma Coagulation]]
  - [[#ERCP Sphincterotomy]]
  - [[#Third-Space Endoscopy (ESD, POEM)]]
- [[#See Also]]
- [[#Sources]]

---

## Principles

### Terminology

| Term | Definition | Unit |
|---|---|---|
| **Current (I)** | Flow of electrons through a circuit | amperes (A) |
| **Resistance (R)** | Ease with which electrons flow through the tissue | ohms (Ω) |
| **Voltage (V)** | Force that pushes current through the circuit | volts (V) |
| **Power (P)** | Energy transferred in a circuit per unit time; **P = V × I** or **V²/R** | watts (W) |
| **Ohm's law** | Current is directly proportional to voltage and inversely proportional to resistance: **I = V/R** | — |
| **Current density (D)** | **D = intensity (amperes) / area (cm²)** — *inversely proportional to contact surface area* | A/cm² |

### Tissue Effect — Cut vs Coagulation

Determined by the **rapidity, amplitude, and depth** of heating:

| Temperature | What happens | Clinical effect |
|---|---|---|
| **>100°C** (instantaneous) | Intracellular fluid vaporizes → cell membranes rupture | **Cutting** |
| **<100°C** | Proteins denature → tissue desiccation | **Coagulation** |

- **Cutting wants high current density**; coagulation wants **lower** current density.
- ESU pedals: **yellow left pedal = cut; blue right pedal = coagulation.**
- "Blended" currents modulate duty cycle and crest factor to give intermediate degrees of each.

### Waveforms — Duty Cycle and Crest Factor

- **Duty cycle** = time energy is actively delivered in each waveform. **Higher duty cycle → more cutting, less coagulation.**
- **Crest factor (CF)** = peak voltage relative to average voltage. **Higher voltage spikes force current through high impedance → deeper tissue effect.**
- Manufacturers name settings differently, but the governing concepts are the same — most settings differ in duty cycle and CF; know your own ESU and its settings (BPA 2).

| Waveform | CF | Duty cycle | Peak voltage (Vp) | Tissue effect |
|---|---|---|---|---|
| "Pure cut" | 1.4 | 100% | >200 | Mostly cutting, minimal coagulation |
| "Blended current" | 1.4 | 50% | >200 | Mix of cutting and coagulation |
| Low peak voltage coagulation | 1.4 | 100% | <200 | Coagulation, no cutting |
| High peak voltage coagulation | 5 | 8% | >200 | Mostly coagulation, some cutting |

*Cut-vs-coagulation effect by waveform*
*Source: redrawn from Figure 1 of the AGA 2026 CPU*
*[[aga-2026-electrosurgery|AGA 2026 CPU: Electrosurgery in Therapeutic Endoscopy]]*
*CF = crest factor · Vp = peak voltage · CPU = clinical practice update*

### Monopolar vs Bipolar

| | **Monopolar** | **Bipolar** |
|---|---|---|
| Current path | Electrode (device) → target tissue → **through the patient** → return electrode (dispersive pad) → generator | Confined to tissue **between the 2 active electrodes** on the instrument |
| Dispersive pad | **Required** | **Not needed** |
| Implantable cardiac device | — | Multipolar preferred when feasible ([[#Implantable Cardiac Devices]]) |

### Current Density

**Inversely proportional to contact surface area:**

- **Small contact → high density → better cutting**, less heating of surrounding tissue (thin **monofilament** vs thick **braided** snare).
- **Large contact → low density → slower heating.** Useful in [[endoscopic-hemostasis|hemostasis]]: coagulation forceps / larger-diameter probes **coapt the vessel**, cut blood flow and prevent the **heat-sink effect**.
- But heat ∝ power dissipated, so **large contact also injures adjacent tissue more**. Even for coagulation, small contact (selectively grasp the vessel, **tent it away**) limits collateral injury.

### Tissue Resistance Is Not Constant

- **By gastrointestinal (GI) segment:** lower in the **esophagus**, higher in the **colon**.
- **By wall layer, least → highest resistance:** **submucosa < mucosa < muscularis propria**.
- **During the procedure:** resistance *rises* as tissue desiccates (e.g. progressively during snare polypectomy).
- By Ohm's law, as resistance rises **current falls unless voltage rises** — the problem microprocessor-controlled generators exist to solve.

---

## The Electrosurgical Unit

### Analog vs Microprocessor-Controlled Generators

| | **Analog (older)** | **Microprocessor-controlled (newer)** |
|---|---|---|
| Behavior | Selected **power output stays constant** regardless of changing tissue properties | **Output adjusts to tissue impedance**, holding **voltage constant** |
| Consequence | Voltage fluctuates → **variable tissue effect, higher collateral thermal injury risk** | More consistent and precise tissue effect |

- Device, technique and tissue may matter as much as or more than generator settings → **individualize and adjust settings in real time**.
- Limits how far trial evidence generalizes — see [[#Polypectomy]].

### Settings by Indication and Manufacturer

[[aga-2026-electrosurgery]] Table 2 — **reference values only**; they vary with the device (coagulation grasper size, knife/snare wire diameter), technique, and patient/tissue → **contact the manufacturer for case-by-case guidance**.

| Indication | Olympus ESG 300 | ConMed Beamer CE200 | ERBE VIO 300D / VIO3 |
|---|---|---|---|
| **[[endoscopic-mucosal-resection\|EMR]]** | Pulse cut slow, power 120 W, effect 2 | Polyp pulse cut II G2; pure coagulation 20–30 W | EndoCut Q, effect 2–3, duration 2–3, interval 2–3; forced coagulation effect 2–3, 30–40 W |
| **Hemostasis** | Soft coagulation 30–40 W | Gentle coagulation 50 W | Soft coagulation effect 5, 60–80 W; forced coagulation effect 1, 10 W |
| **[[ercp\|Sphincterotomy]]** | Pulse cut fast, 120 W, effect 2 | Papilla pulse cut 1 G2 | EndoCut I, effect 2–3, duration 2–3, interval 2–3 |
| **Mucosal incision** | Pulse cut fast 120 W | ESD G2–G5 | EndoCut I, effect 2–3, duration 2–3, interval 2–3 |
| **Submucosal dissection** | Forced/power coagulation, effect 2–3, 40–50 W; pulse cut fast effect 3, 80–120 W | Hot biopsy 35–37 W | Forced coagulation 30–50 W; dry cut 30–40 W; swift coagulation 30–50 W; EndoCut I effect 2–3, duration 2–3, interval 2–3; Precise Sect (VIO3) 40–60 W |

### Factors That Change Tissue Effect at a Fixed Setting

The reason BPA 3 exists — every row below moves current density without touching the dial ([[aga-2026-electrosurgery]] Table 3):

| Variable | Direction of effect |
|---|---|
| **Duration of activation** | Use the **shortest activation time** that achieves the desired effect |
| **Pressure/tension of electrode on tissue** | **More pressure → lower current density** → less cutting, more coagulation |
| **Speed of electrode movement** | **Slower** (e.g. slow snare closure) → **more coagulation, less cutting** |
| **Electrode material/structure** | **Monofilament → more cutting**; **braided → more coagulation** |
| **Electrode surface area** | **Thin → more cutting**; thicker → more coagulation |
| **Coagulum/eschar on the electrode** | Raises resistance → **lower current density, less precision**; can spark and even flame the eschar |
| **Patient variables** | **Increasing age, increasing body weight, and decreased hydration all raise tissue impedance** |
| **Distance from active to return electrode** (monopolar) | Keep the return electrode **as close as possible** — for GI, the patient's **flank** |
| **ESU settings/waveforms** | Presets may not suit all circumstances; work with the manufacturer |

---

## Patient and Team Safety

ESU malfunction is uncommon; **most ESU-associated adverse events are operator- or device-related.**

### Pre-Procedure Timeout and Room Setup

BPA 4 — whole team (endoscopist, room nurse, technician, anesthesia); Figure 2 checklist items included:

- **Pre-procedure timeout to review electrosurgery safety** (strongly advised).
- **ESU positioned** so the display showing power settings is **clearly visible and within reach**.
- **Activation pedals/foot equipment aligned the same way every time** → avoids stepping on the wrong pedal.
- **ESU on "standby"**; devices insulated and **disconnected from the active cord** when not in use or between applications → prevents unintentional activation.
- **Closed-loop communication** before ESU activation and during troubleshooting: acknowledge each step by verbal confirmation, clarify when needed, verify the task was interpreted correctly before executing.

### Dispersive Electrode (Return Pad)

Required for any **monopolar** device to complete the circuit.

- **As close as possible to the treatment site** (shortest circuit) — for GI, the **patient's flank**.
- Over **muscular areas with good blood supply**: **thigh, flank, upper arm**.
- **Avoid** poor-dispersion sites: **scars, bony protuberances, excessive hair, tattoos, implants**, moisture/sweat; **shave body hair** at the chosen site for uniform contact.
- **Pad size** set primarily by **patient size and weight** (Figure 2: age and weight).
- **Dual-pad system** for **larger patients** or **high-power settings** — maximizes dispersal surface area.

### Implantable Cardiac Devices

Pacemakers and cardioverter-defibrillators may react to ESU signals with **pacing inhibition, mode switching, device inactivation, or inappropriate shocks**.

- **Mandatory preoperative assessment:** device **manufacturer**, **model**, **location**, and whether the patient is **device-dependent**; consult cardiology and/or the manufacturer when indicated.
- **Dispersive pad placed so current does not flow through or near the device or leads.**
- **Preferentially use multipolar electrocautery when feasible** (Figure 2: consider a bipolar device in patients with implantable defibrillators).
- **Continuously monitor cardiac devices** during the procedure; **resuscitation equipment readily available**.
- No GI society consensus exists; these general recommendations cite the Heart Rhythm Society (HRS)/American Society of Anesthesiologists (ASA) perioperative consensus.

---

## Operational Environment — Gas vs Fluid

The environment changes tissue effect (BPA 8):

- Electrode immersed in **conductive fluid** → contact impedance falls → **energy dissipates** → peak voltage drops → **predominantly coagulation effect** (cutting needs relatively high voltage to spark underwater).
- **Designated settings — usually higher power output — needed underwater** for the intended cut and/or coagulation; consult the ESU manufacturer for specific settings.
- **Saline preferred over water** for immersion EMR/ESD → mitigates **water intoxication syndrome** (rare, serious **dilutional hyponatremia**; prolonged procedures or large resections).
- How these environments affect electrosurgical performance needs further study.

---

## Application-Specific Practice

### Polypectomy

*Technique selection by lesion size and morphology lives on [[polypectomy]]; only the current choice is here.*

- **Either a cut- or a coagulation-predominant current can be considered** for colorectal polyp resection — **no clear difference in serious adverse events, complete resection rate, or recurrence** (BPA 5).
- Randomized controlled trial (RCT) cited for BPA 5 — blended cut (EndoCut Q effect 2, duration 1, interval 4; ERBE) vs coagulation (forced coagulation effect 2, 25 W; ERBE); no significant difference in complete resection or recurrence:

| Outcome | Cut (blended) | Coagulation | P |
|---|---|---|---|
| Intraprocedural bleeding | **17%** | **11%** | .006 |
| Severe adverse events | 7.2% | 7.9% | .76 |
| Delayed bleeding | 5.0% | 5.7% | .84 |

- **Generalizability limit:** trial used a **microprocessor-controlled** ESU that adjusts for tissue resistance → results **may not apply to older ESUs**.
- Two earlier retrospective studies had linked cut current to immediate bleeding and coagulation current to delayed bleeding; the RCT found no difference in severe adverse events or delayed bleeding.
- **Large pedunculated polyps → hot instead of cold snare should be strongly considered** (BPA 6): stalk vessels bleed on transection; current may facilitate resection without compromising margins or histopathology.
  - **Coagulation-predominant waveform may be preferable** to seal stalk vessels before transection.
  - **Snare across the mid-stalk, not close to the base** → avoids excessive thermal injury to the colonic wall.

### Post-EMR Margin Ablation

**BPA 7:** after **piecemeal EMR of colorectal polyps**, thermal ablation of the resection margins should be considered to reduce recurrence. Recurrence data and the snare-tip soft coagulation (STSC)-vs-APC choice live on [[endoscopic-mucosal-resection]].

- **Ablate (STSC or APC) only the normal-appearing defect margin.** Any **visible residual neoplasia → resect** (additional cold snaring or other adjunct technique).
- STSC penetrates deeply → apply with caution, avoiding thermal injury to the **muscularis propria** ([[#Soft Coagulation — Hemostasis and Deep Injury]]).
- Role at other GI sites (e.g., upper GI tract) not well established; preliminary studies suggest safety and less recurrence.

### Soft Coagulation — Hemostasis and Deep Injury

**Soft coagulation** = continuous, **low-voltage (<200 Vp)** sinusoidal waveform, **no sparks** → coagulates large vessels with reduced risk of inadvertent cutting. Direct contact → effect localized and relatively superficial *at first*.

> [!pitfall] Low voltage can still perforate (BPA 9)
> Coagulum and rising impedance during desiccation make the ESU **maintain or increase power over time** — prolonged application or grasping too much tissue → **deep thermal injury and delayed perforation** ([[aga-2026-electrosurgery]]).

- Treat **only the target vessel or bleeding point**, with **coaptation** → higher current density, better hemostasis, less collateral injury.
- After grasping with forceps, **gentle traction away from the underlying layers** → less deep thermal transmission and delayed-perforation risk.
- Ablating with soft coagulation (e.g., STSC): **snare tip on the mucosal surface only**, avoid the **muscularis propria**, stop once the mucosal surface is ablated.

### Hot Forceps Avulsion for Non-Lifting Fibrosis

BPA 10: hot forceps avulsion with a **cutting current** = effective adjunct for focal visible neoplasia with **non-lifting submucosal fibrosis** (prior biopsy, incomplete resection, tattoo) that resists snare resection. Indication and steps also on [[endoscopic-mucosal-resection]].

- **Predominant cutting current** (e.g., **EndoCut I, effect 3, duration 1, interval 3; ERBE**) to mechanically pull the tissue off.
- Fibrosis = **poor conductivity, high impedance** → grasp a **small surface area** to keep current density high.
- Pull the tissue away from the GI wall with **short bursts** (tapping the pedal); **avoid prolonged continuous activation** → deep injury, **bleeding, post-coagulation syndrome, delayed perforation**.
- Efficacy and safety outside the colon not yet determined.

### Argon Plasma Coagulation

**Non-contact** (BPA 11): argon at the catheter tip is **ionized by a high-voltage waveform** into plasma, which conducts current to the nearest tissue along the path of least resistance. Still a **monopolar** circuit → exits via the dispersive electrode ([[#Dispersive Electrode (Return Pad)]]). Power vs flow-rate settings, distension and bowel-preparation precautions: [[argon-plasma-coagulation]].

### ERCP Sphincterotomy

BPA 12 — deliver energy for the desired sphincterotomy at endoscopic retrograde cholangiopancreatography (ERCP) while minimizing immediate/delayed bleeding and pancreatitis. Indications and adverse events: [[ercp]].

- **Minimize wire contact** with mucosa and sphincter → high current density.
- Wire **not "buried" in the sphincter** — **applied gently to the surface with minimal tension** → high current density, less collateral thermal injury.
- "Pure cut" theoretically gives the least adjacent injury/edema; an older study suggested less pancreatitis than blended current. **Newer blended-current settings have not shown more pancreatitis** and may reduce **post-sphincterotomy bleeding**.
- **Pancreatitis risk may be primarily technique-related** (small wire–tissue contact, minimal tension) rather than energy setting.

### Third-Space Endoscopy (ESD, POEM)

BPA 13 — optimize tissue effect, minimize off-target damage; mainly monopolar. Applies to ESD ([[colorectal-esd|colorectal ESD]]) and [[poem|peroral endoscopic myotomy (POEM)]].

| Situation | What to use | Why |
|---|---|---|
| **Fibrotic tissue** (low water content, high resistance) | **Cut current** | Avoids the excessive adjacent thermal injury that high-peak-voltage coagulation current causes |
| **Submucosal dissection** generally | **Either cutting or coagulation** current | Choice depends on endoscopist preference, GI location, and tissue characteristics |
| **Preemptive hemostasis, small-caliber vessels** | **Shaft of the ESD knife at low power — 10 W forced coagulation** | Lower current density → seals rather than cuts through the vessel |
| **Vessels wider than the widest part of the knife**, especially **arteries** | **Coagulation forceps** | Preferred (reason not stated) |
| **Underwater dissection** | **Higher cutting settings**; **higher-power coagulation** for preemptive hemostasis | Current disperses underwater → lower current density than in air or CO₂ |

> [!howto] Preemptive sealing of a small vessel
> 1. **"Skeletonize"** the vessel — isolate it from surrounding tissue for better knife contact.
> 2. **Gentle pressure with the widest part of the knife (shaft)** at the low-power setting above → seals the vessel, reduces flow, avoids the heat-sink effect ([[aga-2026-electrosurgery]]).

---

## See Also

[[polypectomy]], [[endoscopic-mucosal-resection]], [[colorectal-esd]], [[endoscopic-submucosal-dissection]], [[endoscopic-full-thickness-resection]], [[argon-plasma-coagulation]], [[ercp]], [[poem]], [[g-poem]], [[colonoscopy]], [[upper-endoscopy]], [[upper-gi-bleeding]]

---

## Sources

1. [[aga-2026-electrosurgery|AGA Clinical Practice Update on the Use of Electrosurgery in Therapeutic Endoscopy: Expert Review (2026)]]
