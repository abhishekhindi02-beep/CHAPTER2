import { useState } from 'react';
import { calcAtwoodMachine } from '../../physics/physicsEngine';
import { MathTex } from '../common/MathTex';
import { WorkedExample } from '../common/WorkedExample';

/**
 * AtwoodMachineLab component (Section 2.2 - Atwood Machine & Worked Example 2.10)
 */
export const AtwoodMachineLab = () => {
  const [m1, setM1] = useState(4.0); // kg (m)
  const [m2, setM2] = useState(6.0); // kg (M)

  const { m, M, accel, tension } = calcAtwoodMachine(m1, m2, 9.81);

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs my-6">
      <h3 className="text-lg font-bold text-slate-900 mb-1">ATWOOD MACHINE LAB</h3>
      <p className="text-xs text-slate-600 mb-4">
        An Atwood machine "slows down" free-fall acceleration <MathTex tex="g" />, allowing accurate measurement of gravitational acceleration.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center mb-6">
        {/* Controls */}
        <div className="md:col-span-5 space-y-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
          <div>
            <label className="flex justify-between text-xs font-bold text-slate-700 mb-1">
              <span>Smaller Mass (<MathTex tex="m" />)</span>
              <span className="font-mono text-blue-600">{m1} kg</span>
            </label>
            <input
              type="range"
              min="1"
              max="15"
              step="0.5"
              value={m1}
              onChange={(e) => setM1(parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
          </div>

          <div>
            <label className="flex justify-between text-xs font-bold text-slate-700 mb-1">
              <span>Larger Mass (<MathTex tex="M" />)</span>
              <span className="font-mono text-blue-600">{m2} kg</span>
            </label>
            <input
              type="range"
              min="1"
              max="15"
              step="0.5"
              value={m2}
              onChange={(e) => setM2(parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
          </div>

          <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg text-xs font-mono text-blue-900">
            <strong>Limiting Cases:</strong>
            <br />
            • If <MathTex tex="M = m \implies a = 0" /> (Equilibrium)
            <br />
            • If <MathTex tex="M \gg m \implies a \to g" />
          </div>
        </div>

        {/* Visual Atwood Canvas */}
        <div className="md:col-span-7 bg-slate-50 border border-slate-200 rounded-xl p-5 flex flex-col items-center justify-between min-h-[260px]">
          <svg width="240" height="200" viewBox="0 0 240 200" className="overflow-visible">
            {/* Ceiling */}
            <rect x="80" y="10" width="80" height="6" fill="#64748b" rx="2" />
            {/* Pulley Wheel */}
            <circle cx="120" cy="35" r="20" fill="#94a3b8" stroke="#475569" strokeWidth="2" />

            {/* String */}
            <line x1="100" y1="35" x2="100" y2="120" stroke="#0284c7" strokeWidth="2" />
            <line x1="140" y1="35" x2="140" y2="150" stroke="#0284c7" strokeWidth="2" />

            {/* Mass m (Left - ascending) */}
            <rect x="85" y="120" width="30" height="30" fill="#3b82f6" rx="4" />
            <text x="100" y="140" fill="#ffffff" fontSize="10" fontWeight="bold" textAnchor="middle">{m}kg</text>

            {/* Mass M (Right - descending) */}
            <rect x="123" y="140" width="34" height="34" fill="#1d4ed8" rx="4" />
            <text x="140" y="161" fill="#ffffff" fontSize="10" fontWeight="bold" textAnchor="middle">{M}kg</text>
          </svg>

          <div className="w-full bg-white border border-slate-200 rounded-lg p-3 space-y-1 text-xs font-mono">
            <div className="flex justify-between">
              <span className="text-slate-500 font-sans">Calculated Acceleration (a):</span>
              <span className="font-bold text-blue-700">
                <MathTex tex={`a = g\\frac{M - m}{M + m} = ${accel.toFixed(2)}\\text{ m s}^{-2}`} />
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500 font-sans">String Tension (T):</span>
              <span className="font-bold text-indigo-700">
                <MathTex tex={`T = \\frac{2Mm}{M + m}g = ${tension.toFixed(1)}\\text{ N}`} />
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Embedded Worked Example 2.10 */}
      <WorkedExample
        number="2.10"
        title="Atwood Machine (m = 4.0 kg, M = 6.0 kg)"
        problemText="Two blocks of m = 4.0 kg and M = 6.0 kg are joined together by a string over a frictionless pulley. Determine the acceleration of each block and string tension T."
        steps={[
          {
            title: "Method 1: Separate Equations",
            content: "For m (upward accel): T - mg = ma. For M (downward accel): Mg - T = Ma."
          },
          {
            title: "Step 2: Add Equations to Solve a",
            content: "Mg - mg = (M + m)a => a = g*(M - m)/(M + m) = 9.81*(6 - 4)/(6 + 4) = 1.96 m/s² ≈ 2.0 m/s²."
          },
          {
            title: "Step 3: Solve Tension T",
            content: "T = m(g + a) = 4.0*(9.81 + 1.96) = 47.1 N ≈ 48 N."
          }
        ]}
        finalAnswer="Acceleration a = 2.0 m/s², String Tension T = 48 N."
      />
    </div>
  );
};
