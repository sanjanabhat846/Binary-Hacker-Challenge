# Binary Hacker Challenge

An educational Computer Organization and Architecture (COA) hacking simulation game built with pure HTML5, CSS3, and Vanilla JavaScript.

---

## 1. Project Description

**Binary Hacker Challenge** casts players as ethical penetration testers tasked with infiltrating an experimental mainframe protected by five layered Computer Organization & Architecture firewalls. Each security layer presents dynamically generated architectural puzzles ranging from low-level binary number representation and ALU logic gates to 16-bit instruction decoding, memory addressing modes, and a high-speed Final Vault override.

The application is completely self-contained, lightweight, and runs directly in any modern browser without external frameworks, build tools, package managers, local servers, or backend databases.

---

## 2. COA Concepts Mapped to Security Levels

| Level | Security Node | Core COA Concepts Covered | Question Mechanics |
| :---: | :--- | :--- | :--- |
| **1** | **GATE KEEPER** | **Number Systems & Representations**<br>&bull; Decimal to 8-bit unsigned binary conversion<br>&bull; 8-bit binary to decimal decoding<br>&bull; Decimal to hexadecimal conversion (`0x` optional)<br>&bull; Signed negative numbers via 8-bit two's complement | Dynamic integer & byte generation; bit-weight positional explanations; step-by-step two's complement arithmetic (`negate + 1`). |
| **2** | **LOGIC GATE** | **Arithmetic Logic Unit (ALU) Bitwise Logic**<br>&bull; 8-bit bitwise `AND`, `OR`, `XOR`<br>&bull; 8-bit bitwise `NOT` with `& 0xFF` masking<br>&bull; Logical Shift Left (`SHL` / `<<`) and Shift Right (`SHR` / `>>`) with overflow truncation | Aligned bit-by-bit truth table breakdowns; strict 8-bit masking preventing 32-bit JavaScript bitwise overflow. |
| **3** | **OPCODE CRACKER** | **Instruction Set Architecture (ISA) & Machine Code**<br>&bull; Custom 16-bit instruction format: `[4b OPCODE \| 4b REG \| 8b OPERAND]`<br>&bull; 8 fundamental opcodes: `LOAD`, `STORE`, `ADD`, `SUB`, `AND`, `OR`, `JMP`, `HALT`<br>&bull; Binary machine code decoding to assembly<br>&bull; Assembly mnemonic encoding to binary<br>&bull; Bit-field isolation (Opcode, Register index `R0`–`R15`, Operand `0`–`255`) | Real-time interactive 16-bit Cheat Sheet; flexible assembly whitespace and register prefix parser (`LOAD R2, 15` or `LOAD 2 15`). |
| **4** | **MEMORY MAZE** | **CPU Addressing Modes & Effective Address (EA)**<br>&bull; **Immediate Addressing:** `LOAD R0, #val` (Embedded operand constant, no memory access)<br>&bull; **Direct Addressing:** `LOAD R0, [0x24]` (Explicit memory pointer)<br>&bull; **Register Addressing:** `LOAD R0, R2` (Operand located in CPU register)<br>&bull; **Register Indirect:** `LOAD R0, [R1]` (Register holds memory address pointer)<br>&bull; **Indexed (Base + Offset):** `LOAD R0, [R1 + 3]` (`EA = Base_Register + Offset`) | Live UI **Hardware Inspection Panel** rendering CPU Register File (`R0`–`R3`) and RAM Memory Segment (`0x20`–`0x29`); queries either Effective Address or Fetched Value. |
| **5** | **FINAL VAULT** | **Comprehensive System Penetration & Rapid Override**<br>&bull; High-speed mixed challenge sampling across Levels 1 to 4<br>&bull; Rapid 30-second countdown timer per challenge<br>&bull; Security vault override and final telemetry reporting | Rapid-fire timer stress testing; big **"VAULT UNLOCKED"** terminal screen with glowing banner and full rank calculation. |

---

## 3. How to Run the Project

