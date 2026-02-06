# SYSTEM ARCHITECTURE

> Document Type: Architecture Narrative (C4-aligned)
> Scope: Failure Prevention System
> Audience: Academic reviewers, engineers, and product stakeholders

---

## 1. ARCHITECTURE OVERVIEW

The Failure Prevention System is designed as an **event-driven, risk-oriented analytical system** for project-based SMEs.

The system does **not** manage projects directly. Instead, it **observes project execution**, captures significant events, and evaluates **early signals of potential project failure**.

### Core Architectural Goal

> Transform raw execution events into **explainable risk insights** that support timely human decision-making.

---

## 2. ARCHITECTURAL STYLE

### 2.1 Event-Driven Architecture (EDA)

The system follows an **Event-Driven Architecture** pattern:

* Events are immutable and append-only
* All downstream computation derives from events
* Risk can be recomputed or replayed deterministically

This design ensures:

* Auditability
* Traceability
* Deterministic behavior

---

### 2.2 Layered Processing Pipeline

The backend processing pipeline is strictly layered:

```
Event Ingestion
   ↓
Event Normalization
   ↓
Rule Evaluation
   ↓
Risk Aggregation
   ↓
Risk Snapshot Output
```

Each layer has a **single responsibility** and is independently testable.

---

## 3. SYSTEM CONTEXT (C4 — LEVEL 1)

### Actors

* **Project Lead / Owner**: Consumes risk insights to make decisions
* **External Tools / Simulator**: Produce execution events

### External Dependencies

* No dependency on external PM tools (integration is optional future work)

The system acts as a **companion analytical layer**, not a replacement system.

---

## 4. CONTAINER VIEW (C4 — LEVEL 2)

### 4.1 Backend API (NestJS)

Responsibilities:

* Accept and validate events
* Evaluate risk using rule-based logic
* Produce risk snapshots

Key characteristics:

* Stateless computation
* Deterministic behavior
* Explainable outputs

---

### 4.2 Frontend Dashboard (React)

Responsibilities:

* Display current project risk
* Explain contributing factors
* Provide human-readable insights

Characteristics:

* Read-only
* No business logic
* Snapshot-based rendering

---

### 4.3 Scenario Simulator (React)

Responsibilities:

* Inject event sequences
* Replay scenarios deterministically
* Demonstrate cause–effect relationships

This container exists for **validation and demonstration**, not production use.

---

## 5. COMPONENT VIEW (C4 — LEVEL 3)

### 5.1 Event Module

* Event Controller
* Event Service
* Event Repository

Purpose:

* Enforce event immutability
* Serve as the single system input

---

### 5.2 Rule Engine Module

* Rule Interface
* Rule Engine
* Rule Definitions (config-driven)

Purpose:

* Translate normalized events into risk contributions
* Remain stateless and deterministic

---

### 5.3 Risk Module

* Risk Aggregator
* Risk Snapshot Builder

Purpose:

* Compose granular contributions into human-meaningful risk states

---

## 6. DATA FLOW & TRACEABILITY

Every risk snapshot can be traced back through:

```
Risk Snapshot
   ← Aggregated Contributions
      ← Rule Evaluations
         ← Normalized Events
            ← Raw Events
```

This guarantees:

* Explainability
* Debuggability
* Academic defensibility

---

## 7. DATA MANAGEMENT STRATEGY

### 7.1 Event Storage

* Append-only event table
* No update or delete operations
* Full audit history

### 7.2 Derived Data

* Risk snapshots are derived artifacts
* Can be regenerated from events
* Not considered authoritative truth

---

## 8. TECHNOLOGY STACK JUSTIFICATION

### Backend

* **NestJS + TypeScript**: Structured, testable, DI-based architecture
* **Prisma + PostgreSQL**: Strong schema enforcement, relational clarity

### Frontend & Simulator

* **React + TypeScript**: Clear type contracts, predictable rendering

The stack prioritizes **clarity and correctness** over novelty.

---

## 9. DESIGN DECISIONS & TRADE-OFFS

### Why Rule-Based Instead of AI?

* SME data is sparse and noisy
* Deterministic logic is explainable
* Rule-based models are easier to audit

### Why Read-Only Frontend?

* Prevents logic duplication
* Preserves system integrity
* Simplifies verification

---

## 10. SYSTEM LIMITATIONS

The current system intentionally does NOT:

* Predict exact failure dates
* Automatically take corrective actions
* Evaluate individual performance

These are documented as **future considerations**, not MVP goals.

---

## 11. EXTENSION ROADMAP (NON-BINDING)

Possible future enhancements:

* Asynchronous event processing
* Integration with PM tools
* Rule tuning via historical analysis

These extensions do not alter the core architecture.

---

## 12. FINAL STATEMENT

This architecture is designed to be:

* Explainable
* Deterministic
* Replayable
* Academically defensible
* Practically valuable

Any implementation must preserve these properties.
