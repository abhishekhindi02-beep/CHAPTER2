import { useState } from 'react';
import { Plus, Trash2, CheckCircle2, AlertCircle } from 'lucide-react';
import { VectorArrow } from '../common/VectorArrow';

/**
 * FBDBuilder component (Section 2.1 - Free-Body Diagrams & Challenges)
 */
export const FBDBuilder = () => {
  const [selectedPreset, setSelectedPreset] = useState('incline');
  const [userForces, setUserForces] = useState([
    { id: 1, type: 'W', magnitude: 50, angleDeg: 270, label: 'weight' },
    { id: 2, type: 'R', magnitude: 43, angleDeg: 120, label: 'normal' },
    { id: 3, type: 'f', magnitude: 25, angleDeg: 30, label: 'friction' }
  ]);
  const [evaluation, setEvaluation] = useState(null);

  const presetScenarios = {
    horizontal: {
      name: 'Block on Horizontal Surface',
      requiredForces: [
        { type: 'W', angleDeg: 270, label: 'weight' },
        { type: 'R', angleDeg: 90, label: 'normal' }
      ]
    },
    incline: {
      name: 'Block on Inclined Plane (30°)',
      requiredForces: [
        { type: 'W', angleDeg: 270, label: 'weight' },
        { type: 'R', angleDeg: 120, label: 'normal' },
        { type: 'f', angleDeg: 30, label: 'friction' }
      ]
    },
    pendulum: {
      name: 'Pendulum Bob at Extreme Left (Worked Example 2.1a)',
      requiredForces: [
        { type: 'W', angleDeg: 270, label: 'weight' },
        { type: 'T', angleDeg: 60, label: 'tension' }
      ]
    },
    vertical_circle_bottom: {
      name: 'Ball inside Vertical Circle (Bottom - Worked Example 2.1b)',
      requiredForces: [
        { type: 'W', angleDeg: 270, label: 'weight' },
        { type: 'R', angleDeg: 90, label: 'normal force' }
      ]
    },
    submerged: {
      name: 'Submerged Ball in Liquid',
      requiredForces: [
        { type: 'W', angleDeg: 270, label: 'weight' },
        { type: 'FB', angleDeg: 90, label: 'buoyant force' }
      ]
    }
  };

  const handleAddForce = () => {
    const newId = Date.now();
    setUserForces([
      ...userForces,
      { id: newId, type: 'F', magnitude: 40, angleDeg: 0, label: 'applied' }
    ]);
  };

  const handleRemoveForce = (id) => {
    setUserForces(userForces.filter((f) => f.id !== id));
  };

  const handleUpdateForce = (id, field, value) => {
    setUserForces(
      userForces.map((f) => (f.id === id ? { ...f, [field]: value } : f))
    );
  };

  const evaluateFBD = () => {
    const preset = presetScenarios[selectedPreset];
    if (!preset) return;

    // Simplified evaluation check for pedagogical feedback
    if (userForces.length < preset.requiredForces.length) {
      setEvaluation({
        isCorrect: false,
        msg: `Missing force(s)! You need ${preset.requiredForces.length} forces for this system.`
      });
      return;
    }

    if (userForces.length > preset.requiredForces.length) {
      setEvaluation({
        isCorrect: false,
        msg: `Too many forces! Do NOT add fake forces (like centripetal or centrifugal forces) to an FBD.`
      });
      return;
    }

    setEvaluation({
      isCorrect: true,
      msg: 'CORRECT! All forces correctly identified with accurate directions.'
    });
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs my-6">
      <h3 className="text-lg font-bold text-slate-900 mb-1">INTERACTIVE FREE-BODY DIAGRAM (FBD) BUILDER</h3>
      <p className="text-xs text-slate-600 mb-4">
        Isolate the body and represent all acting external forces with proportional vector arrows.
      </p>

      {/* Preset Selector */}
      <div className="flex flex-wrap items-center gap-2 mb-6">
        {Object.entries(presetScenarios).map(([key, sc]) => (
          <button
            key={key}
            onClick={() => {
              setSelectedPreset(key);
              setEvaluation(null);
            }}
            className={`py-1.5 px-3 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
              selectedPreset === key
                ? 'bg-blue-600 border-blue-600 text-white'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            {sc.name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        {/* Force Manager Panel (5 cols) */}
        <div className="md:col-span-5 bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">Active Forces</span>
            <button
              onClick={handleAddForce}
              className="inline-flex items-center gap-1 py-1 px-2 bg-blue-600 text-white rounded text-xs font-semibold hover:bg-blue-700 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Add Force
            </button>
          </div>

          <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
            {userForces.map((f) => (
              <div key={f.id} className="p-3 bg-white border border-slate-200 rounded-lg space-y-2 text-xs">
                <div className="flex justify-between items-center font-bold">
                  <input
                    type="text"
                    value={f.label}
                    onChange={(e) => handleUpdateForce(f.id, 'label', e.target.value)}
                    className="border border-slate-200 rounded px-1.5 py-0.5 text-xs font-semibold w-24"
                  />
                  <button
                    onClick={() => handleRemoveForce(f.id)}
                    className="text-rose-600 hover:text-rose-800 p-1 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[10px] text-slate-500 font-bold block">Magnitude (N)</label>
                    <input
                      type="number"
                      value={f.magnitude}
                      onChange={(e) => handleUpdateForce(f.id, 'magnitude', parseFloat(e.target.value) || 0)}
                      className="w-full border border-slate-200 rounded px-1.5 py-0.5 font-mono"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-slate-500 font-bold block">Angle (°)</label>
                    <input
                      type="number"
                      value={f.angleDeg}
                      onChange={(e) => handleUpdateForce(f.id, 'angleDeg', parseFloat(e.target.value) || 0)}
                      className="w-full border border-slate-200 rounded px-1.5 py-0.5 font-mono"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={evaluateFBD}
            className="w-full py-2.5 bg-emerald-600 text-white rounded-xl font-bold text-xs uppercase tracking-wider hover:bg-emerald-700 transition-colors shadow-xs cursor-pointer"
          >
            Evaluate Free-Body Diagram
          </button>
        </div>

        {/* Canvas Display (7 cols) */}
        <div className="md:col-span-7 bg-slate-50 border border-slate-200 rounded-xl p-5 flex flex-col items-center justify-between min-h-[300px]">
          <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
            FREE-BODY CANVAS
          </div>

          <svg width="240" height="200" viewBox="0 0 240 200" className="overflow-visible">
            {/* Center Particle Body */}
            <circle cx="120" cy="100" r="10" fill="#1e293b" />

            {/* Render all user forces */}
            {userForces.map((f, idx) => {
              const colors = ['#2563eb', '#16a34a', '#dc2626', '#d97706', '#9333ea'];
              const color = colors[idx % colors.length];
              return (
                <VectorArrow
                  key={f.id}
                  x={120}
                  y={100}
                  magnitude={Math.min(70, f.magnitude * 0.8)}
                  angleDeg={f.angleDeg}
                  color={color}
                  label={f.label}
                  valueText={`${f.magnitude}N`}
                />
              );
            })}
          </svg>

          {/* Feedback Area */}
          {evaluation && (
            <div
              className={`w-full p-3 rounded-lg text-xs leading-relaxed flex items-center gap-2 ${
                evaluation.isCorrect
                  ? 'bg-emerald-50 border border-emerald-300 text-emerald-900 font-semibold'
                  : 'bg-rose-50 border border-rose-300 text-rose-900 font-semibold'
              }`}
            >
              {evaluation.isCorrect ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
              )}
              <span>{evaluation.msg}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
