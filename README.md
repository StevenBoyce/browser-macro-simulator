 # MOBA Macro Simulator MVP

## Cursor Architecture Instructions

Follow the principles of DRY and consider global standardizations for styles and other functionality so that this project remains readable and maintainable.

## Overview

This project is a turn-based, browser-based simulation of macro-level MOBA strategy. It focuses on decision-making around drafting, wave management, ganking, and objective control—abstracting away most micro gameplay mechanics. You take the role of a coach/strategist, issuing macro-level commands to your AI-controlled team based on team comp, wave state, and the game state.

The MVP aims to simulate the feel of coaching a team through macro strategy while keeping gameplay lightweight and fun.

## Mission

Simulate MOBA-style macro decisions and strategies, with light esports org/player management systems. This MVP focuses only on the macro gameplay portion. Recruitment, training, seasons, and abilities will be implemented later.

---

## Tech Stack

- **Framework:** Next.js with React
- **Language:** TypeScript
- **State Management:** Redux (RTK)
- **Persistence:** LocalStorage (no backend/database)
- **IDE:** Cursor

---

## Game Loop (MVP)

1. **Team Selection:**
   - Choose from pre-constructed teams with clear identities (e.g., teamfight, splitpush, scaling).

2. **Draft Phase:**
   - Ban and pick champions strategically.
   - Players receive bonuses for comfort picks and synergy.

3. **Pre-Game Strategy:**
   - Set aggression sliders and macro preferences:
     - Objective Priority
     - Lane Aggression
     - Main Character Focus

4. **Turn-Based Simulation:**
   - Each turn represents a phase in a MOBA.
   - Players act based on assigned strategy, lane state, and RNG-driven performance rolls.

5. **Wave State & Objectives:**
   - Champions push/freeze waves or farm depending on coach strategy and lane results.
   - Objectives spawn periodically; decisions around contesting vs. conceding affect tempo and snowballing.

6. **Victory:**
   - Game ends when one base is destroyed.

---

## Core Mechanics & Simplifications

### Champion Attributes
- Health, Damage, Resistances
- Crowd Control, Mobility, Skillshot Difficulty
- Archetypes: Engage, Disengage, Poke, etc.
- Composition Tags: Splitpusher, Duelist, etc.

### Player Attributes
- Champion Mastery
- Role and Archetype Proficiency
- Aggression, Last Hitting, Positioning, etc.
- Traits (e.g., Clutch, Split Pusher, Teamfighter)

### Simulation Structure
- Each turn has **2 rounds**
- Actions per sub-round:
  - "Attack Move"
  - Movement / Positioning update
  - Farming
  - Champions have two abilities. They each have one use per turn. These abilities could be cc, damage, healing, shielding, etc.
  - Champion abilities can be point-and-click, or skillshots

### Wave State Effects
- Freezes, Pushes, Crashes = different macro bonuses
- Pushed wave → better objective tempo
- Frozen wave → safer farming, easier gank setup

---

## UI Goals

- Visualize:
  - Lane states (e.g., push/freeze) via icons or animations
  - Player instructions and results per turn
  - Objective spawns and rotations

- User Decisions:
  - Adjust strategy per lane/player each turn
  - Respond to world events/objectives
  - Choose macro plays (e.g., dive, invade, rotate)

---

## Not in MVP

- Items
- Cooldowns
- Abilities (outside of base stats/passives)
- Seasons, scouting, recruiting
- Backend infrastructure or networking
- Teamfight hex grid ui

---

## Design Philosophy

> “Keep it simple, stupid.”

- Focus on macro decisions and visible outcomes.
- Accept abstraction: represent ganks, dives, waves, and objectives in ways that are intuitive and meaningful, not mathematically exhaustive.
- Leave space for future polish, but don’t over-engineer early on.

---

## Development Priorities

- [ ] Champion + Player system setup
- [ ] Draft phase UI and logic
- [ ] Lane simulation logic (lane state, farming, trading, ganking)
- [ ] Objective and tower damage logic
- [ ] Match summary/feedback
- [ ] Visual cues for macro state (e.g., wave arrows, lane indicators)

---

## Future Considerations (Post-MVP)

- Abilities and cooldowns
- Items and builds
- Player recruiting/training
- Seasons and performance tracking
- Networked multiplayer or shared drafts
- Backend for persistence

---

## License

This project is currently private and under active development by the original creator. Licensing TBD.



