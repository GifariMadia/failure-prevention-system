# TASK_BRIEF — SIM-01 Scenario Simulator (Event Injector & Playback)

> Status: Mandatory
> Role: Simulator / Fullstack Developer
> Authority: Must comply with SYSTEM_CONTRACT.md & TASK_BRIEF_TEMPLATE.md

---

## 1. TASK IDENTITY

**Task ID:** SIM-01
**Task Name:** Scenario Simulator (Event Injector & Playback Engine)
**Owner Role:** Simulator / Fullstack Developer
**Assigned To:** (fill by PM)

---

## 2. SYSTEM CONTEXT (WHY THIS TASK EXISTS)

This task provides a **controlled execution environment** to demonstrate and validate the system end-to-end.

The simulator exists to:

* Inject predefined event sequences into the backend
* Replay realistic project scenarios deterministically
* Demonstrate causal relationships between events and risk

This task is **not a testing framework** and **not a production feature**.

Without this simulator, the system:

* Cannot reliably demonstrate correctness
* Cannot replay failure scenarios
* Becomes demo-dependent and fragile

---

## 3. INPUT CONTRACT

```
Input:
- Source: JSON scenario file (manual upload)
- Type: ScenarioDefinition

ScenarioDefinition:
- scenarioName: string
- description?: string
- events: ScenarioEvent[]

ScenarioEvent:
- timestamp: ISO string
- eventType: string
- projectId: string
- payload?: Record<string, any>
```

Constraints:

* Scenario file MUST be static JSON
* Events MUST comply with EventDTO
* Simulator MUST NOT alter event payloads

---

## 4. OUTPUT CONTRACT

```
Output:
- HTTP requests to backend Event Ingestion API
- Visual playback state (current event index, progress)
```

Guarantees:

* Events are sent in chronological order
* Replay speed is deterministic
* Same scenario always produces same backend state

---

## 5. FUNCTIONAL RESPONSIBILITIES

The implementation MUST:

* Load scenario JSON file
* Validate scenario structure
* Replay events sequentially
* Inject events ONLY via POST /api/events
* Allow basic playback controls (start / pause / reset)

The implementation MUST NOT:

* Write directly to database
* Bypass backend APIs
* Modify scenario data
* Interpret or visualize risk

---

## 6. NON-RESPONSIBILITIES (CRITICAL)

The implementation MUST NOT:

* Render risk dashboards
* Perform assertions or test validations
* Implement backend logic
* Persist simulator state

---

## 7. CONSTRAINTS & GUARDRAILS

* Simulator is strictly event-driven
* No business logic duplication
* Time control must be explicit (no real-time dependency)
* UI clarity over completeness

---

## 8. FILES & LOCATIONS

Allowed:

* apps/simulator/src/pages/ScenarioSimulator.tsx
* apps/simulator/src/engine/playback.engine.ts
* apps/simulator/src/types/scenario.types.ts

Forbidden:

* Backend modules
* Frontend dashboard files
* Database or Prisma access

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
* [ ] Uses EventDTO-compatible payloads
* [ ] Sends events only via API
* [ ] Deterministic playback verified
* [ ] Scenario can be replayed multiple times

---

## 11. REVIEW NOTES (PM ONLY)

(To be filled by PM)

---

## 12. FINAL STATEMENT

> This simulator proves the system is causal, not cosmetic.
> If the demo cannot be replayed, the system is incomplete.
