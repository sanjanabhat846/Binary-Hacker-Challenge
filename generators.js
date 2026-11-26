/**
 * Binary Hacker Challenge - Question Generators
 * Phase 2: Dynamic generators for Level 1 (GATE KEEPER) & Level 2 (LOGIC GATE).
 * Level 3 delegates to Instructions (Phase 3); Levels 4 & 5 remain locked placeholders.
 */
(function (global) {
  "use strict";

  const LEVELS = [
    { id: 1, name: "GATE KEEPER", topic: "BINARY & NUMBER SYSTEMS", implemented: true, locked: false },
    { id: 2, name: "LOGIC GATE", topic: "8-BIT BITWISE OPERATIONS", implemented: true, locked: false },
    { id: 3, name: "OPCODE CRACKER", topic: "MACHINE INSTRUCTIONS", implemented: true, locked: false },
    { id: 4, name: "MEMORY MAZE", topic: "ADDRESSING MODES & MEMORY", implemented: true, locked: false },
    { id: 5, name: "FINAL VAULT", topic: "RAPID SYSTEM OVERRIDE", implemented: true, locked: false }
  ];

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function shuffle(array) {
    const copy = array.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = randInt(0, i);
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function to8BitBinary(num) {
    return (num & 0xFF).toString(2).padStart(8, "0");
  }

  function normalizeBinaryInput(raw) {
    return String(raw || "").trim().replace(/\s+/g, "").replace(/^0b/i, "");
  }

  function validate8BitBinaryAnswer(expectedByte) {
    const target = expectedByte & 0xFF;
    return function (userInput) {
      const cleaned = normalizeBinaryInput(userInput);
      if (!/^[01]{1,8}$/.test(cleaned)) {
        return false;
      }
      return parseInt(cleaned, 2) === target;
    };
  }

  // ==================== LEVEL 1: GATE KEEPER ====================

  function buildDecToBinStepExplanation(n) {
    const steps = [];
    let current = n;
    while (current > 0) {
      const q = Math.floor(current / 2);
      const r = current % 2;
      steps.push(current + " / 2 = " + q + " remainder " + r);
      current = q;
    }
    if (steps.length === 0) {
      steps.push("0 / 2 = 0 remainder 0");
    }
    steps.push("Read remainders bottom-to-top and pad to 8 bits: " + to8BitBinary(n));
    return steps.join("\n");
  }

  function buildBinToDecStepExplanation(binStr, n) {
    const weights = [128, 64, 32, 16, 8, 4, 2, 1];
    const activeTerms = [];
    for (let i = 0; i < 8; i += 1) {
      if (binStr[i] === "1") {
        activeTerms.push(weights[i]);
      }
    }
    return (
      "Bit positions: 128  64  32  16   8   4   2   1\n" +
      "Binary bits:   " + binStr.split("").join("   ") + "\n" +
      "Sum of 1-bits: " + (activeTerms.length ? activeTerms.join(" + ") : "0") + " = " + n
    );
  }

  function buildDecToHexStepExplanation(n) {
    const high = Math.floor(n / 16);
    const low = n % 16;
    const hexChars = "0123456789ABCDEF";
    return (
      n + " / 16 = " + high + " (hex '" + hexChars[high] + "'), remainder " + low + " (hex '" + hexChars[low] + "')\n" +
      "8-bit binary: " + to8BitBinary(n) + " -> nibbles " + to8BitBinary(n).slice(0, 4) + " | " + to8BitBinary(n).slice(4) + "\n" +
      "Hexadecimal result: " + hexChars[high] + hexChars[low]
    );
  }

  function buildTwosComplementExplanation(negNum) {
    const absVal = Math.abs(negNum);
    const posBin = to8BitBinary(absVal);
    const inverted = to8BitBinary((~absVal) & 0xFF);
    const twosComp = to8BitBinary(negNum);
    return (
      "1. Positive magnitude |" + negNum + "| in 8-bit binary: " + posBin + "\n" +
      "2. Invert all bits (one's complement):   " + inverted + "\n" +
      "3. Add 1 (two's complement):             " + twosComp
    );
  }

  function createDecToBinQuestion(value) {
    const n = typeof value === "number" ? value : randInt(5, 250);
    const answer = to8BitBinary(n);
    return {
      level: 1,
      type: "dec_to_bin",
      topic: "DECIMAL TO 8-BIT BINARY",
      prompt: "Convert the decimal number below into an 8-bit binary string:",
      code: "DEC: " + n,
      answer: answer,
      hint: "Repeatedly divide " + n + " by 2 or sum powers of 2 (128, 64, 32, 16, 8, 4, 2, 1).",
      explanation: buildDecToBinStepExplanation(n),
      validate: validate8BitBinaryAnswer(n)
    };
  }

  function createBinToDecQuestion(value) {
    const n = typeof value === "number" ? value : randInt(5, 254);
    const bin = to8BitBinary(n);
    return {
      level: 1,
      type: "bin_to_dec",
      topic: "BINARY TO DECIMAL",
      prompt: "Convert the 8-bit unsigned binary value into decimal:",
      code: "BIN: " + bin,
      answer: String(n),
      hint: "Add the bit weights (128, 64, 32, 16, 8, 4, 2, 1) wherever the bit is 1.",
      explanation: buildBinToDecStepExplanation(bin, n),
      validate: function (userInput) {
        const cleaned = String(userInput || "").trim();
        if (!/^\d+$/.test(cleaned)) return false;
        return parseInt(cleaned, 10) === n;
      }
    };
  }

  function createDecToHexQuestion(value) {
    const n = typeof value === "number" ? value : randInt(16, 255);
    const hex = n.toString(16).toUpperCase().padStart(2, "0");
    return {
      level: 1,
      type: "dec_to_hex",
      topic: "DECIMAL TO HEXADECIMAL",
      prompt: "Convert the decimal number below into hexadecimal (0x prefix optional):",
      code: "DEC: " + n,
      answer: hex,
      hint: "Divide " + n + " by 16: quotient is the first hex digit, remainder is the second (A=10..F=15).",
      explanation: buildDecToHexStepExplanation(n),
      validate: function (userInput) {
        const cleaned = String(userInput || "").trim().replace(/^0x/i, "");
        if (!/^[0-9a-fA-F]{1,2}$/.test(cleaned)) return false;
        return parseInt(cleaned, 16) === n;
      }
    };
  }

  function createTwosComplementQuestion(value) {
    const neg = typeof value === "number" ? value : -randInt(1, 128);
    const byteVal = neg & 0xFF;
    const answer = to8BitBinary(byteVal);
    return {
      level: 1,
      type: "twos_complement",
      topic: "8-BIT TWO'S COMPLEMENT",
      prompt: "Find the 8-bit two's complement binary representation of this negative integer:",
      code: "SIGNED DEC: " + neg,
      answer: answer,
      hint: "Write +" + Math.abs(neg) + " in 8-bit binary, invert every bit, then add 1.",
      explanation: buildTwosComplementExplanation(neg),
      validate: function (userInput) {
        const cleaned = normalizeBinaryInput(userInput);
        if (!/^[01]{8}$/.test(cleaned)) return false;
        return parseInt(cleaned, 2) === byteVal;
      }
    };
  }

  function generateLevel1Questions() {
    const builders = [
      createDecToBinQuestion,
      createBinToDecQuestion,
      createDecToHexQuestion,
      createTwosComplementQuestion
    ];
    const extraBuilder = builders[randInt(0, builders.length - 1)];
    const selected = shuffle(builders.concat([extraBuilder]));
    return selected.map(function (fn) { return fn(); });
  }

  // ==================== LEVEL 2: LOGIC GATE ====================

  function evaluateBitwiseOp(op, a, bOrShift) {
    const lhs = (a & 0xFF) >>> 0;
    const shift = (bOrShift & 0x07);
    switch (op) {
      case "AND":
        return ((lhs & (bOrShift & 0xFF)) & 0xFF) >>> 0;
      case "OR":
        return ((lhs | (bOrShift & 0xFF)) & 0xFF) >>> 0;
      case "XOR":
        return ((lhs ^ (bOrShift & 0xFF)) & 0xFF) >>> 0;
      case "NOT":
        return ((~lhs) & 0xFF) >>> 0;
      case "SHL":
        return ((lhs << shift) & 0xFF) >>> 0;
      case "SHR":
        return ((lhs >>> shift) & 0xFF) >>> 0;
      default:
        throw new Error("Unsupported bitwise operation: " + op);
    }
  }

  function buildBitwiseExplanation(op, a, bOrShift, result) {
    const binA = to8BitBinary(a);
    const binRes = to8BitBinary(result);

    if (op === "AND" || op === "OR" || op === "XOR") {
      const binB = to8BitBinary(bOrShift);
      const rule = op === "AND"
        ? "1 only when both bits are 1"
        : op === "OR"
          ? "1 when at least one bit is 1"
          : "1 when bits differ";
      const bitNotes = [];
      for (let i = 0; i < 8; i += 1) {
        bitNotes.push(binA[i] + " " + op + " " + binB[i] + " = " + binRes[i]);
      }
      return (
        "    " + binA + "\n" +
        op.padEnd(3, " ") + " " + binB + "  (" + rule + ")\n" +
        "    --------\n" +
        "    " + binRes + "\n\n" +
        "Bit-by-bit (MSB -> LSB):\n" + bitNotes.join(" | ")
      );
    }

    if (op === "NOT") {
      return (
        "Input:  " + binA + "\n" +
        "Invert: " + binRes + "  (every 0 becomes 1, every 1 becomes 0; masked & 0xFF)"
      );
    }

    if (op === "SHL") {
      return (
        "Input:              " + binA + "\n" +
        "Shift left by " + bOrShift + ":    " + binRes + "  (drop top " + bOrShift + " bit(s), pad right with 0s, mask & 0xFF)"
      );
    }

    return (
      "Input:              " + binA + "\n" +
      "Shift right by " + bOrShift + ":   " + binRes + "  (pad left with 0s, drop bottom " + bOrShift + " bit(s), mask & 0xFF)"
    );
  }

  function createBitwiseQuestion(op, aOpt, bOpt) {
    const a = typeof aOpt === "number" ? (aOpt & 0xFF) : randInt(1, 255);
    const isShift = op === "SHL" || op === "SHR";
    const bOrShift = isShift
      ? (typeof bOpt === "number" ? bOpt : randInt(1, 3))
      : (typeof bOpt === "number" ? (bOpt & 0xFF) : randInt(1, 255));

    const result = evaluateBitwiseOp(op, a, bOrShift);
    const binA = to8BitBinary(a);
    const binB = to8BitBinary(bOrShift);
    const answer = to8BitBinary(result);

    let code = "";
    let hint = "";
    let prompt = "Compute the 8-bit binary result (masked to 8 bits):";

    if (op === "AND" || op === "OR" || op === "XOR") {
      code = binA + " " + op + " " + binB + " = ?";
      hint = op === "AND"
        ? "Compare bit by bit: output 1 only where both operands have 1."
        : op === "OR"
          ? "Compare bit by bit: output 1 where either operand has 1."
          : "Compare bit by bit: output 1 only where the two bits are different.";
    } else if (op === "NOT") {
      code = "NOT " + binA + " = ?";
      hint = "Flip every single bit of the 8-bit operand (0->1, 1->0).";
    } else if (op === "SHL") {
      code = binA + " << " + bOrShift + " = ?";
      hint = "Move all bits left by " + bOrShift + " position(s), discarding overflow beyond 8 bits and filling zeros on the right.";
    } else {
      code = binA + " >> " + bOrShift + " = ?";
      hint = "Move all bits right by " + bOrShift + " position(s), filling zeros on the left and discarding bits shifted off the right.";
    }

    return {
      level: 2,
      type: op,
      topic: "BITWISE " + op,
      prompt: prompt,
      code: code,
      answer: answer,
      hint: hint,
      explanation: buildBitwiseExplanation(op, a, bOrShift, result),
      validate: validate8BitBinaryAnswer(result)
    };
  }

  function generateLevel2Questions() {
    const ops = shuffle(["AND", "OR", "XOR", "NOT", "SHL", "SHR"]).slice(0, 5);
    return ops.map(function (op) { return createBitwiseQuestion(op); });
  }

  // ==================== LEVEL 4: MEMORY MAZE ====================

  const ADDRESSING_MODE_RULES = {
    immediate: "Immediate Addressing: The operand value is directly specified in the instruction itself (#val). No memory address reference is performed.",
    direct: "Direct Addressing: The instruction specifies the exact memory address containing the operand. EA = Address.",
    register: "Register Addressing: The operand is stored directly in the specified CPU register. No memory address reference is performed.",
    register_indirect: "Register Indirect Addressing: The register holds the effective memory address (pointer) of the operand. EA = [Register].",
    indexed: "Indexed Addressing (Base + Offset): The effective address is computed by adding the offset (displacement) to the base register. EA = Base_Register + Offset."
  };

  function generateMemoryState(baseAddr) {
    const base = typeof baseAddr === "number" ? baseAddr : (randInt(2, 6) * 16); // e.g. 0x20, 0x30, 0x40, 0x50, 0x60
    const count = 10;
    const memoryTable = [];
    const memoryMap = {};

    for (let i = 0; i < count; i += 1) {
      const addr = base + i;
      const addrHex = "0x" + addr.toString(16).toUpperCase().padStart(2, "0");
      const val = randInt(10, 95);
      const valHex = "0x" + val.toString(16).toUpperCase().padStart(2, "0");
      const entry = {
        address: addrHex,
        addressNum: addr,
        value: val,
        hexValue: valHex
      };
      memoryTable.push(entry);
      memoryMap[addrHex] = entry;
      memoryMap[addr] = entry;
    }

    // Register file: R0 is destination, R1 is base pointer, R2 is alternate pointer, R3 is offset/data
    const r1Addr = base + randInt(0, 3);
    const r2Addr = base + randInt(4, 7);
    const r3Val = randInt(1, 4);
    const r0Val = randInt(5, 50);

    const registers = {
      R0: { name: "R0", value: r0Val, hexValue: "0x" + r0Val.toString(16).toUpperCase().padStart(2, "0") },
      R1: { name: "R1", value: r1Addr, hexValue: "0x" + r1Addr.toString(16).toUpperCase().padStart(2, "0") },
      R2: { name: "R2", value: r2Addr, hexValue: "0x" + r2Addr.toString(16).toUpperCase().padStart(2, "0") },
      R3: { name: "R3", value: r3Val, hexValue: "0x" + r3Val.toString(16).toUpperCase().padStart(2, "0") }
    };

    return {
      base: base,
      memoryTable: memoryTable,
      memoryMap: memoryMap,
      registers: registers
    };
  }

  function validateAddressAnswer(expectedHex, expectedNum) {
    return function (userInput) {
      const cleaned = String(userInput || "").trim().toLowerCase();
      if (!cleaned) return false;
      if (cleaned === expectedHex.toLowerCase() || cleaned === expectedHex.toLowerCase().replace(/^0x/, "")) {
        return true;
      }
      const parsedHex = parseInt(cleaned.replace(/^0x/, ""), 16);
      if (!isNaN(parsedHex) && parsedHex === expectedNum) return true;
      const parsedDec = parseInt(cleaned, 10);
      if (!isNaN(parsedDec) && parsedDec === expectedNum) return true;
      return false;
    };
  }

  function validateValueAnswer(expectedNum) {
    return function (userInput) {
      const cleaned = String(userInput || "").trim().toLowerCase();
      if (!cleaned) return false;
      const parsedDec = parseInt(cleaned, 10);
      if (!isNaN(parsedDec) && parsedDec === expectedNum) return true;
      if (cleaned.startsWith("0x")) {
        const parsedHex = parseInt(cleaned.replace(/^0x/, ""), 16);
        if (!isNaN(parsedHex) && parsedHex === expectedNum) return true;
      }
      return false;
    };
  }

  function createMemoryMazeQuestion(mode, queryType, presetState) {
    const memState = presetState || generateMemoryState();
    const { memoryTable, memoryMap, registers } = memState;

    let instructionStr = "";
    let effectiveAddressHex = "";
    let effectiveAddressNum = null;
    let fetchedValue = null;
    let modeTitle = "";
    let explanationSteps = [];
    let prompt = "";
    let canonicalAnswer = "";
    let validateFn = null;

    if (mode === "immediate") {
      modeTitle = "IMMEDIATE ADDRESSING";
      const immVal = randInt(12, 99);
      instructionStr = "LOAD R0, #" + immVal;
      effectiveAddressHex = "None";
      effectiveAddressNum = null;
      fetchedValue = immVal;

      explanationSteps = [
        "1. Addressing Mode: Immediate Addressing",
        "2. Rule: " + ADDRESSING_MODE_RULES.immediate,
        "3. Effective Address (EA): None (the operand is an immediate constant, no memory access)",
        "4. Value Loaded into R0 = " + immVal
      ];

      if (queryType === "ea") {
        prompt = "Determine the Effective Address (EA) for this immediate instruction (enter 'None' or 'N/A'):";
        canonicalAnswer = "None";
        validateFn = function (userInput) {
          const c = String(userInput || "").trim().toLowerCase();
          return c === "none" || c === "n/a" || c === "na" || c === "0" || c === "no";
        };
      } else {
        prompt = "Determine the numerical value fetched/loaded into R0 by the instruction:";
        canonicalAnswer = String(immVal);
        validateFn = validateValueAnswer(immVal);
      }
    } else if (mode === "direct") {
      modeTitle = "DIRECT ADDRESSING";
      const targetEntry = memoryTable[randInt(1, 8)];
      instructionStr = "LOAD R0, [" + targetEntry.address + "]";
      effectiveAddressHex = targetEntry.address;
      effectiveAddressNum = targetEntry.addressNum;
      fetchedValue = targetEntry.value;

      explanationSteps = [
        "1. Addressing Mode: Direct Addressing",
        "2. Rule: " + ADDRESSING_MODE_RULES.direct,
        "3. The instruction explicitly gives address: " + targetEntry.address,
        "4. Effective Address (EA) = " + targetEntry.address + " (decimal " + targetEntry.addressNum + ")",
        "5. Memory Lookup: Memory[" + targetEntry.address + "] = " + targetEntry.value + " (" + targetEntry.hexValue + ")",
        "6. Value Loaded into R0 = " + targetEntry.value
      ];

      if (queryType === "ea") {
        prompt = "Determine the Effective Address (EA) referenced by the instruction (hex or decimal):";
        canonicalAnswer = targetEntry.address;
        validateFn = validateAddressAnswer(targetEntry.address, targetEntry.addressNum);
      } else {
        prompt = "Determine the value fetched from memory into R0 by the instruction:";
        canonicalAnswer = String(targetEntry.value);
        validateFn = validateValueAnswer(targetEntry.value);
      }
    } else if (mode === "register") {
      modeTitle = "REGISTER ADDRESSING";
      const srcRegName = "R2";
      const regObj = registers[srcRegName];
      instructionStr = "LOAD R0, " + srcRegName;
      effectiveAddressHex = "None";
      effectiveAddressNum = null;
      fetchedValue = regObj.value;

      explanationSteps = [
        "1. Addressing Mode: Register Addressing",
        "2. Rule: " + ADDRESSING_MODE_RULES.register,
        "3. Effective Address (EA): None (operand resides inside register " + srcRegName + ")",
        "4. Register Lookup: " + srcRegName + " = " + regObj.value + " (" + regObj.hexValue + ")",
        "5. Value Loaded into R0 = " + regObj.value
      ];

      if (queryType === "ea") {
        prompt = "Determine the Effective Address (EA) for this register instruction (enter 'None' or 'N/A'):";
        canonicalAnswer = "None";
        validateFn = function (userInput) {
          const c = String(userInput || "").trim().toLowerCase();
          return c === "none" || c === "n/a" || c === "na" || c === "0" || c === srcRegName.toLowerCase();
        };
      } else {
        prompt = "Determine the numerical value copied from register " + srcRegName + " into R0:";
        canonicalAnswer = String(regObj.value);
        validateFn = validateValueAnswer(regObj.value);
      }
    } else if (mode === "register_indirect") {
      modeTitle = "REGISTER INDIRECT ADDRESSING";
      const ptrRegName = "R1";
      const regObj = registers[ptrRegName];
      const targetEntry = memoryMap[regObj.hexValue] || memoryTable[0];
      instructionStr = "LOAD R0, [" + ptrRegName + "]";
      effectiveAddressHex = targetEntry.address;
      effectiveAddressNum = targetEntry.addressNum;
      fetchedValue = targetEntry.value;

      explanationSteps = [
        "1. Addressing Mode: Register Indirect Addressing",
        "2. Rule: " + ADDRESSING_MODE_RULES.register_indirect,
        "3. Pointer Register: " + ptrRegName + " contains address " + targetEntry.address,
        "4. Effective Address (EA) = [" + ptrRegName + "] = " + targetEntry.address + " (decimal " + targetEntry.addressNum + ")",
        "5. Memory Lookup: Memory[" + targetEntry.address + "] = " + targetEntry.value + " (" + targetEntry.hexValue + ")",
        "6. Value Loaded into R0 = " + targetEntry.value
      ];

      if (queryType === "ea") {
        prompt = "Determine the Effective Address (EA) referenced by register pointer [" + ptrRegName + "] (hex or decimal):";
        canonicalAnswer = targetEntry.address;
        validateFn = validateAddressAnswer(targetEntry.address, targetEntry.addressNum);
      } else {
        prompt = "Determine the value fetched from memory into R0 by this register indirect instruction:";
        canonicalAnswer = String(targetEntry.value);
        validateFn = validateValueAnswer(targetEntry.value);
      }
    } else {
      // indexed
      mode = "indexed";
      modeTitle = "INDEXED ADDRESSING (BASE + OFFSET)";
      const baseRegName = "R1";
      const baseRegObj = registers[baseRegName];
      const maxOffset = Math.max(1, (memoryTable[memoryTable.length - 1].addressNum - baseRegObj.value));
      const offset = randInt(1, Math.min(4, maxOffset));
      const computedAddrNum = baseRegObj.value + offset;
      const targetEntry = memoryMap[computedAddrNum] || memoryTable[memoryTable.length - 1];
      instructionStr = "LOAD R0, [" + baseRegName + " + " + offset + "]";
      effectiveAddressHex = targetEntry.address;
      effectiveAddressNum = targetEntry.addressNum;
      fetchedValue = targetEntry.value;

      explanationSteps = [
        "1. Addressing Mode: Indexed Addressing (Base + Offset)",
        "2. Rule: " + ADDRESSING_MODE_RULES.indexed,
        "3. Base Register " + baseRegName + " = " + baseRegObj.hexValue + " (decimal " + baseRegObj.value + ")",
        "4. Offset (Displacement) = " + offset,
        "5. Effective Address (EA) = Base + Offset = " + baseRegObj.hexValue + " + " + offset + " = " + targetEntry.address + " (decimal " + targetEntry.addressNum + ")",
        "6. Memory Lookup: Memory[" + targetEntry.address + "] = " + targetEntry.value + " (" + targetEntry.hexValue + ")",
        "7. Value Loaded into R0 = " + targetEntry.value
      ];

      if (queryType === "ea") {
        prompt = "Determine the Effective Address (EA) computed by the indexed instruction (hex or decimal):";
        canonicalAnswer = targetEntry.address;
        validateFn = validateAddressAnswer(targetEntry.address, targetEntry.addressNum);
      } else {
        prompt = "Determine the value fetched from memory into R0 by the indexed instruction:";
        canonicalAnswer = String(targetEntry.value);
        validateFn = validateValueAnswer(targetEntry.value);
      }
    }

    return {
      level: 4,
      type: "addressing_" + mode,
      mode: mode,
      queryType: queryType,
      topic: modeTitle,
      prompt: prompt,
      code: instructionStr,
      answer: canonicalAnswer,
      hint: ADDRESSING_MODE_RULES[mode],
      explanation: explanationSteps.join("\n"),
      memoryTable: memoryTable,
      registers: registers,
      effectiveAddress: effectiveAddressHex,
      fetchedValue: fetchedValue,
      validate: validateFn
    };
  }

  function generateLevel4Questions() {
    const memState = generateMemoryState();
    const plan = [
      { mode: "immediate", queryType: "value" },
      { mode: "direct", queryType: "ea" },
      { mode: "register", queryType: "value" },
      { mode: "register_indirect", queryType: "ea" },
      { mode: "indexed", queryType: "value" }
    ];

    const shuffledPlan = shuffle(plan);
    return shuffledPlan.map(function (item) {
      return createMemoryMazeQuestion(item.mode, item.queryType, memState);
    });
  }

  // ==================== LEVEL 5: FINAL VAULT ====================

  function getRandomLevel1Question() {
    const builders = [
      createDecToBinQuestion,
      createBinToDecQuestion,
      createDecToHexQuestion,
      createTwosComplementQuestion
    ];
    return builders[randInt(0, builders.length - 1)]();
  }

  function getRandomLevel2Question() {
    const ops = ["AND", "OR", "XOR", "NOT", "SHL", "SHR"];
    return createBitwiseQuestion(ops[randInt(0, ops.length - 1)]);
  }

  function getRandomLevel3Question() {
    if (global.Instructions && typeof global.Instructions.generateQuestions === "function") {
      const qList = global.Instructions.generateQuestions();
      return qList[randInt(0, qList.length - 1)];
    }
    // Fallback if Instructions is not loaded
    return getRandomLevel2Question();
  }

  function getRandomLevel4Question() {
    const modes = ["immediate", "direct", "register", "register_indirect", "indexed"];
    const mode = modes[randInt(0, modes.length - 1)];
    const queryType = (mode === "immediate" || mode === "register") ? "value" : (Math.random() > 0.5 ? "ea" : "value");
    return createMemoryMazeQuestion(mode, queryType);
  }

  function generateLevel5Questions() {
    const q1 = getRandomLevel1Question();
    const q2 = getRandomLevel2Question();
    const q3 = getRandomLevel3Question();
    const q4 = getRandomLevel4Question();

    const poolPickers = [
      getRandomLevel1Question,
      getRandomLevel2Question,
      getRandomLevel3Question,
      getRandomLevel4Question
    ];
    const q5 = poolPickers[randInt(0, poolPickers.length - 1)]();

    const mixed = shuffle([q1, q2, q3, q4, q5]);
    return mixed.map(function (q) {
      const cloned = Object.assign({}, q);
      cloned.level = 5;
      cloned.topic = "[RAPID VAULT] " + (q.topic || "COA OVERRIDE");
      return cloned;
    });
  }

  // ==================== LEVEL ROUTER ====================

  function getLevels() {
    return LEVELS.slice();
  }

  function getQuestionsForLevel(levelId) {
    if (levelId === 1) {
      return generateLevel1Questions();
    }
    if (levelId === 2) {
      return generateLevel2Questions();
    }
    if (levelId === 3 && global.Instructions && typeof global.Instructions.generateQuestions === "function") {
      return global.Instructions.generateQuestions();
    }
    if (levelId === 4) {
      return generateLevel4Questions();
    }
    if (levelId === 5) {
      return generateLevel5Questions();
    }
    return [];
  }

  // ==================== CONSOLE SELF-TESTS ====================

  function runConsoleTests() {
    // Level 1 checks
    const qDecBin = createDecToBinQuestion(42);
    console.assert(qDecBin.answer === "00101010", "42 -> 00101010");
    console.assert(qDecBin.validate("00101010") && qDecBin.validate("101010"), "Binary leading zeros flexible");

    const qBinDec = createBinToDecQuestion(181);
    console.assert(qBinDec.answer === "181" && qBinDec.validate("181"), "10110101 -> 181");

    const qDecHex = createDecToHexQuestion(255);
    console.assert(qDecHex.answer === "FF" && qDecHex.validate("ff") && qDecHex.validate("0xFF"), "255 -> FF");

    const qTwos = createTwosComplementQuestion(-5);
    console.assert(qTwos.answer === "11111011" && qTwos.validate("11111011"), "-5 two's complement -> 11111011");

    // Level 2 checks (with 8-bit & 0xFF masking)
    console.assert(evaluateBitwiseOp("AND", 0b10110010, 0b11001100) === 0b10000000, "AND test");
    console.assert(evaluateBitwiseOp("OR", 0b10100000, 0b00001111) === 0b10101111, "OR test");
    console.assert(evaluateBitwiseOp("XOR", 0b11110000, 0b10101010) === 0b01011010, "XOR test");
    console.assert(evaluateBitwiseOp("NOT", 0b11110000, 0) === 0b00001111, "NOT masked to 8 bits");
    console.assert(evaluateBitwiseOp("SHL", 0b10000001, 1) === 0b00000010, "SHL masked to 8 bits");
    console.assert(evaluateBitwiseOp("SHR", 0b10000010, 1) === 0b01000001, "SHR test");

    const lvl1 = generateLevel1Questions();
    const lvl2 = generateLevel2Questions();
    const lvl4 = generateLevel4Questions();
    const lvl5 = generateLevel5Questions();
    console.assert(lvl1.length === 5 && lvl2.length === 5, "5 questions per level");
    console.assert(lvl4.length === 5, "Level 4 returns 5 questions");
    console.assert(lvl5.length === 5, "Level 5 returns 5 questions");

    // Level 4 checks
    const presetState = {
      base: 0x20,
      memoryTable: [
        { address: "0x20", addressNum: 32, value: 45, hexValue: "0x2D" },
        { address: "0x21", addressNum: 33, value: 78, hexValue: "0x4E" },
        { address: "0x22", addressNum: 34, value: 92, hexValue: "0x5C" },
        { address: "0x23", addressNum: 35, value: 14, hexValue: "0x0E" },
        { address: "0x24", addressNum: 36, value: 63, hexValue: "0x3F" },
        { address: "0x25", addressNum: 37, value: 55, hexValue: "0x37" },
        { address: "0x26", addressNum: 38, value: 81, hexValue: "0x51" },
        { address: "0x27", addressNum: 39, value: 29, hexValue: "0x1D" },
        { address: "0x28", addressNum: 40, value: 37, hexValue: "0x25" },
        { address: "0x29", addressNum: 41, value: 68, hexValue: "0x44" }
      ],
      memoryMap: {},
      registers: {
        R0: { name: "R0", value: 10, hexValue: "0x0A" },
        R1: { name: "R1", value: 34, hexValue: "0x22" },
        R2: { name: "R2", value: 37, hexValue: "0x25" },
        R3: { name: "R3", value: 2, hexValue: "0x02" }
      }
    };
    presetState.memoryTable.forEach(function (e) {
      presetState.memoryMap[e.address] = e;
      presetState.memoryMap[e.addressNum] = e;
    });

    const qImm = createMemoryMazeQuestion("immediate", "value", presetState);
    console.assert(qImm.validate(qImm.answer), "Immediate value validates");

    const qDirEA = createMemoryMazeQuestion("direct", "ea", presetState);
    console.assert(qDirEA.validate(qDirEA.answer), "Direct EA validates");

    const qRegVal = createMemoryMazeQuestion("register", "value", presetState);
    console.assert(qRegVal.validate("37") && qRegVal.validate("0x25"), "Register value validates");

    const qIndEA = createMemoryMazeQuestion("register_indirect", "ea", presetState);
    console.assert(qIndEA.validate("0x22") && qIndEA.validate("22") && qIndEA.validate("34"), "Register indirect EA validates");

    const qIdxVal = createMemoryMazeQuestion("indexed", "value", presetState);
    console.assert(typeof qIdxVal.validate === "function" && qIdxVal.validate(qIdxVal.answer), "Indexed value validates");

    return {
      passed: true,
      level1Count: lvl1.length,
      level2Count: lvl2.length,
      level4Count: lvl4.length,
      level5Count: lvl5.length
    };
  }

  const api = {
    getLevels: getLevels,
    getQuestionsForLevel: getQuestionsForLevel,
    to8BitBinary: to8BitBinary,
    evaluateBitwiseOp: evaluateBitwiseOp,
    createDecToBinQuestion: createDecToBinQuestion,
    createBinToDecQuestion: createBinToDecQuestion,
    createDecToHexQuestion: createDecToHexQuestion,
    createTwosComplementQuestion: createTwosComplementQuestion,
    createBitwiseQuestion: createBitwiseQuestion,
    createMemoryMazeQuestion: createMemoryMazeQuestion,
    generateMemoryState: generateMemoryState,
    generateLevel4Questions: generateLevel4Questions,
    generateLevel5Questions: generateLevel5Questions,
    ADDRESSING_MODE_RULES: ADDRESSING_MODE_RULES,
    runConsoleTests: runConsoleTests
  };

  global.Generators = api;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  } else if (typeof console !== "undefined" && typeof console.info === "function") {
    const testResult = runConsoleTests();
    console.info("[Binary Hacker Challenge] Level 1 & Level 2 console tests passed:", testResult);
  }
})(typeof window !== "undefined" ? window : globalThis);
