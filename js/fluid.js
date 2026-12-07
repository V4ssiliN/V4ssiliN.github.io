/**
 * Moteur physique fluide inspiré d'Apple (WWDC 2018 - Designing Fluid Interfaces)
 * - Ressorts paramétrés par `damping` (ratio d'amortissement) et `response` (secondes)
 * - Interruptibles à tout instant avec conservation de la vélocité courante
 * - Projection d'inertie exponentielle d'Apple (`project`)
 * - Résistance progressive aux bords (`rubberband`)
 * - Respect natif de `prefers-reduced-motion: reduce`
 */

const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

export function prefersReducedMotion() {
  return reducedMotionQuery.matches;
}

/**
 * Résistance progressive aux limites (Apple Rubber-banding)
 */
export function rubberband(overshoot, dimension, constant = 0.55) {
  if (dimension <= 0 || overshoot === 0) return 0;
  const abs = Math.abs(overshoot);
  const resisted = (abs * dimension * constant) / (dimension + constant * abs);
  return overshoot < 0 ? -resisted : resisted;
}

/**
 * Projection du point d'atterrissage à partir de la vitesse de relâchement (px/s)
 * Formule exacte WWDC Designing Fluid Interfaces
 */
export function projectMomentum(initialVelocity, decelerationRate = 0.998) {
  return ((initialVelocity / 1000) * decelerationRate) / (1 - decelerationRate);
}

/**
 * Ressort 1D continu et interruptible piloté par `requestAnimationFrame`.
 * @param {number} initialValue
 * @param {(value: number, velocity: number) => void} onUpdate
 */
export class SpringValue {
  constructor(initialValue, onUpdate) {
    this.value = initialValue;
    this.target = initialValue;
    this.velocity = 0;
    this.dampingRatio = 1.0;
    this.response = 0.36;
    this.onUpdate = onUpdate;
    this.onComplete = null;
    this._rafId = null;
    this._lastTime = 0;
  }

  /**
   * Positionne immédiatement sans animation (ex: suivi 1:1 du pointeur)
   */
  set(value, velocity = 0) {
    this.stop();
    this.value = value;
    this.target = value;
    this.velocity = velocity;
    this.onUpdate(this.value, this.velocity);
  }

  /**
   * Anime vers `target` depuis la position et la vitesse actuelles (100% interruptible)
   */
  animateTo(
    target,
    { damping = 1.0, response = 0.36, velocity = null, onComplete = null } = {}
  ) {
    this.target = target;
    this.dampingRatio = Math.max(0.1, damping);
    this.response = Math.max(0.05, response);
    if (velocity !== null && Number.isFinite(velocity)) {
      this.velocity = velocity;
    }
    this.onComplete = onComplete;

    if (prefersReducedMotion()) {
      this.stop();
      this.value = target;
      this.velocity = 0;
      this.onUpdate(this.value, 0);
      if (this.onComplete) this.onComplete();
      return;
    }

    if (this._rafId === null) {
      this._lastTime = performance.now();
      this._rafId = requestAnimationFrame((now) => this._tick(now));
    }
  }

  stop() {
    if (this._rafId !== null) {
      cancelAnimationFrame(this._rafId);
      this._rafId = null;
    }
  }

  _tick(now) {
    const rawDt = (now - this._lastTime) / 1000;
    this._lastTime = now;
    // Découpage en sous-pas stables pour les écrans 60Hz-120Hz+
    const dt = Math.min(Math.max(rawDt, 0.001), 0.064);
    const steps = Math.ceil(dt / 0.008);
    const stepDt = dt / steps;

    const omega = (2 * Math.PI) / this.response;
    const stiffness = omega * omega;
    const dampingCoeff = 2 * this.dampingRatio * omega;

    for (let i = 0; i < steps; i++) {
      const displacement = this.value - this.target;
      const springForce = -stiffness * displacement;
      const dampingForce = -dampingCoeff * this.velocity;
      const acceleration = springForce + dampingForce;

      this.velocity += acceleration * stepDt;
      this.value += this.velocity * stepDt;
    }

    const isSettled =
      Math.abs(this.value - this.target) < 0.25 && Math.abs(this.velocity) < 3;

    if (isSettled) {
      this.value = this.target;
      this.velocity = 0;
      this._rafId = null;
      this.onUpdate(this.value, 0);
      if (this.onComplete) {
        const cb = this.onComplete;
        this.onComplete = null;
        cb();
      }
      return;
    }

    this.onUpdate(this.value, this.velocity);
    this._rafId = requestAnimationFrame((nextNow) => this._tick(nextNow));
  }
}

/**
 * Historique court des mouvements du pointeur pour calculer la vélocité exacte au relâchement (px/s)
 */
export class VelocityTracker {
  constructor() {
    this.samples = [];
  }

  reset() {
    this.samples.length = 0;
  }

  addPoint(x, y, time = performance.now()) {
    this.samples.push({ x, y, time });
    const cutoff = time - 100;
    while (this.samples.length > 2 && this.samples[0].time < cutoff) {
      this.samples.shift();
    }
  }

  getVelocity() {
    if (this.samples.length < 2) return { vx: 0, vy: 0 };
    const first = this.samples[0];
    const last = this.samples[this.samples.length - 1];
    const dt = (last.time - first.time) / 1000;
    if (dt <= 0.004) return { vx: 0, vy: 0 };
    return {
      vx: (last.x - first.x) / dt,
      vy: (last.y - first.y) / dt
    };
  }
}
