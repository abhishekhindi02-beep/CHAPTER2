import { useState } from 'react';
import { MathTex } from '../common/MathTex';
import { VectorArrow } from '../common/VectorArrow';

/**
 * NetForceCalculator component (Section 2.1 - Equilibrium & Net Force)
 */
export const NetForceCalculator = () => {
  const [fLeft, setFLeft] = useState(15.0); // N
  const fRight1 = 6.0; // N
  const fRight2 = 6.0; // N
  const [unknownF, setUnknownF] = useState(3.0); // N (F)

  const sumRight = fRight1 + fRight2 + unknownF;
  const netForce = sumRight - fLeft;
  const isEquilibrium = Math.abs(netForce) < 0.01;

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs my-6">
      <h3 className="text-lg font-bold text-slate-900 mb-1">NET FORCE & EQUILIBRIUM CALCULATOR</h3>
      <p className="text-xs text-slate-600 mb-4">
        Equilibrium means zero resultant force (<MathTex tex="\Sigma F = 0" />). Resultant force changes velocity (<MathTex tex="a \neq 0" />).
      </p>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* Controls (Worked Example 2.2 Setup) */}
        <div className="md:col-span-6 space-y-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
          <div className="text-xs font-bold text-blue-900 bg-blue-50 p-2 rounded border border-blue-200">
            WORKED EXAMPLE 2.2 INTERACTIVE SETUP:
          </div>

          <div>
            <label className="flex justify-between text-xs font-bold text-slate-700 mb-1">
              <span>Left Force (15.0 N)</span>
              <span className="font-mono text-rose-600">{fLeft} N</span>
            </label>
            <input
              type="range"
              min="5"
              max="30"
              value={fLeft}
              onChange={(e) => setFLeft(parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
          </div>

          <div>
            <label className="flex justify-between text-xs font-bold text-slate-700 mb-1">
              <span>Unknown Force (<MathTex tex="F" />)</span>
              <span className="font-mono text-blue-600">{unknownF} N</span>
            </label>
            <input
              type="range"
              min="0"
              max="15"
              step="0.5"
              value={unknownF}
              onChange={(e) => setUnknownF(parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
          </div>
        </div>

        {/* Visual Box & Force Vectors */}
        <div className="md:col-span-6 bg-slate-50 border border-slate-200 rounded-xl p-5 flex flex-col items-center justify-between min-h-[220px]">
          <svg width="240" height="150" viewBox="0 0 240 150" className="overflow-visible">
            {/* Center Box */}
            <rect x="90" y="50" width="60" height="50" fill="#3b82f6" rx="4" />

            {/* Left Force Arrow (15 N) */}
            <VectorArrow x={90} y={75} magnitude={fLeft * 2.5} angleDeg={180} color="#dc2626" label="15N" />

            {/* Right Forces (6N, F, 6N) */}
            <VectorArrow x={150} y={60} magnitude={fRight1 * 2.5} angleDeg={0} color="#2563eb" label="6N" />
            <VectorArrow x={150} y={75} magnitude={unknownF * 2.5} angleDeg={0} color="#0284c7" label="F" valueText={`${unknownF}N`} />
            <VectorArrow x={150} y={90} magnitude={fRight2 * 2.5} angleDeg={0} color="#2563eb" label="6N" />
          </svg>

          {/* Status Output */}
          <div className="w-full p-3 rounded-lg text-center font-mono text-xs border bg-white">
            <div>
              <MathTex tex={`\\Sigma F = 6.0 + F + 6.0 - ${fLeft} = ${netForce.toFixed(1)}\\text{ N}`} />
            </div>
            <div className={`mt-1 font-bold ${isEquilibrium ? 'text-emerald-600' : 'text-rose-600'}`}>
              STATUS: {isEquilibrium ? 'TRANSLATIONAL EQUILIBRIUM (ΣF = 0)' : 'ACCELERATING (ΣF ≠ 0)'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
