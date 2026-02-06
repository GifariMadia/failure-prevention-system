# TASK_BRIEF — FE-01 Risk Dashboard (Read-Only)

> Status: Mandatory
> Role: Frontend Developer
> Authority: Must comply with SYSTEM_CONTRACT.md & TASK_BRIEF_TEMPLATE.md

---

## 1. TASK IDENTITY

**Task ID:** FE-01
**Task Name:** Risk Dashboard (Read-Only Snapshot Viewer)
**Owner Role:** Frontend Developer
**Assigned To:** (fill by PM)

---

## 2. SYSTEM CONTEXT (WHY THIS TASK EXISTS)

This task delivers the **primary user-facing surface** of the system.

The dashboard exists to:

* Communicate current project risk clearly
* Explain *why* the risk exists
* Support decision-making within seconds

The frontend is **not a decision engine**. It is a **transparent window** into backend-calculated risk.

If this task violates read-only principles, the system loses architectural integrity.

---

## 3. INPUT CONTRACT

```
Input:
- Source: Backend API
- Endpoint: GET /api/projects/{projectId}/risk
- Type: RiskSnapshotDTO (from shared-types)
```

Constraints:

* Frontend MUST treat API data as authoritative
* No derived risk calculation allowed
* No fallback or guessed values

---

## 4. OUTPUT CONTRACT

```
Output:
- UI Rendering of RiskSnapshotDTO
- Elements:
  - Total risk score (0–100)
  - Risk level (LOW | MEDIUM | HIGH | CRITICAL)
  - Top contributing factors
  - Last evaluation timestamp
```

Guarantees:

* UI reflects backend state exactly
* No mutation of backend data
* Consistent rendering for same snapshot

---

## 5. FUNCTIONAL RESPONSIBILITIES

The implementation MUST:

* Fetch risk snapshot via API
* Display risk score and risk level prominently
* Display explanation / contributors list
* Handle loading and error states gracefully

The implementation MUST NOT:

* Calculate or infer risk
* Modify risk state
* Cache risk in local storage
* Implement alert logic

---

## 6. NON-RESPONSIBILITIES (CRITICAL)

The implementation MUST NOT:

* Apply business rules
* Transform risk scores
* Reorder contributors based on UI logic
* Access any endpoint other than risk snapshot

---

## 7. CONSTRAINTS & GUARDRAILS

* All data types must come from shared-types
* State management must be minimal (React Query recommended)
* UI must prioritize clarity over aesthetics
* No dark patterns or misleading visual emphasis

---

## 8. FILES & LOCATIONS

Allowed:

* apps/frontend/src/pages/RiskDashboard.tsx
* apps/frontend/src/components/RiskScoreCard.tsx
* apps/frontend/src/components/RiskExplanationList.tsx
* apps/frontend/src/api/risk.ts

Forbidden:

* Backend files
* Simulator files
* Any state mutation utilities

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
* [ ] Uses RiskSnapshotDTO from shared-types
* [ ] No derived risk logic present
* [ ] Read-only behavior verified
* [ ] Error and loading states handled

---

## 11. REVIEW NOTES (PM ONLY)

(To be filled by PM)

---

## 12. FINAL STATEMENT

> The dashboard must be boring, honest, and fast.
> If it feels smart, something is wrong.
