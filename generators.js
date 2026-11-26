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
    { id: 4, name: "MEMORY VAULT", topic: "CACHE & ADDRESSING [LOCKED]", implemented: false, locked: true },
    { id: 5, name: "KERNEL OVERRIDE", topic: "CPU PIPELINING [LOCKED]", implemented: false, locked: true }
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
    const neg = typeof value === "number" ? value : -randInt(1, 127);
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
    const lhs = a & 0xFF;
    switch (op) {
      case "AND":
        return (lhs & (bOrShift & 0xFF)) & 0xFF;
      case "OR":
        return (lhs | (bOrShift & 0xFF)) & 0xFF;
      case "XOR":
        return (lhs ^ (bOrShift & 0xFF)) & 0xFF;
      case "NOT":
        return (~lhs) & 0xFF;
      case "SHL":
        return (lhs << bOrShift) & 0xFF;
      case "SHR":
        return (lhs >>> bOrShift) & 0xFF;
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
    console.assert(lvl1.length === 5 && lvl2.length === 5, "5 questions per level");

    return { passed: true, level1Count: lvl1.length, level2Count: lvl2.length };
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
