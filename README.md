# Enterprise QBR & Value Realization Framework

[![Focus](https://img.shields.io/badge/Focus-Enterprise_CS_%26_Expansion-2ea44f?style=flat-square)](#)
[![Methodology](https://img.shields.io/badge/Methodology-Value_Realization-0A66C2?style=flat-square)](#)

A repeatable operating system for running executive-level Quarterly Business Reviews (QBRs) that shift conversations from feature walkthroughs to verified business outcomes and Net Dollar Retention (NDR).

---

### Repository Contents

* **`templates/executive-qbr-deck.md`** — A structured 30-minute executive agenda covering baseline KPIs, operational adoption, ROI realization, and Mutual Action Plans (MAPs).
* **`scripts/roi_calculator.js`** — A lightweight Node.js script to model annual operational savings, payback period, and expansion ROI prior to executive reviews.

---

### QBR Cadence & Preparation Flow

```mermaid
flowchart LR
    A[T-14 Days: Pull Usage & Telemetry] --> B[T-7 Days: Run ROI Model & Align Champion]
    B --> C[T-0: Executive QBR Readout]
    C --> D[T+2 Days: Lock Mutual Action Plan]