import { useState } from 'react';
import { VectorArrow } from '../common/VectorArrow';
import { MathTex } from '../common/MathTex';

/**
 * TensionBuilder component (Section 2.1 - Tension)
 */
export const TensionBuilder = () => {
  const [mass, setMass] = useState(5); // kg
  const [isTaut, setIsTaut] = useState(true);

  const g = 9.81;
  const weight = mass * g;
  const tension = isTaut ? weight : 0;

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs my-6">
      <h3 className="text-lg font-bold text-slate-900 mb-1">TENSION BUILDER</h3>
      <p className="text-xs text-slate-600 mb-4">
        Tension arises along taut strings pulling away from connected bodies. A slack string has zero tension (<MathTex tex="T = 0" />).
      </p>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* Controls */}
        <div className="md:col-span-5 space-y-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
          <div>
            <label className="flex justify-between text-xs font-bold text-slate-700 mb-1">
              <span>Hanging Mass (<MathTex tex="m" />)</span>
              <span className="font-mono text-blue-600">{mass} kg</span>
            </label>
            <input
              type="range"
              min="1"
              max="20"
              value={mass}
              onChange={(e) => setMass(parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
          </div>

          <div className="flex items-center justify-between p-3 bg-white border border-slate-200 rounded-lg">
            <span className="text-xs font-semibold text-slate-800">String State</span>
            <button
              onClick={() => setIsTaut(!isTaut)}
              className={`px-3 py-1 rounded-md text-xs font-bold transition-colors cursor-pointer ${
                isTaut ? 'bg-emerald-600 text-white' : 'bg-rose-600 text-white'
              }`}
            >
              {isTaut ? 'Taut (T > 0)' : 'Slack (T = 0)'}
            </button>
          </div>

          <div className="text-xs text-slate-600 leading-relaxed bg-blue-50 p-3 rounded-lg border border-blue-100">
            <strong>Idealization Note:</strong> In IB Physics, strings are assumed ideal and <strong>massless</strong> unless specified otherwise, meaning tension <MathTex tex="T" /> is identical at all points along the string.
          </div>
        </div>

        {/* Visual String & Force Diagram */}
        <div className="md:col-span-7 bg-slate-50 border border-slate-200 rounded-xl p-4 flex items-center justify-center relative min-h-[240px]">
          <svg width="240" height="220" viewBox="0 0 240 220" className="overflow-visible">
            {/* Ceiling */}
            <rect x="60" y="10" width="120" height="8" fill="#64748b" rx="2" />

            {/* String representation */}
            {isTaut ? (
              <line x1="120" y1="18" x2="120" y2="120" stroke="#0284c7" strokeWidth="3" />
            ) : (
              <path d="M 120 18 Q 140 70 120 120" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4,4" fill="none" />
            )}

            {/* Mass Box */}
            <rect x="95" y="120" width="50" height="40" fill="#2563eb" rx="5" />
            <text x="120" y="145" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="bold">
              {mass} kg
            </text>

            {/* Tension Vector (Up on Mass) */}
            {isTaut && (
              <VectorArrow
                x={120}
                y={120}
                magnitude={Math.min(50, tension * 0.4)}
                angleDeg={90}
                color="#0284c7"
                label="T"
                valueText={`${tension.toFixed(1)}N`}
              />
            )}

            {/* Weight Vector (Down on Mass) */}
            <VectorArrow
              x={120}
              y={160}
              magnitude={Math.min(50, weight * 0.4)}
              angleDeg={270}
              color="#dc2626"
              label="W"
              valueText={`${weight.toFixed(1)}N`}
            />
          </svg>
        </div>
      </div>
    </div>
  );
};
