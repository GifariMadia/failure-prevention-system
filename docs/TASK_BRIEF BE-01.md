# TASK_BRIEF — BE-01 Event Ingestion API

> Status: Mandatory
> Role: Backend Developer
> Authority: Must comply with SYSTEM_CONTRACT.md & TASK_BRIEF_TEMPLATE.md

---

## 1. TASK IDENTITY

**Task ID:** BE-01
**Task Name:** Event Ingestion API (Immutable Event Recording)
**Owner Role:** Backend Developer
**Assigned To:** (fill by PM)

---

## 2. SYSTEM CONTEXT (WHY THIS TASK EXISTS)

This task implements the **single entry point of the entire system**.

The Failure Prevention System derives **all risk signals exclusively from events**. Therefore, this task ensures that every observable project change is captured as an **immutable, traceable event**.

This task supports:

* Event-driven system law
* Risk engine correctness
* Replay & simulation capability

If this task is wrong, **the entire system is invalid**.

---

## 3. INPUT CONTRACT

```
Input:
- Source: HTTP API (external systems, frontend, simulator)
- Endpoint: POST /api/events
- Type: EventDTO (from packages/shared-types)
- Required fields:
  - eventType: string
  - projectId: string
  - occurredAt: ISO timestamp
```

Constraints:

* Input MUST match shared-types exactly
* No implicit default values allowed
* Validation failure MUST reject the request

---

## 4. OUTPUT CONTRACT

```
Output:
- Destination: Database (Event table)
- Type: Persisted immutable record
- API Response:
  - status: ACCEPTED
  - eventId: string
```

Guarantees:

* Event is stored exactly once (idempotent-safe)
* Event cannot be updated or deleted
* Event is immediately available for risk evaluation

---

## 5. FUNCTIONAL RESPONSIBILITIES

The implementation MUST:

* Validate incoming payload against EventDTO
* Enrich event with system metadata (id, recordedAt)
* Persist event as append-only record
* Trigger downstream risk evaluation pipeline

Each responsibility must be verifiable via test or log.

---

## 6. NON-RESPONSIBILITIES (CRITICAL)

The implementation MUST NOT:

* Calculate or modify risk score
* Interpret business meaning of the event
* Modify existing events
* Apply rule logic

Any violation invalidates this task.

---

## 7. CONSTRAINTS & GUARDRAILS

* No business logic in controller layer
* No hardcoded rule configuration
* No direct DB access outside repository layer
* No silent failure (errors must be explicit)

---

## 8. FILES & LOCATIONS

Allowed:

* apps/backend/src/modules/event/event.controller.ts
* apps/backend/src/modules/event/event.service.ts
* apps/backend/src/modules/event/event.repository.ts

Forbidden:

* Any risk or rule module files
* Any frontend or simulator files

---

## 9. AI USAGE DECLARATION

If AI is used, the contributor MUST declare:

* Tool used:
* Prompt summary:
* Manual changes applied:

Undeclared AI usage invalidates the task.

---

## 10. ACCEPTANCE CHECKLIST (GATE)

* [ ] Complies with SYSTEM_CONTRACT.md
* [ ] Uses EventDTO from shared-types
* [ ] Events are immutable
* [ ] No risk logic present
* [ ] Event can be replayed via simulator

---

## 11. REVIEW NOTES (PM ONLY)

(To be filled by PM)

---

## 12. FINAL STATEMENT

> This task defines the integrity of the entire system.
> Simplicity here is correctness, not lack of ambition.
