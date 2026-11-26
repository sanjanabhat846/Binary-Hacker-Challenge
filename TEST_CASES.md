# Test Cases & Verification Log

This document records the exact test cases executed against **Binary Hacker Challenge** (Phases 1, 2, and 3) using `node -c` syntax verification and `complete_qa_test.js` inside a Node.js `vm` DOM harness with deterministic timer ticks.

> **Note on Test Scope:** All 16 test cases below were executed in Node.js against the actual project scripts (`instructions.js`, `generators.js`, `game.js`) and `index.html` structure. Live Chrome DevTools browser automation was not executed in this environment because Chrome remote debugging (`DevToolsActivePort`) was not active.

## Syntax Verification

| Check | Command | Observed Result | Status |
| ----- | ------- | --------------- | ------ |
| `instructions.js` syntax | `node -c instructions.js` | Exited with code `0` | PASS |
| `generators.js` syntax | `node -c generators.js` | Exited with code `0` | PASS |
| `game.js` syntax | `node -c game.js` | Exited with code `0` | PASS |

## Functional & Integration Test Matrix

| ID | Category | Test Description & Input | Expected Result | Observed Result | Status |
| -- | -------- | ------------------------ | --------------- | --------------- | ------ |
| **TC-01** | Level 1 | Decimal to 8-bit binary (`42`), validate `"00101010"`, `"101010"`, `"0b00101010"` | Canonical answer `"00101010"`; all 3 valid forms return `true` | Matched `"00101010"` and validated all 3 forms | PASS |
| **TC-02** | Level 1 | Binary to decimal (`181` → `BIN: 10110101`) | Code `"BIN: 10110101"`, answer `"181"`, validates `"181"` | Code, answer, and validation matched | PASS |
| **TC-03** | Level 1 | Decimal to hexadecimal (`255`, `175`), validate `"ff"` and `"0xFF"` | Answers `"FF"` and `"AF"`; lowercase and `0x` prefix accepted | Matched `"FF"`, `"AF"`, and flexible validation | PASS |
| **TC-04** | Level 1 | Two's complement of `-5`, `-1`, `-128` | `"11111011"`, `"11111111"`, `"10000000"` | All three outputs matched exactly | PASS |
| **TC-05** | Level 2 | Bitwise `AND`, `OR`, `XOR` on 8-bit operands | `10110010 AND 11001100 = 10000000`; `10100000 OR 00001111 = 10101111`; `11110000 XOR 10101010 = 01011010` | All three 8-bit outputs matched | PASS |
| **TC-06** | Level 2 | `NOT`, `SHL`, `SHR` & `& 0xFF` masking (`0b11000000 << 2`) | `NOT 11110000 = 00001111`; `10000001 << 1 = 00000010`; `10000010 >> 1 = 01000001`; `11000000 << 2 = 00000000` (accepts `"0"`) | All outputs masked to 8 bits and `"0"` accepted | PASS |
| **TC-07** | Level 3 | `encode` & `decode` for `"LOAD", 2, 15` and all 8 opcodes (`0001`–`1000`) | `"0001001000001111"` ↔ `LOAD R2, 15`; round-trip exact for all 8 opcodes | Round-trip succeeded for all 8 opcodes | PASS |
| **TC-08** | Level 3 | All 3 Level 3 question types on `0011010000010100` (`ADD R4, 20`) | Validates `"ADD R4, 20"`, `"add r4 20"`, `"0011 0100 00010100"`, `"0011010000010100"`, `"ADD"`, `"4"`, `"R4"`, `"20"` | All 3 question types and alternate forms passed | PASS |
| **TC-09** | Structure | Call `getQuestionsForLevel(1..3)` | Each level returns exactly `5` questions | All 3 levels returned `5` questions | PASS |
| **TC-10** | Rules | Hint usage (`-20`, max 1/level), 15s tick (`45s` left), correct answer | Score becomes `-20` after hint, second hint blocked, answer earns `100 + 45 = 145`, total score `125` | Exact score `125` observed | PASS |
| **TC-11** | Timer | Simulate 3 consecutive 60-second timeouts (`tickSeconds(60)` x 3) | Lives drop `3 → 2 → 1 → 0`, timer resets to `60` after first two, 3rd triggers `end` screen (`out_of_lives`) | `out_of_lives` triggered on 3rd timeout | PASS |
| **TC-12** | Validation | Submit `"   "`, invalid binary `"102"`, invalid hex `"ZZ"`, short two's complement `"1011"`, invalid `encode`/`decode` args | Empty submit does not cost a life; invalid answers return `false`; invalid `encode`/`decode` throw `Error` | All invalid inputs handled safely without crashes | PASS |
| **TC-13** | Progression | Solve all 15 questions across Levels 1 → 2 → 3 | Lives reset to `3` and hint resets on each level; ends on `end` screen (`playable_complete`, `levelsCleared === 3`) | Reached `end` screen with `3` levels cleared | PASS |
| **TC-14** | Locked Levels | Inspect `getLevels()`, `getQuestionsForLevel(4/5)`, and roadmap buttons 4–5 | Levels 4 and 5 have `locked: true`, `0` questions, and disabled roadmap buttons | Verified `locked: true`, `[]`, and `disabled: true` | PASS |
| **TC-15** | Restart | Call `Game.restartGame()` after session completion | Returns to `game` screen, Level `1`, score `0`, lives `3`, telemetry reset | State reset cleanly to defaults | PASS |
| **TC-16** | Assets | Verify `index.html` script order, asset existence, classic `<script>` tags | `instructions.js` → `generators.js` → `game.js`, all files exist, no `type="module"` | Order, files, and `file://` compatibility confirmed | PASS |

**Summary:** `16 / 16` automated test cases passed (`Command exited with code 0`).
