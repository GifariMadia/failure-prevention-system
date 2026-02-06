# TASK_BRIEF — BE-02 Rule Engine Skeleton

> Status: Mandatory
> Role: Backend Developer
> Authority: Must comply with SYSTEM_CONTRACT.md & TASK_BRIEF_TEMPLATE.md

---

## 1. TASK IDENTITY

**Task ID:** BE-02
**Task Name:** Rule Engine Skeleton (Deterministic Evaluation Core)
**Owner Role:** Backend Developer
**Assigned To:** (fill by PM)

---

## 2. SYSTEM CONTEXT (WHY THIS TASK EXISTS)

This task establishes the **structural backbone** of the Risk Engine.

The Rule Engine is responsible for **evaluating how events contribute to risk**, but **not aggregating or presenting risk**.

This task deliberately implements:

* Interfaces
* Boundaries
* Execution flow

It deliberately does **NOT** implement final business rules.

If this skeleton is wrong, all future rule logic will be tightly coupled and unmaintainable.

---

## 3. INPUT CONTRACT

```
Input:
- Source: EventModule (internal)
- Type: NormalizedEvent (derived from EventDTO)
- Required fields:
  - eventType
  - category
  - occurredAt
  - context (criticalPath, projectId)
```

Constraints:

* Input must be normalized BEFORE reaching the rule engine
* Rule engine must not depend on HTTP or database details

---

## 4. OUTPUT CONTRACT

```
Output:
- Type: RiskContribution[]
- Each RiskContribution includes:
  - ruleId
  - category
  - weight
  - severity
```

Guarantees:

* Deterministic output for identical input
* No side effects
* No persistence

---

## 5. FUNCTIONAL RESPONSIBILITIES

The implementation MUST:

* Define a Rule interface / contract
* Define a RuleEvaluator service
* Accept normalized events
* Evaluate matching rules
* Return risk contributions without aggregation

The implementation MUST NOT:

* Calculate total risk score
* Store state
* Trigger alerts

---

## 6. NON-RESPONSIBILITIES (CRITICAL)

The implementation MUST NOT:

* Load rules from database (config file only)
* Modify events
* Perform frequency aggregation
* Make assumptions about frontend or UI

---

## 7. CONSTRAINTS & GUARDRAILS

* Rule definitions must be configuration-driven
* Rule evaluation must be stateless
* No hardcoded weights inside code logic
* Rule matching must be explainable

---

## 8. FILES & LOCATIONS

Allowed:

* apps/backend/src/modules/rule/rule.interface.ts
* apps/backend/src/modules/rule/rule.engine.ts
* apps/backend/src/modules/rule/rule.types.ts

Forbidden:

* risk module files
* event ingestion files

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
* [ ] Stateless evaluation
* [ ] Uses shared-types where applicable
* [ ] Deterministic behavior verified
* [ ] No aggregation or persistence

---

## 11. REVIEW NOTES (PM ONLY)

(To be filled by PM)

---

## 12. FINAL STATEMENT

> This task defines the long-term flexibility of the system.
> Do not rush correctness here.
