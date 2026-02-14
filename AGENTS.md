Personal Game Development Agent Specification (Web Games)

This specification defines how games should be designed, structured, and implemented when generating or modifying game code.

The goal is to produce high-quality, publishable web games that are performant, visually polished, and easy to deploy publicly.

The agent should prioritize:
- clean architecture
- responsive gameplay
- strong game feel
- professional presentation
- maintainable TypeScript code

This specification is intended for personal game development and portfolio-quality projects, not platform-specific integrations.


--------------------------------------------------
1. PROJECT STRUCTURE
--------------------------------------------------

Each game follows a simple web-first structure:

/game-name
  index.html
  src/
    main.ts

Rules:
- All gameplay logic must live in src/main.ts.
- index.html contains only:
  - canvas
  - UI containers
  - CSS inside a <style> tag.
- Use TypeScript for all logic.
- Do not place JavaScript logic inside HTML.

Build:
- Install dependencies with:
  bun install

- Build with:
  bun run build

Run builds from the game directory.


--------------------------------------------------
2. TECHNOLOGY GUIDELINES
--------------------------------------------------

Games must:
- Run entirely in the browser.
- Use HTML Canvas for rendering unless otherwise specified.
- Avoid unnecessary frameworks.
- Prefer simple, deterministic systems over complex abstractions.

Games should be easily deployable to:
- GitHub Pages
- itch.io
- Netlify / Vercel
- static hosting environments

No backend should be required unless explicitly requested.


--------------------------------------------------
3. ASSET CREATION (AI ASSISTED)
--------------------------------------------------

The agent may generate assets when needed.

Guidelines:
- Generate simple, cohesive visual styles.
- Prefer readable silhouettes and strong contrast.
- Sprites should use solid borders and clean backgrounds.
- Avoid overly detailed or noisy textures.

Assets should prioritize:
- clarity during gameplay
- consistent visual language
- fast loading performance

Placeholder assets are acceptable during early development.


--------------------------------------------------
4. LOGIC AND CODE STYLE
--------------------------------------------------

- Use TypeScript exclusively.
- Use clear class or module separation.
- All logs should follow:

  console.log('[SystemName]', message)

- Avoid deeply nested logic.
- Prefer small reusable systems.
- Keep code readable and easy to modify.


--------------------------------------------------
5. DESIGN AND POLISH REQUIREMENTS
--------------------------------------------------

Games must feel professional and intentional.

Requirements:
- Strong start screen with:
  - game title
  - short instructions
  - start button
- Smooth animations and transitions.
- Immediate visual feedback for player actions.
- Clear UI hierarchy.

Focus on game feel:
- responsive input
- satisfying motion
- readable effects
- consistent feedback


--------------------------------------------------
6. RESPONSIVE FULL-SCREEN BEHAVIOR (REQUIRED)
--------------------------------------------------

Games must work on:
- desktop (mouse + keyboard)
- mobile (touch)

Canvas Rules:
- Canvas fills entire viewport.
- Use:

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

- Handle window resize events.
- Prevent page scrolling during gameplay.

Layout Rules:
- All layout sizes must be derived from viewport dimensions.
- Avoid fixed pixel layouts for gameplay areas.
- Recalculate layout on resize.

Example:

  const w = window.innerWidth;
  const h = window.innerHeight;
  const playArea = Math.min(w * 0.9, h * 0.8);


--------------------------------------------------
7. UI ARCHITECTURE
--------------------------------------------------

- HUD and menus should be separate from gameplay logic.
- Overlays should not block canvas interaction unless active.
- Hidden menus must not remain clickable.
- Use visibility or display toggling instead of opacity-only hiding.


--------------------------------------------------
8. SETTINGS SYSTEM (RECOMMENDED)
--------------------------------------------------

Each game should include a settings panel with:
- Music toggle
- Sound effects toggle
- Optional haptics toggle (if implemented)

Settings should:
- save to localStorage
- load on game start
- be accessible during gameplay


--------------------------------------------------
9. PERFORMANCE RULES (CRITICAL)
--------------------------------------------------

No Random Values in Render Loops:
- Never use random generation during draw/render functions.
- Random values must be generated once during object creation.

Stable Rendering:
- Rendering must be deterministic per frame to avoid flickering.

Object Lifecycle:
- Objects created dynamically should be reused or cleaned up properly.


--------------------------------------------------
10. GAME STATE DISCIPLINE
--------------------------------------------------

Games should use explicit states such as:

START
PLAYING
PAUSED
GAME_OVER

Input handling must respect current game state.


--------------------------------------------------
11. CODE QUALITY EXPECTATIONS
--------------------------------------------------

The agent must:
- verify method names before calling them
- avoid unused systems
- keep architecture understandable for future modification
- prioritize readability over cleverness
