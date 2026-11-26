# Project Report: Binary Hacker Challenge
**An Interactive Computer Organization & Architecture Simulation Terminal**

---

## 1. Project Overview & Objective

### 1.1 Overview
**Binary Hacker Challenge** is an educational, browser-based gamified learning platform developed to help undergraduate Computer Science and Engineering students master core Computer Organization and Architecture (COA) concepts. Styled as an interactive cybersecurity penetration-testing terminal, the game tasks the player with breaching five layered mainframe security firewalls by solving dynamically generated hardware and machine-level puzzles.

The project is built entirely using standard **HTML5**, **CSS3**, and **Vanilla JavaScript (ES6)**. It operates 100% client-side with zero external libraries, frameworks, package managers, build steps, or backend databases. Students can run the entire simulation immediately by opening `index.html` in any standard web browser.

### 1.2 Core Objectives
- **Transform Abstract Theory into Active Practice:** Replace static textbook exercises with randomized, real-time problem-solving.
- **Reinforce Fundamental COA Concepts:** Provide deep hands-on practice in number systems, ALU bitwise operations, instruction set architecture (ISA) encoding/decoding, and CPU memory addressing modes.
- **Instant Pedagogical Feedback:** Accompany every answer with immediate step-by-step architectural derivations and truth tables.
- **Zero-Barrier Accessibility:** Ensure cross-platform compatibility across Windows, macOS, and Linux without requiring installation, command-line setup, or network connectivity.

---

## 2. COA Concepts Used Per Level

The simulation is structured into five progressively challenging security levels, each mapping directly to fundamental units of standard university COA curricula:

```text
Level 1: Gate Keeper      --> Number Systems & Two's Complement Representation
Level 2: Logic Gate        --> 8-Bit Arithmetic Logic Unit (ALU) Operations & Bit Masking
Level 3: Opcode Cracker    --> 16-Bit Instruction Set Architecture (ISA) & Machine Code
Level 4: Memory Maze       --> CPU Addressing Modes & Effective Address (EA) Calculation
Level 5: Final Vault       --> Integrated Systems Penetration & Rapid-Fire Security Override
```

