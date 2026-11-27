# Agent Hive Studio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace Agent Studio's simulated 2D office with an embedded, interactive Agent Hive WebGL scene driven by the existing missions.

**Architecture:** A mission-state module maps the portfolio's seven agents to Agent Hive's status model. A focused React wrapper owns the WebGL component/API and fallback behavior, while `AgentOfficeApp` remains responsible for mission controls, timing and accessible selection. The existing window registry and desktop composition remain unchanged.

**Tech Stack:** React 19, TypeScript, Vite, Three.js, Agent Hive, Vitest, Testing Library

**Spec:** `docs/superpowers/specs/2026-11-27-agent-hive-studio-design.md`

## Global Constraints

- Local-only: do not deploy or publish.
- Pin Agent Hive to the reviewed `v0.1.4` release or reviewed commit `7e397596d6a3658e6410f75cdd4e6d4230e7534c`.
- Preserve the initial desktop window composition and all non-Agent-Studio apps.
- Display seven named agents and keep mission, pause, restart and agent-selection controls accessible in the DOM.
- Cap rendering at 30 FPS, dispose WebGL on unmount and provide a usable non-WebGL fallback.
- Remove the generated 2D background and Pixel Office sprite assets once they are no longer referenced.

## Review Focus

- WebGL unavailable: show the accessible fallback without throwing during tests or browser startup.
- StrictMode remount: dispose the previous Agent Hive instance and create only one live context.
- Rapid mission changes: agent statuses reflect the latest phase without stale timers.
- Window resize/minimize/reopen: canvas refits its container and remains interactive.
- Reduced motion or hidden tab: avoid forced choreography and preserve pause behavior.

---

### Task 1: Mission-to-Agent-Hive state model

**Files:**
- Modify: `src/apps/agent-office/agentOfficeSimulation.ts`
- Modify: `src/apps/agent-office/agentOfficeSimulation.test.ts`

**Interfaces:**
- Produces: `buildHiveAgents(activeIds, activities): HiveAgentSnapshot[]`
- Produces: `AGENT_HIVE_LAYOUT` and the seven stable agent definitions.

- [ ] **Step 1: Write failing tests** for seven stable ids, room/model mapping, active → `running`, inactive → `idle`, review → `awaiting_approval`, and latest-phase replacement.
- [ ] **Step 2: Run** `npm test -- --run src/apps/agent-office/agentOfficeSimulation.test.ts` and confirm the new assertions fail.
- [ ] **Step 3: Implement** the typed Agent Hive snapshots and custom three-area layout with no UI dependencies.
- [ ] **Step 4: Re-run the targeted test** and confirm it passes.
- [ ] **Step 5: Commit** the state-model change.

### Task 2: WebGL scene wrapper and accessible fallback

**Files:**
- Create: `src/apps/agent-office/AgentHiveScene.tsx`
- Create: `src/apps/agent-office/AgentHiveScene.test.tsx`
- Modify: `package.json`
- Modify: `package-lock.json`

**Interfaces:**
- Consumes: `HiveAgentSnapshot[]`, `AGENT_HIVE_LAYOUT`.
- Produces: `<AgentHiveScene agents selectedAgentId paused onSelect onReady />`.

- [ ] **Step 1: Write failing component tests** for unavailable WebGL fallback, seven accessible agent controls, selection callbacks and StrictMode cleanup contract.
- [ ] **Step 2: Run the targeted component test** and confirm failure before the wrapper exists.
- [ ] **Step 3: Install** pinned `three` and Agent Hive dependencies, then implement lazy browser initialization, Spanish labels, fixed dusk lighting, shadows, adaptive high quality, 30 FPS and disposal.
- [ ] **Step 4: Run targeted tests and build**; confirm fallback tests pass without requiring WebGL in Happy DOM.
- [ ] **Step 5: Commit** the scene wrapper and dependency changes.

### Task 3: Replace Agent Studio presentation

**Files:**
- Modify: `src/apps/agent-office/AgentOfficeApp.tsx`
- Modify: `src/app.css`
- Modify: `src/shell/desktop/desktop-shell.test.tsx`
- Modify: `THIRD_PARTY_NOTICES.md`
- Delete: `src/assets/agent-office/studio-background.png`
- Delete: `src/assets/agent-office/agent-0.png` through `agent-5.png`

**Interfaces:**
- Consumes: `buildHiveAgents`, `AgentHiveScene`.
- Produces: the final interactive Agent Studio window.

- [ ] **Step 1: Update the desktop integration test** to assert 3D scene/fallback semantics, mission switching, selection, pause and restart.
- [ ] **Step 2: Run the desktop test** and confirm it fails against the 2D implementation.
- [ ] **Step 3: Replace the scene markup and CSS** with the compact glass HUD, full-window WebGL stage and one selected-agent card; map each phase to Agent Hive statuses and camera focus.
- [ ] **Step 4: Remove unreferenced raster assets** after resolving and verifying the exact project-local paths; replace Pixel Office notices with Agent Hive and Three.js MIT notices.
- [ ] **Step 5: Run** targeted tests, `npm test`, `npm run build` and `git diff --check`.
- [ ] **Step 6: Visually verify** desktop window, movement, camera, selection, mission changes, resize and reopen at `http://localhost:5173/#/app/agent-office`.
- [ ] **Step 7: Commit** the complete 3D Agent Studio integration.
