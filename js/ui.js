let cpu = new CPU8();
let running = false;
let runHz = 4;
let lastStepMs = 0;

const starterProgram = `; RISC-II-8 starter program
; Instruction format: [op][rd][rs1][rs2/imm2]
; ADDI R1, R0, 2
0x52
; ADDI R2, R1, 1
0x69
; ADD R3, R1, R2
0x36
; HLT
0xC0
`;

window.addEventListener("DOMContentLoaded", () => {
  const programText = document.getElementById("programText");
  programText.value = starterProgram;

  document.getElementById("resetBtn").addEventListener("click", () => {
    cpu.reset();
    running = false;
  });

  document.getElementById("loadBtn").addEventListener("click", () => {
    try {
      cpu.loadProgram(parseProgramText(programText.value));
    } catch (err) {
      cpu.lastTrace = err.message;
    }
  });

  document.getElementById("stepBtn").addEventListener("click", () => cpu.step());
  document.getElementById("runBtn").addEventListener("click", () => { running = true; });
  document.getElementById("stopBtn").addEventListener("click", () => { running = false; });

  cpu.loadProgram(parseProgramText(programText.value));
});
