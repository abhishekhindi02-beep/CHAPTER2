import { useState } from 'react';
import { calcInclineDynamics } from '../../physics/physicsEngine';
import { MathTex } from '../common/MathTex';
import { VectorArrow } from '../common/VectorArrow';
import { CheckYourself } from '../common/CheckYourself';

/**
 * InclineLab component (Section 2.2 - Inclined Planes & Angle-to-Slip)
 */
export const InclineLab = () => {
  const [theta, setTheta] = useState(25); // degrees
  const [mass, setMass] = useState(5); // kg
  const mus = 0.40;
  const mud = 0.30;

  const dynamics = calcInclineDynamics(mass, theta, mus, mud, 9.81);

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs my-6">
      <h3 className="text-lg font-bold text-slate-900 mb-1">INCLINE LAB & ANGLE-TO-SLIP EXPERIMENT</h3>
      <p className="text-xs text-slate-600 mb-4">
        Choose axes along the plane (<MathTex tex="x" />) and perpendicular (<MathTex tex="y" />). Decompose weight into <MathTex tex="mg\sin\theta" /> and <MathTex tex="mg\cos\theta" />.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center mb-6">
        {/* Controls */}
        <div className="md:col-span-5 space-y-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
          <div>
            <label className="flex justify-between text-xs font-bold text-slate-700 mb-1">
              <span>Incline Angle (<MathTex tex="\theta" />)</span>
              <span className="font-mono text-blue-600">{theta}°</span>
            </label>
            <input
              type="range"
              min="0"
              max="70"
              value={theta}
              onChange={(e) => setTheta(parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
          </div>

          <div>
            <label className="flex justify-between text-xs font-bold text-slate-700 mb-1">
              <span>Block Mass (<MathTex tex="m" />)</span>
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

          <div className="p-3 bg-purple-50 border border-purple-200 rounded-lg text-xs font-mono text-purple-900">
            <strong>Limiting Slip Threshold:</strong>
            <br />
            <MathTex tex={`\\mu_s = \\tan(\\theta_{\\text{max}}) \\implies \\theta_{\\text{max}} = ${dynamics.slipAngleDeg.toFixed(1)}^\\circ`} />
          </div>
        </div>

        {/* Visual Incline Canvas */}
        <div className="md:col-span-7 bg-slate-50 border border-slate-200 rounded-xl p-5 flex flex-col items-center justify-between min-h-[260px]">
          <svg width="280" height="200" viewBox="0 0 280 200" className="overflow-visible">
            <g transform={`rotate(${-theta} 140 140)`}>
              {/* Slope Line */}
              <line x1="20" y1="140" x2="260" y2="140" stroke="#64748b" strokeWidth="4" />
              {/* Block */}
              <rect x="110" y="90" width="60" height="50" fill="#3b82f6" rx="4" />
              {/* Normal Force R */}
              <VectorArrow x={140} y={90} magnitude={45} angleDeg={90} color="#16a34a" label="R" />
              {/* Friction Force f */}
              <VectorArrow x={140} y={115} magnitude={35} angleDeg={180} color="#d97706" label="f" />
            </g>
          </svg>

          {/* Dynamic Math Outputs */}
          <div className="w-full bg-white border border-slate-200 rounded-lg p-3 space-y-1 text-xs font-mono">
            <div className="flex justify-between">
              <span className="text-slate-500">Perpendicular Force:</span>
              <span className="font-bold text-slate-800"><MathTex tex={`R = mg\\cos\\theta = ${dynamics.R.toFixed(1)}\\text{ N}`} /></span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Parallel Weight Pull:</span>
              <span className="font-bold text-blue-700"><MathTex tex={`W_{\\parallel} = mg\\sin\\theta = ${dynamics.W_parallel.toFixed(1)}\\text{ N}`} /></span>
            </div>
            <div className="flex justify-between pt-1 border-t border-slate-100">
              <span className="text-slate-500">Motion Status:</span>
              <span className={`font-bold ${dynamics.isSliding ? 'text-rose-600' : 'text-emerald-600'}`}>
                {dynamics.isSliding ? `SLIDING DOWN (a = ${dynamics.accel.toFixed(2)} m/s²)` : 'AT REST (STATIC EQUILIBRIUM)'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Embedded Check Yourself 6 */}
      <CheckYourself
        id="cy-6"
        number={6}
        question="A block of mass 2.0 kg slides down a frictionless inclined plane with acceleration 4.0 m/s². What is the acceleration of a 5.0 kg block sliding down the same plane?"
        options={[
          {
            label: "4.0 m/s² (Identical acceleration independent of mass)",
            isCorrect: true,
            explanation: "On a frictionless incline, mg*sin(theta) = ma => a = g*sin(theta). Mass m cancels out completely, so all masses experience the exact same acceleration!"
          },
          {
            label: "10.0 m/s² (Proportional to mass ratio 5/2)",
            isCorrect: false,
            explanation: "Weight increases with mass, but inertia also increases by the exact same factor, leaving acceleration unchanged."
          }
        ]}
        explanation="On a frictionless slope, a = g*sin(theta), which is independent of mass."
      />
    </div>
  );
};
