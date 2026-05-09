/*
  RISC-II-8 starter ISA

  Instruction byte format for this first simulator pass:
    [7:6] opcode
    [5:4] rd
    [3:2] rs1
    [1:0] rs2_or_imm2

  Opcodes:
    00 ADD  rd = rs1 + rs2
    01 ADDI rd = rs1 + imm2
    10 LD   rd = RAM[rs1]
    11 HLT  halt

  This is intentionally small so the simulator framework works first.
  We can replace this with the final RISC-II-8 ISA once defined.
*/

const ISA = Object.freeze({  // freeze makes the object read only
  OPCODE: {
    ADD: 0b00,
    ADDI: 0b01,
    LD: 0b10,
    HLT: 0b11,
  },

  decode(byte) {
    const op = (byte >>> 6) & 0b11;
    const rd = (byte >>> 4) & 0b11;
    const rs1 = (byte >>> 2) & 0b11;
    const rs2 = byte & 0b11;
    const imm2 = byte & 0b11;

    let mnemonic = "???";
    if (op === this.OPCODE.ADD) mnemonic = "ADD";
    if (op === this.OPCODE.ADDI) mnemonic = "ADDI";
    if (op === this.OPCODE.LD) mnemonic = "LD";
    if (op === this.OPCODE.HLT) mnemonic = "HLT";

    return { byte, op, rd, rs1, rs2, imm2, mnemonic };
  },

  disassemble(byte) {
    const i = this.decode(byte);
    switch (i.op) {
      case this.OPCODE.ADD: return `ADD  R${i.rd}, R${i.rs1}, R${i.rs2}`;
      case this.OPCODE.ADDI: return `ADDI R${i.rd}, R${i.rs1}, ${i.imm2}`;
      case this.OPCODE.LD: return `LD   R${i.rd}, [R${i.rs1}]`;
      case this.OPCODE.HLT: return "HLT";
      default: return "???";
    }
  },
});