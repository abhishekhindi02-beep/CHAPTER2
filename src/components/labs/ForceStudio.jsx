import { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Activity } from 'lucide-react';
import { VectorArrow } from '../common/VectorArrow';
import { MathTex } from '../common/MathTex';

/**
 * FORCE STUDIO — Signature System
 * Displays Object + Forces + Free-Body Diagram + Net Force + Acceleration + Motion simultaneously.
 */
export const ForceStudio = () => {
  const [mass, setMass] = useState(5); // kg
  const [appliedF, setAppliedF] = useState(25); // N (right)
  const [frictionCoeff, setFrictionCoeff] = useState(0.2); // mu_d
  const [isPlaying, setIsPlaying] = useState(false);

  // Motion state variables
  const [posX, setPosX] = useState(0); // position in meters
  const [velX, setVelX] = useState(0); // velocity in m/s
  const [time, setTime] = useState(0); // seconds

  const requestRef = useRef();
  const lastTimeRef = useRef();

  const g = 9.81;
  const weight = mass * g;
  const normalForce = weight;
  const frictionForce = frictionCoeff * normalForce;
  const netForceX = appliedF - frictionForce;
  const accelX = netForceX > 0 ? netForceX / mass : (appliedF === 0 && velX > 0 ? -frictionForce / mass : 0);

  // Animation Loop
  useEffect(() => {
    if (!isPlaying) {
      lastTimeRef.current = null;
      return;
    }

    const animate = (now) => {
      if (!lastTimeRef.current) {
        lastTimeRef.current = now;
      }
      const dt = Math.min(0.05, (now - lastTimeRef.current) / 1000); // delta time in seconds
      lastTimeRef.current = now;

      setTime((prevTime) => prevTime + dt);

      setVelX((prevVel) => {
        let newVel = prevVel + accelX * dt;
        if (newVel < 0) newVel = 0; // stop at zero velocity if braking
        return newVel;
      });

      setPosX((prevPos) => {
        const nextPos = prevPos + velX * dt + 0.5 * accelX * dt * dt;
        return nextPos % 100; // loop track position
      });

      requestRef.current = requestAnimationFrame(animate);
    };

    requestRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(requestRef.current);
  }, [isPlaying, accelX, velX]);

  const handleReset = () => {
    setIsPlaying(false);
    setPosX(0);
    setVelX(0);
    setTime(0);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm my-8">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between pb-6 mb-6 border-b border-slate-100 gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-bold uppercase tracking-wider mb-2">
            <Activity className="w-3.5 h-3.5" />
            SIGNATURE SYSTEM
          </div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">FORCE STUDIO</h2>
          <p className="text-sm text-slate-600">
            Object + Forces + Free-Body Diagram + Net Force + Acceleration + Real Motion all in one place.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className={`px-5 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2 shadow-xs transition-all cursor-pointer ${
              isPlaying 
                ? 'bg-amber-600 hover:bg-amber-700 text-white' 
                : 'bg-blue-600 hover:bg-blue-700 text-white'
            }`}
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            {isPlaying ? 'Pause Simulation' : 'Run Simulation'}
          </button>
          <button
            onClick={handleReset}
            className="p-2.5 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
            title="Reset Simulation"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Controls Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 p-4 bg-slate-50/80 rounded-2xl border border-slate-100">
        <div>
          <label className="flex justify-between text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
            <span>Mass (<MathTex tex="m" />)</span>
            <span className="font-mono text-blue-600 font-bold">{mass} kg</span>
          </label>
          <input
            type="range"
            min="1"
            max="20"
            step="0.5"
            value={mass}
            onChange={(e) => setMass(parseFloat(e.target.value))}
            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
          />
        </div>

        <div>
          <label className="flex justify-between text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
            <span>Applied Force (<MathTex tex="F" />)</span>
            <span className="font-mono text-blue-600 font-bold">{appliedF} N</span>
          </label>
          <input
            type="range"
            min="0"
            max="100"
            step="1"
            value={appliedF}
            onChange={(e) => setAppliedF(parseFloat(e.target.value))}
            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
          />
        </div>

        <div>
          <label className="flex justify-between text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
            <span>Friction Coeff (<MathTex tex="\mu_d" />)</span>
            <span className="font-mono text-blue-600 font-bold">{frictionCoeff}</span>
          </label>
          <input
            type="range"
            min="0"
            max="0.8"
            step="0.05"
            value={frictionCoeff}
            onChange={(e) => setFrictionCoeff(parseFloat(e.target.value))}
            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
          />
        </div>
      </div>

      {/* Main Dual Studio Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Motion Simulation Canvas (7 cols) */}
        <div className="lg:col-span-7 bg-slate-900 rounded-2xl p-5 text-white flex flex-col justify-between min-h-[340px] relative overflow-hidden shadow-inner">
          <div className="flex justify-between items-center z-10">
            <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">
              REAL-TIME PHYSICAL MOTION
            </span>
            <div className="flex items-center gap-4 text-xs font-mono">
              <span className="text-emerald-400">t = {time.toFixed(2)} s</span>
              <span className="text-cyan-400">v = {velX.toFixed(2)} m/s</span>
              <span className="text-amber-400">x = {posX.toFixed(2)} m</span>
            </div>
          </div>

          {/* Physical Track & Moving Block */}
          <div className="relative h-44 my-auto flex items-end pb-6 border-b border-slate-700/80">
            {/* Ground surface */}
            <div className="absolute bottom-0 inset-x-0 h-2 bg-slate-700" />

            {/* Block */}
            <div
              className="absolute bottom-2 w-20 h-16 bg-blue-600 rounded-lg border-2 border-blue-400 shadow-lg flex items-center justify-center font-bold text-white transition-transform duration-75"
              style={{
                left: `calc(${(posX % 80) + 10}%)`
              }}
            >
              <span className="font-mono text-xs">{mass} kg</span>
            </div>
          </div>

          <div className="text-center text-xs text-slate-400 font-mono z-10">
            {netForceX > 0 ? (
              <span className="text-emerald-400 font-semibold">Accelerating right under net force!</span>
            ) : netForceX < 0 ? (
              <span className="text-rose-400 font-semibold">Decelerating due to friction!</span>
            ) : (
              <span className="text-slate-300">Translational Equilibrium ($\Sigma F_x = 0$)</span>
            )}
          </div>
        </div>

        {/* Right: Simultaneous Free-Body Diagram & Calculations (5 cols) */}
        <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-2xl p-5 flex flex-col justify-between">
          <div>
            <div className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
              FREE-BODY DIAGRAM (FBD) & VECTORS
            </div>

            {/* SVG FBD */}
            <div className="bg-white border border-slate-200 rounded-xl h-48 flex items-center justify-center relative shadow-xs mb-4">
              <svg width="240" height="180" viewBox="0 0 240 180" className="overflow-visible">
                {/* Central Point Body */}
                <circle cx="120" cy="90" r="8" fill="#1e293b" />

                {/* Normal Force (Up) */}
                <VectorArrow
                  x={120}
                  y={90}
                  magnitude={Math.min(60, normalForce * 0.8)}
                  angleDeg={90}
                  color="#16a34a"
                  label="N"
                  valueText={`${normalForce.toFixed(0)}N`}
                />

                {/* Weight Force (Down) */}
                <VectorArrow
                  x={120}
                  y={90}
                  magnitude={Math.min(60, weight * 0.8)}
                  angleDeg={270}
                  color="#dc2626"
                  label="mg"
                  valueText={`${weight.toFixed(0)}N`}
                />

                {/* Applied Force (Right) */}
                {appliedF > 0 && (
                  <VectorArrow
                    x={120}
                    y={90}
                    magnitude={Math.min(75, appliedF * 0.75)}
                    angleDeg={0}
                    color="#2563eb"
                    label="F"
                    valueText={`${appliedF}N`}
                  />
                )}

                {/* Friction Force (Left) */}
                {frictionForce > 0 && (
                  <VectorArrow
                    x={120}
                    y={90}
                    magnitude={Math.min(75, frictionForce * 0.75)}
                    angleDeg={180}
                    color="#d97706"
                    label="f"
                    valueText={`${frictionForce.toFixed(1)}N`}
                  />
                )}
              </svg>
            </div>
          </div>

          {/* Mathematical Outputs */}
          <div className="bg-white border border-slate-200 rounded-xl p-3 space-y-2 text-xs font-mono">
            <div className="flex justify-between items-center pb-1 border-b border-slate-100">
              <span className="text-slate-500">Vertical Equilibrium:</span>
              <span className="font-semibold text-slate-800">
                <MathTex tex="\Sigma F_y = N - mg = 0" />
              </span>
            </div>
            <div className="flex justify-between items-center pb-1 border-b border-slate-100">
              <span className="text-slate-500">Horizontal Net Force:</span>
              <span className={`font-semibold ${netForceX > 0 ? 'text-blue-600' : 'text-slate-800'}`}>
                <MathTex tex={`\\Sigma F_x = ${appliedF} - ${frictionForce.toFixed(1)} = ${netForceX.toFixed(1)}\\text{ N}`} />
              </span>
            </div>
            <div className="flex justify-between items-center pt-0.5">
              <span className="text-slate-500">Calculated Acceleration:</span>
              <span className="font-bold text-sm text-blue-700">
                <MathTex tex={`a = \\frac{\\Sigma F}{m} = ${accelX.toFixed(2)}\\text{ m s}^{-2}`} />
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
