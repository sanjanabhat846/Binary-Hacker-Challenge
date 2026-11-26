# Viva Questions & Answers — Binary Hacker Challenge

Thirty concise Computer Organization and Architecture (COA) and implementation viva questions with straightforward answers.

---

### Number Systems & Binary Conversion

**1. What is a number system, and which bases are used in this project?**  
A number system defines how numbers are represented using a specific base (radix). This project uses **Decimal (base 10)**, **Binary (base 2)**, and **Hexadecimal (base 16)**.

**2. Why do computers use binary instead of decimal internally?**  
Digital hardware uses transistors with two reliable voltage states (ON/OFF, HIGH/LOW), which map directly to binary digits `1` and `0`.

**3. How do you convert a decimal number to 8-bit binary?**  
Repeatedly divide the decimal number by `2`, record each remainder (`0` or `1`), read the remainders from bottom to top, and pad on the left with zeros to 8 bits (e.g., `10` → `00001010`).

**4. How do you convert an 8-bit unsigned binary number to decimal?**  
Multiply each `1` bit by its positional power of two (`128, 64, 32, 16, 8, 4, 2, 1`) and add those weights together (e.g., `00001101` = `8 + 4 + 1 = 13`).

**5. What is the maximum unsigned integer that fits in 8 bits?**  
$2^8 - 1 = 255$ (binary `11111111`).

**6. Why is hexadecimal used in Computer Organization and Architecture?**  
Each hexadecimal digit (`0–9`, `A–F`) represents exactly 4 binary bits (one nibble), making long binary numbers and memory addresses compact and easy to read.

**7. How do you convert decimal `255` to hexadecimal?**  
Divide by `16`: `255 / 16 = 15` (`F`) with remainder `15` (`F`), giving `FF` (or `0xFF`).

---

### Two's Complement

**8. What is two's complement representation?**  
Two's complement is the standard method computers use to represent signed (positive and negative) integers in binary so addition and subtraction use the same hardware adder circuit.

**9. How do you compute the 8-bit two's complement of a negative number like `-5`?**  
Write `+5` in 8-bit binary (`00000101`), invert all bits to get the one's complement (`11111010`), and add `1` to get `11111011`.

**10. How can you immediately tell if an 8-bit two's complement number is negative?**  
Check the Most Significant Bit (MSB, the leftmost bit): `1` indicates a negative number, and `0` indicates zero or a positive number.

**11. What is the signed integer range of 8-bit two's complement?**  
From `-128` (`10000000`) to `+127` (`01111111`).

---

### Bitwise Operations

**12. What is the difference between logical operators and bitwise operators?**  
Logical operators evaluate whole conditions as true/false, while bitwise operators perform operations independently on every corresponding pair of bits inside binary words.

**13. How does bitwise `AND` work, and where is it used?**  
`AND` outputs `1` only when both input bits are `1`. It is commonly used for **bit masking** (clearing or isolating specific bits).

**14. How does bitwise `OR` work?**  
`OR` outputs `1` when at least one of the two bits is `1`. It is used to set (turn on) specific bits.

**15. How does bitwise `XOR` work?**  
`XOR` (Exclusive OR) outputs `1` only when the two bits are different (`1` and `0`, or `0` and `1`). It is used for toggling bits, parity checks, and simple encryption.

**16. What does bitwise `NOT` do to an 8-bit value?**  
`NOT` flips every bit (`0` becomes `1`, `1` becomes `0`). In JavaScript, `~x` operates on 32-bit signed integers, so we apply `& 0xFF` to keep only the lower 8 bits.

**17. What happens during an 8-bit left shift (`<< 1`) and right shift (`>> 1`)?**  
Left shift moves all bits left by 1 position (multiplying unsigned values by 2), dropping the leftmost bit and filling a `0` on the right. Unsigned right shift moves bits right by 1 position (dividing by 2), filling a `0` on the left.

**18. Why does Level 2 mask every result with `& 0xFF`?**  
JavaScript bitwise operations use 32-bit signed integers internally. Masking with `0xFF` (`11111111` in binary) discards bits above bit 7 so results stay strictly 8 bits wide.

---

### Instruction Formats, Opcodes, Registers & Operands

**19. What is a machine instruction format?**  
It is the fixed layout of bits that tells the CPU's Control Unit which operation to perform and which registers or data values to use.

**20. Describe the 16-bit instruction format used in Level 3.**  
It is divided into three fields: `[4-bit opcode | 4-bit register | 8-bit operand]` (bits 15–12 for opcode, bits 11–8 for register, and bits 7–0 for operand).

**21. What is an opcode?**  
An **opcode** (operation code) is the binary field that specifies the exact CPU instruction to execute, such as `0001` for `LOAD` or `0011` for `ADD`.

**22. How many unique opcodes can a 4-bit opcode field theoretically represent, and how many are used here?**  
4 bits can represent $2^4 = 16$ opcodes (`0000`–`1111`). This project uses 8 opcodes (`0001` through `1000`: `LOAD`, `STORE`, `ADD`, `SUB`, `AND`, `OR`, `JMP`, `HALT`).

**23. What is a CPU register, and how many registers can our 4-bit register field address?**  
A register is ultra-fast storage inside the CPU. A 4-bit register field addresses $2^4 = 16$ registers (`R0` through `R15`).

**24. What is an operand, and what value range does an 8-bit unsigned operand support?**  
An operand is the data value or memory address acted upon by the instruction. An 8-bit unsigned operand supports `0` to `255` ($2^8 - 1$).

---

### Encoding, Decoding & JavaScript Implementation

**25. What is instruction encoding?**  
Encoding converts a human-readable assembly instruction like `LOAD R2, 15` into its binary machine representation: `0001` (`LOAD`) + `0010` (`R2`) + `00001111` (`15`) = `0001 0010 00001111`.

**26. What is instruction decoding?**  
Decoding slices a 16-bit binary word into its 4-bit opcode, 4-bit register, and 8-bit operand fields and translates them back into assembly (`LOAD R2, 15`).

**27. How does JavaScript convert numbers between decimal, binary, and hexadecimal?**  
Using `number.toString(2)` for binary, `number.toString(16)` for hexadecimal, `padStart(8, "0")` for fixed bit width, and `parseInt(str, base)` to parse binary (`base 2`) or hex (`base 16`) strings back into numbers.

**28. Why did the project avoid `<script type="module">` and external frameworks?**  
ES modules are blocked by browser CORS policies when opening `index.html` directly over the `file://` protocol on Windows. Classic `<script>` tags allow the entire game to run locally by double-clicking `index.html`.

**29. How does the game engine enforce 1 hint per level and 3 lives per level?**  
`game.js` stores `lives: 3` and `hintUsedThisLevel: false` in `state`. Each wrong answer or 60-second timeout decrements `lives` (ending the game at `0`), `useHint()` deducts `20` points and disables the hint button until `loadLevel()` resets both for the next level.

**30. How are sound effects generated without external `.mp3` or `.wav` files?**  
Using the browser's built-in **Web Audio API** (`AudioContext`, oscillators, and gain envelopes) inside `playTone()` in `game.js`, muted by default until the user clicks `[ AUDIO: MUTED ]`.
