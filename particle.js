class Particle {
  constructor(moonRadius) {
    this.moonRadius = moonRadius;

    let p = p5.Vector.random3D();
    this.pos = p.mult(random(this.moonRadius * 0.35, this.moonRadius));
    this.r = random(1.3, 3.3);

    let baseHue = random(40, 60);
    if (random() < 0.2) baseHue = random(20, 40);
    this.hue = baseHue;
  }


  checkVisibility(currentPhaseValue, phaseState) {
    
    if (phaseState === 1) return 255;
    
    if (phaseState === 3) return 0;

    let shadowX = map(
      currentPhaseValue, 0, 1,
      this.moonRadius * 0.8,
      this.moonRadius * 4.2
    );
    let shadowR = this.moonRadius * 2.78;

    let d = dist(
      this.pos.x, this.pos.y, this.pos.z,
      shadowX, 0, 0
    );
    let intensity = d - shadowR;

    let alpha = 1 / (1 + Math.exp(-intensity * 0.092));
    return alpha * 255;
  }

  display(energyLevel, currentPhaseValue, phaseState) {
    let a = this.checkVisibility(currentPhaseValue, phaseState);
    if (a < 8) return;

    push();
    translate(this.pos.x, this.pos.y, this.pos.z);

    let baseSat = map(currentPhaseValue, 0, 1, 22, 30);
    let saturation = baseSat + energyLevel * 10;
    let brightness = map(a, 0, 255, 38, 100);

    let distF = map(
      this.pos.mag(),
      this.moonRadius * 0.35,
      this.moonRadius,
      1, 1.6, true
    );

    fill(this.hue, saturation, brightness * distF, a);
    box(this.r);

    pop();
  }
}
