import { useState } from 'react';
import { calcConnectedBlocks } from '../../physics/physicsEngine';
import { MathTex } from '../common/MathTex';
import { CheckYourself } from '../common/CheckYourself';

/**
 * ConnectedBlocksLab component (Section 2.2 - Multiple-Body Systems)
 */
export const ConnectedBlocksLab = () => {
  const [m1, setM1] = useState(4.0); // kg
  const [m2, setM2] = useState(6.0); // kg
  const [force, setForce] = useState(100); // N
  const [viewMethod, setViewMethod] = useState('COMBINED'); // 'SEPARATE' | 'COMBINED'

  const { totalMass, accel, tension } = calcConnectedBlocks(m1, m2, force);

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs my-6">
      <h3 className="text-lg font-bold text-slate-900 mb-1">CONNECTED BLOCKS LAB & INTERNAL FORCES</h3>
      <p className="text-xs text-slate-600 mb-4">
        Connected bodies move with the same acceleration. Internal forces (like tension) cancel out when considering the combined system.
      </p>

      {/* Method View Toggle */}
      <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100 mb-6">
        <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">Solution Method:</span>
        <div className="flex gap-2">
          <button
            onClick={() => setViewMethod('SEPARATE')}
            className={`py-1.5 px-3 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
              viewMethod === 'SEPARATE' ? 'bg-blue-600 border-blue-600 text-white' : 'bg-white border-slate-200 text-slate-700'
            }`}
          >
            Method A: Separate Bodies
          </button>
          <button
            onClick={() => setViewMethod('COMBINED')}
            className={`py-1.5 px-3 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
              viewMethod === 'COMBINED' ? 'bg-indigo-600 border-indigo-600 text-white' : 'bg-white border-slate-200 text-slate-700'
            }`}
          >
            Method B: Combined System (Internal T Cancels)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center mb-6">
        {/* Controls */}
        <div className="md:col-span-5 space-y-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
          <div>
            <label className="flex justify-between text-xs font-bold text-slate-700 mb-1">
              <span>Trailing Mass (<MathTex tex="m_1" />)</span>
              <span className="font-mono text-blue-600">{m1} kg</span>
            </label>
            <input
              type="range"
              min="1"
              max="10"
              value={m1}
              onChange={(e) => setM1(parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
          </div>

          <div>
            <label className="flex justify-between text-xs font-bold text-slate-700 mb-1">
              <span>Leading Mass (<MathTex tex="m_2" />)</span>
              <span className="font-mono text-blue-600">{m2} kg</span>
            </label>
            <input
              type="range"
              min="1"
              max="10"
              value={m2}
              onChange={(e) => setM2(parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
          </div>

          <div>
            <label className="flex justify-between text-xs font-bold text-slate-700 mb-1">
              <span>Pulling Force (<MathTex tex="F" />)</span>
              <span className="font-mono text-blue-600">{force} N</span>
            </label>
            <input
              type="range"
              min="10"
              max="200"
              step="5"
              value={force}
              onChange={(e) => setForce(parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
          </div>
        </div>

        {/* Visual Calculations Display */}
        <div className="md:col-span-7 bg-slate-50 border border-slate-200 rounded-xl p-5 flex flex-col justify-between min-h-[220px]">
          {viewMethod === 'COMBINED' ? (
            <div className="space-y-3 font-mono text-xs">
              <div className="p-3 bg-indigo-50 border border-indigo-200 rounded-lg text-indigo-900">
                <div className="font-bold font-sans text-xs mb-1">COMBINED SYSTEM METHOD (m_total = {totalMass} kg):</div>
                <MathTex tex={`F = (m_1 + m_2) a \\implies ${force} = ${totalMass} a \\implies a = ${accel.toFixed(1)}\\text{ m s}^{-2}`} />
                <div className="mt-2 text-indigo-700 font-sans text-[11px]">
                  Tension T is an <strong>internal force</strong> that cancels out entirely!
                </div>
              </div>

              <div className="p-3 bg-white border border-slate-200 rounded-lg">
                <div className="font-bold font-sans text-xs mb-1">FINDING TENSION FROM TRAILING BODY:</div>
                <MathTex tex={`T = m_1 a = ${m1} \\times ${accel.toFixed(1)} = ${tension.toFixed(1)}\\text{ N}`} />
              </div>
            </div>
          ) : (
            <div className="space-y-3 font-mono text-xs">
              <div className="p-3 bg-white border border-slate-200 rounded-lg">
                <div className="font-bold font-sans text-xs mb-1">SEPARATE EQUATIONS:</div>
                <MathTex tex={`m_2: F - T = m_2 a \\implies ${force} - T = ${m2} a`} />
                <br />
                <MathTex tex={`m_1: T = m_1 a \\implies T = ${m1} a`} />
              </div>
              <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg text-blue-900 font-bold">
                Result: a = {accel.toFixed(1)} m/s², Tension T = {tension.toFixed(1)} N
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Embedded Check Yourself 7 */}
      <CheckYourself
        id="cy-7"
        number={7}
        question="Two blocks of mass 3 kg and 5 kg are joined by a string and allowed to fall freely. What is the tension in the string?"
        options={[
          {
            label: "0 N (Zero tension because both masses accelerate at g)",
            isCorrect: true,
            explanation: "In free fall, acceleration of each block is a = g. For the bottom block: mg - T = ma => mg - T = mg => T = 0 N."
          },
          {
            label: "20 N (Difference in weight forces)",
            isCorrect: false,
            explanation: "Both blocks fall with identical free-fall acceleration g, so the string does not stretch or exert any tension."
          }
        ]}
        explanation="Since both blocks fall freely with acceleration a = g, the tension in the connecting string is zero (T = 0)."
      />
    </div>
  );
};
