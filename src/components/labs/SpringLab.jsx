import { useState } from 'react';
import { calcSpringForce } from '../../physics/physicsEngine';
import { MathTex } from '../common/MathTex';
import { CheckYourself } from '../common/CheckYourself';

/**
 * SpringLab component (Section 2.1 - Springs & Hooke's Law)
 */
export const SpringLab = () => {
  const [k, setK] = useState(50); // N/m
  const [x, setX] = useState(0.2); // m

  const { force } = calcSpringForce(k, x);

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs my-6">
      <h3 className="text-lg font-bold text-slate-900 mb-1">SPRINGS / HOOKE'S LAW (<MathTex tex="T = kx" />)</h3>
      <p className="text-xs text-slate-600 mb-4">
        Restoring spring tension force <MathTex tex="T" /> is proportional to extension or compression <MathTex tex="x" />.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center mb-6">
        {/* Controls */}
        <div className="md:col-span-5 space-y-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
          <div>
            <label className="flex justify-between text-xs font-bold text-slate-700 mb-1">
              <span>Spring Constant (<MathTex tex="k" />)</span>
              <span className="font-mono text-blue-600">{k} N/m</span>
            </label>
            <input
              type="range"
              min="10"
              max="200"
              value={k}
              onChange={(e) => setK(parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
          </div>

          <div>
            <label className="flex justify-between text-xs font-bold text-slate-700 mb-1">
              <span>Displacement (<MathTex tex="x" />)</span>
              <span className="font-mono text-blue-600">{x > 0 ? `+${x} m (Extended)` : `${x} m (Compressed)`}</span>
            </label>
            <input
              type="range"
              min="-0.4"
              max="0.4"
              step="0.05"
              value={x}
              onChange={(e) => setX(parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
          </div>

          <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg text-xs font-mono font-semibold text-blue-900">
            <MathTex tex={`T = kx = ${k}\\text{ N/m} \\times ${Math.abs(x)}\\text{ m} = ${force.toFixed(1)}\\text{ N}`} />
          </div>
        </div>

        {/* Spring Animation Canvas */}
        <div className="md:col-span-7 bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col items-center justify-center min-h-[220px]">
          <svg width="280" height="160" viewBox="0 0 280 160" className="overflow-visible">
            {/* Wall */}
            <rect x="20" y="20" width="10" height="120" fill="#64748b" rx="2" />

            {/* Natural length reference line */}
            <line x1="160" y1="20" x2="160" y2="140" stroke="#cbd5e1" strokeDasharray="4,4" strokeWidth="1.5" />
            <text x="160" y="15" textAnchor="middle" fill="#94a3b8" fontSize="9" fontWeight="bold">
              Natural Length
            </text>

            {/* Dynamic Spring Path */}
            {(() => {
              const springEndX = 160 + x * 200;
              const coils = 12;
              const step = (springEndX - 30) / coils;
              let pathD = `M 30 80`;
              for (let i = 1; i <= coils; i++) {
                const cx = 30 + i * step - step / 2;
                const cy = i % 2 === 0 ? 55 : 105;
                pathD += ` L ${cx} ${cy}`;
              }
              pathD += ` L ${springEndX} 80`;
              return (
                <path d={pathD} stroke="#0284c7" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              );
            })()}

            {/* Block attached to spring */}
            <rect
              x={160 + x * 200}
              y="55"
              width="50"
              height="50"
              fill="#2563eb"
              rx="6"
            />
          </svg>
        </div>
      </div>

      {/* Embedded Textbook Check Yourself 1 */}
      <CheckYourself
        id="cy-1"
        number={1}
        question="A block is attached to a vertical spring. Will the extension of the spring be different on the earth and on the moon?"
        options={[
          {
            label: "Yes, the extension will be less on the moon because gravitational field strength (g) is smaller.",
            isCorrect: true,
            explanation: "At equilibrium kx = mg => x = mg/k. Since g_moon (1.62 N/kg) < g_earth (9.81 N/kg), weight is smaller on the moon, resulting in a smaller spring extension."
          },
          {
            label: "No, the extension will be identical because the mass of the block does not change.",
            isCorrect: false,
            explanation: "Mass stays constant, but weight mg decreases on the moon, reducing the downward pulling force required to stretch the spring."
          }
        ]}
        explanation="At equilibrium, spring tension balances weight (kx = mg => x = mg/k). Because g is smaller on the moon, the spring extends less."
      />
    </div>
  );
};
