import { useState } from 'react';
import { MathTex } from '../common/MathTex';
import { WorkedExample } from '../common/WorkedExample';

/**
 * ConicalPendulumLab component (Section 2.3 - Worked Example 2.17)
 */
export const ConicalPendulumLab = () => {
  const [angleDeg, setAngleDeg] = useState(30); // string angle to vertical
  const mass = 2.0; // kg

  const angleRad = (angleDeg * Math.PI) / 180;
  const g = 9.81;
  const weight = mass * g;

  // T*cos(theta) = mg => T = mg / cos(theta)
  const tension = weight / Math.cos(angleRad);
  const Tx = tension * Math.sin(angleRad); // Centripetal force
  const Ty = tension * Math.cos(angleRad); // Balances weight

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs my-6">
      <h3 className="text-lg font-bold text-slate-900 mb-1">CONICAL PENDULUM & ANGLED TENSION</h3>
      <p className="text-xs text-slate-600 mb-4">
        Horizontal component of string tension (<MathTex tex="T \sin\theta" />) acts as the inward centripetal force.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center mb-6">
        {/* Controls */}
        <div className="md:col-span-5 space-y-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
          <div>
            <label className="flex justify-between text-xs font-bold text-slate-700 mb-1">
              <span>Angle to Vertical (<MathTex tex="\theta" />)</span>
              <span className="font-mono text-blue-600">{angleDeg}°</span>
            </label>
            <input
              type="range"
              min="10"
              max="75"
              value={angleDeg}
              onChange={(e) => setAngleDeg(parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
          </div>
        </div>

        {/* Visual Outputs */}
        <div className="md:col-span-7 bg-slate-50 border border-slate-200 rounded-xl p-5 flex flex-col justify-between min-h-[220px]">
          <div className="space-y-2 text-xs font-mono">
            <div className="p-2.5 bg-white border border-slate-200 rounded-lg flex justify-between">
              <span className="text-slate-500 font-sans">Total String Tension (T):</span>
              <span className="font-bold text-blue-700">{tension.toFixed(1)} N</span>
            </div>
            <div className="p-2.5 bg-white border border-slate-200 rounded-lg flex justify-between">
              <span className="text-slate-500 font-sans">Vertical Component Ty (Balances mg):</span>
              <span className="font-bold text-slate-800">{Ty.toFixed(1)} N</span>
            </div>
            <div className="p-2.5 bg-emerald-50 border border-emerald-200 rounded-lg text-emerald-900 flex justify-between">
              <span className="font-sans font-bold">Horizontal Inward Component Tx (Centripetal Fc):</span>
              <span className="font-bold">{Tx.toFixed(1)} N</span>
            </div>
          </div>
        </div>
      </div>

      {/* Embedded Worked Example 2.17 */}
      <WorkedExample
        number="2.17"
        title="Forces on Particle in Horizontal Circle"
        problemText="A particle is tied to a string and moves with constant speed in a horizontal circle. Draw and analyze the forces on the particle."
        steps={[
          {
            title: "Step 1: Identify Real Forces",
            content: "The ONLY forces on the bob are Weight W (down) and Tension T (along string). Do NOT add a third 'centripetal force'!"
          },
          {
            title: "Step 2: Component Breakdown",
            content: "Vertical equilibrium: T * cos(theta) = mg. Horizontal net force: F_net = T * sin(theta)."
          },
          {
            title: "Step 3: Define Centripetal Role",
            content: "The horizontal component of tension (T * sin theta) IS the centripetal force responsible for circular motion."
          }
        ]}
        finalAnswer="The horizontal component of tension provides the centripetal force."
      />
    </div>
  );
};
