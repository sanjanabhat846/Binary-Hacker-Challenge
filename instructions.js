/**
 * Binary Hacker Challenge - Level 3: OPCODE CRACKER
 * Instruction Format: [4-bit opcode | 4-bit register | 8-bit operand]
 */
(function (global) {
  "use strict";

  const OPCODE_TABLE = {
    "0001": "LOAD",
    "0010": "STORE",
    "0011": "ADD",
    "0100": "SUB",
    "0101": "AND",
    "0110": "OR",
    "0111": "JMP",
    "1000": "HALT"
  };

  const MNEMONIC_TO_BITS = {};
  Object.keys(OPCODE_TABLE).forEach(function (bits) {
    MNEMONIC_TO_BITS[OPCODE_TABLE[bits]] = bits;
  });

  const CHEAT_SHEET = Object.keys(OPCODE_TABLE).map(function (bits) {
    return { bits: bits, mnemonic: OPCODE_TABLE[bits] };
  });

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = randInt(0, i);
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function resolveOpcodeBits(opcode) {
    if (typeof opcode === "number") {
      const bits = opcode.toString(2).padStart(4, "0");
      if (OPCODE_TABLE[bits]) return bits;
    } else if (typeof opcode === "string") {
      const cleaned = opcode.trim().toUpperCase();
      if (OPCODE_TABLE[cleaned]) return cleaned;
      if (MNEMONIC_TO_BITS[cleaned]) return MNEMONIC_TO_BITS[cleaned];
    }
    throw new Error("Invalid opcode: " + opcode);
  }

  function resolveRegisterNumber(reg) {
    let num = reg;
    if (typeof reg === "string") {
      const cleaned = reg.trim().toUpperCase().replace(/^R/, "");
      if (!/^\d+$/.test(cleaned)) {
        throw new Error("Invalid register: " + reg);
      }
      num = parseInt(cleaned, 10);
    }
    if (!Number.isInteger(num) || num < 0 || num > 15) {
      throw new Error("Register out of 4-bit range (0-15): " + reg);
    }
    return num;
  }

  function resolveOperandNumber(operand) {
    let num = operand;
    if (typeof operand === "string") {
      const cleaned = operand.trim();
      if (!/^\d+$/.test(cleaned)) {
        throw new Error("Operand must be an integer (0-255): " + operand);
      }
      num = parseInt(cleaned, 10);
    }
    if (!Number.isInteger(num) || num < 0 || num > 255) {
      throw new Error("Operand out of 8-bit range (0-255): " + operand);
    }
    return num;
  }

  /**
   * Encodes (opcode, reg, operand) into a 16-bit binary string.
   * Format: [4-bit opcode | 4-bit register | 8-bit operand]
   */
  function encode(opcode, reg, operand) {
    const opcodeBits = resolveOpcodeBits(opcode);
    const regNum = resolveRegisterNumber(reg);
    const operandNum = resolveOperandNumber(operand);

    const regBits = regNum.toString(2).padStart(4, "0");
    const operandBits = operandNum.toString(2).padStart(8, "0");
    return opcodeBits + regBits + operandBits;
  }

  /**
   * Formats a 16-bit binary string into [4 | 4 | 8] groups.
   */
  function formatBinary16(binary16) {
    const clean = String(binary16 || "").replace(/\s+/g, "");
    if (!/^[01]{16}$/.test(clean)) {
      throw new Error("Invalid 16-bit binary string: " + binary16);
    }
    return clean.slice(0, 4) + " " + clean.slice(4, 8) + " " + clean.slice(8, 16);
  }

  /**
   * Decodes a 16-bit binary instruction into its fields and assembly string.
   */
  function decode(binary16) {
    const clean = String(binary16 || "").replace(/\s+/g, "");
    if (!/^[01]{16}$/.test(clean)) {
      throw new Error("Instruction must be 16 binary bits: " + binary16);
    }

    const opcodeBits = clean.slice(0, 4);
    const regBits = clean.slice(4, 8);
    const operandBits = clean.slice(8, 16);

    const opcode = OPCODE_TABLE[opcodeBits];
    if (!opcode) {
      throw new Error("Unknown 4-bit opcode: " + opcodeBits);
    }

    const reg = parseInt(regBits, 2);
    const operand = parseInt(operandBits, 2);

    return {
      binary16: clean,
      formatted: formatBinary16(clean),
      opcodeBits: opcodeBits,
      regBits: regBits,
      operandBits: operandBits,
      opcode: opcode,
      reg: reg,
      operand: operand,
      assembly: opcode + " R" + reg + ", " + operand
    };
  }

  function randomInstruction(excludeHalt) {
    const allOpcodes = Object.keys(OPCODE_TABLE);
    const pool = excludeHalt
      ? allOpcodes.filter(function (b) { return OPCODE_TABLE[b] !== "HALT"; })
      : allOpcodes;
    const opBits = pool[randInt(0, pool.length - 1)];
    const mnemonic = OPCODE_TABLE[opBits];
    const reg = mnemonic === "HALT" ? 0 : randInt(0, 15);
    const operand = mnemonic === "HALT" ? 0 : randInt(1, 255);
    const bin16 = encode(opBits, reg, operand);
    return decode(bin16);
  }

  function normalizeAssembly(str) {
    const match = String(str || "")
      .trim()
      .toUpperCase()
      .match(/^([A-Z]+)\s+R?(\d{1,2})\s*,?\s*(\d{1,3})$/);
    if (!match) return null;
    return {
      opcode: match[1],
      reg: parseInt(match[2], 10),
      operand: parseInt(match[3], 10)
    };
  }

  // Question Type 1: Binary16 -> Assembly
  function createBinaryToAssemblyQuestion(preset) {
    const inst = preset || randomInstruction(true);
    return {
      level: 3,
      type: "bin_to_asm",
      topic: "DECODE 16-BIT INSTRUCTION",
      prompt: "Decode this 16-bit machine instruction into assembly (e.g. LOAD R2, 15):",
      code: inst.formatted,
      answer: inst.assembly,
      hint: "Split into [4-bit opcode | 4-bit register | 8-bit operand]. Check the Cheat Sheet for the opcode.",
      explanation:
        "Format: [4-bit opcode | 4-bit register | 8-bit operand]\n" +
        "1. Opcode  (" + inst.opcodeBits + ") = " + inst.opcode + "\n" +
        "2. Register(" + inst.regBits + ") = R" + inst.reg + " (decimal " + inst.reg + ")\n" +
        "3. Operand (" + inst.operandBits + ") = " + inst.operand + "\n" +
        "Assembly: " + inst.assembly,
      cheatSheet: CHEAT_SHEET,
      validate: function (userInput) {
        const parsed = normalizeAssembly(userInput);
        if (!parsed) return false;
        return (
          parsed.opcode === inst.opcode &&
          parsed.reg === inst.reg &&
          parsed.operand === inst.operand
        );
      }
    };
  }

  // Question Type 2: Assembly -> Binary16
  function createAssemblyToBinaryQuestion(preset) {
    const inst = preset || randomInstruction(true);
    return {
      level: 3,
      type: "asm_to_bin",
      topic: "ENCODE ASSEMBLY TO 16-BIT BINARY",
      prompt: "Encode this assembly instruction into its 16-bit binary representation (spaces optional):",
      code: inst.assembly,
      answer: inst.formatted,
      hint: "Convert the opcode to 4 bits, register " + inst.reg + " to 4 bits, and operand " + inst.operand + " to 8 bits.",
      explanation:
        "1. Opcode " + inst.opcode + " -> " + inst.opcodeBits + "\n" +
        "2. Register R" + inst.reg + " -> " + inst.regBits + "\n" +
        "3. Operand " + inst.operand + " -> " + inst.operandBits + "\n" +
        "16-bit binary: " + inst.formatted,
      cheatSheet: CHEAT_SHEET,
      validate: function (userInput) {
        const cleaned = String(userInput || "").trim().replace(/\s+/g, "");
        return /^[01]{16}$/.test(cleaned) && cleaned === inst.binary16;
      }
    };
  }

  // Question Type 3: Identify an individual field (opcode, register, or operand)
  function createFieldQuestion(fieldKind, preset) {
    const inst = preset || randomInstruction(false);
    const kind = fieldKind || ["opcode", "register", "operand"][randInt(0, 2)];

    if (kind === "opcode") {
      return {
        level: 3,
        type: "field_opcode",
        topic: "EXTRACT OPCODE FIELD",
        prompt: "Identify ONLY the opcode mnemonic from this 16-bit instruction:",
        code: inst.formatted,
        answer: inst.opcode,
        hint: "Read the leftmost 4 bits (" + inst.opcodeBits + ") and match them in the opcode table.",
        explanation:
          "Leftmost 4 bits = " + inst.opcodeBits + "\n" +
          "From opcode table: " + inst.opcodeBits + " = " + inst.opcode,
        cheatSheet: CHEAT_SHEET,
        validate: function (userInput) {
          return String(userInput || "").trim().toUpperCase() === inst.opcode;
        }
      };
    }

    if (kind === "register") {
      return {
        level: 3,
        type: "field_register",
        topic: "EXTRACT REGISTER FIELD",
        prompt: "Identify ONLY the register number (e.g. 2 or R2) from this 16-bit instruction:",
        code: inst.formatted,
        answer: "R" + inst.reg,
        hint: "Look at the middle 4-bit field (" + inst.regBits + ") and convert it to decimal.",
        explanation:
          "Middle 4 bits (bits 11..8) = " + inst.regBits + "\n" +
          "Decimal value = " + inst.reg + " (Register R" + inst.reg + ")",
        cheatSheet: CHEAT_SHEET,
        validate: function (userInput) {
          const cleaned = String(userInput || "").trim().toUpperCase().replace(/^R/, "");
          if (!/^\d{1,2}$/.test(cleaned)) return false;
          return parseInt(cleaned, 10) === inst.reg;
        }
      };
    }

    return {
      level: 3,
      type: "field_operand",
      topic: "EXTRACT OPERAND FIELD",
      prompt: "Identify ONLY the decimal operand value from this 16-bit instruction:",
      code: inst.formatted,
      answer: String(inst.operand),
      hint: "Convert the rightmost 8 bits (" + inst.operandBits + ") from binary to decimal.",
      explanation:
        "Rightmost 8 bits (bits 7..0) = " + inst.operandBits + "\n" +
        "Decimal value = " + inst.operand,
      cheatSheet: CHEAT_SHEET,
      validate: function (userInput) {
        const cleaned = String(userInput || "").trim();
        if (!/^\d{1,3}$/.test(cleaned)) return false;
        return parseInt(cleaned, 10) === inst.operand;
      }
    };
  }

  function generateQuestions() {
    const builders = [
      function () { return createBinaryToAssemblyQuestion(); },
      function () { return createAssemblyToBinaryQuestion(); },
      function () { return createFieldQuestion("opcode"); },
      function () { return createFieldQuestion("register"); },
      function () { return createFieldQuestion("operand"); }
    ];
    return shuffle(builders).map(function (fn) { return fn(); });
  }

  const api = {
    OPCODE_TABLE: OPCODE_TABLE,
    CHEAT_SHEET: CHEAT_SHEET,
    encode: encode,
    decode: decode,
    formatBinary16: formatBinary16,
    generateQuestions: generateQuestions,
    createBinaryToAssemblyQuestion: createBinaryToAssemblyQuestion,
    createAssemblyToBinaryQuestion: createAssemblyToBinaryQuestion,
    createFieldQuestion: createFieldQuestion
  };

  global.Instructions = api;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})(typeof window !== "undefined" ? window : globalThis);
