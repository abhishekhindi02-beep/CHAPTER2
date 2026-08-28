import { useState } from 'react';
import { calcWeight, EARTH_G, MOON_G, VENUS_G } from '../../physics/physicsEngine';
import { VectorArrow } from '../common/VectorArrow';
import { MathTex } from '../common/MathTex';

/**
 * PlanetWeightLab component (Section 2.1 - Weight)
 */
export const PlanetWeightLab = () => {
  const [mass, setMass] = useState(70); // kg
  const [selectedPlanet, setSelectedPlanet] = useState('earth');
  const customG = 9.81;

  const getG = () => {
    switch (selectedPlanet) {
      case 'earth': return EARTH_G;
      case 'moon': return MOON_G;
      case 'venus': return VENUS_G;
      default: return customG;
    }
  };

  const currentG = getG();
  const { weight } = calcWeight(mass, currentG);

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs my-6">
      <h3 className="text-lg font-bold text-slate-900 mb-1">PLANET WEIGHT LAB (<MathTex tex="W = mg" />)</h3>
      <p className="text-xs text-slate-600 mb-4">
        Mass remains constant everywhere in the universe, but weight changes with gravitational field strength (<MathTex tex="g" />).
      </p>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* Controls */}
        <div className="md:col-span-6 space-y-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
          <div>
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-2">
              Select Location / Planet:
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'earth', name: 'Earth', g: EARTH_G },
                { id: 'moon', name: 'Moon', g: MOON_G },
                { id: 'venus', name: 'Venus', g: VENUS_G }
              ].map((planet) => (
                <button
                  key={planet.id}
                  onClick={() => setSelectedPlanet(planet.id)}
                  className={`py-2 px-3 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                    selectedPlanet === planet.id
                      ? 'bg-blue-600 border-blue-600 text-white shadow-xs'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <div>{planet.name}</div>
                  <div className="font-mono text-[10px] opacity-80">{planet.g} N/kg</div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="flex justify-between text-xs font-bold text-slate-700 mb-1">
              <span>Object Mass (<MathTex tex="m" />)</span>
              <span className="font-mono text-blue-600">{mass} kg</span>
            </label>
            <input
              type="range"
              min="1"
              max="200"
              value={mass}
              onChange={(e) => setMass(parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
          </div>

          <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg text-xs text-blue-900 space-y-1">
            <div className="font-semibold">Authoritative Comparison (m = 70 kg):</div>
            <div>• Earth (<MathTex tex="g = 9.81\text{ N kg}^{-1}" />): <MathTex tex="W = 687\text{ N}" /></div>
            <div>• 250 km Altitude (<MathTex tex="g = 9.07\text{ N kg}^{-1}" />): <MathTex tex="W = 635\text{ N}" /></div>
            <div>• Venus (<MathTex tex="g = 8.9\text{ N kg}^{-1}" />): <MathTex tex="W = 623\text{ N}" /></div>
          </div>
        </div>

        {/* Visual Force Arrow Display */}
        <div className="md:col-span-6 bg-slate-50 border border-slate-200 rounded-xl p-5 flex flex-col items-center justify-center min-h-[220px]">
          <svg width="220" height="180" viewBox="0 0 220 180" className="overflow-visible">
            {/* Ground surface */}
            <rect x="30" y="150" width="160" height="6" fill="#94a3b8" rx="3" />

            {/* Suspended Body */}
            <rect x="80" y="40" width="60" height="40" fill="#3b82f6" rx="6" stroke="#1d4ed8" strokeWidth="2" />
            <text x="110" y="60" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="bold">
              {mass} kg
            </text>

            {/* Weight Vector Arrow */}
            <VectorArrow
              x={110}
              y={80}
              magnitude={Math.min(70, weight * 0.08 + 15)}
              angleDeg={270}
              color="#dc2626"
              label="W"
              valueText={`${weight.toFixed(1)} N`}
            />
          </svg>

          <div className="mt-3 text-center text-xs font-mono font-bold text-slate-800">
            <MathTex tex={`W = m \\times g = ${mass}\\text{ kg} \\times ${currentG}\\text{ N kg}^{-1} = ${weight.toFixed(1)}\\text{ N}`} />
          </div>
        </div>
      </div>
    </div>
  );
};
