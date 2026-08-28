import { useState } from 'react';
import { calcIcebergSubmerged } from '../../physics/physicsEngine';
import { MathTex } from '../common/MathTex';
import { VectorArrow } from '../common/VectorArrow';

/**
 * BuoyancyLab component (Section 2.1 - Buoyant Forces & Worked Example 2.4)
 */
export const BuoyancyLab = () => {
  const [rhoObject, setRhoObject] = useState(920); // kg/m^3 (Ice)
  const [rhoFluid, setRhoFluid] = useState(1020); // kg/m^3 (Seawater)

  // Submerged fraction logic
  const subFraction = Math.min(1.0, rhoObject / rhoFluid);

  let state = 'FLOAT';
  if (rhoObject === rhoFluid) state = 'SUSPEND';
  else if (rhoObject > rhoFluid) state = 'SINK';

  const { percentage: icebergPercent } = calcIcebergSubmerged(rhoObject, rhoFluid);

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs my-6">
      <h3 className="text-lg font-bold text-slate-900 mb-1">BUOYANCY LAB & ICEBERG EXAMPLE (<MathTex tex="F_B = \rho g V_{\text{imm}}" />)</h3>
      <p className="text-xs text-slate-600 mb-4">
        Upthrust is caused by pressure difference in fluid. An object floats if buoyant force equals weight (<MathTex tex="F_B = W" />).
      </p>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* Controls */}
        <div className="md:col-span-6 space-y-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
          <div>
            <label className="flex justify-between text-xs font-bold text-slate-700 mb-1">
              <span>Object Density (<MathTex tex="\rho_{\text{object}}" />)</span>
              <span className="font-mono text-blue-600">{rhoObject} kg/m³</span>
            </label>
            <input
              type="range"
              min="200"
              max="2000"
              step="20"
              value={rhoObject}
              onChange={(e) => setRhoObject(parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
          </div>

          <div>
            <label className="flex justify-between text-xs font-bold text-slate-700 mb-1">
              <span>Fluid Density (<MathTex tex="\rho_{\text{fluid}}" />)</span>
              <span className="font-mono text-blue-600">{rhoFluid} kg/m³</span>
            </label>
            <input
              type="range"
              min="500"
              max="1500"
              step="20"
              value={rhoFluid}
              onChange={(e) => setRhoFluid(parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
          </div>

          {/* Quick Presets */}
          <div className="flex gap-2 pt-2 border-t border-slate-200">
            <button
              onClick={() => { setRhoObject(920); setRhoFluid(1020); }}
              className="px-2.5 py-1 bg-white border border-slate-300 rounded text-xs font-medium hover:bg-slate-50 cursor-pointer"
            >
              Iceberg in Seawater (920/1020)
            </button>
            <button
              onClick={() => { setRhoObject(750); setRhoFluid(1000); }}
              className="px-2.5 py-1 bg-white border border-slate-300 rounded text-xs font-medium hover:bg-slate-50 cursor-pointer"
            >
              Wood in Water (750/1000)
            </button>
          </div>
        </div>

        {/* Visual Tank Simulation */}
        <div className="md:col-span-6 bg-slate-50 border border-slate-200 rounded-xl p-5 flex flex-col items-center justify-center min-h-[240px]">
          <svg width="240" height="200" viewBox="0 0 240 200" className="overflow-visible">
            {/* Fluid Container */}
            <rect x="40" y="50" width="160" height="130" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" rx="4" />
            <line x1="40" y1="70" x2="200" y2="70" stroke="#0284c7" strokeWidth="2" strokeDasharray="3,3" />

            {/* Object Box submerged based on subFraction */}
            {(() => {
              const blockH = 50;
              const subH = blockH * subFraction;
              const blockY = state === 'SINK' ? 125 : 70 - (blockH - subH);
              return (
                <g>
                  <rect x="95" y={blockY} width="50" height={blockH} fill="#38bdf8" stroke="#0284c7" strokeWidth="2" rx="4" />
                  <VectorArrow x={120} y={blockY} magnitude={40} angleDeg={90} color="#16a34a" label="FB" />
                  <VectorArrow x={120} y={blockY + blockH} magnitude={40} angleDeg={270} color="#dc2626" label="W" />
                </g>
              );
            })()}
          </svg>

          {/* Classification Badge & Math Output */}
          <div className="mt-3 text-center space-y-1 font-mono text-xs">
            <span className={`inline-block px-3 py-0.5 rounded-full font-bold text-white text-xs ${
              state === 'FLOAT' ? 'bg-emerald-600' : state === 'SUSPEND' ? 'bg-amber-600' : 'bg-rose-600'
            }`}>
              STATE: {state} ({icebergPercent}% Submerged)
            </span>
            <div className="text-slate-700">
              <MathTex tex={`\\frac{V_{\\text{imm}}}{V} = \\frac{\\rho_{\\text{object}}}{\\rho_{\\text{fluid}}} = \\frac{${rhoObject}}{${rhoFluid}} = ${(subFraction).toFixed(3)}`} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
