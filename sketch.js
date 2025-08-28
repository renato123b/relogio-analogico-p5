const SIZE = 400;    // tamanho do canvas
const R = 140;       // raio do relógio (para marcações)
const CX = SIZE/2;
const CY = SIZE/2;

function setup() {
  const c = createCanvas(SIZE, SIZE);
  c.parent("p5-holder");
  angleMode(RADIANS);
  strokeCap(ROUND);
}

function draw() {
  background(245);
  translate(CX, CY);

  // Moldura
  noFill();
  stroke(20);
  strokeWeight(4);
  circle(0, 0, R * 2 + 20);

  // Mostrador
  strokeWeight(2);
  stroke(40);
  circle(0, 0, R * 2);

  // Marcas dos minutos/horas
  for (let i = 0; i < 60; i++) {
    const ang = TWO_PI * (i / 60) - HALF_PI;
    const isHour = i % 5 === 0;
    const len = isHour ? 16 : 8;
    const r1 = R - len;
    const r2 = R;
    strokeWeight(isHour ? 3 : 1);
    line(Math.cos(ang) * r1, Math.sin(ang) * r1, Math.cos(ang) * r2, Math.sin(ang) * r2);
  }

  // Horário atual
  const s = second();
  const m = minute();
  const h = hour() % 12;

  // Ângulos (com suavização simples para minuto/hora)
  const angS = TWO_PI * (s / 60) - HALF_PI;
  const angM = TWO_PI * ((m + s / 60) / 60) - HALF_PI;
  const angH = TWO_PI * ((h + m / 60 + s / 3600) / 12) - HALF_PI;

  // Ponteiro das horas
  stroke(30);
  strokeWeight(6);
  line(0, 0, Math.cos(angH) * (R * 0.5), Math.sin(angH) * (R * 0.5));

  // Ponteiro dos minutos
  stroke(30);
  strokeWeight(4);
  line(0, 0, Math.cos(angM) * (R * 0.75), Math.sin(angM) * (R * 0.75));

  // Ponteiro dos segundos
  stroke(200, 0, 0);
  strokeWeight(2);
  line(0, 0, Math.cos(angS) * (R * 0.9), Math.sin(angS) * (R * 0.9));

  // Centro
  noStroke();
  fill(20);
  circle(0, 0, 8);
}
