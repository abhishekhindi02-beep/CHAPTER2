import { useState } from 'react';
import { VectorArrow } from '../common/VectorArrow';
import { MathTex } from '../common/MathTex';

/**
 * ForceVectorInspector component (Section 2.1 - Force as a Vector)
 */
export const ForceVectorInspector = () => {
  const [magnitude, setMagnitude] = useState(50); // N
  const [angleDeg, setAngleDeg] = useState(35); // degrees
  const [showComponents, setShowComponents] = useState(true);

  const angleRad = (angleDeg * Math.PI) / 180;
  const Fx = magnitude * Math.cos(angleRad);
  const Fy = magnitude * Math.sin(angleRad);

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs my-6">
      <h3 className="text-lg font-bold text-slate-900 mb-1">FORCE VECTOR INSPECTOR</h3>
      <p className="text-xs text-slate-600 mb-4">
        Manipulate vector magnitude and direction to observe component resolution (<MathTex tex="F_x, F_y" />).
      </p>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* Controls */}
        <div className="md:col-span-5 space-y-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
          <div>
            <label className="flex justify-between text-xs font-bold text-slate-700 mb-1">
              <span>Magnitude (<MathTex tex="|F|" />)</span>
              <span className="font-mono text-blue-600">{magnitude} N</span>
            </label>
            <input
              type="range"
              min="10"
              max="100"
              value={magnitude}
              onChange={(e) => setMagnitude(parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
          </div>

          <div>
            <label className="flex justify-between text-xs font-bold text-slate-700 mb-1">
              <span>Direction Angle (<MathTex tex="\theta" />)</span>
              <span className="font-mono text-blue-600">{angleDeg}°</span>
            </label>
            <input
              type="range"
              min="0"
              max="360"
              value={angleDeg}
              onChange={(e) => setAngleDeg(parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-slate-200">
            <span className="text-xs font-semibold text-slate-700">Show Components</span>
            <input
              type="checkbox"
              checked={showComponents}
              onChange={(e) => setShowComponents(e.target.checked)}
              className="w-4 h-4 text-blue-600 rounded cursor-pointer accent-blue-600"
            />
          </div>
        </div>

        {/* SVG Inspector Display */}
        <div className="md:col-span-7 bg-slate-900 rounded-xl p-4 flex flex-col items-center justify-center relative min-h-[220px]">
          <svg width="280" height="200" viewBox="-140 -100 280 200" className="overflow-visible">
            {/* Axis grid */}
            <line x1="-120" y1="0" x2="120" y2="0" stroke="#475569" strokeWidth="1" strokeDasharray="3,3" />
            <line x1="0" y1="-90" x2="0" y2="90" stroke="#475569" strokeWidth="1" strokeDasharray="3,3" />

            {/* Main Vector */}
            <VectorArrow
              x={0}
              y={0}
              magnitude={magnitude * 1.1}
              angleDeg={angleDeg}
              color="#38bdf8"
              label="F"
              valueText={`${magnitude}N`}
              showComponents={showComponents}
              componentColor="#94a3b8"
            />
          </svg>

          {/* Component Math Overlay */}
          <div className="w-full flex justify-around text-xs font-mono text-slate-300 pt-2 border-t border-slate-800">
            <span>
              <MathTex tex={`F_x = ${Fx.toFixed(1)}\\text{ N}`} />
            </span>
            <span>
              <MathTex tex={`F_y = ${Fy.toFixed(1)}\\text{ N}`} />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
