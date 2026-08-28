import { useState } from 'react';
import { MathTex } from '../common/MathTex';
import { Callout } from '../common/Callout';

/**
 * ActionReactionBuilder component (Section 2.2 - Newton's Third Law)
 */
export const ActionReactionBuilder = () => {
  const [selectedScenario, setSelectedScenario] = useState('wall');
  const [activeBody, setActiveBody] = useState('X'); // 'X' or 'Y'

  const scenarios = {
    wall: {
      title: 'Person Pushing a Wall',
      bodyX: 'Person (Body X)',
      bodyY: 'Wall (Body Y)',
      forceXtoY: 'Force of Person on Wall (F_X→Y)',
      forceYtoX: 'Force of Wall on Person (F_Y→X)',
      explanation: 'When you push on the wall (F_X→Y), the wall pushes back on YOU (F_Y→X) with equal magnitude. This upward reaction moves you backward on roller skates!'
    },
    scale: {
      title: 'Person Standing on Scale',
      bodyX: 'Person Feet (Body X)',
      bodyY: 'Scale Platform (Body Y)',
      forceXtoY: 'Downward Push of Feet on Scale',
      forceYtoX: 'Upward Push of Scale on Feet (Normal R)',
      explanation: 'Bathroom scales measure the force YOU exert down on the scale platform, NOT your mass directly!'
    },
    helicopter: {
      title: 'Helicopter Rotor & Air',
      bodyX: 'Helicopter Rotor Blades (Body X)',
      bodyY: 'Air Mass (Body Y)',
      forceXtoY: 'Rotor pushes Air DOWN',
      forceYtoX: 'Air pushes Rotor UP',
      explanation: 'Helicopters, planes, and rockets fly by pushing air/exhaust downward, creating an upward reaction force (F_Y→X) on the vehicle.'
    },
    falling_book: {
      title: 'Falling Book & Earth',
      bodyX: 'Falling Book (Body X)',
      bodyY: 'Planet Earth (Body Y)',
      forceXtoY: 'Earth pulls Book DOWN (Weight W)',
      forceYtoX: 'Book pulls Earth UP (Gravitational force)',
      explanation: 'The 20 N weight pulling the book down is paired with a 20 N gravitational force pulling the entire Earth UP toward the book!'
    }
  };

  const currentSc = scenarios[selectedScenario];

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs my-6">
      <h3 className="text-lg font-bold text-slate-900 mb-1">NEWTON'S THIRD LAW BUILDER</h3>
      <p className="text-xs text-slate-600 mb-4">
        "If body X exerts a force on body Y, then body Y exerts an equal and opposite force on body X."
      </p>

      {/* Critical Misconception Callout */}
      <Callout type="misconception" title="CRITICAL THIRD-LAW MISCONCEPTION">
        Equal and opposite Third-Law forces <strong>do NOT cancel each other</strong> because they act on <strong>DIFFERENT bodies</strong>!
        <br />
        <em>Contrast:</em> Weight (<MathTex tex="W" />) and Normal force (<MathTex tex="R" />) acting on a single block are equal & opposite on the <strong>SAME body</strong>, so they are <strong>NOT</strong> a Newton's third-law pair!
      </Callout>

      {/* Scenario Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {Object.entries(scenarios).map(([key, sc]) => (
          <button
            key={key}
            onClick={() => setSelectedScenario(key)}
            className={`py-1.5 px-3 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
              selectedScenario === key
                ? 'bg-blue-600 border-blue-600 text-white shadow-xs'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            {sc.title}
          </button>
        ))}
      </div>

      {/* Interactive Pair Visualizer */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-4">
        <div className="flex justify-around items-center text-center">
          {/* Body X */}
          <div
            onClick={() => setActiveBody('X')}
            className={`p-4 rounded-xl border-2 transition-all cursor-pointer w-48 ${
              activeBody === 'X' ? 'bg-blue-50 border-blue-600 shadow-md' : 'bg-white border-slate-200'
            }`}
          >
            <div className="font-bold text-slate-900 text-sm">{currentSc.bodyX}</div>
            <div className="text-xs text-blue-600 mt-2 font-semibold">{currentSc.forceYtoX}</div>
          </div>

          <div className="text-xl font-bold text-slate-400 font-mono">
            <MathTex tex="\vec{F}_{X \rightarrow Y} = -\vec{F}_{Y \rightarrow X}" />
          </div>

          {/* Body Y */}
          <div
            onClick={() => setActiveBody('Y')}
            className={`p-4 rounded-xl border-2 transition-all cursor-pointer w-48 ${
              activeBody === 'Y' ? 'bg-indigo-50 border-indigo-600 shadow-md' : 'bg-white border-slate-200'
            }`}
          >
            <div className="font-bold text-slate-900 text-sm">{currentSc.bodyY}</div>
            <div className="text-xs text-indigo-600 mt-2 font-semibold">{currentSc.forceXtoY}</div>
          </div>
        </div>

        <div className="p-3 bg-white border border-slate-200 rounded-lg text-xs text-slate-700 leading-relaxed font-sans">
          <strong>Physics Explanation:</strong> {currentSc.explanation}
        </div>
      </div>
    </div>
  );
};
