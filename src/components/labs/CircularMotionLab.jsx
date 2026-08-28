import { useState, useEffect, useRef } from 'react';
import { calcCircularMotion } from '../../physics/physicsEngine';
import { MathTex } from '../common/MathTex';
import { Callout } from '../common/Callout';
import { WorkedExample } from '../common/WorkedExample';

/**
 * CircularMotionLab component (Section 2.3 - Circular Motion Fundamentals & Derivations)
 */
export const CircularMotionLab = () => {
  const [radius, setRadius] = useState(2.0); // m
  const [speed, setSpeed] = useState(4.0); // m/s
  const mass = 1.0; // kg
  const [isPlaying, setIsPlaying] = useState(true);
  const [angleRad, setAngleRad] = useState(0);

  const motion = calcCircularMotion({ r: radius, v: speed, m: mass });

  const requestRef = useRef();

  useEffect(() => {
    if (!isPlaying) return;
    const animate = () => {
      setAngleRad((prev) => (prev + motion.omega * 0.02) % (2 * Math.PI));
      requestRef.current = requestAnimationFrame(animate);
    };
    requestRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(requestRef.current);
  }, [isPlaying, motion.omega]);

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs my-6">
      <h3 className="text-lg font-bold text-slate-900 mb-1">CIRCULAR MOTION & ANGULAR SPEED MASTER LAB</h3>
      <p className="text-xs text-slate-600 mb-4">
        Even at constant speed <MathTex tex="v" />, velocity direction changes continuously, producing inward centripetal acceleration <MathTex tex="a_c = \frac{v^2}{r} = \omega^2 r" />.
      </p>

      {/* Critical Misconceptions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <Callout type="misconception" title="CENTRIPETAL FORCE MISCONCEPTION">
          Centripetal force is <strong>NOT a new force</strong>! It is the name given to the net inward resultant force provided by real forces (like friction, tension, or normal force). <strong>Never put "centripetal force" as an extra force on an FBD!</strong>
        </Callout>
        <Callout type="misconception" title="CENTRIFUGAL FORCE MISCONCEPTION">
          There is <strong>no real force</strong> pushing the object outward in standard inertial frames. Do NOT add a "centrifugal force" to the FBD!
        </Callout>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center mb-6">
        {/* Controls */}
        <div className="md:col-span-5 space-y-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
          <div>
            <label className="flex justify-between text-xs font-bold text-slate-700 mb-1">
              <span>Radius (<MathTex tex="r" />)</span>
              <span className="font-mono text-blue-600">{radius} m</span>
            </label>
            <input
              type="range"
              min="0.5"
              max="5.0"
              step="0.1"
              value={radius}
              onChange={(e) => setRadius(parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
          </div>

          <div>
            <label className="flex justify-between text-xs font-bold text-slate-700 mb-1">
              <span>Linear Speed (<MathTex tex="v" />)</span>
              <span className="font-mono text-blue-600">{speed} m/s</span>
            </label>
            <input
              type="range"
              min="0.5"
              max="10.0"
              step="0.5"
              value={speed}
              onChange={(e) => setSpeed(parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
          </div>

          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-full py-2 bg-blue-600 text-white rounded-lg text-xs font-bold uppercase tracking-wider hover:bg-blue-700 transition-colors cursor-pointer"
          >
            {isPlaying ? 'Pause Motion' : 'Play Motion'}
          </button>
        </div>

        {/* Animated Orbit Display */}
        <div className="md:col-span-7 bg-slate-900 rounded-xl p-5 flex flex-col items-center justify-between min-h-[260px] text-white">
          <svg width="240" height="200" viewBox="-120 -100 240 200" className="overflow-visible">
            {/* Orbit Path */}
            <circle cx="0" cy="0" r="70" stroke="#334155" strokeWidth="2" strokeDasharray="4,4" fill="none" />
            <circle cx="0" cy="0" r="4" fill="#64748b" />

            {/* Rotating Particle */}
            {(() => {
              const px = 70 * Math.cos(angleRad);
              const py = -70 * Math.sin(angleRad); // inverted Y

              // Tangent velocity vector
              const vx = -40 * Math.sin(angleRad);
              const vy = -40 * Math.cos(angleRad);

              // Inward centripetal acceleration vector
              const ax = -40 * Math.cos(angleRad);
              const ay = 40 * Math.sin(angleRad);

              return (
                <g>
                  <circle cx={px} cy={py} r="8" fill="#38bdf8" />
                  {/* Tangent Velocity Arrow (Cyan) */}
                  <line x1={px} y1={py} x2={px + vx} y2={py + vy} stroke="#38bdf8" strokeWidth="2.5" />
                  <text x={px + vx + 5} y={py + vy} fill="#38bdf8" fontSize="10" fontWeight="bold">v (tangent)</text>

                  {/* Inward Accel Arrow (Red) */}
                  <line x1={px} y1={py} x2={px + ax} y2={py + ay} stroke="#ef4444" strokeWidth="2.5" />
                  <text x={px + ax / 2} y={py + ay / 2} fill="#ef4444" fontSize="10" fontWeight="bold">a_c (radial)</text>
                </g>
              );
            })()}
          </svg>

          {/* Dynamic Formulas Dashboard */}
          <div className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 grid grid-cols-2 gap-2 text-xs font-mono">
            <div><MathTex tex={`\\omega = \\frac{v}{r} = ${motion.omega.toFixed(2)}\\text{ rad/s}`} /></div>
            <div><MathTex tex={`T = \\frac{2\\pi r}{v} = ${motion.T.toFixed(2)}\\text{ s}`} /></div>
            <div className="text-amber-400 font-bold"><MathTex tex={`a_c = \\frac{v^2}{r} = ${motion.a_c.toFixed(2)}\\text{ m s}^{-2}`} /></div>
            <div className="text-emerald-400 font-bold"><MathTex tex={`F_c = m a_c = ${motion.F_c.toFixed(2)}\\text{ N}`} /></div>
          </div>
        </div>
      </div>

      {/* Embedded Worked Examples 2.14 & 2.15 */}
      <WorkedExample
        number="2.14"
        title="Earth Orbit around Sun (r = 1.5 × 10¹¹ m)"
        problemText="Calculate: (a) angular speed of Earth around Sun, (b) angle swept in 30 days, (c) linear orbital speed."
        steps={[
          {
            title: "a: Angular Speed (Period T = 365 days)",
            content: "omega = 2*pi / (365 * 24 * 3600) = 1.99 * 10^-7 rad/s ≈ 2.0 * 10^-7 rad/s."
          },
          {
            title: "b: Angle Swept in 30 days",
            content: "theta = (30 / 365) * 2*pi = 0.52 radians ≈ 30°."
          },
          {
            title: "c: Linear Speed v = omega * r",
            content: "v = 1.99*10^-7 * 1.5*10^11 = 29580 m/s ≈ 3.0 * 10^4 m/s (30 km/s!)."
          }
        ]}
        finalAnswer="omega = 2.0 × 10⁻⁷ rad/s, theta = 0.52 rad, v = 3.0 × 10⁴ m/s."
      />
    </div>
  );
};
