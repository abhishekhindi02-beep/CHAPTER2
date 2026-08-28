import { useState } from 'react';
import { calcCircularRoadSpeed } from '../../physics/physicsEngine';
import { MathTex } from '../common/MathTex';
import { WorkedExample } from '../common/WorkedExample';

/**
 * CircularRoadLab component (Section 2.3 - Car Turning & Worked Example 2.16)
 */
export const CircularRoadLab = () => {
  const [radius, setRadius] = useState(95); // m
  const [roadCondition, setRoadCondition] = useState('dry'); // 'dry' (0.70) | 'wet' (0.40)
  const carMass = 1100; // kg

  const mus = roadCondition === 'dry' ? 0.70 : 0.40;
  const { vMax, vMaxKmh } = calcCircularRoadSpeed(mus, radius, carMass, 9.81);

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs my-6">
      <h3 className="text-lg font-bold text-slate-900 mb-1">CIRCULAR ROAD LAB & SAFE SPEED (<MathTex tex="v_{\text{max}} = \sqrt{\mu_s g r}" />)</h3>
      <p className="text-xs text-slate-600 mb-4">
        Friction between tires and road provides the inward centripetal force. Notice that car mass cancels out completely!
      </p>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center mb-6">
        {/* Controls */}
        <div className="md:col-span-5 space-y-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
          <div>
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-2">
              Road Condition:
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setRoadCondition('dry')}
                className={`py-2 px-3 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                  roadCondition === 'dry' ? 'bg-blue-600 border-blue-600 text-white' : 'bg-white border-slate-200 text-slate-700'
                }`}
              >
                Dry Asphalt (μs = 0.70)
              </button>
              <button
                onClick={() => setRoadCondition('wet')}
                className={`py-2 px-3 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                  roadCondition === 'wet' ? 'bg-cyan-600 border-cyan-600 text-white' : 'bg-white border-slate-200 text-slate-700'
                }`}
              >
                Wet Asphalt (μs = 0.40)
              </button>
            </div>
          </div>

          <div>
            <label className="flex justify-between text-xs font-bold text-slate-700 mb-1">
              <span>Turn Radius (<MathTex tex="r" />)</span>
              <span className="font-mono text-blue-600">{radius} m</span>
            </label>
            <input
              type="range"
              min="20"
              max="200"
              step="5"
              value={radius}
              onChange={(e) => setRadius(parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
          </div>
        </div>

        {/* Output Panel */}
        <div className="md:col-span-7 bg-slate-50 border border-slate-200 rounded-xl p-5 flex flex-col justify-between min-h-[220px]">
          <div className="space-y-3 font-mono text-xs">
            <div className="p-3 bg-white border border-slate-200 rounded-lg">
              <div className="font-bold font-sans text-xs text-slate-500 mb-1">MAXIMUM SAFE SPEED FORMULA:</div>
              <div className="text-sm font-bold text-blue-700">
                <MathTex tex={`v_{\\text{max}} = \\sqrt{\\mu_s g r} = \\sqrt{${mus} \\times 9.81 \\times ${radius}} = ${vMax.toFixed(1)}\\text{ m s}^{-1}`} />
              </div>
              <div className="text-xs text-slate-600 font-sans mt-1">
                Equivalent: <strong>{vMaxKmh.toFixed(1)} km/h</strong>
              </div>
            </div>

            <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-emerald-900 font-sans text-xs">
              <strong>Mass Cancellation Proof:</strong> <MathTex tex="\frac{m v^2}{r} = \mu_s m g \implies v_{\text{max}} = \sqrt{\mu_s g r}" />. Mass <MathTex tex="m" /> is on both sides of the equation, so heavy trucks and light sports cars have the exact same maximum safe speed!
            </div>
          </div>
        </div>
      </div>

      {/* Embedded Worked Example 2.16 */}
      <WorkedExample
        number="2.16"
        title="Car Turning on Dry vs Wet Asphalt"
        problemText="Car mass = 1100 kg, turn radius = 95 m. Find max safe speed on (a) dry asphalt (mu_s = 0.70) and (b) wet asphalt (mu_s = 0.40)."
        steps={[
          {
            title: "a: Dry Road (mu_s = 0.70)",
            content: "v_max = sqrt(0.70 * 9.81 * 95) = sqrt(652.3) = 25.5 m/s ≈ 26 m/s (92 km/h)."
          },
          {
            title: "b: Wet Road (mu_s = 0.40)",
            content: "v_max = 26 * sqrt(0.40 / 0.70) = 25.5 * 0.755 = 19.3 m/s ≈ 20 m/s (70 km/h)."
          }
        ]}
        finalAnswer="Dry Road v_max = 26 m/s (92 km/h), Wet Road v_max = 20 m/s (70 km/h)."
      />
    </div>
  );
};
