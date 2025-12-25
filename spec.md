Here’s an adapted, trust-architecture–aligned spec for **Data Governance Pulse** that fits the **AI Governance OS / Glass Box** framework we’ve developed (Trinity 3.0, Federated Ontologies, AURs, Living Grid, Interaction Ontology).

I’ll keep the structure of your original PRD but reshape it so:

* The **AI bits** are routed via a Brain + deterministic Skills.
* The **UI** is a **forensic surface** (Living Grid) rather than generic dashboards.
* The **logic & scoring** are driven by **federated ontologies** and **AUR-based traceability**.

You can treat this as “v2 PRD” for the same product, but architected the way we’ve been designing.

---

# Data Governance Pulse

## Product Requirements Document (PRD) – Trust Architecture Edition

---

# 1. Product Overview

## 1.1 Vision

Data Governance Pulse is an **AI- and evidence-driven governance assessment platform** that helps organizations assess, benchmark, and improve their data governance maturity through:

* **Glass Box assessments** (transparent, explainable)
* **Evidence-backed scoring**
* **Multi-stakeholder input**
* **Deterministic governance logic**
* **Forensic user interface** (Living Grid)

It is built on the **Trust Architecture**:

* **Trinity 3.0**

  * Brain: Assessment Router Agent
  * Hands: Deterministic Assessment Skills
  * Face: Living Grid Forensic UI
* **Federated Ontologies** for:

  * Data governance domains (DAMA-DMBOK)
  * Controls & frameworks
  * Assessment logic (maturity model)
  * Interaction & UI behavior
* **AUR Trace Engine** for full reasoning and evidence lineage.

## 1.2 Value Proposition

Compared to static, spreadsheet-driven maturity models, Data Governance Pulse offers:

* **AI-Driven but Deterministic Assessments**
  Conversational AI only routes and explains; actual scoring is deterministic, code-based.

* **Evidence-Based Scoring with Traceability**
  Every score and recommendation is backed by explicit evidence (documents, responses, metrics) and represented as Atomic Units of Reasoning (AURs).

* **Multi-Stakeholder, Multi-Round Input**
  Aggregate panelist responses and conversational assessments into a master “governance picture” with full response lineage.

* **Actionable, Prioritized Roadmaps**
  Translate maturity gaps into capability-based roadmaps with dependencies and phases.

* **Progress & Governance Pulse Over Time**
  Track maturity, capabilities, and risk posture across assessments, with full replay and forensic histories.

## 1.3 Assessment Framework

Primary governance lens: **DAMA-DMBOK**, 8 dimensions (as in your original spec):

1. Data Governance
2. Data Quality
3. Data Architecture
4. Metadata Management
5. Data Security
6. Master & Reference Data
7. Data Storage & Operations
8. Data Integration

Each dimension is mapped into ontologies and deterministic scoring rules.

## 1.4 Maturity Levels (1–5)

Same as original:

1. Initial
2. Developing
3. Defined
4. Managed
5. Optimized

Scoring rules for each level are part of the **assessment ontology**, not invented by the model.

---

# 2. Target Users & Personas

Same personas, but explicitly tied to the governance context.

1. **ConsultAI Admin (Platform Admin)**

   * Manages tenants, templates, ontologies, skills versioning.

2. **Super User (Data Governance Officer / Consultant)**

   * Runs assessments, configures frameworks, interprets results, owns remediation plans.

3. **Stakeholder (Executive / Department Head)**

   * Consumes high-level dashboards, executive summaries, and governance roadmaps.

4. **Panelist (Subject Matter Expert)**

   * Contributes input via surveys / conversational assessments.

5. **Internal Auditor / Risk / Compliance (extended persona)**

   * Uses forensic UI (Living Grid + X-Ray) to validate how scores and recommendations were derived.

---

# 3. Core Features (Reframed on Trust Architecture)

We keep the functional scope of your original F1–F12, but group and adapt them to the architecture.

1. **F1: Authentication & Access Management**
   Multi-tenant, role-based, magic-link underpinned by strong RBAC/ABAC.

2. **F2: Tenant Onboarding & Governance Context**
   Company profile, regulatory context, document upload → seeds data & ontologies.

3. **F3: Assessment Engine (Brain + Hands)**

   * Router Agent (Brain)
   * Deterministic Assessment Skills (Hands)
   * AUR-based evidence construction.

