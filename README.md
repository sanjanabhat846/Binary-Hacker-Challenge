# Binary Hacker Challenge

An educational Computer Organization and Architecture (COA) hacking simulation game built with pure HTML, CSS, and Vanilla JavaScript.

## Project Introduction

**Binary Hacker Challenge** places you in the role of an ethical penetration tester inside a cybersecurity operations terminal. To breach the mainframe's security layers, you solve dynamically generated COA puzzles covering number systems, two's complement arithmetic, 8-bit bitwise ALU operations, and 16-bit machine instruction encoding/decoding.

> **Development Status:** Levels 1, 2, and 3 are fully implemented and playable. Levels 4 (`MEMORY VAULT`) and 5 (`KERNEL OVERRIDE`) are clearly marked as `[LOCKED]` placeholders reserved for future phases.

## Objective

- Teach core COA concepts interactively through a polished cybersecurity terminal dashboard.
- Reinforce binary, hexadecimal, two's complement, bitwise operations, and 16-bit ISA decoding using dynamic question generation, hints, and step-by-step explanations.
- Run completely client-side by opening `index.html` in a browser—zero frameworks, build steps, backend services, or databases.

## Technologies Used

- **HTML5** (`index.html`) — Cybersecurity telemetry top bar, start screen with interactive level-selection roadmap, two-column game dashboard (challenge terminal + live intrusion feed), and mission summary end screen.
- **CSS3** (`style.css`) — Dark neon-green terminal theme, CRT scanline overlay, blinking cursor, animated `ACCESS GRANTED` / `ACCESS DENIED` feedback, visual timer & challenge meters, and responsive laptop/mobile breakpoints.
- **Vanilla JavaScript** (`game.js`, `generators.js`, `instructions.js`) — Game engine, Web Audio API synthesized sound effects (muted by default), live terminal event log, random question generators, 16-bit ISA encoder/decoder, and answer validators.

## Folder Structure

```text
Binary-Hacker-Challenge/
│
├── index.html          # Start, Game, and End screens + cybersecurity dashboard layout
├── style.css           # Hacker terminal theme, animations, and responsive design
├── game.js             # Game engine, HUD, Web Audio SFX, live log, roadmap, and telemetry
├── generators.js       # Level 1 & Level 2 random question generators + level registry
├── instructions.js     # Level 3 16-bit instruction encoder, decoder, and generator
├── README.md           # Project overview and usage instructions
├── PROJECT_REPORT.md   # Formal college COA project report
├── TEST_CASES.md       # Executed test case matrix and verification results
└── VIVA_QUESTIONS.md   # 30 COA & implementation viva questions and answers
```

## Key Features & UI Improvements

- **Cybersecurity Operations Dashboard:** Telemetry top bar with uplink status, boot sequence diagnostics, and a live scrolling **Intrusion Feed** logging every breach, hint decryption, and security alert.
- **Interactive Level-Selection Roadmap:** Shows `PLAYABLE` / `COMPLETED` status for Levels 1–3 and `LOCKED` status for Levels 4–5, allowing players to jump directly to unlocked nodes or run sequentially from Level 1.
- **Enhanced HUD & Visual Feedback:** Displays current level, system node, score, lives (`♥`), 60-second countdown timer bar, challenge progress meter, and animated `ACCESS GRANTED` / `ACCESS DENIED` card transitions.
- **Improved Hint & Explanation Panels:** Encrypted-intel hint reveal (`-20 PTS`) and structured step-by-step COA analysis boxes.
- **Visual Level 3 Cheat Sheet:** Toggleable 16-bit bit-field diagram (`[4b OPCODE | 4b REGISTER | 8b OPERAND]`) alongside the 8-opcode reference table with descriptions.
- **Synthesized Sound Effects (Muted by Default):** Pure Web Audio API feedback tones controlled via `[ AUDIO: MUTED ]` / `[ AUDIO: ON ]` in the top bar.
- **Final Telemetry Summary & Rank Display:** Displays Final Score, Final Rank (`Script Kiddie`, `Hacker`, `Elite Hacker`), Levels Cleared, Solved Nodes, Time Bonus earned, Hints used, and Accuracy percentage.

## How to Run the Project

1. Open the `Binary-Hacker-Challenge` folder.
2. Double-click `index.html` (or right-click `index.html` → **Open with** → Edge / Chrome / Firefox).
3. Click **`[ INITIALIZE BREACH: LEVEL 1 ]`** (or pick an unlocked node on the roadmap) to begin.

## Game Rules

- **5 Security Levels** (Levels 1–3 playable; Levels 4–5 locked placeholders), **5 challenges per level**.
- **Scoring:** `+100` base points per correct answer plus a **Time Bonus** equal to the remaining seconds on the 60-second challenge timer.
- **Lives:** `3` lives per level. Wrong answers or timer expirations cost `1` life. Losing all 3 lives ends the session.
- **Hints:** `1` hint per level. Using a hint deducts `20` points.
- **Level Progression:** Complete all 5 challenges in a level to unlock the next level (lives reset to 3 and hint availability resets).
- **Final Ranks:**
  - `Script Kiddie`
  - `Hacker`
  - `Elite Hacker`

## Levels Overview

### Level 1: GATE KEEPER (`generators.js`)
- Decimal to 8-bit binary
- 8-bit binary to decimal
- Decimal to hexadecimal (`0x` prefix optional)
- 8-bit two's complement of negative integers

### Level 2: LOGIC GATE (`generators.js`)
- 8-bit bitwise operations (`AND`, `OR`, `XOR`, `NOT`, `<<`, `>>`) masked with `& 0xFF`
- Flexible binary validation (with or without leading zeros where unambiguous) and aligned bit-by-bit explanations

### Level 3: OPCODE CRACKER (`instructions.js`)
Custom 16-bit format: `[4-bit opcode | 4-bit register | 8-bit operand]`

| Binary | Mnemonic | Description |
| ------ | -------- | ----------- |
| `0001` | `LOAD`   | Load to Reg |
| `0010` | `STORE`  | Store Reg   |
| `0011` | `ADD`    | Add Operand |
| `0100` | `SUB`    | Subtract    |
| `0101` | `AND`    | Bitwise AND |
| `0110` | `OR`     | Bitwise OR  |
| `0111` | `JMP`    | Jump Addr   |
| `1000` | `HALT`   | Halt CPU    |

Supports decoding 16-bit binary to assembly, encoding assembly to 16-bit binary, and extracting individual opcode/register/operand fields.

### Levels 4 & 5 (Locked Placeholders)
- **Level 4: MEMORY VAULT** — Reserved for memory addressing & cache mapping concepts.
- **Level 5: KERNEL OVERRIDE** — Reserved for CPU pipelining & control unit concepts.

## COA Concepts Covered

- Positional binary and hexadecimal number systems
- Signed integer representation using 8-bit two's complement
- Bitwise ALU operations (`AND`, `OR`, `XOR`, `NOT`, shifts) and 8-bit register masking
- Fixed-width 16-bit instruction format (`opcode | register | operand`)
- Machine code encoding and instruction decoding

## Future Improvements

- Implement **Level 4 (Memory Vault)** covering direct-mapped cache, hit/miss ratios, and addressing modes.
- Implement **Level 5 (Kernel Override)** covering instruction pipelining, data/control hazards, and speedup calculations.
- Add persistent high-score history via browser `localStorage`.