1. **Locate the Project Folder:**
   ```bash
   cd /path/to/Binary-Hacker-Challenge
   ```
2. **Launch in Browser:**
   - **Option A (Direct File Launch):** Double-click `index.html` or right-click `index.html` &rarr; **Open with** &rarr; Chrome / Edge / Firefox / Safari.
   - **Option B (Local Web Server):**
     ```bash
     python3 -m http.server 8000
     # Open http://localhost:8000 in your browser
     ```
3. **Initialize Breach:**
   - Click **`[ INITIALIZE BREACH: LEVEL 1 ]`** on the start screen to begin sequentially, or select any unlocked level card on the roadmap.

---

## 4. Engagement Rules & Mechanics

- **Structure:** 5 sequential security levels with 5 challenges per level (25 challenges total).
- **Intrusion Timer:**
  - Standard **60 seconds** per challenge for Levels 1–4.
  - Rapid **30 seconds** countdown per challenge in Level 5 (Final Vault).
- **Scoring:**
  - `+100` base points per breached challenge.
  - **Time Bonus:** `+1` point for every second remaining on the challenge timer upon successful execution.
- **Lives & Security Lockdowns:**
  - `3` lives per level. Lives reset to `3` upon advancing to the next security level.
  - Submitting an incorrect calculated payload or letting the timer expire costs `1` life and triggers a red glitch screen alert.
  - Depleting all 3 lives initiates an immediate system security lockdown.
- **Intel Hints:**
  - `1` hint available per level.
  - Decrypting a hint costs `-20` points and reveals the exact architectural rule or addressing mode formula.
- **Input Hardening & Syntax Error Tolerance:**
  - Non-fatal format errors (empty submissions, letters in binary fields, invalid bit lengths, or malformed assembly) display a friendly warning and **do NOT deduct lives**.
- **High Score Tracking:**
  - High score is saved to browser `localStorage` inside safe `try/catch` wrappers and prominently displayed on the Start Screen, HUD Bar, and End Screen.
