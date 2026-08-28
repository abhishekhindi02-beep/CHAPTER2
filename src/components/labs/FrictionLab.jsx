import { useState } from 'react';
import { calcFrictionState } from '../../physics/physicsEngine';
import { MathTex } from '../common/MathTex';
import { Callout } from '../common/Callout';
import { CheckYourself } from '../common/CheckYourself';

/**
 * FrictionLab component (Section 2.1 - Friction & Critical Misconception)
 */
export const FrictionLab = () => {
  const [appliedF, setAppliedF] = useState(15); // N
  const [normalForce, setNormalForce] = useState(50); // N (weight)
  const [mus, setMus] = useState(0.60);
  const [mud, setMud] = useState(0.20);
  const mass = 5.1; // kg

  const frictionState = calcFrictionState(appliedF, normalForce, mus, mud, mass);

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs my-6">
      <h3 className="text-lg font-bold text-slate-900 mb-1">FRICTION LAB & CONCEPTUAL THRESHOLD</h3>
      <p className="text-xs text-slate-600 mb-4">
        Friction opposes sliding or tendency to move. Static friction adjusts up to a maximum (<MathTex tex="f_{s,\text{max}} = \mu_s R" />). Once sliding, dynamic friction (<MathTex tex="f_d = \mu_d R" />) takes over.
      </p>

      {/* Critical Misconception Callout */}
      <Callout type="misconception" title="CRITICAL FRICTION MISCONCEPTION">
        One of the most common mistakes in IB Physics is assuming that <MathTex tex="\mu_s R" /> is always the static friction force. <strong>It is NOT.</strong> <MathTex tex="\mu_s R" /> gives only the <em>maximum possible limit</em> of static friction. Before movement begins, static friction matches the pulling force exactly: <MathTex tex="f_s = F" />.
      </Callout>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center my-6">
        {/* Controls */}
        <div className="md:col-span-5 space-y-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
          <div>
            <label className="flex justify-between text-xs font-bold text-slate-700 mb-1">
              <span>Pulling Force (<MathTex tex="F" />)</span>
              <span className="font-mono text-blue-600">{appliedF} N</span>
            </label>
            <input
              type="range"
              min="0"
              max="50"
              step="0.5"
              value={appliedF}
              onChange={(e) => setAppliedF(parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
          </div>

          <div>
            <label className="flex justify-between text-xs font-bold text-slate-700 mb-1">
              <span>Normal Force (<MathTex tex="R" />)</span>
              <span className="font-mono text-blue-600">{normalForce} N</span>
            </label>
            <input
              type="range"
              min="10"
              max="100"
              step="5"
              value={normalForce}
              onChange={(e) => setNormalForce(parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-bold text-slate-700 mb-1">
                Static <MathTex tex="\mu_s" />
              </label>
              <input
                type="number"
                step="0.05"
                min="0.1"
                max="1.0"
                value={mus}
                onChange={(e) => setMus(parseFloat(e.target.value))}
                className="w-full p-2 border border-slate-300 rounded-lg text-xs font-mono"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-700 mb-1">
                Dynamic <MathTex tex="\mu_d" />
              </label>
              <input
                type="number"
                step="0.05"
                min="0.05"
                max="0.9"
                value={mud}
                onChange={(e) => setMud(parseFloat(e.target.value))}
                className="w-full p-2 border border-slate-300 rounded-lg text-xs font-mono"
              />
            </div>
          </div>
        </div>

        {/* Live Plot & Visual Graph (Figure 2.13) */}
        <div className="md:col-span-7 bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col items-center justify-center min-h-[260px]">
          <div className="text-xs font-bold text-slate-700 uppercase mb-2">
            FRICTION <MathTex tex="f" /> vs PULLING FORCE <MathTex tex="F" /> (FIGURE 2.13)
          </div>

          <svg width="280" height="180" viewBox="0 0 280 180" className="overflow-visible">
            {/* Axes */}
            <line x1="40" y1="150" x2="260" y2="150" stroke="#64748b" strokeWidth="2" />
            <line x1="40" y1="150" x2="40" y2="20" stroke="#64748b" strokeWidth="2" />
            <text x="260" y="165" fill="#64748b" fontSize="10" fontWeight="bold">F</text>
            <text x="25" y="20" fill="#64748b" fontSize="10" fontWeight="bold">f</text>

            {/* Threshold lines */}
            {/* Static Max Line */}
            <line x1="40" y1="150" x2="160" y2="40" stroke="#2563eb" strokeWidth="3" />
            {/* Drop to dynamic */}
            <line x1="160" y1="40" x2="160" y2="90" stroke="#ef4444" strokeWidth="2" strokeDasharray="3,3" />
            {/* Dynamic flat line */}
            <line x1="160" y1="90" x2="250" y2="90" stroke="#ef4444" strokeWidth="3" />

            {/* Threshold labels */}
            <text x="165" y="38" fill="#2563eb" fontSize="9" fontWeight="bold">
              f_s,max = {frictionState.fsMax.toFixed(0)}N
            </text>
            <text x="165" y="88" fill="#ef4444" fontSize="9" fontWeight="bold">
              f_d = {frictionState.fd.toFixed(0)}N
            </text>

            {/* Current operating point marker */}
            {(() => {
              let px = 40 + (appliedF / 50) * 200;
              let py = 150 - (frictionState.frictionForce / 50) * 110;
              return (
                <circle cx={px} cy={py} r="6" fill="#10b981" stroke="#ffffff" strokeWidth="2" />
              );
            })()}
          </svg>

          {/* Current State Output */}
          <div className="mt-2 text-center text-xs font-mono font-bold text-slate-800">
            Current Friction State: <span className={frictionState.isMoving ? 'text-rose-600' : 'text-blue-600'}>
              {frictionState.state} ({frictionState.frictionForce.toFixed(1)} N)
            </span>
          </div>
        </div>
      </div>

      {/* Embedded Check Yourself 2 */}
      <CheckYourself
        id="cy-2"
        number={2}
        question="A block of weight 5.0 N rests on a rough horizontal table. The static coefficient of friction is 0.60. A horizontal force of 2.2 N is applied. What is the frictional force on the block?"
        options={[
          {
            label: "2.2 N (Static friction matches applied force)",
            isCorrect: true,
            explanation: "Maximum static friction is f_s,max = mu_s * R = 0.60 * 5.0 N = 3.0 N. Since the applied force (2.2 N) is LESS than 3.0 N, the block does NOT move, so static friction f_s = F = 2.2 N."
          },
          {
            label: "3.0 N (Calculated from mu_s * R)",
            isCorrect: false,
            explanation: "3.0 N is the MAXIMUM limit, not the actual friction. If friction were 3.0 N while pulling with 2.2 N, the block would accelerate backward spontaneously!"
          }
        ]}
        explanation="Since 2.2 N < 3.0 N (f_s,max), the block remains at rest and static friction adjusts to exactly equal 2.2 N."
      />
    </div>
  );
};