4. **F4: Survey & Panelist Assessments**
   Structured surveys feeding into the same scoring & trace engine.

5. **F5: Document Management & Evidence/RAG**
   Document upload, categorization, vector search → feeding the evidence ontology.

6. **F6: Scoring, Analytics & Capability Analysis**
   Deterministic scoring rules, capability readiness, and dependency visualization.

7. **F7: Stakeholder Collaboration & Q&A**
   Question workflows, stakeholder responses → converted into evidence nodes.

8. **F8: Forensic UI (Living Grid) & Explainability**
   Glass Box surface with Primary Reasoner, Evidence Sidecar, Controls/Capabilities Sidecar, Timeline, and X-Ray.

9. **F9: Reports & Exports**
   Auditor-ready, executive-ready outputs with trace summaries.

10. **F10: Progress & Trend Tracking**
    Compare assessments across time with forensic replay.

11. **F11: DGO Copilot (Governance Assistant)**
    LLM-backed but constrained to:

    * explanation,
    * summarization,
    * suggestion generation from deterministic traces.

12. **F12: Master/Child Assessment Hierarchy**
    Panelist views, aggregated master view, full response lineage.

---

# 4. Feature Specifications (Adapted to Trust Architecture)

I’ll focus on where the framework materially changes how features work.

---

## F1: Authentication & Access Management

Largely unchanged from your original spec, but with explicit **governance roles**:

* Roles:

  * `CONSULTAI_ADMIN`
  * `TENANT_ADMIN` (Super User)
  * `GOVERNANCE_USER` (Super User, extended)
  * `STAKEHOLDER_VIEW`
  * `PANELIST`
  * `AUDITOR_VIEW` (read-only forensic and trace access)

All sensitive operations (e.g., ontology edits, skills deployment) gated behind admin roles.

---

## F2: Tenant Onboarding (Governance-Oriented)

Exactly as you had, but with explicit mapping to ontologies:

* Company Profile & Regulatory Context → seeds **tenant’s governance profile** and config in:

  * `ontology_data_governance_tenant.yaml`
* Document Upload → populates the **Evidence Store** & RAG index.
* Maturity Target → stored in **assessment ontology** for target vs actual comparison.
* These onboarding steps are reflected in early AURs (“tenant_context_init”, “regulatory_profile_set”).

---

## F3: AI-Powered Assessment Engine (Trinity 3.0)

### F3.1: Architecture

* **Brain: Assessment Router Agent**

  * Interprets assessment type (DAMA dimensions, full assessment, quick check).
  * Determines which **deterministic skills** to run.
  * Loads appropriate ontologies:

    * DAMA dimension rules
    * scoring thresholds
    * capability dependencies
  * Does not perform scoring itself.

* **Hands: Deterministic Assessment Skills**

  * Example skills:

    * `skill_dimension_scoring`
    * `skill_gap_analysis`
    * `skill_capability_mapping`
  * Inputs:

    * collected responses (conversational and survey),
    * document evidence references,
    * tenant governance context.
  * Outputs:

    * `LivingGridResponse` with:

      * `component` (e.g., `DamaDimensionOverviewView`)
      * `props` (scores, rationales, capabilities)
      * `trace` (SessionTrace with AURs)

* **Face: Living Grid UI**

  * Renders each assessment as a **forensic panel set** instead of separate screens.

### F3.2: Guided Conversation Mode (Changed)

* LLM interaction is only the **front-door**:

  * collects qualitative answers,
  * suggests follow-up questions,
  * calls tools (skills) via Router.

* All **scoring and capability evaluation**:

  * done deterministically in skills,
  * using ontologies and rules.

* The AI’s explanation is constrained to:

  * summarizing existing trace,
  * no free-form imagination.

### F3.3: Agent Tools (Re-framed as Skills / Hooks)

Your tools become:

* `tool_collect_response` → logs user answers as structured input.
* `tool_attach_evidence` → attaches docs / stakeholder replies to AURs.
* `tool_run_dimension_scoring` → triggers deterministic scoring skill.
* `tool_run_gap_analysis` → deterministic gap analysis.
* `tool_get_assessment_status` → queries Trace Store.

The Brain (router) only calls tools; logic lives in skills.

---

## F4: Survey-Based Assessment

Functionally similar to your original spec, but:

* Response aggregation and divergence analysis output:

  * **AURs** describing how each master score was derived from panelist scores (child → parent).