- **Final Rank Tiers:**
  - **Elite Hacker:** `≥ 2000 pts` and all 5 levels cleared (*Principal COA Systems Architect // Root Access Granted*)
  - **Hacker:** `≥ 1200 pts` or 4 levels cleared (*Certified Binary Intrusion Specialist // High Clearance*)
  - **Cyber Infiltrator:** `≥ 600 pts` or 2 levels cleared (*Junior Penetration Tester // Standard Clearance*)
  - **Script Kiddie:** `< 600 pts` (*Trainee Penetration Tester // Basic Clearance*)

---

## 5. User Interface & Visual Showcase

```
+---------------------------------------------------------------------------------------+
| ROOT@COA-TERM:~#  CYBER-LAB // SEC_SIM v2.0            [ AUDIO: MUTED ] UPLINK ACTIVE |
+---------------------------------------------------------------------------------------+
|  [1. GATE KEEPER]  [2. LOGIC GATE]  [3. OPCODE CRACKER]  [4. MEMORY MAZE]  [5. VAULT] |
+---------------------------------------------------------------------------------------+
| LEVEL: 4 / 5  |  SYSTEM NODE: MEMORY MAZE  |  SCORE: 1420  |  HI: 2500  |  LIVES: ♥ ♥ ♥|
+---------------------------------------------------------------------------------------+
| [ CHALLENGE CARD ]                                    | [ LIVE INTRUSION FEED ]       |
| CHALLENGE 3 OF 5   [INDEXED ADDRESSING]               | [12:04] Connected to Level 4  |
| Compute the Effective Address (EA):                   | [12:05] ACCESS GRANTED (+145) |
|   LOAD R0, [R1 + 3]                                   | [12:06] Memory inspected.     |
|                                                       |                               |
| [ CPU REGISTERS ]       [ RAM MEMORY SEGMENT ]        |                               |
| R0: 10 (0x0A)           ADDR   DEC   HEX              |                               |
| R1: 34 (0x22)           0x20   45    0x2D             |                               |
| R2: 38 (0x26)           0x22   92    0x5C             |                               |
| R3: 2  (0x02)           0x25   55    0x37  <-- TARGET |                               |
|                                                       |                               |
| root@hack:~# 0x25                        [EXECUTE]    |                               |
+---------------------------------------------------------------------------------------+
```

### UI Screenshot Placeholders

| Section | Description | Placeholder |
| :--- | :--- | :--- |
| **Start Screen & Roadmap** | CRT scanline hero banner with boot telemetry and 5 interactive roadmap nodes | `![Start Screen](screenshots/01_start_screen.png)` |
| **Opcode Cracker (Level 3)** | 16-bit instruction decoding stage with collapsible bit-diagram cheat sheet | `![Opcode Cracker](screenshots/02_opcode_cracker.png)` |
| **Memory Maze (Level 4)** | Live CPU Register File (`R0`–`R3`) and RAM Memory Segment table | `![Memory Maze](screenshots/03_memory_maze.png)` |
| **Access Denied Glitch** | Red chromatic aberration and horizontal jitter animation on wrong answer | `![Access Denied Glitch](screenshots/04_access_denied_glitch.png)` |
| **Vault Unlocked Screen** | Glowing green vault unlocked victory screen with final telemetry metrics | `![Vault Unlocked](screenshots/05_vault_unlocked.png)` |

---

## 6. Comprehensive Test Checklist

Below is the verified test checklist table validating input handling, calculation accuracy, error tolerance, and level progression:

| Test ID | Category | Input / Action | Expected Output | Status |
| :---: | :--- | :--- | :--- | :---: |
| **TC-01** | Input Hardening | Empty input `""` or whitespace `" "` | Friendly warning: `"Empty payload. Please enter a valid answer"`; 0 lives lost. | **PASS** |
| **TC-02** | Input Hardening | Letters in binary field (`"10A01"`, `"abc"`) | Friendly warning: `"Payload contains invalid characters. Binary inputs must consist strictly of 0s and 1s"`; 0 lives lost. | **PASS** |
| **TC-03** | Input Hardening | Non-binary digits in binary field (`"102"`, `"0b105"`) | Friendly warning: rejected by binary character check; 0 lives lost. | **PASS** |
| **TC-04** | Input Hardening | Binary overflow (9 bits `"101010101"`) | Friendly warning: `"Bit length overflow (9 bits)"`; 0 lives lost. | **PASS** |
| **TC-05** | Input Hardening | Invalid hex character in `dec_to_hex` (`"0xZZ"`) | Friendly warning: `"Invalid characters in hex field"`; 0 lives lost. | **PASS** |
| **TC-06** | Input Hardening | Letters in decimal field (`"forty-two"`) | Friendly warning: `"Invalid format. Expected a decimal integer"`; 0 lives lost. | **PASS** |
| **TC-07** | Input Hardening | Malformed assembly (`"LOAD 2"`, `"1234"`) | Friendly warning: `"Invalid assembly format. Use standard syntax: OPCODE REG, OPERAND"`; 0 lives lost. | **PASS** |
| **TC-08** | Scoring & Penalties | Valid format, wrong answer (`"00000000"` for `42`) | Evaluated as incorrect: `[X] ACCESS DENIED`, 1 life lost (`3 → 2`), glitch animation triggers. | **PASS** |
| **TC-09** | Level 1: Binary | Convert decimal `42` to 8-bit binary | Accepts `"00101010"`, `"101010"`, or `"0b00101010"`; `+100` pts + time bonus. | **PASS** |
| **TC-10** | Level 1: Decimal | Convert binary `10110101` to decimal | Accepts `"181"`; step-by-step bit-weight explanation shown. | **PASS** |
| **TC-11** | Level 1: Hex | Convert decimal `255` to hexadecimal | Accepts `"FF"`, `"ff"`, or `"0xFF"`. | **PASS** |
| **TC-12** | Level 1: Two's Comp | Compute two's complement of `-5` and `-128` | `-5` yields `"11111011"`; `-128` yields `"10000000"`. | **PASS** |
| **TC-13** | Level 2: ALU Gates | `10110010 AND 11001100` | Correctly evaluates to `"10000000"` with 8-bit truth table breakdown. | **PASS** |
| **TC-14** | Level 2: ALU Shifts | Shift left `10000001 << 1` and right `10000010 >> 1` | Left shift produces `"00000010"` (masked & 0xFF); right shift produces `"01000001"`. | **PASS** |
| **TC-15** | Level 3: Instruction | Decode `0001 0010 00001111` to assembly | Accepts `"LOAD R2, 15"`, `"load r2, 15"`, or `"LOAD 2 15"`. | **PASS** |
| **TC-16** | Level 3: Instruction | Encode `ADD R4, 20` to 16-bit binary | Accepts `"0011 0100 00010100"` or `"0011010000010100"`. | **PASS** |
| **TC-17** | Level 4: Immediate | `LOAD R0, #42` (Value query) | Accepts `"42"`; confirms no memory access required (`EA = None`). | **PASS** |
| **TC-18** | Level 4: Direct | `LOAD R0, [0x24]` (EA query) | Accepts `"0x24"`, `"24"`, or decimal `"36"`. | **PASS** |
| **TC-19** | Level 4: Reg Indirect | `LOAD R0, [R1]` where `R1 = 0x22` (EA query) | Accepts `"0x22"`, `"22"`, or decimal `"34"`. | **PASS** |
| **TC-20** | Level 4: Indexed | `LOAD R0, [R1 + 3]` where `R1 = 0x21` (EA query) | Calculates `0x21 + 3 = 0x24`; accepts `"0x24"` or `"36"`. | **PASS** |
| **TC-21** | Level 4: Hardware UI | Load any Level 4 question | `#hardware-panel` unhides; renders `R0`–`R3` and RAM table rows (`0x20`–`0x29`). | **PASS** |
| **TC-22** | Level 5: Rapid Timer | Initialize Level 5 | Timer initialized to **30 seconds** (vs 60s); questions sampled across Levels 1–4. | **PASS** |
| **TC-23** | Level Progression | Solve 5 challenges sequentially on each level | Advances Level 1 &rarr; 2 &rarr; 3 &rarr; 4 &rarr; 5 &rarr; End Screen (`levelsCleared = 5`). | **PASS** |
| **TC-24** | Vault Unlocked | Complete Level 5 Challenge 5 | Shows glowing `[ VAULT UNLOCKED ]` banner; calculates final rank ("Elite Hacker"). | **PASS** |
| **TC-25** | LocalStorage | Refresh browser or restart game | High score and sound toggle preference accurately retrieved from `localStorage`. | **PASS** |

---

## 7. Future Architectural Improvements

1. **Cycle-Accurate CPU Pipeline Simulator:** Add an interactive 5-stage pipeline visualizer (`IF`, `ID`, `EX`, `MEM`, `WB`) demonstrating data hazards, RAW forwarding, and branch delay slot flushes.
2. **Direct-Mapped & Set-Associative Cache Lab:** Add visual cache tag/index/offset address decomposition with cache hit/miss ratio analytics.
3. **Custom ISA Assembler Sandbox:** Allow students to write multi-line assembly micro-programs and step through register/memory state changes instruction by instruction.
4. **Competitive Multiplayer CTF Mode:** Peer-to-peer WebRTC terminal races where operators race to breach identical mainframe firewalls simultaneously.
5. **Polyphonic Audio Synthesizer:** Expand the Web Audio API engine with customizable retro synth presets (8-bit chip, FM synthesis, and mechanical terminal clicks).

---

## 8. License & Academic Attribution

Developed for educational Computer Organization & Architecture laboratories. Free to use, adapt, and extend for computer science instruction, coursework, and competitive technical symposiums.
