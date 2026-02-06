# TASK_BRIEF_TEMPLATE

> Status: Mandatory
> Scope: All contributors, all tasks, human or AI-generated
> Authority: Must comply with SYSTEM_CONTRACT.md

---

## 0. PURPOSE

This document defines **how tasks are written, assigned, and evaluated**.

The goal is:

* Zero ambiguity
* Zero interpretation drift
* Predictable integration

A task that does not follow this template **must not be started**.

---

## 1. TASK IDENTITY

**Task ID:** (e.g. BE-01, FE-03, UX-02)

**Task Name:**

> Short, precise, non-marketing title

**Owner Role:**

> Backend / Frontend / UI-UX / Simulator / Documentation

**Assigned To:**

> Name or GitHub handle

---

## 2. SYSTEM CONTEXT (WHY THIS TASK EXISTS)

Describe **why this task exists in the system**, not what to build.

Answer:

* Which part of the system narrative does this support?
* Which domain concept does this touch? (Event, Risk, Rule, Snapshot)

Example:

> This task supports the Event Ingestion layer by ensuring all system inputs are recorded as immutable events.

---

## 3. INPUT CONTRACT

Define **exactly what this task receives**.

Possible inputs:

* API request
* DTO from shared-types
* JSON config
* User interaction

Format:

```
Input:
- Source:
- Type:
- Required fields:
```

Constraints:

* Must use shared-types
* No implicit input allowed

---

## 4. OUTPUT CONTRACT

Define **exactly what this task produces**.

Possible outputs:

* API response
* Database record
* UI rendering
* Documentation artifact

Format:

```
Output:
- Destination:
- Type:
- Guarantees:
```

Guarantees must include:

* Determinism
* Traceability
* Replayability (if applicable)

---

## 5. FUNCTIONAL RESPONSIBILITIES

List **what this task MUST do**.

Example:

* Validate incoming event payload
* Persist event immutably
* Trigger downstream risk evaluation

Rules:

* Use bullet points
* Each responsibility must be verifiable

---

## 6. NON-RESPONSIBILITIES (CRITICAL)

List **what this task MUST NOT do**.

Example:

* Must NOT calculate risk score
* Must NOT modify existing events
* Must NOT infer business meaning beyond its layer

This section is mandatory.

---

## 7. CONSTRAINTS & GUARDRAILS

Explicit constraints that override convenience.

Examples:

* No business logic in controllers
* No hardcoded configuration
* No frontend state mutation

Violating a constraint invalidates the task.

---

## 8. FILES & LOCATIONS

Specify **exact file paths** this task may touch.

Format:

```
Allowed:
- path/to/file.ts

Forbidden:
- any other file
```

If a new file is required, it must be declared here.

---

## 9. AI USAGE DECLARATION

If AI is used, the contributor must declare:

* Tool used:
* Prompt summary:
* Human modifications applied:

AI output without declaration is considered invalid.

---

## 10. ACCEPTANCE CHECKLIST (GATE)

The task is **DONE** only if all items are checked:

* [ ] Complies with SYSTEM_CONTRACT.md
* [ ] Uses shared-types
* [ ] Matches input contract
* [ ] Matches output contract
* [ ] No hidden state introduced
* [ ] Replayable / explainable if applicable

---

## 11. REVIEW NOTES (PM ONLY)

(To be filled by Project Manager)

* Integration impact:
* Risks introduced:
* Decision notes:

---

## 12. FINAL STATEMENT

> If a task feels slow to start, it is working as intended.
> Speed without alignment is failure at scale.
