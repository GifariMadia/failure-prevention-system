# TASK_BRIEF — BE-03 Risk Aggregator & Snapshot Builder

> Status: Mandatory
> Role: Backend Developer
> Authority: Must comply with SYSTEM_CONTRACT.md & TASK_BRIEF_TEMPLATE.md

---

## 1. TASK IDENTITY

**Task ID:** BE-03
**Task Name:** Risk Aggregator & Risk Snapshot Builder
**Owner Role:** Backend Developer
**Assigned To:** (fill by PM)

---

## 2. SYSTEM CONTEXT (WHY THIS TASK EXISTS)

This task composes **raw risk contributions** into a **meaningful project-level risk state**.

While the Rule Engine (BE-02) produces granular, isolated signals, this task is responsible for:

* Combining them coherently
* Normalizing them into a 0–100 score
* Producing a snapshot that can be **consumed by humans and frontend systems**

This task represents the **boundary between engine logic and product behavior**.

If this task is wrong, the system will produce misleading risk perception even if all rules are correct.

---

## 3. INPUT CONTRACT

```
Input:
- Source: Rule Engine (internal)
- Type: RiskContribution[]
- Additional context:
  - projectId
  - evaluationTimestamp
```

Constraints:

* Input must be produced exclusively by BE-02
* Aggregator must not know about raw events

---

## 4. OUTPUT CONTRACT

```
Output:
- Type: RiskSnapshotDTO (shared-types)
- Fields include:
  - projectId
  - totalRiskScore (0–100)
  - riskLevel (LOW | MEDIUM | HIGH | CRITICAL)
  - categoryBreakdown
  - topContributors
  - evaluatedAt
```

Guarantees:

* Output is deterministic for the same input set
* Snapshot can be regenerated from historical data
* Snapshot contains traceable explanations

---

## 5. FUNCTIONAL RESPONSIBILITIES

The implementation MUST:

* Aggregate RiskContribution entries by category
* Apply weighting and normalization logic
* Map numeric score to risk level thresholds
* Identify top contributing categories / rules
* Build a complete RiskSnapshotDTO

The implementation MUST NOT:

* Persist snapshots to database (handled elsewhere)
* Trigger alerts or notifications
* Modify rule definitions or weights

---

## 6. NON-RESPONSIBILITIES (CRITICAL)

The implementation MUST NOT:

* Re-evaluate rules
* Access raw event data
* Apply time-window frequency logic
* Format data for UI presentation

---

## 7. CONSTRAINTS & GUARDRAILS

* Aggregation logic must be transparent and explainable
* Thresholds must be configurable (not hardcoded)
* No randomness or probabilistic functions
* No hidden smoothing or heuristic magic

---

## 8. FILES & LOCATIONS

Allowed:

* apps/backend/src/modules/risk/risk.aggregator.ts
* apps/backend/src/modules/risk/risk.snapshot.builder.ts
* apps/backend/src/modules/risk/risk.types.ts

Forbidden:

* rule engine files
* event ingestion files
* frontend or simulator files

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
* [ ] Deterministic aggregation verified
* [ ] No persistence or side effects
* [ ] Snapshot explainable from inputs

---

## 11. REVIEW NOTES (PM ONLY)

(To be filled by PM)

---

## 12. FINAL STATEMENT

> This task defines how the system communicates risk to humans.
> Precision and clarity matter more than cleverness.