* Master/Child hierarchy:

  * `AUR.step_type = "panelist_aggregation"` with inputs being individual scores and chosen aggregation method.

The Living Grid can show:

* Primary Reasoner: master scores.
* Timeline: survey completion sequence.
* X-Ray: how each dimension’s score was calculated from panelists.

---

## F5: Document Management & RAG (Evidence Layer)

Documents now feed directly into the **Evidence ontology**:

* Every processed document becomes one or more `EvidenceSource` nodes.
* RAG results are:

  * stored as `evidence_ids` in AURs that used them.
  * enforced by the **Citation Barrier**: no claim referencing a document without an evidence link.

Your existing document features (upload, preview, categorization, RAG) remain, but:

* AI responses must cite **evidence IDs**; backend verifies before surfacing.

---

## F6: Scoring & Analytics (Deterministic + Forensic)

* All scores computed via deterministic skills using `ontology_assessment_dama.yaml`.
* Each score becomes:

  * an AUR (“dimension_scoring”), with:

    * `input`: responses, evidence, weightings
    * `output`: score, maturity level
    * `evidence_ids`: doc / survey references

When user clicks “Why is Data Quality = 3.2 / Defined?”, X-Ray:

* shows the AUR node for Data Quality scoring,
* shows evidence & rule references,
* provides full transparency.

Your radar charts, bar charts, etc., become **views driven by AUR-backed props**.

---

## F7: Stakeholder Collaboration (Evidence-Oriented)

Stakeholder Q&A is now:

* a **governance evidence collection process**.

Responses, files, and comments:

* automatically create or attach to **Evidence nodes**,
* which can then be linked by the scoring skills.

When converting stakeholder responses to evidence, we:

* create `EvidenceSource` objects,
* attach `source_ref` (stakeholder id, timestamp),
* reference them from AURs (e.g., “org_practice_description”).

---

## F8: Report Generation (Glass Box Reports)

Reports now:

* embed **selected parts of the trace**:

  * e.g., AUR summaries per dimension,
  * evidence lists per key score,
  * methodology explanation derived from the assessment ontology.

We keep:

* Assessment reports,
* Executive summaries,
* Gap analysis,
* Roadmap reports.

But we ensure:

* They can be regenerated from underlying trace if needed,
* They reference stable evidence IDs and control IDs.

---

## F9: Progress Tracking (Trace-Based)

Comparisons between assessments:

* Are computed from stored `SessionTrace`s and scores.
* Trend analysis can:

  * show what changed *and why* (e.g., new evidence, new practices, improved controls).

Timeline panel can:

* switch between **intra-assessment** replay and **inter-assessment** comparison.

---

## F10: DGO Copilot (Constrained LLM)

The Copilot is explicitly:

* **Not allowed** to create scores or capabilities,
* Only allowed to:

  * summarize trace,
  * suggest actions based on existing gaps,
  * draft communication based on deterministic findings,
  * generate policy templates under constraints from governance ontologies.

This guarantees suggestions are grounded in what the system actually knows.

---

## F11: Capability Analysis (Ontology-Driven)

Capabilities and dependencies are defined in:

* `ontology_capabilities_dama.yaml` (or integrated into assessment ontology).

Deterministic skills:

* mark capabilities as acquired/in progress/blocked,
* generate AURs describing the logic (“capability_threshold_eval”).

Living Grid’s capabilities visualization:

* is just a UI projection of that deterministic graph.

---

## F12: Master/Child Assessment Hierarchy

Master assessment:

* is a **composite trace** of:

  * individual panelist traces (children),
  * aggregation AURs.

Living Grid:

* can show either:

  * master view,
  * per-panelist view,
  * or overlays comparing them.

---

# 5. User Stories (Adapted to Glass Box UX)

I’ll adapt a subset, focusing on how the **Living Grid** and **traceability** show up.

### US-GOV-1: Inspect Dimension Score and Reasoning

**As a** Super User
**I want to** click on a dimension score and see exactly how it was calculated
**So that** I can validate the assessment and explain it to others.

**Acceptance Criteria:**

* Clicking a dimension in the radar chart opens the Living Grid focused on that dimension.
* Primary Reasoner shows:

  * score,
  * maturity level,
  * textual rationale.
* Evidence Sidecar lists:

  * documents,
  * survey responses,
  * stakeholder inputs used.
