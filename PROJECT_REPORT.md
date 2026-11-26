# Project Report: Binary Hacker Challenge

## 1. Abstract

**Binary Hacker Challenge** is an interactive, browser-based educational simulation game designed to help undergraduate Computer Organization and Architecture (COA) students master low-level computing concepts through problem-solving. Built entirely with standard **HTML5**, **CSS3**, and **Vanilla JavaScript**—without external frameworks, backend servers, or databases—the application places the learner inside a cybersecurity terminal where each virtual security firewall is breached by solving dynamically generated COA puzzles. The current completed scope covers **Phases 1, 2, and 3**: **Level 1 (Gate Keeper)** for number systems and two's complement arithmetic, **Level 2 (Logic Gate)** for 8-bit bitwise ALU operations, and **Level 3 (Opcode Cracker)** for 16-bit machine instruction encoding, decoding, and field extraction. Levels 4 (`Memory Vault`) and 5 (`Kernel Override`) remain locked placeholders for future development.

---

## 2. Introduction

Understanding how a processor represents numbers, manipulates individual bits inside an Arithmetic Logic Unit (ALU), and decodes binary machine instructions is foundational to Computer Organization and Architecture. Many beginners struggle with these concepts because textbook exercises feel abstract and detached from real computing systems.

**Binary Hacker Challenge** bridges that gap by framing COA exercises as an ethical hacking simulation. Instead of static multiple-choice quizzes, the system dynamically generates random 8-bit and 16-bit problems, enforces a 60-second timer per challenge, awards time-bonus points, limits lives and hints per level, and reveals step-by-step COA derivations immediately after each solved node.

---

## 3. Problem Statement

Traditional COA learning tools either rely on static worksheets—where students memorize fixed answers—or require server installations and complex toolchains to run locally. Beginners need a zero-setup, engaging, and self-checking practice environment that:
1. Generates fresh, non-hardcoded COA problems every session.
2. Validates flexible answer formats (such as binary strings with or without leading zeros, optional `0x` hex prefixes, and assembly spacing).
3. Explains *why* an answer is correct with step-by-step bit-level breakdowns.
4. Runs offline by simply opening `index.html` in any modern desktop or mobile browser.

---

## 4. Objectives

- Build an intuitive, responsive, cybersecurity-themed terminal interface using only HTML, CSS, and Vanilla JavaScript.
- Implement a reliable game engine supporting levels, lives (`3` per level), scoring (`+100` base + time bonus), hints (`1` per level, `-20` points), countdown timer (`60s`), progression, and restart.
- Implement dynamic random question generators for **Level 1 (Gate Keeper)** and **Level 2 (Logic Gate)** with `& 0xFF` 8-bit masking.
- Implement a custom 16-bit machine instruction encoder/decoder and three challenge modes for **Level 3 (Opcode Cracker)** (`[4-bit opcode | 4-bit register | 8-bit operand]`), complete with a toggleable cheat sheet.
- Clearly represent **Level 4** and **Level 5** as locked placeholders within the current Phase 1–3 release.

---

## 5. Technologies Used

| Layer | Technology | Purpose |
| ----- | ---------- | ------- |
| Structure | **HTML5** (`index.html`) | Semantic Start, Game, and End screens, HUD, cheat sheet, and live intrusion log |
| Presentation | **CSS3** (`style.css`) | Dark terminal styling, neon accents, CRT scanlines, animations, responsive grids |
| Logic & Audio | **Vanilla JavaScript (ES6)** (`game.js`, `generators.js`, `instructions.js`) | Game state engine, Web Audio API SFX (muted by default), dynamic generators, ISA codec |
| Runtime | **Modern Web Browser** (`file://`) | Zero-dependency execution via classic `<script>` tags on Windows, macOS, or Linux |

---

## 6. System Architecture

The application follows a modular, client-side three-script architecture loaded sequentially by `index.html` (`instructions.js` → `generators.js` → `game.js`):

```text
+-------------------------------------------------------------------+
|                           index.html                              |
|  Start Screen (Roadmap) | Game Screen (HUD + Feed) | End Screen   |
+---------------------------------+---------------------------------+
                                  |
                                  v
+-------------------------------------------------------------------+
|                             game.js                               |
|  State Machine, 60s Timer, Score/Lives/Hints, Web Audio, DOM UI   |
+-----------------+---------------------------------+---------------+
                  |                                 |
                  v                                 v
+-----------------------------------+   +---------------------------+
|           generators.js           |   |      instructions.js      |
|  Level Metadata (Levels 1-5)      |-->|  Level 3 ISA (16-bit)     |
|  Level 1: Number Systems          |   |  encode() & decode()      |
|  Level 2: 8-bit Bitwise (& 0xFF)  |   |  3 Question Generators    |
+-----------------------------------+   +---------------------------+
```

- **`instructions.js` (`window.Instructions`)**: Self-contained 16-bit ISA module containing the 8-entry opcode table (`0001`–`1000`), `encode(opcode, reg, operand)`, `decode(binary16)`, `CHEAT_SHEET`, and Level 3 question builders.
- **`generators.js` (`window.Generators`)**: Holds the 5-level registry (`Levels 1–3` playable, `Levels 4–5` `locked: true`), Level 1 and Level 2 dynamic generators, built-in `runConsoleTests()`, and routes `getQuestionsForLevel(3)` to `Instructions.generateQuestions()`.
- **`game.js` (`window.Game`)**: Coordinates screen transitions, timer intervals, form submission, `Enter`-key handling, hint decryption, live terminal logging, synthesized audio cues (muted by default), and end-screen rank/telemetry reporting.

