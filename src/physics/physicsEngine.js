/**
 * FORCE LAB — Central Physics Engine
 * Authoritative implementations for IB Diploma Physics (Tsokos 7th Ed, Chapter 2)
 */

export const EARTH_G = 9.81;
export const MOON_G = 1.62;
export const VENUS_G = 8.87;

/**
 * Calculates weight W = mg
 */
export function calcWeight(m, g = EARTH_G) {
  const mass = Math.max(0, parseFloat(m) || 0);
  const grav = Math.max(0, parseFloat(g) || 0);
  return {
    mass,
    g: grav,
    weight: mass * grav
  };
}

/**
 * Calculates Hooke's Law spring force T = kx
 */
export function calcSpringForce(k, x) {
  const springConstant = Math.max(0, parseFloat(k) || 0);
  const extension = parseFloat(x) || 0; // can be + (extension) or - (compression)
  const force = springConstant * Math.abs(extension);
  return {
    k: springConstant,
    x: extension,
    force,
    isExtension: extension >= 0
  };
}

/**
 * Calculates Stokes' Law Drag Force F_D = 6 * pi * eta * r * v
 */
export function calcDragForce(eta, r, v) {
  const viscosity = Math.max(0, parseFloat(eta) || 0);
  const radius = Math.max(0, parseFloat(r) || 0);
  const speed = Math.max(0, parseFloat(v) || 0);
  const force = 6 * Math.PI * viscosity * radius * speed;
  return {
    eta: viscosity,
    r: radius,
    v: speed,
    force
  };
}

/**
 * Calculates Buoyant Force F_B = rho * g * V_imm
 */
export function calcBuoyantForce(rhoFluid, Vimm, g = EARTH_G) {
  const density = Math.max(0, parseFloat(rhoFluid) || 0);
  const volume = Math.max(0, parseFloat(Vimm) || 0);
  const grav = Math.max(0, parseFloat(g) || 0);
  const force = density * grav * volume;
  return {
    rhoFluid: density,
    Vimm: volume,
    g: grav,
    force
  };
}

/**
 * Calculates Iceberg Submerged Fraction (Worked Example 2.4)
 * V_imm / V = rho_ice / rho_water
 */
export function calcIcebergSubmerged(rhoIce = 920, rhoWater = 1020) {
  const fraction = rhoIce / rhoWater;
  return {
    rhoIce,
    rhoWater,
    fraction,
    percentage: (fraction * 100).toFixed(1)
  };
}

/**
 * Calculates Falling Sphere Terminal Velocity (Worked Example 2.5)
 * v_term = (2 / 9) * (rho_body - rho_fluid) * r^2 * g / eta
 */
export function calcTerminalVelocitySphere(r, rhoBody, rhoFluid, eta, g = EARTH_G, includeBuoyancy = true) {
  const radius = Math.max(0, parseFloat(r) || 0);
  const densityBody = Math.max(0, parseFloat(rhoBody) || 0);
  const densityFluid = Math.max(0, parseFloat(rhoFluid) || 0);
  const viscosity = Math.max(0, parseFloat(eta) || 0.001);
  const grav = Math.max(0, parseFloat(g) || 0);

  if (viscosity <= 0) return 0;

  const deltaRho = includeBuoyancy ? (densityBody - densityFluid) : densityBody;
  if (deltaRho <= 0) return 0; // Sinks only if heavier than fluid

  const vTerm = (2 / 9) * (deltaRho * Math.pow(radius, 2) * grav) / viscosity;
  return {
    radius,
    rhoBody: densityBody,
    rhoFluid: densityFluid,
    viscosity,
    vTerm
  };
}

/**
 * Friction Engine for Block Pulling Simulator (Section 2.1 / 2.2)
 * f_s = F (if F <= f_s_max), f_s_max = mu_s * R, f_d = mu_d * R (if F > f_s_max)
 */
export function calcFrictionState(Fapplied, R, mu_s, mu_d, m) {
  const F = Math.max(0, parseFloat(Fapplied) || 0);
  const normal = Math.max(0, parseFloat(R) || 0);
  const mus = Math.max(0, parseFloat(mu_s) || 0);
  const mud = Math.min(mus, Math.max(0, parseFloat(mu_d) || 0));
  const mass = Math.max(0.1, parseFloat(m) || 1);

  const fsMax = mus * normal;
  const fd = mud * normal;

  if (F <= fsMax) {
    return {
      state: 'STATIC',
      frictionForce: F,
      fsMax,
      fd,
      netForce: 0,
      acceleration: 0,
      isMoving: false
    };
  } else {
    const netF = F - fd;
    const accel = netF / mass;
    return {
      state: 'DYNAMIC',
      frictionForce: fd,
      fsMax,
      fd,
      netForce: netF,
      acceleration: accel,
      isMoving: true
    };
  }
}

/**
 * Incline Dynamics (Section 2.2)
 * Component breakdown on inclined plane at angle theta
 */
