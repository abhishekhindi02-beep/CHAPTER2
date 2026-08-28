import { useState } from 'react';
import { calcDragForce, calcTerminalVelocitySphere } from '../../physics/physicsEngine';
import { MathTex } from '../common/MathTex';

/**
 * DragLab component (Section 2.1 - Drag Forces & Stokes' Law)
 */
export const DragLab = () => {
  const [viscosity, setViscosity] = useState(0.5); // Pa s (Motor oil)
  const [radius, setRadius] = useState(0.005); // m (5 mm)
  const [velocity, setVelocity] = useState(2.0); // m/s
  const densityBody = 3500; // kg/m^3 (steel/marble)
  const densityFluid = 920; // kg/m^3 (oil)

  const { force: dragForce } = calcDragForce(viscosity, radius, velocity);
  const { vTerm } = calcTerminalVelocitySphere(radius, densityBody, densityFluid, viscosity);

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs my-6">
      <h3 className="text-lg font-bold text-slate-900 mb-1">DRAG COMPARISON & STOKES' LAW (<MathTex tex="F_D = 6\pi\eta r v" />)</h3>
      <p className="text-xs text-slate-600 mb-4">
        Drag opposes fluid motion. For small spheres smoothly falling, Stokes' Law applies. Viscosity (<MathTex tex="\eta" />) decreases with temperature.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* Controls */}
        <div className="md:col-span-6 space-y-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
          <div>
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-1">
              Fluid Viscosity (<MathTex tex="\eta" /> in Pa s):
            </label>
            <div className="grid grid-cols-3 gap-2 mb-2">
              {[
                { name: 'Water (10⁻³)', val: 0.001 },
                { name: 'Motor Oil (0.5)', val: 0.5 },
                { name: 'Honey (1.5)', val: 1.5 }
              ].map((f) => (
                <button
                  key={f.name}
                  onClick={() => setViscosity(f.val)}
                  className={`py-1 px-2 rounded text-[11px] font-semibold border ${
                    viscosity === f.val ? 'bg-blue-600 border-blue-600 text-white' : 'bg-white border-slate-200 text-slate-700'
                  }`}
                >
                  {f.name}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="flex justify-between text-xs font-bold text-slate-700 mb-1">
              <span>Sphere Radius (<MathTex tex="r" />)</span>
              <span className="font-mono text-blue-600">{(radius * 1000).toFixed(1)} mm</span>
            </label>
            <input
              type="range"
              min="0.001"
              max="0.02"
              step="0.001"
              value={radius}
              onChange={(e) => setRadius(parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
          </div>

          <div>
            <label className="flex justify-between text-xs font-bold text-slate-700 mb-1">
              <span>Speed (<MathTex tex="v" />)</span>
              <span className="font-mono text-blue-600">{velocity.toFixed(1)} m/s</span>
            </label>
            <input
              type="range"
              min="0.1"
              max="10"
              step="0.1"
              value={velocity}
              onChange={(e) => setVelocity(parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
          </div>
        </div>

        {/* Calculated Results */}
        <div className="md:col-span-6 bg-slate-50 border border-slate-200 rounded-xl p-5 flex flex-col justify-between min-h-[220px]">
          <div className="space-y-3 font-mono text-xs">
            <div className="p-3 bg-white border border-slate-200 rounded-lg">
              <div className="text-slate-500 font-sans text-xs mb-1 font-bold">STOKES' LAW DRAG FORCE:</div>
              <div className="text-sm font-bold text-blue-700">
                <MathTex tex={`F_D = 6\\pi \\eta r v = ${dragForce.toFixed(4)}\\text{ N}`} />
              </div>
            </div>

            <div className="p-3 bg-purple-50 border border-purple-200 rounded-lg text-purple-900">
              <div className="text-purple-900 font-sans text-xs mb-1 font-bold">WORKED EXAMPLE 2.5 TERMINAL SPEED:</div>
              <div className="text-xs">
                <MathTex tex={`v_{\\text{term}} = \\frac{2}{9}\\frac{(\\rho_{\\text{body}} - \\rho_{\\text{fluid}})r^2 g}{\\eta} = ${vTerm.toFixed(3)}\\text{ m/s}`} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
