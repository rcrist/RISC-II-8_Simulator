function setup() {
  const canvas = createCanvas(900, 760);
  canvas.parent("canvas-holder");
  textFont("monospace");
}

function draw() {
  background(11, 16, 32);

  if (running && !cpu.halted && millis() - lastStepMs > 1000 / runHz) {
    cpu.step();
    lastStepMs = millis();
  }

  drawCPUBlock(40, 40, 820, 660);
  drawRegisters(70, 370);
  drawProgramMemory(560, 110);
  drawRam(560, 360);
  drawStatus(290, 590);
}

function drawCPUBlock(x, y, w, h) {
  stroke(55, 65, 81);
  fill(31, 41, 55);
  rect(x, y, w, h, 14);
  noStroke();
  fill(229, 231, 235);
  textSize(22);
  text("RISC-II-8 CPU", x + 24, y + 38);

  drawBox(x + 30, y + 70, 180, 70, "PC", hex8(cpu.pc));
  drawBox(x + 250, y + 70, 220, 70, "Instruction Register", hex8(cpu.ir));
  drawBox(x + 30, y + 220, 180, 70, "ALU", "8-bit");
  drawBox(x + 250, y + 220, 220, 70, "Control", cpu.halted ? "HALT" : "RUN");

  stroke(56, 189, 248);
  strokeWeight(2);
  line(x + 210, y + 105, x + 250, y + 105);
  line(x + 470, y + 105, x + 510, y + 105);
  line(x + 210, y + 255, x + 250, y + 255);
  strokeWeight(1);
}

function drawBox(x, y, w, h, title, value) {
  stroke(75, 85, 99);
  fill(17, 24, 39);
  rect(x, y, w, h, 10);
  noStroke();
  fill(156, 163, 175);
  textSize(13);
  text(title, x + 12, y + 22);
  fill(229, 231, 235);
  textSize(18);
  text(value, x + 12, y + 50);
}

function drawRegisters(x, y) {
  fill(229, 231, 235);
  noStroke();
  textSize(18);
  text("Registers", x, y - 16);
  for (let i = 0; i < 4; i++) {
    drawBox(x, y + i * 64, 180, 54, `R${i}`, hex8(cpu.registers[i]));
  }
}

function drawProgramMemory(x, y) {
  fill(229, 231, 235);
  noStroke();
  textSize(22);
  text("Program Memory", x, y - 16);
  for (let i = 0; i < 8; i++) {
    const addr = (cpu.pc + i) & 0xff;
    const marker = i === 0 ? ">" : " ";
    drawMemoryLine(x, y + 14 + i * 22, marker, addr, cpu.program[addr], ISA.disassemble(cpu.program[addr]));
  }
}

function drawRam(x, y) {
  fill(229, 231, 235);
  noStroke();
  textSize(22);
  text("RAM", x, y - 16);
  for (let i = 0; i < 8; i++) {
    drawMemoryLine(x, y + 14 + i * 22, " ", i, cpu.ram[i], "");
  }
}

function drawMemoryLine(x, y, marker, addr, value, comment) {
  noStroke();
  fill(156, 163, 175);
  textSize(16);
  text(`${marker} ${hex8(addr)}  ${hex8(value)}  ${comment}`, x, y);
}

function drawStatus(x, y) {
  drawBox(x, y, 400, 90, "Status", `cycles=${cpu.cycles}  ${cpu.halted ? "HALTED" : "READY"}`);
  fill(156, 163, 175);
  noStroke();
  textSize(14);
  text(cpu.lastTrace, x + 12, y + 72);
}
