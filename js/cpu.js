class CPU8 {
  constructor() {
    this.reset();
  }

  reset() {
    this.pc = 0;
    this.ir = 0;
    this.registers = new Uint8Array(4);
    this.ram = new Uint8Array(256);
    this.program = new Uint8Array(256);
    this.halted = false;
    this.cycles = 0;
    this.lastTrace = "RESET";
  }

  loadProgram(bytes) {
    this.program.fill(0);
    for (let i = 0; i < Math.min(bytes.length, 256); i++) {
      this.program[i] = bytes[i] & 0xff;
    }
    this.pc = 0;
    this.halted = false;
    this.cycles = 0;
    this.lastTrace = `Loaded ${Math.min(bytes.length, 256)} byte(s)`;
  }

  step() {
    if (this.halted) {
      this.lastTrace = "CPU halted";
      return;
    }

    const fetchPc = this.pc;
    this.ir = this.program[this.pc];
    this.pc = (this.pc + 1) & 0xff;

    const i = ISA.decode(this.ir);
    const r = this.registers;

    switch (i.op) {
      case ISA.OPCODE.ADD:
        r[i.rd] = (r[i.rs1] + r[i.rs2]) & 0xff;
        break;
      case ISA.OPCODE.ADDI:
        r[i.rd] = (r[i.rs1] + i.imm2) & 0xff;
        break;
      case ISA.OPCODE.LD:
        r[i.rd] = this.ram[r[i.rs1]];
        break;
      case ISA.OPCODE.HLT:
        this.halted = true;
        break;
      default:
        this.halted = true;
        break;
    }

    this.cycles++;
    this.lastTrace = `${hex8(fetchPc)}: ${ISA.disassemble(this.ir)}`;
  }
}

function parseProgramText(text) {
  return text
    .split(/\r?\n/)
    .map(line => line.replace(/;.*/, "").replace(/#.*/, "").trim())
    .filter(Boolean)
    .map(token => {
      let value;
      if (/^0b[01]+$/i.test(token)) value = parseInt(token.slice(2), 2);
      else if (/^0x[0-9a-f]+$/i.test(token)) value = parseInt(token, 16);
      else value = parseInt(token, 16);
      if (!Number.isFinite(value) || value < 0 || value > 255) {
        throw new Error(`Invalid program byte: ${token}`);
      }
      return value;
    });
}

function hex8(v) {
  return "0x" + (v & 0xff).toString(16).toUpperCase().padStart(2, "0");
}
