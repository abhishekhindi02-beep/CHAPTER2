import { useState } from 'react';
import { ArrowRight, Compass } from 'lucide-react';
import { MathTex } from '../common/MathTex';
import { ForceStudio } from '../labs/ForceStudio';

/**
 * ChapterLanding component (Chapter introduction & opening preview)
 */
export const ChapterLanding = ({ onNavigate }) => {
  const [appliedF, setAppliedF] = useState(10); // N
  const mass = 2.0; // kg
  const accel = appliedF / mass;

  return (
    <div className="space-y-12 py-6 max-w-5xl mx-auto">
      {/* Opening Hero Banner */}
      <div className="bg-gradient-to-br from-blue-900 via-indigo-900 to-slate-900 text-white rounded-3xl p-8 md:p-12 shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/20 text-blue-300 border border-blue-400/30 rounded-full text-xs font-mono font-bold uppercase tracking-widest">
            IB DIPLOMA PHYSICS • CHAPTER 2
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
            FORCES CHANGE MOTION.
          </h1>
          <p className="text-blue-100 text-base md:text-lg leading-relaxed font-light">
            "A force does not exist to keep an object moving. A net force changes velocity."
          </p>

          <div className="pt-4 flex flex-wrap items-center gap-3 font-mono text-xs text-blue-200">
            <span className="bg-white/10 px-3 py-1.5 rounded-lg border border-white/10">FORCE</span>
            <ArrowRight className="w-3.5 h-3.5 text-blue-400" />
            <span className="bg-white/10 px-3 py-1.5 rounded-lg border border-white/10">NET FORCE</span>
            <ArrowRight className="w-3.5 h-3.5 text-blue-400" />
            <span className="bg-white/10 px-3 py-1.5 rounded-lg border border-white/10">ACCELERATION</span>
            <ArrowRight className="w-3.5 h-3.5 text-blue-400" />
            <span className="bg-white/10 px-3 py-1.5 rounded-lg border border-white/10">MOTION</span>
          </div>

          <div className="pt-6 flex flex-wrap gap-4">
            <button
              onClick={() => onNavigate('01')}
              className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm rounded-xl transition-all shadow-md flex items-center gap-2 cursor-pointer"
            >
              <span>Explore Section 2.1</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigate('studio')}
              className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-semibold text-sm rounded-xl transition-all border border-white/20 flex items-center gap-2 cursor-pointer"
            >
              <Compass className="w-4 h-4" />
              <span>Launch Force Studio</span>
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Concept Preview (Section 10 Requirement) */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div>
            <h3 className="font-bold text-slate-900 text-lg">INTERACTIVE OPENING PREVIEW</h3>
            <p className="text-xs text-slate-600">Apply force to observe acceleration before equations.</p>
          </div>
          <span className="font-mono text-xs font-bold bg-blue-50 text-blue-700 px-2.5 py-1 rounded-lg border border-blue-200">
            m = 2.0 kg
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-5 space-y-3 bg-slate-50 p-4 rounded-xl border border-slate-100">
            <label className="flex justify-between text-xs font-bold text-slate-700">
              <span>Applied Push Force (<MathTex tex="F" />)</span>
              <span className="font-mono text-blue-600">{appliedF} N</span>
            </label>
            <input
              type="range"
              min="0"
              max="40"
              step="1"
              value={appliedF}
              onChange={(e) => setAppliedF(parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
            <div className="p-3 bg-white border border-slate-200 rounded-lg text-xs font-mono text-slate-800">
              <MathTex tex={`a = \\frac{F}{m} = \\frac{${appliedF}}{2.0} = ${accel.toFixed(1)}\\text{ m s}^{-2}`} />
            </div>
          </div>

          <div className="md:col-span-7 bg-slate-900 rounded-xl p-5 text-white flex flex-col justify-between min-h-[160px]">
            <div className="text-xs font-mono text-slate-400">BLOCK ACCELERATION EFFECT</div>
            <div className="relative h-16 flex items-end border-b border-slate-700">
              <div
                className="w-14 h-12 bg-blue-600 rounded border border-blue-400 flex items-center justify-center font-mono text-xs font-bold text-white transition-all duration-300"
                style={{
                  transform: `translateX(${accel * 8}px)`
                }}
              >
                2 kg
              </div>
            </div>
            <div className="text-center font-mono text-xs text-blue-300">
              {appliedF === 0 ? 'Zero Net Force: Block remains at rest (v = 0)' : `Net Force ${appliedF} N causes acceleration of ${accel.toFixed(1)} m/s²!`}
            </div>
          </div>
        </div>
      </div>

      {/* Signature Force Studio Feature */}
      <section>
        <ForceStudio />
      </section>

      {/* Overview Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div 
          onClick={() => onNavigate('01')}
          className="p-6 bg-white border border-slate-200 rounded-2xl shadow-xs hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="text-xs font-mono font-bold text-blue-600 uppercase mb-2">SECTION 2.1</div>
          <h3 className="font-bold text-slate-900 text-lg group-hover:text-blue-600 transition-colors mb-2">
            Forces & Their Direction
          </h3>
          <p className="text-xs text-slate-600 leading-relaxed mb-4">
            Vector notation, Weight, Tension, Springs, Normal Force, Drag, Stokes' Law, Buoyancy, Friction, FBDs, and Equilibrium.
          </p>
          <span className="text-xs font-semibold text-blue-600 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
            Start Learning <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </div>

        <div 
          onClick={() => onNavigate('09')}
          className="p-6 bg-white border border-slate-200 rounded-2xl shadow-xs hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="text-xs font-mono font-bold text-blue-600 uppercase mb-2">SECTION 2.2</div>
          <h3 className="font-bold text-slate-900 text-lg group-hover:text-blue-600 transition-colors mb-2">
            Newton's Laws of Motion
          </h3>
          <p className="text-xs text-slate-600 leading-relaxed mb-4">
            Newton's 1st, 2nd, 3rd Laws, 5-Step F=ma Method, Elevators, Inclined Planes, Connected Bodies, and Atwood Machine.
          </p>
          <span className="text-xs font-semibold text-blue-600 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
            Start Learning <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </div>

        <div 
          onClick={() => onNavigate('15')}
          className="p-6 bg-white border border-slate-200 rounded-2xl shadow-xs hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="text-xs font-mono font-bold text-blue-600 uppercase mb-2">SECTION 2.3</div>
          <h3 className="font-bold text-slate-900 text-lg group-hover:text-blue-600 transition-colors mb-2">
            Circular Motion
          </h3>
          <p className="text-xs text-slate-600 leading-relaxed mb-4">
            Period, Angular Speed, Centripetal Acceleration, Centripetal Force, Circular Road Turning, and Vertical Circular Loop.
          </p>
          <span className="text-xs font-semibold text-blue-600 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
            Start Learning <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </div>
  );
};