export function calcInclineDynamics(m, thetaDeg, mu_s = 0, mu_d = 0, g = EARTH_G) {
  const mass = Math.max(0.1, parseFloat(m) || 1);
  const angleRad = (Math.max(0, Math.min(90, parseFloat(thetaDeg) || 0)) * Math.PI) / 180;
  const grav = Math.max(0, parseFloat(g) || 0);
  const mus = Math.max(0, parseFloat(mu_s) || 0);
  const mud = Math.min(mus, Math.max(0, parseFloat(mu_d) || 0));

  const weight = mass * grav;
  const W_parallel = weight * Math.sin(angleRad); // down plane
  const W_perp = weight * Math.cos(angleRad);     // into plane
  const R = W_perp;                               // Normal force

  const fsMax = mus * R;
  const fd = mud * R;

  // Slip threshold angle: tan(theta_max) = mu_s
  const slipAngleDeg = (Math.atan(mus) * 180) / Math.PI;

  let isSliding = W_parallel > fsMax;
  let frictionForce = isSliding ? fd : W_parallel;
  let netForceDownPlane = isSliding ? W_parallel - fd : 0;
  let accel = netForceDownPlane / mass;

  return {
    mass,
    thetaDeg,
    angleRad,
    weight,
    W_parallel,
    W_perp,
    R,
    fsMax,
    fd,
    frictionForce,
    netForceDownPlane,
    accel,
    isSliding,
    slipAngleDeg
  };
}

/**
 * Elevator Normal Force (Worked Examples 2.8 & 2.9)
 * R = m(g + a) for upward acceleration / downward deceleration
 * R = m(g - a) for downward acceleration / upward deceleration
 */
export function calcElevatorNormalForce(m, g = EARTH_G, a = 0, accelDir = 'up') {
  const mass = Math.max(0.1, parseFloat(m) || 70);
  const grav = parseFloat(g) || 9.81;
  const accelVal = parseFloat(a) || 0;

  let effectiveA = 0;
  if (accelDir === 'up') {
    effectiveA = accelVal;
  } else if (accelDir === 'down') {
    effectiveA = -accelVal;
  }

  const normalForce = mass * (grav + effectiveA);
  const apparentWeightKg = normalForce / grav;

  let feeling = 'NORMAL';
  if (normalForce > mass * grav + 0.1) feeling = 'HEAVIER';
  else if (normalForce < mass * grav - 0.1) feeling = 'LIGHTER';
  if (normalForce <= 0) feeling = 'WEIGHTLESS';

  return {
    mass,
    g: grav,
    a: accelVal,
    effectiveA,
    normalForce: Math.max(0, normalForce),
    apparentWeightKg: Math.max(0, apparentWeightKg),
    feeling
  };
}

/**
 * Atwood Machine Calculations (Worked Example 2.10)
 * a = g * (M - m) / (M + m)
 * T = 2 * M * m * g / (M + m)
 */
export function calcAtwoodMachine(m1, m2, g = EARTH_G) {
  const m = Math.max(0.01, parseFloat(m1) || 4);
  const M = Math.max(0.01, parseFloat(m2) || 6);
  const grav = parseFloat(g) || 9.81;

  const smallMass = Math.min(m, M);
  const largeMass = Math.max(m, M);

  const accel = (grav * (largeMass - smallMass)) / (largeMass + smallMass);
  const tension = (2 * largeMass * smallMass * grav) / (largeMass + smallMass);

  return {
    m: smallMass,
    M: largeMass,
    accel,
    tension,
    m1IsLighter: m <= M
  };
}

/**
 * Connected Blocks Lab (Section 2.2)
 * Two blocks on horizontal frictionless surface pulled by force F
 */
export function calcConnectedBlocks(m1, m2, F_applied) {
  const mass1 = Math.max(0.1, parseFloat(m1) || 4);
  const mass2 = Math.max(0.1, parseFloat(m2) || 6);
  const F = Math.max(0, parseFloat(F_applied) || 100);

  const totalMass = mass1 + mass2;
  const accel = F / totalMass;
  const tension = mass1 * accel; // tension pulling the trailing mass m1

  return {
    m1: mass1,
    m2: mass2,
    totalMass,
    F,
    accel,
    tension
  };
}

/**
 * Stacked Blocks Friction System (Worked Examples 2.12 & 2.13)
 * Top block m1 (4kg) on bottom block m2 (6kg), force F on m2, static mu_s (0.60), dynamic mu_d (0.50)
 */
