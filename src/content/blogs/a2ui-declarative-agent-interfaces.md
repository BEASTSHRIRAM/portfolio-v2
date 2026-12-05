---
title: "Inside Google's A2UI: Declarative Agent-Generated Interfaces"
date: "2026-11-26"
readTime: "6 min read"
tag: "Google A2UI"
summary: "How Google's A2UI (Agent-to-User Interface) protocol lets AI agents compose safe, native, interactive surfaces across web and mobile without executing untrusted HTML or JavaScript."
---

# Inside Google's A2UI: Declarative Agent-Generated Interfaces

For years, developers faced an uncomfortable trade-off when letting AI agents generate rich UIs: either hardcode rigid UI widgets for every possible tool output, or let the model generate raw HTML/JS inside an iframe and pray nothing breaks security or design consistency.

**Google's A2UI (Agent-to-User Interface)** protocol proposes a cleaner third path: **agents emit declarative JSON descriptions of UI surfaces from a trusted, client-owned component catalog.**

## Core Design Principles of A2UI

1. **Security-by-Catalog**: The agent never ships executable JavaScript or arbitrary CSS. It can only reference component types registered by the host app (e.g., `Card`, `Text`, `Button`, `DatePicker`, `DataTable`).
2. **Framework-Agnostic Rendering**: The same A2UI payload from a backend agent can render natively in React/Next.js on the web, Flutter on mobile, or Web Components—using each client's own design tokens.
3. **Streaming Incremental Updates**: Agents stream JSONL messages that progressively build and update surfaces (`surfaceUpdate`, `dataModelUpdate`, `beginRendering`) without flickering full re-renders.

## Anatomy of an A2UI Surface

An A2UI response separates **component topology** (a flat adjacency list of components by ID) from **bound data state**:

```json
{
  "surfaceUpdate": {
    "surfaceId": "triage-summary",
    "components": [
      {
        "id": "root-card",
        "component": { "Card": { "child": "header-col" } }
      },
      {
        "id": "header-col",
        "component": {
          "Column": { "children": { "explicitList": ["title", "confirm-btn"] } }
        }
      },
      {
        "id": "title",
        "component": { "Text": { "text": { "path": "/patient/recommendation" } } }
      },
      {
        "id": "confirm-btn",
        "component": {
          "Button": {
            "child": "btn-label",
            "action": { "name": "book_appointment" }
          }
        }
      }
    ]
  }
}
```

Notice two subtle engineering wins here:

- **Flat Adjacency List**: LLMs generate flat ID-referenced arrays far more reliably than deeply nested recursive JSX trees.
- **Bound Data Paths**: Separating `/patient/recommendation` into a `dataModelUpdate` lets the agent stream new values into existing widgets without reconstructing the entire layout.

## Comparing A2UI and AG-UI

Developers often ask whether A2UI replaces AG-UI. In practice, **they are complementary layers**:

- **AG-UI** handles the *transport & lifecycle plumbing* (runs, tool calls, state patches, HITL interrupts).
- **A2UI** defines the *declarative UI payload format* inside those messages when an agent wants to compose dynamic forms, confirmation cards, or multi-step workflows on the fly.

Together, they point toward a future where software interfaces adapt dynamically to user intent while preserving strict type safety, accessibility, and visual craft.
