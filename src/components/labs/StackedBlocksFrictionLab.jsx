import { useState } from 'react';
import { calcStackedBlocks } from '../../physics/physicsEngine';
import { MathTex } from '../common/MathTex';
import { WorkedExample } from '../common/WorkedExample';

/**
 * StackedBlocksFrictionLab component (Section 2.2 - Worked Examples 2.12 & 2.13)
 */
export const StackedBlocksFrictionLab = () => {
  const topM = 4.0; // kg
  const botM = 6.0; // kg
  const [appliedF, setAppliedF] = useState(50); // N

  const dynamics = calcStackedBlocks(topM, botM, appliedF, 0.60, 0.50, 9.81);

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs my-6">
      <h3 className="text-lg font-bold text-slate-900 mb-1">STACKED BLOCKS FRICTION SYSTEM</h3>
      <p className="text-xs text-slate-600 mb-4">
        Top block <MathTex tex="m_1" /> is accelerated solely by static friction from bottom block <MathTex tex="m_2" /> until applied force exceeds threshold <MathTex tex="F_{\text{max}}" />.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center mb-6">
        {/* Controls */}
        <div className="md:col-span-5 space-y-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
          <div>
            <label className="flex justify-between text-xs font-bold text-slate-700 mb-1">
              <span>Applied Force (<MathTex tex="F" /> on Bottom)</span>
              <span className="font-mono text-blue-600">{appliedF} N</span>
            </label>
            <input
              type="range"
              min="0"
              max="120"
              step="5"
              value={appliedF}
              onChange={(e) => setAppliedF(parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
          </div>

          <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg text-xs font-mono text-blue-900 space-y-1">
            <div>Max Force Before Sliding (<MathTex tex="F_{\text{threshold}}" />):</div>
            <div className="font-bold text-sm">
              <MathTex tex={`F_{\\text{max}} = (m_1 + m_2)\\mu_s g = ${(dynamics.F_max_together).toFixed(1)}\\text{ N}`} />
            </div>
          </div>
        </div>

        {/* Visual Stack Canvas */}
        <div className="md:col-span-7 bg-slate-50 border border-slate-200 rounded-xl p-5 flex flex-col items-center justify-between min-h-[240px]">
          <svg width="260" height="180" viewBox="0 0 260 180" className="overflow-visible">
            {/* Table */}
            <line x1="30" y1="140" x2="230" y2="140" stroke="#64748b" strokeWidth="4" />

            {/* Bottom Block m2 */}
            <rect x="80" y="90" width="100" height="50" fill="#3b82f6" rx="4" />
            <text x="130" y="120" fill="#ffffff" fontSize="11" fontWeight="bold" textAnchor="middle">
              m2 = {botM} kg
            </text>

            {/* Top Block m1 */}
            <rect x="95" y="45" width="70" height="45" fill="#0284c7" rx="4" />
            <text x="130" y="72" fill="#ffffff" fontSize="11" fontWeight="bold" textAnchor="middle">
              m1 = {topM} kg
            </text>
          </svg>

          {/* Dynamic Math Outputs */}
          <div className="w-full bg-white border border-slate-200 rounded-lg p-3 space-y-1 text-xs font-mono">
            <div className="flex justify-between">
              <span className="text-slate-500 font-sans">System State:</span>
              <span className={`font-bold ${dynamics.isSliding ? 'text-rose-600' : 'text-emerald-600'}`}>
                {dynamics.state} ({dynamics.isSliding ? 'DYNAMIC SLIDING' : 'MOVING TOGETHER'})
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500 font-sans">Top Block Acceleration:</span>
              <span className="font-bold text-blue-700">a1 = {dynamics.accelTop.toFixed(2)} m/s²</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500 font-sans">Bottom Block Acceleration:</span>
              <span className="font-bold text-indigo-700">a2 = {dynamics.accelBot.toFixed(2)} m/s²</span>
            </div>
          </div>
        </div>
      </div>

      {/* Embedded Worked Examples 2.12 & 2.13 */}
      <WorkedExample
        number="2.12 & 2.13"
        title="Stacked Blocks Threshold & Sliding (m1 = 4kg, m2 = 6kg)"
        problemText="A 4.0 kg block rests on a 6.0 kg block on a frictionless table. Static mu_s = 0.60, dynamic mu_d = 0.50. Find (2.12) largest F before sliding, and (2.13) acceleration of each block when F = 80 N."
        steps={[
          {
            title: "2.12: Maximum Force Before Sliding",
            content: "Max static friction f_max = mu_s * m1 * g = 0.60 * 4.0 * 10 = 24 N. Max accel a_max = f_max / m1 = 6.0 m/s². Largest F = (4.0 + 6.0) * 6.0 = 60 N."
          },
          {
            title: "2.13: When F = 80 N (Exceeds 60 N threshold -> Sliding occurs)",
            content: "Dynamic friction f_d = mu_d * m1 * g = 0.50 * 4.0 * 10 = 20 N. For top block: a1 = 20 / 4.0 = 5.0 m/s². For bottom block: a2 = (80 - 20) / 6.0 = 10 m/s²."
          }
        ]}
        finalAnswer="2.12: Max F = 60 N. 2.13: Top block accel = 5.0 m/s², Bottom block accel = 10 m/s²."
      />
    </div>
  );
};
