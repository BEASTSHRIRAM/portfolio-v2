---
title: "Strict Schema Propagation in Multi-Agent Systems"
date: "2026-10-29"
readTime: "4 min read"
tag: "Systems & OSS"
summary: "Engineering lessons from contributing strict-mode tool schema propagation to AgentScope Java—and why silent schema drift breaks production LLM tool calling."
---

# Strict Schema Propagation in Multi-Agent Systems

When an LLM calls a backend tool in production, the reliability of your entire pipeline depends on one thing: **does the JSON schema sent to the model match the exact contract your Java or Python runtime expects?**

During my open-source contribution to **AgentScope Java (PR #1274)**, I dug into a subtle failure mode that bites almost every growing agent orchestration framework: **partial strict-mode configuration propagation.**

## The Silent Contract Drift Problem

Modern LLM APIs support `strict: true` tool definitions—forcing constrained decoding so the model cannot omit required fields or hallucinate extra keys. However, tools in a mature framework aren't registered in just one way. They enter through multiple paths:

- **Annotation-based tools** (`@Tool` methods discovered via reflection)
- **Schema-based tools** (programmatic JSON schema builders)
- **Wrapper implementations** (`AgentTool` and `SchemaOnlyTool` proxies)

If `strict` is honored in the annotation scanner but dropped inside a wrapper like `SchemaOnlyTool`, the model receives a non-strict schema—and production calls quietly start failing validation downstream.

## Designing Backward-Compatible Propagation

Fixing schema propagation cleanly across an existing framework requires three invariants:

1. **Preserve Accessors at the Interface Boundary**: Adding a backward-compatible strict-mode accessor on `AgentTool` ensures existing user implementations compile without breaking changes.
2. **Zero-Loss Wrapper Delegation**: Wrappers like `SchemaOnlyTool` must forward both metadata and schema constraints verbatim rather than reconstructing partial copies.
3. **Regression Tests Across Every Registration Path**: Testing annotation, programmatic schema, and wrapped tool registration side-by-side guarantees future refactors can't reintroduce drift.

```java
// Every registration path must preserve the exact strict contract
ToolSchema schema = tool.getToolSchema();
assertTrue(schema.isStrict(), "Wrapper must preserve strict-mode contract");
```

## Why This Matters Beyond Java

Whether you're orchestrating tools in Java with AgentScope, Python with LangGraph, or TypeScript with MCP servers, **treat tool schemas like public API contracts**—validate them end-to-end and test every wrapper layer.
