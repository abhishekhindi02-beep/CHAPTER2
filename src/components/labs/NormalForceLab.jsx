import { useState } from 'react';
import { VectorArrow } from '../common/VectorArrow';
import { MathTex } from '../common/MathTex';

/**
 * NormalForceLab component (Section 2.1 - Normal Contact Force)
 */
export const NormalForceLab = () => {
  const [geometry, setGeometry] = useState('horizontal'); // 'horizontal' | 'incline' | 'circle'
  const [showAtomicModel, setShowAtomicModel] = useState(false);

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs my-6">
      <h3 className="text-lg font-bold text-slate-900 mb-1">NORMAL CONTACT FORCE (<MathTex tex="R" />)</h3>
      <p className="text-xs text-slate-600 mb-4">
        Normal force is perpendicular to the surface of contact. Origin is electromagnetic repulsion (atomic compression).
      </p>

      {/* Geometry Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6 p-3 bg-slate-50 rounded-xl border border-slate-100">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">Surface Geometry:</span>
          {[
            { id: 'horizontal', name: 'Horizontal Surface' },
            { id: 'incline', name: 'Inclined Plane (30°)' },
            { id: 'circle', name: 'Inside Circle (Bottom)' }
          ].map((geo) => (
            <button
              key={geo.id}
              onClick={() => setGeometry(geo.id)}
              className={`py-1.5 px-3 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                geometry === geo.id
                  ? 'bg-blue-600 border-blue-600 text-white'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              {geo.name}
            </button>
          ))}
        </div>

        <button
          onClick={() => setShowAtomicModel(!showAtomicModel)}
          className={`py-1.5 px-3 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
            showAtomicModel
              ? 'bg-purple-600 border-purple-600 text-white'
              : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
          }`}
        >
          {showAtomicModel ? 'Hide Atomic Springs Model' : 'View Microscopic Atomic Model'}
        </button>
      </div>

      {/* SVG Normal Force Canvas */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 flex flex-col items-center justify-center min-h-[240px] relative">
        {!showAtomicModel ? (
          <svg width="280" height="200" viewBox="0 0 280 200" className="overflow-visible">
            {geometry === 'horizontal' && (
              <>
                {/* Ground */}
                <line x1="40" y1="140" x2="240" y2="140" stroke="#64748b" strokeWidth="4" />
                <rect x="110" y="90" width="60" height="50" fill="#3b82f6" rx="4" />
                {/* Normal vector pointing UP */}
                <VectorArrow x={140} y={90} magnitude={60} angleDeg={90} color="#16a34a" label="R" valueText="Perpendicular" />
                {/* Weight vector pointing DOWN */}
                <VectorArrow x={140} y={140} magnitude={60} angleDeg={270} color="#dc2626" label="mg" />
              </>
            )}

            {geometry === 'incline' && (
              <g transform="rotate(-30 140 140)">
                {/* Incline surface */}
                <line x1="40" y1="140" x2="240" y2="140" stroke="#64748b" strokeWidth="4" />
                <rect x="110" y="90" width="60" height="50" fill="#3b82f6" rx="4" />
                {/* Normal vector pointing perpendicular to incline */}
                <VectorArrow x={140} y={90} magnitude={60} angleDeg={90} color="#16a34a" label="R" valueText="Normal to slope" />
              </g>
            )}

            {geometry === 'circle' && (
              <>
                {/* Circle boundary */}
                <circle cx="140" cy="100" r="70" stroke="#64748b" strokeWidth="3" fill="none" />
                {/* Ball at bottom */}
                <circle cx="140" cy="170" r="16" fill="#3b82f6" />
                {/* Normal force pointing inward to center */}
                <VectorArrow x={140} y={154} magnitude={55} angleDeg={90} color="#16a34a" label="R" valueText="To center" />
              </>
            )}
          </svg>
        ) : (
          /* Atomic Springs Microscopic Model (Figure 2.7) */
          <div className="w-full text-center py-4 space-y-3">
            <div className="text-xs font-semibold text-purple-900 bg-purple-50 p-2 rounded-lg border border-purple-200">
              Microscopic View (Figure 2.7): Surface atoms behave like interconnected springs. The weight compresses microscopic surface springs, generating an upward repulsive contact force (<MathTex tex="R" />).
            </div>
            <svg width="280" height="120" viewBox="0 0 280 120" className="mx-auto overflow-visible">
              {/* Table lattice dots */}
              {[30, 70, 110, 150, 190, 230].map((x, i) => (
                <g key={i}>
                  <circle cx={x} cy={i >= 2 && i <= 3 ? 95 : 85} r="6" fill="#ef4444" />
                  <circle cx={x} cy={110} r="6" fill="#ef4444" />
                  <line x1={x} y1={i >= 2 && i <= 3 ? 95 : 85} x2={x} y2={110} stroke="#94a3b8" strokeWidth="2" />
                </g>
              ))}
              {/* Block pushing down */}
              <rect x="100" y="30" width="80" height="45" fill="#3b82f6" rx="4" />
              <VectorArrow x={140} y={30} magnitude={40} angleDeg={90} color="#16a34a" label="R" />
            </svg>
          </div>
        )}
      </div>
    </div>
  );
};