* X-Ray Mode shows the AUR for the score:

  * inputs,
  * rules applied,
  * outputs,
  * evidence IDs.

---

### US-GOV-2: Replay the Assessment Reasoning

**As an** Internal Auditor
**I want to** replay how a particular assessment was formed
**So that** I can trace the governance decision end-to-end.

**Acceptance Criteria:**

* Timeline shows sequence of:

  * conversational steps,
  * scoring steps,
  * stakeholder evidence additions.
* Scrubbing updates:

  * Primary Reasoner,
  * Evidence Sidecar,
  * Control/Capability Sidecar.
* Each point in time corresponds to a subset of the AUR graph (no hidden jumps).

---

### US-GOV-3: Convert Stakeholder Answers into Evidence

**As a** Super User
**I want to** turn a stakeholder’s answer into referenced evidence
**So that** it can be used for scoring and audit.

**Acceptance Criteria:**

* From a Q&A response, click “Convert to Evidence”.
* System creates an Evidence node with:

  * source = stakeholder,
  * content snippet,
  * link to Q&A.
* That evidence becomes available for use in scoring AURs.
* Evidence is visible in Evidence Sidecar and in X-Ray.

---

### US-GOV-4: Explain Executive Summary

**As a** Stakeholder (Executive)
**I want to** see a one-page summary, and optionally understand “why”
**So that** I can make decisions without reading raw details.

**Acceptance Criteria:**

* Executive Summary screen shows:

  * overall maturity,
  * top strengths,
  * top gaps,
  * roadmap highlights.
* “Show Why” button:

  * reveals high-level reasoning graph nodes (grouped AURs),
  * shows which evidence backs each headline conclusion.

---

### US-GOV-5: Validate Document-Based Evidence

**As a** Data Governance Lead
**I want to** confirm that a dimension’s score is grounded in real policies and procedures
**So that** I can sign-off with confidence.

**Acceptance Criteria:**

* Evidence Sidecar shows list of documents used for that dimension.
* Each document entry shows:

  * type (Policy / Procedure / Framework),
  * snippet used,
  * link to full document preview.
* Missing or weak evidence is flagged visually.

---

(You can keep your existing user stories for auth, onboarding, survey completion, etc., with the implicit change that “AI scoring/explanation” is now “Router + Skills + Living Grid”.)

---

# 6. Technical Requirements (Aligned with Trust Architecture)

Key additions to your existing technical stack:

1. **Router Service (Brain)**

   * Stateless service orchestrating skills based on:

     * assessment type,
     * ontologies,
     * user actions.

2. **Skills Service / Runtime (Hands)**

   * Deterministic Python or TypeScript scripts.
   * Script registry under `.skills/` or equivalent.
   * No LLMs inside skills.

3. **Ontology Service**

   * Store and version:

     * DAMA dimensions & questions,
     * scoring rules,
     * capability framework,
     * interaction ontology.
   * Validate ontology integrity at CI and runtime.

4. **Trace Store**

   * Store AUR graphs and Evidence.
   * APIs:

     * `GET /trace/{assessmentId}`
     * `GET /trace/{assessmentId}/replay`

5. **Living Grid Frontend**

   * React / Next.js UI implementing:

     * panel roles,
     * GridActions,
     * ReactionSpec interpreter.

6. **Citation Barrier**

   * Backend middleware that validates:

     * any visible claim → AUR → valid evidence.

You can still use Next.js, Postgres, pgvector, NextAuth, etc., but add these trust-specific services.

---

# 7. Data Model Summary (Augmented)

Extend your existing entities with:

* `SessionTrace`

  * `session_id`, `assessment_id`, `aurs[]`, `edges[]`.
* `AUR` (Atomic Unit of Reasoning)

  * `id`, `step_type`, `input`, `output`, `confidence`, `evidence_ids`, `parent_step_id`, `timestamp`.
* `Evidence`

  * `id`, `kind`, `source_ref`, `snippet`, `hash`, `tenant_id`.
* `OntologyVersion`

  * `id`, `type`, `version`, `content_ref`.

Existing entities like `Assessment`, `Document`, `DgoSuggestion`, `GeneratedReport` remain, but now link into `SessionTrace` for forensic completeness.

---

If you’d like, I can next:

* Draft a **Living Grid UI spec specifically for Data Governance Pulse** (panel layouts, interaction flows, states), or
* Provide **example JSON payloads** for an end-to-end DAMA dimension assessment using this architecture.
