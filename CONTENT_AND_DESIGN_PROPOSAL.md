# OpenVerify · Chennai Localization & Modern Frontend Design Proposal

This document outlines the proposed **content localization strategy** (centering on Chennai engineering institutions with **St. Joseph's College of Engineering** as the primary anchor) and **visual layout & styling enhancements** aligned with the [`frontend-design`](file:///C:/Users/praje/.gemini/config/skills/frontend-design/SKILL.md) skill principles while harmonizing with the AICTE Career Portal design tokens.

---

## Part 1: Content Localization Strategy (Chennai Engineering Ecosystem)

### 1. Primary Anchor Institution: **St. Joseph's College of Engineering**
Instead of the generic synthetic identifier *"Nila Technology Institute"*, the primary default application (`TG-2401`) will represent **St. Joseph's College of Engineering**, OMR, Chennai.

#### Detailed Institution Profile
| Field | Proposed Localized Value | Rationale |
| :--- | :--- | :--- |
| **Institution Name** | **St. Joseph's College of Engineering** | Primary anchor requested by user |
| **Application ID** | `TG-2401` / `TN-CHE-2401` | Official AICTE application serial |
| **City / Location** | **OMR, Chennai** (Jeppiaar Nagar, Old Mahabalipuram Road, Semmancheri) | Realistic geographical location |
| **State** | **Tamil Nadu** | State jurisdiction |
| **Affiliation / Reg** | **Anna University** (`TN/AU/CH/1994/0112`) | Accredited autonomous affiliation |
| **Category** | **Engineering & Technology** | Core degree domain |
| **Academic Year** | `2025-26` | Current approval cycle |
| **Campus Area** | **28.5 acres** | Real-world sprawling OMR campus footprint |
| **Approved Intake** | **1,380 seats** (B.E./B.Tech + M.E. + MBA) | Realistic scale for Tier-1 engineering college |
| **Faculty Count** | **245 faculty members** | Commensurate with 1:15/1:20 AICTE student-faculty ratio |
| **Key Programmes** | B.Tech Artificial Intelligence & Data Science, CSE, IT, ECE, EEE, Mechanical, Chemical, Biotechnology, MBA | Modern high-demand engineering streams |
| **Principal / Authorized Signatory** | Dr. Vaddi Seshagiri Rao / Dr. B. Babu Manoharan | Real-world academic leadership |
| **Accreditation / Status** | Autonomous · NBA Accredited · NAAC A+ Grade | Realistic accreditation claims |

---

### 2. Chennai Cluster Peer Institutions (Dataset Context)
To replace non-local or arbitrary fictional colleges across the 50-application registry, relationship graph, and review queue, the following prominent Chennai & Tamil Nadu institutions will be seeded:

1. **SSN College of Engineering** (Kalavakkam, OMR, Chennai)  
   *Role in Demo:* Peer reference for visiting faculty and high-performing benchmark data.
2. **Sri Venkateswara College of Engineering (SVCE)** (Sriperumbudur, Chennai)  
   *Role in Demo:* Industrial corridor campus reference for mechanical/automobile workshop verification.
3. **Rajalakshmi Engineering College (REC)** (Thandalam, Chennai)  
   *Role in Demo:* Co-applicant cluster for regional accreditation trend comparisons.
4. **Panimalar Engineering College** (Poonamallee, Chennai)  
   *Role in Demo:* Historical claim comparison peer (hostel and campus land expansion records).
5. **Meenakshi Sundararajan Engineering College** (Kodambakkam, Chennai)  
   *Role in Demo:* Urban compact-campus benchmark vs. suburban sprawling campus comparisons.
6. **Jerusalem College of Engineering** (Pallikaranai, Chennai)  
   *Role in Demo:* Proximity cluster peer for regional student intake verification.
7. **Sathyabama Institute of Science and Technology** (Jeppiaar Nagar, OMR, Chennai)  
   *Role in Demo:* Adjacent OMR corridor neighbor in the relationship graph.
8. **B.S. Abdur Rahman Crescent Institute of Science and Technology** (Vandalur, Chennai)  
   *Role in Demo:* Southwestern suburban cluster benchmark.

---

### 3. Chennai-Localized Evidence & TrustGraph Scenarios

#### A. Document Extraction (`/document-extraction`)
- **Document Source:** `TN_AU_Affiliation_Order_2025_StJosephs.pdf`
- **Fields Extracted:**
  - *Institution:* St. Joseph's College of Engineering (Autonomous)
  - *Affiliated University:* Anna University, Chennai
  - *Campus Survey No:* Semmancheri Village, Sholinganallur Taluk, Chennai 600119
  - *Approved Intake:* 1,380 approved seats across 11 undergraduate and 5 postgraduate departments
  - *Land Deed Verification:* S.No 145/2A, 146/1B Semmancheri (28.5 Acres registered)

#### B. Evidence Network / Relationship Graph (`/trustgraph`)
- **Center Node:** **St. Joseph's College of Engineering**
- **Connected Peer Nodes:**
  - `Prof. K. Sundaram (AI/DS)` ↔ **SSN College of Engineering** *(Potential visiting professor / joint Anna University research guide signal)*
  - `Dr. M. Radhakrishnan (Robotics)` ↔ **Rajalakshmi Engineering College** *(Joint doctoral evaluation panel member)*
  - `Lab Setup (VLSI Testing Bench)` ↔ **SVCE Sriperumbudur** *(Similar standard Anna University lab kit from common vendor Edutech Instruments)*
  - `Campus Route & Fire Safety Plan` ↔ **Autonomous Campus Renewal 2024-25**

#### C. Claims History (`/claims-history`)
- **Intake Expansion:** `1,140 seats` (2022-23) → `1,260 seats` (2023-24) → `1,380 seats` (2025-26) with note: *"Introduction of B.Tech Computer Science & Business Systems (CSBS) and addition of 60 seats in AI & Machine Learning."*
- **Campus Built-up Area:** `105,000 sq.m` (2022-23) → `118,500 sq.m` (2025-26) with note: *"Construction of Dr. M.G.R Block for Advanced Computing & Robotics Labs."*

---

## Part 2: Layout & Visual Styling Proposals (`frontend-design` Skill)

Incorporating core guidelines from the `frontend-design` skill while maintaining fidelity to the official **AICTE Career Portal Styleguide** tokens (`#1F8268`, `#19154E`, `#F8F9FD`, `#7DEDAA`):

### 1. Elevated Card Surfaces & Glassmorphism
* **Current State:** Solid flat white cards with single border line (`border border-[rgba(25,21,78,0.08)]`).
* **Proposed Enhancement:**
  ```css
  /* Glassmorphic elevation token */
  .card-glass {
    background: rgba(255, 255, 255, 0.85);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border: 1px solid rgba(25, 21, 78, 0.08);
    box-shadow: 0 10px 30px -15px rgba(25, 21, 78, 0.07), 0 1px 3px 0 rgba(0, 0, 0, 0.02);
  }
  ```
  *Benefit:* Gives cards a tactile depth and frosted layer separation over the `#F8F9FD` background.

---

### 2. Micro-Interactions & Hover Dynamics
* **Cards & Action Items:**
  ```css
  /* Smooth elevation rise on hover */
  .interactive-card {
    transition: transform 0.22s cubic-bezier(0.4, 0, 0.2, 1), 
                box-shadow 0.22s cubic-bezier(0.4, 0, 0.2, 1),
                border-color 0.22s ease;
  }
  .interactive-card:hover {
    transform: translateY(-2px);
    border-color: rgba(31, 130, 104, 0.3);
    box-shadow: 0 16px 32px -16px rgba(31, 130, 104, 0.12);
  }
  ```
* **Table Rows:** Add an emerald accent border bar on the left of active/hovered rows (`border-l-3 border-[#1F8268]`) rather than a simple background shift.

---

### 3. Dynamic Status Pills with Subtle Pulse Dots
* **Current State:** Static badge text pills (`Approved`, `Under review`, `Human review`).
* **Proposed Enhancement:**
  - Add an animated status pulse dot inside high-priority badges:
  ```jsx
  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold bg-[#FFFAEB] text-[#7D6B19] border border-[#FDD963]/60">
    <span className="w-1.5 h-1.5 rounded-full bg-[#E5B824] animate-pulse" />
    Human review required
  </span>
  ```

---

### 4. Interactive Graph Visualizer (`/trustgraph`) Aesthetics
* **Current State:** SVG lines with static circle nodes.
* **Proposed Enhancement:**
  - Add radial glowing rings around the central anchor node (**St. Joseph's College of Engineering**):
    ```css
    box-shadow: 0 0 0 6px rgba(31, 130, 104, 0.15), 0 12px 24px -6px rgba(31, 130, 104, 0.3);
    ```
  - Animate connecting dashed SVG lines using `stroke-dashoffset` animation to visually depict active evidence flow.

---

### 5. Fluid Typography & Stat Metric Counters
* **Current State:** Static `text-4xl` numbers on stat cards.
* **Proposed Enhancement:**
  - Use `clamp(1.75rem, 3.5vw, 2.5rem)` with `font-heading font-extrabold tracking-tight`.
  - Subtle gradient shimmer or emerald highlight for high-confidence metrics:
    ```css
    background: linear-gradient(135deg, #19154E 0%, #1F8268 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    ```

---

### 6. Responsive Drawer & Floating Action Bar for Mobile
* On viewports under `768px`, transform the dense sidebar into an off-canvas drawer with smooth slide-in transition and backdrop blur.
* Add a sticky floating quick-action bottom bar on mobile for `Record Decision` and `Save Observation` so officers don't need to scroll extensive tables.

---

## Part 3: Implementation Checklist

- [ ] **Step 1:** Update `src/data/mockData.js` default record `TG-2401` to **St. Joseph's College of Engineering** with Chennai OMR attributes, Anna University affiliation, and real programme offerings.
- [ ] **Step 2:** Seed peer Chennai institutions (SSN, SVCE, Rajalakshmi, Panimalar) across the applications registry and TrustGraph nodes.
- [ ] **Step 3:** Apply `interactive-card` hover micro-transitions and subtle frosted backdrop blurs in `src/index.css`.
- [ ] **Step 4:** Enhance the graph visualizer in `TrustGraphPage.jsx` with radiating central node glows and animated SVG link indicators.
- [ ] **Step 5:** Run `npx vite build` to verify 0 regressions.