export function calcStackedBlocks(m1, m2, F_applied, mu_s = 0.60, mu_d = 0.50, g = EARTH_G) {
  const topM = Math.max(0.1, parseFloat(m1) || 4);
  const botM = Math.max(0.1, parseFloat(m2) || 6);
  const F = Math.max(0, parseFloat(F_applied) || 0);
  const mus = Math.max(0, parseFloat(mu_s) || 0.60);
  const mud = Math.min(mus, Math.max(0, parseFloat(mu_d) || 0.50));
  const grav = parseFloat(g) || 9.81;

  const normalBetween = topM * grav;
  const fsMax = mus * normalBetween;

  // Maximum F before relative sliding starts:
  // a_max_together = fsMax / topM = mus * g
  // F_max = (topM + botM) * a_max_together = (topM + botM) * mus * g
  const F_max_together = (topM + botM) * mus * grav;

  if (F <= F_max_together) {
    const accel = F / (topM + botM);
    const frictionForce = topM * accel;
    return {
      state: 'TOGETHER',
      topM,
      botM,
      F,
      fsMax,
      F_max_together,
      frictionForce,
      accelTop: accel,
      accelBot: accel,
      isSliding: false
    };
  } else {
    const frictionForce = mud * normalBetween;
    const accelTop = frictionForce / topM;
    const accelBot = (F - frictionForce) / botM;
    return {
      state: 'SLIDING',
      topM,
      botM,
      F,
      fsMax,
      F_max_together,
      frictionForce,
      accelTop,
      accelBot,
      isSliding: true
    };
  }
}

/**
 * Circular Motion Relations (Section 2.3)
 * Syncs T, f, omega, v, a_c, F_c given radius r and one primary parameter
 */
export function calcCircularMotion({ r = 2.0, v = null, omega = null, f = null, T = null, m = 1.0 }) {
  const radius = Math.max(0.01, parseFloat(r) || 2.0);
  const mass = Math.max(0.01, parseFloat(m) || 1.0);

  let period = 2.0;
  let freq = 0.5;
  let angSpeed = Math.PI;
  let linSpeed = angSpeed * radius;

  if (v !== null && v !== undefined && parseFloat(v) > 0) {
    linSpeed = parseFloat(v);
    angSpeed = linSpeed / radius;
    period = (2 * Math.PI * radius) / linSpeed;
    freq = 1 / period;
  } else if (omega !== null && omega !== undefined && parseFloat(omega) > 0) {
    angSpeed = parseFloat(omega);
    linSpeed = angSpeed * radius;
    period = (2 * Math.PI) / angSpeed;
    freq = 1 / period;
  } else if (f !== null && f !== undefined && parseFloat(f) > 0) {
    freq = parseFloat(f);
    period = 1 / freq;
    angSpeed = 2 * Math.PI * freq;
    linSpeed = angSpeed * radius;
  } else if (T !== null && T !== undefined && parseFloat(T) > 0) {
    period = parseFloat(T);
    freq = 1 / period;
    angSpeed = (2 * Math.PI) / period;
    linSpeed = angSpeed * radius;
  }

  const centripetalAccel = Math.pow(linSpeed, 2) / radius;
  const centripetalForce = mass * centripetalAccel;

  return {
    r: radius,
    m: mass,
    T: period,
    f: freq,
    omega: angSpeed,
    v: linSpeed,
    a_c: centripetalAccel,
    F_c: centripetalForce
  };
}

/**
 * Circular Road Maximum Speed (Worked Example 2.16)
 * v_max = sqrt(mu_s * g * r)
 */
export function calcCircularRoadSpeed(mu_s, r, m = 1100, g = EARTH_G) {
  const mus = Math.max(0.01, parseFloat(mu_s) || 0.70);
  const radius = Math.max(1, parseFloat(r) || 95);
  const mass = Math.max(1, parseFloat(m) || 1100);
  const grav = parseFloat(g) || 9.81;

  const fMax = mus * mass * grav;
  const vMax = Math.sqrt(mus * grav * radius);

  return {
    mus,
    r: radius,
    m: mass,
    g: grav,
    fMax,
    vMax,
    vMaxKmh: vMax * 3.6
  };
}

/**
 * Vertical Circular Motion Tensions (Worked Example 2.18)
 * T_bottom = m*(v^2/r + g)
 * T_top = m*(v^2/r - g)
 * Slack condition: v^2 > g*r
 */
export function calcVerticalCircle(m, r, v, g = EARTH_G) {
  const mass = Math.max(0.01, parseFloat(m) || 1.0);
  const radius = Math.max(0.1, parseFloat(r) || 1.0);
  const speed = Math.max(0, parseFloat(v) || 4.0);
  const grav = parseFloat(g) || 9.81;

  const a_c = Math.pow(speed, 2) / radius;

  const T_bottom = mass * (a_c + grav);
  const T_top = mass * (a_c - grav);
  const T_side = mass * a_c;

  const vMinTop = Math.sqrt(grav * radius);
  const goesSlack = T_top < 0;

  return {
    m: mass,
    r: radius,
    v: speed,
    a_c,
    T_bottom: Math.max(0, T_bottom),
    T_top: goesSlack ? 0 : T_top,
    T_side,
    vMinTop,
    goesSlack
  };
}
