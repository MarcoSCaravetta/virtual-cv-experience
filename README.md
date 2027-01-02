# Virtual CV Experience

An interactive first-person 3D museum walkthrough and mini-game showcase built with **TypeScript**, **Babylon.js**, and **Havok Physics (WASM)**. Engineered for deterministic state transitions, explicit WebGL/WASM resource disposal, and automated deployment.

## Tech Stack

- **Rendering Engine:** Babylon.js
- **Physics Engine:** Havok Physics (WASM)
- **Language:** TypeScript (strict mode)
- **Build & Bundler:** Vite
- **3D Asset Pipeline:** Blender (GLB geometry and static collision meshes)
- **CI/CD:** GitHub Actions
- **Hosting:** GitHub Pages

## Architecture

### Application Shell

- Orchestrates the Babylon.js `Engine` lifecycle, global input and pointer-lock routing, asynchronous Havok WASM initialization, and active `Scene` execution.
- Enforces initialization readiness gates prior to physics instantiation and clean teardown on window unload or fatal error.

### Finite State Machine & State Stack

- **Navigation Model:** Deterministic Finite State Machine (FSM) layered with a breadcrumb State Stack (`pushState` overlays modal contexts while preserving underlying state; `popState` via `Esc` or Back restores the prior context).
- **Core States:** 
  `BOOT`, `START_MENU`, `LOADING_WORLD`, `SETTINGS`, `CREDITS`, `IN_GAME_MAIN`, `IN_GAME_PAUSE`, `RESUME_VIEWER`, `INSPECT_OBJECT`, `MINIGAME_MENU`, `MINIGAME_MAIN`, `MINIGAME_PAUSE`, `CRASH` *(subject to refinement as subsystems evolve)*.
- **Reliability & Memory Guarantees:**
  - **Transition Guards:** Enforces a typed state transition matrix and blocks concurrent re-entrant transitions.
  - **Deterministic Disposal:** Enforces `dispose()` cleanup contracts across Babylon.js meshes, materials, textures, observers, and Havok rigid bodies to prevent WebGL and WASM memory leaks.
  - **`CRASH` Circuit Breaker:** Routes unhandled runtime or physics faults into a dedicated `CRASH` recovery state without freezing the browser tab.

## License

Dual-licensed to separate open-source software architecture from personal identity and bespoke media assets:

- **Source Code:** [GNU General Public License v3.0 (GPL-3.0)](./LICENSE-CODE)
- **Media & Assets:** [Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 International (CC BY-NC-ND 4.0)](./LICENSE-ASSETS) — covers all 3D models, textures, images, and personal data (resume text, headshots).