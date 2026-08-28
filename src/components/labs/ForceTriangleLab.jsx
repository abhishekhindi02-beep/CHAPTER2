import { useState } from 'react';
import { MathTex } from '../common/MathTex';
import { WorkedExample } from '../common/WorkedExample';

/**
 * ForceTriangleLab component (Section 2.2 - Angled Equilibrium & Worked Example 2.6)
 */
export const ForceTriangleLab = () => {
  const [weight, setWeight] = useState(98.0); // N
  const [angle1, setAngle1] = useState(30); // deg (left string T)
  const [angle2, setAngle2] = useState(50); // deg (right string S)

  const rad1 = (angle1 * Math.PI) / 180;
  const rad2 = (angle2 * Math.PI) / 180;

  // Equilibrium equations:
  // -T*cos(angle1) + S*cos(angle2) = 0 => S = T * (cos(angle1) / cos(angle2))
  // T*sin(angle1) + S*sin(angle2) = W
  const ratio = Math.cos(rad1) / Math.cos(rad2);
  const tensionT = weight / (Math.sin(rad1) + ratio * Math.sin(rad2));
  const tensionS = ratio * tensionT;

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs my-6">
      <h3 className="text-lg font-bold text-slate-900 mb-1">FORCE TRIANGLE & ANGLED EQUILIBRIUM</h3>
      <p className="text-xs text-slate-600 mb-4">
        When forces act at angles, resolve into horizontal (<MathTex tex="x" />) and vertical (<MathTex tex="y" />) components: <MathTex tex="\Sigma F_x = 0" /> and <MathTex tex="\Sigma F_y = 0" />.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center mb-6">
        {/* Controls */}
        <div className="md:col-span-5 space-y-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
          <div>
            <label className="flex justify-between text-xs font-bold text-slate-700 mb-1">
              <span>Hanging Weight (<MathTex tex="W" />)</span>
              <span className="font-mono text-blue-600">{weight} N</span>
            </label>
            <input
              type="range"
              min="20"
              max="200"
              step="2"
              value={weight}
              onChange={(e) => setWeight(parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-bold text-slate-700 mb-1">
                Left Angle <MathTex tex="\theta_1" />
              </label>
              <input
                type="number"
                min="10"
                max="80"
                value={angle1}
                onChange={(e) => setAngle1(parseFloat(e.target.value) || 30)}
                className="w-full p-2 border border-slate-300 rounded-lg text-xs font-mono"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-700 mb-1">
                Right Angle <MathTex tex="\theta_2" />
              </label>
              <input
                type="number"
                min="10"
                max="80"
                value={angle2}
                onChange={(e) => setAngle2(parseFloat(e.target.value) || 50)}
                className="w-full p-2 border border-slate-300 rounded-lg text-xs font-mono"
              />
            </div>
          </div>
        </div>

        {/* Dynamic Vector Triangle Output */}
        <div className="md:col-span-7 bg-slate-50 border border-slate-200 rounded-xl p-5 flex flex-col justify-between min-h-[220px]">
          <div className="space-y-2 text-xs font-mono">
            <div className="p-2.5 bg-white border border-slate-200 rounded-lg flex justify-between">
              <span className="text-slate-500 font-sans">Left String Tension (T):</span>
              <span className="font-bold text-blue-700">{tensionT.toFixed(1)} N</span>
            </div>
            <div className="p-2.5 bg-white border border-slate-200 rounded-lg flex justify-between">
              <span className="text-slate-500 font-sans">Right String Tension (S):</span>
              <span className="font-bold text-indigo-700">{tensionS.toFixed(1)} N</span>
            </div>
            <div className="p-2.5 bg-emerald-50 border border-emerald-200 rounded-lg text-emerald-900 font-sans">
              <MathTex tex={`\\Sigma F_x = -T \\cos(${angle1}^\\circ) + S \\cos(${angle2}^\\circ) = 0`} />
              <br />
              <MathTex tex={`\\Sigma F_y = T \\sin(${angle1}^\\circ) + S \\sin(${angle2}^\\circ) - ${weight} = 0`} />
            </div>
          </div>
        </div>
      </div>

      {/* Embedded Worked Example 2.6 */}
      <WorkedExample
        number="2.6"
        title="Two-String 98.0 N Hanging Weight Problem"
        problemText="A body of weight 98.0 N hangs from two strings attached to the ceiling at angles of 30° and 50° to the horizontal. Determine the tension T and S in each string."
        steps={[
          {
            title: "Step 1: Resolve Horizontal Components",
            content: "-T*cos(30°) + S*cos(50°) = 0 => S = T*(cos 30° / cos 50°) = 1.3473 * T."
          },
          {
            title: "Step 2: Resolve Vertical Components",
            content: "T*sin(30°) + S*sin(50°) - 98.0 = 0."
          },
          {
            title: "Step 3: Substitute and Solve",
            content: "T*(sin 30° + 1.3473 * sin 50°) = 98 => T*(0.5 + 1.032) = 98 => T = 64.0 N."
          },
          {
            title: "Step 4: Calculate Second Tension S",
            content: "S = 1.3473 * 63.96 = 86.2 N."
          }
        ]}
        finalAnswer="Tension T = 64.0 N, Tension S = 86.2 N."
      />
    </div>
  );
};
