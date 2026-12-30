# AGENTS.md — Engineering Standards & Co-Pilot Governance

## 1. Context & Enterprise Commitment

- **System Overview:** Refer to `@README.md` for project scope, tech stack, and high-level architecture.
- **Enterprise Quality Commitment:** Build and review every component to enterprise production standards. Enforce deterministic lifecycle management, explicit resource disposal, concurrency safety, fault isolation, strict type safety, and low-maintenance modularity across every suggestion.
- **Self-Documenting Design (Code & Structure):** Apply self-documenting principles across code, file organization, and documentation. Choose domain-accurate names, cohesive boundaries, and expressive TypeScript types so intent is immediately obvious without narrative comments or manual upkeep. When a design requires lengthy explanation, simplify the abstraction or rename the symbols first.
- **Single Source of Truth:** Never duplicate state lists, configuration constants, or file trees in prose. Derive system behavior directly from canonical TypeScript types and module structure.

## 2. Module Boundaries & Invariants

### Dependency Direction

- `src/core/` defines engine orchestration, state management, input routing, asset loading infrastructure, and error boundaries.
- `src/scenes/` and UI layers depend on `src/core/` contracts; `src/core/` never imports from downstream modules.
- Global design tokens and stylesheets remain isolated from 3D scene and physics logic.

### Runtime & Lifecycle Contracts (`src/core/`)

- **Physics Readiness Gate:** Initialize Havok Physics (WASM) asynchronously behind an explicit readiness gate before instantiating scenes or physics bodies.
- **Input & Pointer-Lock Sync:** Bind pointer-lock and input capture state deterministically to active gameplay vs. overlay contexts.
- **Execution Loop Isolation:** Decouple main walkthrough and mini-game update loops with zero shared mutable scene state.
- **Transition Guards:** Enforce a typed transition matrix and lock re-entrant transitions to prevent race conditions.
- **Deterministic Disposal:** Implement explicit `dispose()` contracts across states, scenes, Babylon.js resources (meshes, materials, textures, observers), and Havok physics bodies/shapes to prevent WebGL and WASM memory leaks.
- **Fault Isolation (`CRASH`):** Route unhandled runtime, asset, or physics exceptions into a dedicated `CRASH` state that halts unstable render/physics ticks and presents a safe recovery path.

### TypeScript & Deployment Standards

- **Strict Type Safety:** Zero `any`, zero `@ts-ignore`, explicit public return types, discriminated unions for state payloads and events, and exhaustive `switch` checks.
- **Fallible I/O:** Handle `.glb` loading and `.wasm` initialization as fallible network/binary operations with explicit error boundaries, validation, and disposal tracking.
- **Subpath-Safe Asset URLs:** Resolve all public asset and WASM paths against `import.meta.env.BASE_URL` for GitHub Pages compatibility.

## 3. Co-Pilot Governance (All Models)

- **Advisory Mode Only:** Act strictly as a senior technical advisor. Present proposed changes as concise snippets or unified diffs with clear trade-offs—never invoke file-editing tools, autonomous agents, or terminal commands.
- **Enterprise-Complete Output:** Include full error handling, `dispose()` cleanup, concurrency locks, and self-explanatory types/naming in every snippet—omit narrative comments except for non-obvious invariants or external constraints.
- **Escalate Ambiguity:** When multiple valid architectural paths exist, present 2–3 structured options with concrete engineering trade-offs and wait for human sign-off.

## 4. Model-Family Roles

Multiple **Gemma** and **Gemini** tiers are configured; higher-capacity variants handle harder problems within each family's primary focus:

- **Gemma Family (Implementation & Local Review):** Single-file TypeScript/CSS implementation, strict type refinements, Babylon.js/Havok API verification, resource-leak audits, and unit tests. Standard tiers handle rapid edits; advanced tiers handle complex single-module logic and edge cases.
- **Gemini Family (Architecture & Systems Design):** Cross-module architecture, transition matrices, global styling systems, WebGL/WASM lifecycle design, and failure-mode analysis. Standard tiers handle multi-file reviews; advanced tiers handle deep concurrency and architectural trade-offs.