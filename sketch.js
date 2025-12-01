let moonPhase = 0;          
let currentPhaseValue = 1.0;
let particles = [];

const NUM_PARTICLES = 12000;
const MOON_RADIUS = 150;

const WAXING_DURATION = 260;
const WANING_DURATION = 260;
const FULL_MOON_PHASE_DURATION = 30;
const NEW_MOON_PHASE_DURATION  = 40;

let phaseState = 1; // 0: Waxing  1: Full  2: Waning  3: New
let stateTimer = 0;

function easeInOut(t) {
  t = constrain(t, 0, 1);
  return t * t * (3 - 2 * t);
}

function setup() {
  createCanvas(windowWidth, windowHeight, WEBGL);
  colorMode(HSB, 360, 100, 100, 255);
  noStroke();

  for (let i = 0; i < NUM_PARTICLES; i++) {
    particles.push(new Particle(MOON_RADIUS));
  }
}

function draw() {
  background(0);

  switch (phaseState) {
    case 0:
      stateTimer++;
      currentPhaseValue = easeInOut(stateTimer / WAXING_DURATION);
      if (stateTimer >= WAXING_DURATION) {
        currentPhaseValue = 1;
        phaseState = 1;
        stateTimer = 0;
      }
      break;

    case 1:
      stateTimer++;
      if (stateTimer >= FULL_MOON_PHASE_DURATION) {
        phaseState = 2;
        stateTimer = 0;
      }
      break;

    case 2:
      stateTimer++;
      currentPhaseValue = 1 - easeInOut(stateTimer / WANING_DURATION);
      if (stateTimer >= WANING_DURATION) {
        currentPhaseValue = 0;
        phaseState = 3;
        stateTimer = 0;
      }
      break;

    case 3:
      stateTimer++;
      if (stateTimer >= NEW_MOON_PHASE_DURATION) {
        phaseState = 0;
        stateTimer = 0;
      }
      break;
  }

  moonPhase = currentPhaseValue;

  let energyLevel = 0.2 + 0.8 * moonPhase;

  let phaseOffset = map(moonPhase, 0, 1, -0.3, 0.3);
  
  let breathe = 1 + 0.03 * sin(frameCount * 0.02) + map(noise(frameCount * 0.005), 0, 1, -0.005, 0.005);

  rotateX(frameCount * 0.0007);
  rotateY(frameCount * 0.002 + phaseOffset * 0.25);
  rotateZ(sin(frameCount * 0.0015) * 0.1 + phaseOffset * 0.5);
  
  scale(breathe);

  for (let p of particles) {
    p.display(energyLevel, currentPhaseValue, phaseState);
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