---

## 7. Explanation of Levels 1, 2, and 3

### Level 1: GATE KEEPER (`generators.js`)
Generates 5 randomized challenges covering all four foundational number-system tasks:
1. **Decimal to 8-bit Binary**: Converts random integers (`5–250`) to 8-bit binary (`to8BitBinary`), accepting answers with or without leading zeros when unambiguous.
2. **Binary to Decimal**: Converts 8-bit binary values to unsigned decimal integers (`0–255`).
3. **Decimal to Hexadecimal**: Converts decimal integers (`16–255`) to 2-digit uppercase hexadecimal (`0x` prefix optional).
4. **8-Bit Two's Complement**: Converts negative integers (`-1` to `-127`) into 8-bit two's complement representation (`invert bits + 1`).

### Level 2: LOGIC GATE (`generators.js`)
Generates 5 randomized challenges selected from 6 bitwise ALU operations, all strictly masked to 8 bits using `& 0xFF`:
- **Binary Operators:** `AND` (`&`), `OR` (`|`), `XOR` (`^`) on two random 8-bit values.
- **Unary Operator:** `NOT` (`(~a) & 0xFF`).
- **Shift Operators:** Left shift (`<< 1..3`) and unsigned right shift (`>>> 1..3`).
Every challenge provides an aligned bit-by-bit explanation inside the step-by-step COA analysis panel.

### Level 3: OPCODE CRACKER (`instructions.js`)
Implements a fixed-width 16-bit machine instruction format:
`[4-bit opcode | 4-bit register | 8-bit operand]`
using the exact opcode table (`0001 LOAD`, `0010 STORE`, `0011 ADD`, `0100 SUB`, `0101 AND`, `0110 OR`, `0111 JMP`, `1000 HALT`).
Generates 5 randomized challenges across all three required formats:
1. **Binary to Assembly**: e.g., `0001 0010 00001111` → `LOAD R2, 15`.
2. **Assembly to 16-bit Binary**: e.g., `LOAD R2, 15` → `0001 0010 00001111` (spaces optional).
3. **Individual Field Extraction**: Identify only the opcode mnemonic, register number (`R2` or `2`), or decimal operand value.
Includes a toggleable **Instruction Format Cheat Sheet** with a bit-segment diagram and opcode descriptions.

---

## 8. COA Concepts Demonstrated

- Positional binary (base-2) and hexadecimal (base-16) representations.
- Signed integer representation using 8-bit two's complement arithmetic.
- Bitwise ALU logic gates (`AND`, `OR`, `XOR`, `NOT`) and logical bit shifting (`<<`, `>>`).
- Fixed-width 8-bit register masking (`& 0xFF`).
- Instruction Set Architecture (ISA) fixed-length 16-bit encoding (`opcode | register | operand`).
- Instruction fetch/decode field slicing and mnemonic-to-binary translation.

---

## 9. Implementation Details

- **No-Server `file://` Compatibility**: Uses IIFE modules attached to `window` (`Instructions`, `Generators`, `Game`) rather than ES `import/export`, avoiding browser CORS blocks when opening `index.html` directly on Windows.
- **Consistent Scoring & Ranks**: Each solved challenge awards `100 + timeLeft` points; each level allows `3` lives and `1` hint (`-20` points). Final ranks (`Script Kiddie`, `Hacker`, `Elite Hacker`) are computed from levels cleared and total score.
- **Web Audio Synthesis**: `playTone()` synthesizes subtle feedback tones via `AudioContext` only when the user unmutes `[ AUDIO: MUTED ]`.

---

## 10. Testing Results

Automated verification was executed in Node.js (syntax checking with `node -c` and a 16-case VM DOM/logic test script `complete_qa_test.js`):
- **Syntax checks (`instructions.js`, `generators.js`, `game.js`)**: `0` errors.
- **Complete QA suite (`TC-01` through `TC-16`)**: **16 / 16 passed**, covering Level 1 conversions & two's complement, Level 2 bitwise ops & `& 0xFF` masking, Level 3 `encode`/`decode` & all 3 question types, 5 questions/level, 3 lives/level, score + time bonus, hint `-20` deduction, 60s timer expiration & 3-timeout lockdown, invalid input rejection, progression `1 → 2 → 3`, locked Levels 4–5, and restart reset.
- *Limitation note:* Automated live Chrome DevTools execution could not run in this environment because Chrome remote debugging (`DevToolsActivePort`) was not enabled; UI layout and Web Audio output should be visually confirmed by double-clicking `index.html` in Edge or Chrome on Windows.

---

## 11. Conclusion

**Binary Hacker Challenge** successfully delivers Phases 1, 2, and 3 as a polished, zero-dependency educational COA game. By combining randomized question generation, flexible input validation, step-by-step bit explanations, and an authentic cybersecurity dashboard, it serves as both an effective study aid and a clean demonstration of front-end engineering fundamentals.

---

## 12. Future Enhancements

- **Level 4: MEMORY VAULT** — Cache mapping (direct-mapped, set-associative), hit/miss rate calculations, and memory addressing modes.
- **Level 5: KERNEL OVERRIDE** — Instruction cycle stages, CPU pipelining throughput, and pipeline hazard detection.
- **Local High-Score Persistence** — Store best scores and ranks locally using browser `localStorage`.
