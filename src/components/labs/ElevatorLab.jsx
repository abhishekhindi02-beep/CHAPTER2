import { useState } from 'react';
import { calcElevatorNormalForce } from '../../physics/physicsEngine';
import { MathTex } from '../common/MathTex';
import { WorkedExample } from '../common/WorkedExample';
import { CheckYourself } from '../common/CheckYourself';

/**
 * ElevatorLab component (Section 2.2 - Elevators & Worked Examples 2.8 & 2.9)
 */
export const ElevatorLab = () => {
  const [mass, setMass] = useState(70); // kg
  const [accelVal, setAccelVal] = useState(4.0); // m/s^2
  const [accelDir, setAccelDir] = useState('up'); // 'up' | 'down' | 'zero'

  const { normalForce, apparentWeightKg, feeling } = calcElevatorNormalForce(
    mass,
    9.81,
    accelDir === 'zero' ? 0 : accelVal,
    'up',
    accelDir
  );

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs my-6">
      <h3 className="text-lg font-bold text-slate-900 mb-1">ELEVATOR NORMAL FORCE & APPARENT WEIGHT</h3>
      <p className="text-xs text-slate-600 mb-4">
        Sensations of "heaviness" or "lightness" in an elevator are due to changes in the floor's normal contact force (<MathTex tex="R" />).
      </p>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center mb-6">
        {/* Controls */}
        <div className="md:col-span-6 space-y-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
          <div>
            <label className="flex justify-between text-xs font-bold text-slate-700 mb-1">
              <span>Person Mass (<MathTex tex="m" />)</span>
              <span className="font-mono text-blue-600">{mass} kg</span>
            </label>
            <input
              type="range"
              min="40"
              max="120"
              value={mass}
              onChange={(e) => setMass(parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-2">
              Acceleration Direction:
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'zero', label: 'Zero (a = 0)' },
                { id: 'up', label: 'Upward (+a)' },
                { id: 'down', label: 'Downward (-a)' }
              ].map((d) => (
                <button
                  key={d.id}
                  onClick={() => setAccelDir(d.id)}
                  className={`py-2 px-2 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                    accelDir === d.id
                      ? 'bg-blue-600 border-blue-600 text-white'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>
          </div>

          {accelDir !== 'zero' && (
            <div>
              <label className="flex justify-between text-xs font-bold text-slate-700 mb-1">
                <span>Acceleration Magnitude (<MathTex tex="a" />)</span>
                <span className="font-mono text-blue-600">{accelVal} m/s²</span>
              </label>
              <input
                type="range"
                min="0.5"
                max="9.8"
                step="0.5"
                value={accelVal}
                onChange={(e) => setAccelVal(parseFloat(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
            </div>
          )}
        </div>

        {/* Visual Bathroom Scale & Output */}
        <div className="md:col-span-6 bg-slate-50 border border-slate-200 rounded-xl p-5 flex flex-col items-center justify-between min-h-[220px]">
          <div className="text-xs font-bold text-slate-700 uppercase mb-2">
            BATHROOM SCALE READOUT (NORMAL FORCE R)
          </div>

          {/* Scale Dial Display */}
          <div className="bg-white border-2 border-slate-300 rounded-2xl p-4 text-center shadow-sm w-56">
            <div className="text-2xl font-bold font-mono text-slate-900">
              {normalForce.toFixed(0)} N
            </div>
            <div className="text-xs font-mono text-slate-500 mt-1">
              Apparent Mass: {apparentWeightKg.toFixed(1)} kg
            </div>
            <div className={`mt-2 py-1 px-3 rounded-full text-xs font-bold text-white inline-block ${
              feeling === 'HEAVIER' ? 'bg-amber-600' : feeling === 'LIGHTER' ? 'bg-indigo-600' : 'bg-slate-700'
            }`}>
              FEELING: {feeling}
            </div>
          </div>
        </div>
      </div>

      {/* Embedded Worked Example 2.8 */}
      <WorkedExample
        number="2.8"
        title="Person in an Elevator (m = 70 kg)"
        problemText="A person of mass 70 kg stands on the floor of an elevator. Find the normal force they experience when the elevator: (a) is standing still, (b) moves up at constant speed 3.0 m/s, (c) moves up with accel 4.0 m/s², (d) moves down with accel 4.0 m/s² (g = 10 m/s²)."
        steps={[
          {
            title: "a & b: Constant Speed / Stationary (a = 0)",
            content: "R = mg = 70 * 10 = 700 N."
          },
          {
            title: "c: Accelerating Upward (+a = 4.0 m/s²)",
            content: "R - mg = ma => R = m(g + a) = 70*(10 + 4) = 980 N (Feels Heavier!)."
          },
          {
            title: "d: Accelerating Downward (-a = 4.0 m/s²)",
            content: "mg - R = ma => R = m(g - a) = 70*(10 - 4) = 420 N (Feels Lighter!)."
          }
        ]}
        finalAnswer="R_a = 700 N, R_b = 700 N, R_c = 980 N, R_d = 420 N."
      />

      {/* Embedded Check Yourself 5 */}
      <CheckYourself
        id="cy-5"
        number={5}
        question="An elevator moving upwards is slowing down to a stop. Which diagram shows the forces on the elevator?"
        options={[
          {
            label: "Diagram C: Upward tension force T is SMALLER than downward weight W.",
            isCorrect: true,
            explanation: "Slowing down while moving upward means acceleration points DOWNWARD (-a). By ΣF = ma (taking down positive): W - T = ma => T = W - ma < W."
          },
          {
            label: "Diagram A: Upward tension T is GREATER than downward weight W.",
            isCorrect: false,
            explanation: "If T > W, net force would point upward, causing upward acceleration (speeding up), not slowing down."
          }
        ]}
        explanation="When moving upward and slowing down, acceleration is downward. Therefore net force must point downward (T < W)."
      />
    </div>
  );
};