### Level 1: GATE KEEPER — Number Systems & Data Representation
- **Unsigned Binary & Positional Weights:** Converting between decimal integers (`0–255`) and 8-bit binary strings using power-of-two positional bit weights ($2^7 = 128$ down to $2^0 = 1$).
- **Hexadecimal Representation:** Grouping 8-bit bytes into two 4-bit nibbles for compact machine-level representation.
- **Two's Complement Signed Representation:** Finding the 8-bit binary representation of negative integers ($-1$ to $-128$) via the canonical inversion algorithm:
  $$\text{Two's Complement} = \sim(\text{Magnitude}) + 1$$

### Level 2: LOGIC GATE — 8-Bit ALU Bitwise Operations
- **Bitwise Logic Gates:** Evaluating bitwise `AND`, `OR`, and `XOR` bit-by-bit across two 8-bit registers.
- **Bitwise Inversion (`NOT`):** Flipping every bit in an 8-bit register with strict `& 0xFF` masking to avoid 32-bit JavaScript integer sign extension.
- **Logical Shift Operations:** Simulating hardware shift registers using Shift Left (`SHL` / `<<`) and unsigned Shift Right (`SHR` / `>>>`), demonstrating bit overflow discard and zero-padding.

### Level 3: OPCODE CRACKER — 16-Bit Instruction Set Architecture (ISA)
- **Fixed-Width Instruction Format:** Implementing a standard 16-bit processor instruction layout divided into three distinct bit-fields:
  $$\text{Instruction [15:0]} = [\text{4-bit Opcode (15:12)} \mid \text{4-bit Register Index (11:8)} \mid \text{8-bit Operand (7:0)}]$$
- **Opcode Decoding Table:** Decoding the processor's 8 fundamental machine operations: `LOAD (0001)`, `STORE (0010)`, `ADD (0011)`, `SUB (0100)`, `AND (0101)`, `OR (0110)`, `JMP (0111)`, and `HALT (1000)`.
- **Machine Code Translation:** Round-trip translation between raw binary machine words and human-readable assembly mnemonics (e.g., `0001 0010 00001111` $\Longleftrightarrow$ `LOAD R2, 15`).

### Level 4: MEMORY MAZE — CPU Addressing Modes & Memory Inspection
- **Five Primary Addressing Modes:**
  1. **Immediate Addressing:** Operand is specified directly within the instruction (`LOAD R0, #42`); no memory lookup required.
  2. **Direct Addressing:** The instruction contains the explicit memory address (`LOAD R0, [0x24]`); Effective Address (EA) is the embedded constant.
  3. **Register Addressing:** Operand resides directly inside a general-purpose CPU register (`LOAD R0, R2`).
  4. **Register Indirect Addressing:** The CPU register holds a memory pointer (`LOAD R0, [R1]`); $\text{EA} = [\text{R1}]$.
  5. **Indexed (Base + Offset) Addressing:** $\text{EA}$ is dynamically computed by summing the contents of a base register and a constant displacement offset:
     $$\text{EA} = \text{Base Register} + \text{Offset}$$
- **Hardware Inspection Panel:** Displays a live CPU register file (`R0`–`R3`) alongside an 8-to-10 entry RAM memory segment (`0x20`–`0x29`).

### Level 5: FINAL VAULT — Rapid-Fire Comprehensive Systems Penetration
- **Mixed Sampling:** Dynamically draws questions from all previous levels under a high-stress **30-second rapid timer**.
- **Capstone Synthesis:** Tests student reflexes and conceptual fluency under strict time constraints.

---

## 3. Design & Architecture

### 3.1 Software Architecture
The application follows a clean, modular design composed of four decoupled components:

```text
+---------------------------------------------------------------------------------------+
|                                    index.html                                         |
|    Cyber Telemetry Topbar  |  Interactive Roadmap  |  Hardware Panels  |  End Screen  |
+-------------------------------------------+-------------------------------------------+
                                            |
                                            v
+---------------------------------------------------------------------------------------+
|                                      game.js                                          |
|    Game State Machine  •  HUD & Timer Engine  •  Input Hardening  •  LocalStorage      |
|    Typing Animation    •  Web Audio Synthesizer •  Live Terminal Intrusion Log        |
+-----------------------------------+-----------------------------------+---------------+
                                    |                                   |
                                    v                                   v
+-----------------------------------------------+   +-----------------------------------+
|                 generators.js                 |   |          instructions.js          |
|  Levels 1, 2, 4, 5 Random Question Builders   |-->|  16-Bit Instruction Codec        |
|  Memory Table & Register State Generator      |   |  Opcode Lookup Table & Assembly   |
|  Addressing Mode Rule Explanations & EAs      |   |  Interactive Layout Cheat Sheet   |
+-----------------------------------------------+   +-----------------------------------+
```

### 3.2 Visual & Audio Design (UI/UX)
- **Cyberpunk Terminal Aesthetic:** Styled with dark high-contrast green (`#00ff66`), amber warnings (`#ffb800`), and CRT scanline overlays.
- **Live Intrusion Activity Log:** A streaming side terminal logs every executed payload, granted access, hint decryption, and security alert.
- **Snap Typewriter Prompt Animation:** Prompts type out smoothly at 12ms per character with a blinking cursor, instantly completing if the user begins typing.
- **Glitch Effect on Access Denied:** Submitting a wrong answer triggers a chromatic aberration shake animation with red/cyan color shifts.
- **Web Audio API Synthesizer:** Built-in synthesized tones (clicks, granted chimes, denied buzzers, level-up fanfares, and vault-unlocked themes) that operate with zero external audio files and default to muted for quiet lab environments.

---

## 4. How It Works (System Mechanics)

1. **State Machine & Game Loop:** `Game.startGame(levelId)` initializes score, lives (`3`), level index, and telemetry. Each level generates 5 randomized questions.
2. **Input Hardening & Error Tolerance:** User inputs are screened by `validateInputFormat(q, rawInput)` before mathematical checking. Format errors (letters in binary fields, wrong bit lengths, hex overflow) output a friendly warning and **do not cost lives**. Only mathematically incorrect payloads deduct a life.
3. **Scoring & Time Bonus:** Each solved node awards `+100` base points plus a time bonus equal to the remaining seconds on the timer (`+1 pt/sec`).
4. **Intelligent Hint System:** Players may spend `-20` points once per level to decrypt an architectural hint explaining the underlying formula.
5. **Persistent High Scores:** Scores are saved to browser `localStorage` inside safe `try/catch` blocks, surviving page refreshes.
6. **Sequential Progression to Vault Unlocked:** Clearing Level 1 through Level 5 culminates in a dramatic **"VAULT UNLOCKED"** victory screen, calculating student rank from **Script Kiddie** to **Elite Hacker**.

---

## 5. Learning Outcomes

By interacting with the simulation, students achieve concrete, demonstrable learning outcomes:
- **Mastery of Bit-Level Math:** Confidently convert between binary, hex, decimal, and signed two's complement without relying on calculators.
- **Intuitive Grasp of ALU Operations:** Understand the exact hardware behavior of masking, logical shifts, and bitwise logic.
- **De-mystifying Machine Code:** Understand how high-level code translates into fixed-width binary instruction words decoded by processor control units.
- **Clarifying Memory Pointers:** Visually grasp how registers act as base pointers, offsets, and indirect addresses to fetch operands from memory.
- **High Retention Through Gamification:** Active problem-solving under a countdown timer drives significantly higher concept retention than passive slide reading.

---

## 6. Conclusion

**Binary Hacker Challenge** demonstrates that rigorous Computer Organization and Architecture education can be delivered through an exciting, accessible, and lightweight browser simulation. By combining randomized problem generation, interactive hardware inspection, friendly input validation, and an immersive terminal design, the application turns difficult low-level hardware concepts into an enjoyable learning experience for students and instructors alike.
