import { useState } from 'react';
import { calcVerticalCircle } from '../../physics/physicsEngine';
import { MathTex } from '../common/MathTex';
import { WorkedExample } from '../common/WorkedExample';

/**
 * VerticalLoopLab component (Section 2.3 - Vertical Circle & Worked Example 2.18)
 */
export const VerticalLoopLab = () => {
  const mass = 1.0; // kg
  const [radius, setRadius] = useState(1.5); // m
  const [speed, setSpeed] = useState(4.5); // m/s

  const { T_bottom, T_top, vMinTop, goesSlack } = calcVerticalCircle(mass, radius, speed, 9.81);

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs my-6">
      <h3 className="text-lg font-bold text-slate-900 mb-1">VERTICAL CIRCULAR LOOP & SLACK THRESHOLD</h3>
      <p className="text-xs text-slate-600 mb-4">
        At the top of a vertical loop, weight assists centripetal acceleration. The string goes slack if speed drops below <MathTex tex="v_{\text{min}} = \sqrt{gr}" />.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center mb-6">
        {/* Controls */}
        <div className="md:col-span-5 space-y-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
          <div>
            <label className="flex justify-between text-xs font-bold text-slate-700 mb-1">
              <span>Loop Radius (<MathTex tex="r" />)</span>
              <span className="font-mono text-blue-600">{radius} m</span>
            </label>
            <input
              type="range"
              min="0.5"
              max="4.0"
              step="0.1"
              value={radius}
              onChange={(e) => setRadius(parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
          </div>

          <div>
            <label className="flex justify-between text-xs font-bold text-slate-700 mb-1">
              <span>Speed (<MathTex tex="v" />)</span>
              <span className="font-mono text-blue-600">{speed} m/s</span>
            </label>
            <input
              type="range"
              min="1.0"
              max="10.0"
              step="0.5"
              value={speed}
              onChange={(e) => setSpeed(parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
          </div>

          <div className="p-3 bg-purple-50 border border-purple-200 rounded-lg text-xs font-mono text-purple-900">
            <strong>Minimum Speed at Top (No Slack):</strong>
            <br />
            <MathTex tex={`v_{\\text{min}} = \\sqrt{g r} = \\sqrt{9.81 \\times ${radius}} = ${vMinTop.toFixed(2)}\\text{ m s}^{-1}`} />
          </div>
        </div>

        {/* Visual Outputs */}
        <div className="md:col-span-7 bg-slate-50 border border-slate-200 rounded-xl p-5 flex flex-col justify-between min-h-[220px]">
          <div className="space-y-2 text-xs font-mono">
            <div className="p-2.5 bg-white border border-slate-200 rounded-lg flex justify-between">
              <span className="text-slate-500 font-sans">Tension at Lowest Point (T1):</span>
              <span className="font-bold text-blue-700">
                <MathTex tex={`T_1 = m\\left(\\frac{v^2}{r} + g\\right) = ${T_bottom.toFixed(1)}\\text{ N}`} />
              </span>
            </div>

            <div className="p-2.5 bg-white border border-slate-200 rounded-lg flex justify-between">
              <span className="text-slate-500 font-sans">Tension at Highest Point (T2):</span>
              <span className={`font-bold ${goesSlack ? 'text-rose-600' : 'text-emerald-700'}`}>
                <MathTex tex={`T_2 = m\\left(\\frac{v^2}{r} - g\\right) = ${T_top.toFixed(1)}\\text{ N}`} />
              </span>
            </div>

            <div className={`p-3 rounded-lg text-xs font-bold text-center ${
              goesSlack ? 'bg-rose-100 text-rose-900 border border-rose-300' : 'bg-emerald-100 text-emerald-900 border border-emerald-300'
            }`}>
              {goesSlack ? 'STRING GOES SLACK AT TOP (T2 <= 0)' : 'STABLE VERTICAL CIRCLE (T2 > 0)'}
            </div>
          </div>
        </div>
      </div>

      {/* Embedded Worked Example 2.18 */}
      <WorkedExample
        number="2.18"
        title="Vertical Circle Tension & Minimum Speed"
        problemText="A mass m is tied to a string of radius R moving in a vertical circle with constant speed v. (a) Determine tension at lowest and highest points. (b) Calculate minimum speed so string never goes slack."
        steps={[
          {
            title: "a: Tension at Lowest Point (Bottom)",
            content: "Net force toward center: T1 - mg = m*v^2/R => T1 = m(v^2/R + g)."
          },
          {
            title: "Step 2: Tension at Highest Point (Top)",
            content: "Net force toward center: mg + T2 = m*v^2/R => T2 = m(v^2/R - g)."
          },
          {
            title: "b: Minimum Speed Condition",
            content: "String goes slack when T2 = 0 => m(v^2/R - g) = 0 => v^2 = gR => v_min = sqrt(gR)."
          }
        ]}
        finalAnswer="T1 = m(v²/R + g), T2 = m(v²/R - g), Minimum Speed v > sqrt(gR)."
      />
    </div>
  );
};
