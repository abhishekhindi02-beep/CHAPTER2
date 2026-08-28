import { useState } from 'react';
import { Shield } from 'lucide-react';
import { MathTex } from '../common/MathTex';
import { Callout } from '../common/Callout';

/**
 * InertiaSimulator component (Section 2.2 - Newton's First Law)
 */
export const InertiaSimulator = () => {
  const [carState, setCarState] = useState('REST'); // 'REST' | 'ACCEL' | 'BRAKE'

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs my-6">
      <h3 className="text-lg font-bold text-slate-900 mb-1">NEWTON'S FIRST LAW & INERTIA SIMULATOR</h3>
      <p className="text-xs text-slate-600 mb-4">
        "When net force is zero, velocity remains constant." Inertia is the tendency of mass to resist changes in its velocity state.
      </p>

      <Callout type="definition" title="NEWTON'S FIRST LAW">
        When the net force on a body is zero (<MathTex tex="\Sigma F = 0" />), the body moves with constant velocity (which may be zero).
      </Callout>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center my-6">
        {/* Controls */}
        <div className="md:col-span-5 space-y-3 bg-slate-50 p-4 rounded-xl border border-slate-100">
          <div className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
            Select Car Motion State:
          </div>
          {[
            { id: 'REST', label: 'Car at Rest (v = 0)' },
            { id: 'ACCEL', label: 'Sudden Acceleration (Forward)' },
            { id: 'BRAKE', label: 'Sudden Emergency Braking' }
          ].map((st) => (
            <button
              key={st.id}
              onClick={() => setCarState(st.id)}
              className={`w-full text-left p-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                carState === st.id
                  ? 'bg-blue-600 border-blue-600 text-white shadow-xs'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              {st.label}
            </button>
          ))}

          <div className="p-3 bg-blue-50 border border-blue-100 rounded-lg text-xs text-blue-900 flex items-start gap-2">
            <Shield className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
            <div>
              <strong>Safety Connection:</strong> Safety belts and airbags exist because your body's inertia wants to keep moving at original velocity when the car abruptly brakes!
            </div>
          </div>
        </div>

        {/* Visual Passenger Inertia Animation */}
        <div className="md:col-span-7 bg-slate-900 rounded-xl p-5 flex flex-col items-center justify-between min-h-[220px] text-white">
          <div className="text-xs font-mono font-bold text-slate-400 uppercase">
            PASSENGER INERTIA REACTION
          </div>

          {/* Car & Passenger SVG */}
          <svg width="260" height="130" viewBox="0 0 260 130" className="overflow-visible">
            {/* Car body */}
            <rect x="40" y="50" width="180" height="50" fill="#334155" rx="10" />
            <circle cx="80" cy="100" r="14" fill="#0f172a" stroke="#94a3b8" strokeWidth="2" />
            <circle cx="180" cy="100" r="14" fill="#0f172a" stroke="#94a3b8" strokeWidth="2" />

            {/* Passenger Body angle depending on carState */}
            {(() => {
              let angle = 0; // vertical
              if (carState === 'ACCEL') angle = -20; // thrown back
              if (carState === 'BRAKE') angle = 25; // thrown forward
              return (
                <g transform={`rotate(${angle} 120 70)`} className="transition-transform duration-300">
                  <circle cx="120" cy="45" r="10" fill="#fbbf24" />
                  <line x1="120" y1="55" x2="120" y2="85" stroke="#fbbf24" strokeWidth="4" />
                </g>
              );
            })()}
          </svg>

          <div className="text-center font-mono text-xs text-slate-300">
            {carState === 'REST' && 'No Net Force: Passenger stays at rest.'}
            {carState === 'ACCEL' && 'Car moves forward under F_net; inertia holds passenger back!'}
            {carState === 'BRAKE' && 'Car stops; passenger inertia keeps body moving forward!'}
          </div>
        </div>
      </div>
    </div>
  );
};
