import { CircularMotionLab } from '../labs/CircularMotionLab';
import { CircularRoadLab } from '../labs/CircularRoadLab';
import { ConicalPendulumLab } from '../labs/ConicalPendulumLab';
import { VerticalLoopLab } from '../labs/VerticalLoopLab';
import { Callout } from '../common/Callout';
import { MathTex } from '../common/MathTex';

/**
 * Section 2.3 — Circular Motion
 */
export const Section23CircularMotion = () => {
  return (
    <div className="space-y-10 py-4 max-w-5xl mx-auto">
      {/* Section Header */}
      <div className="border-b border-slate-200 pb-5">
        <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-widest">
          SECTION 2.3
        </span>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight mt-1">
          CIRCULAR MOTION
        </h1>
        <p className="text-slate-600 text-sm mt-2 leading-relaxed">
          Motion along a circular path at constant speed involves continuous acceleration toward the center because velocity changes direction.
        </p>
      </div>

      {/* 1. Circular Motion & Angular Speed */}
      <section className="space-y-4">
        <Callout type="formula" title="CIRCULAR MOTION FORMULAE">
          <MathTex tex="v = \frac{2\pi r}{T} = r\omega = 2\pi r f" displayMode />
          <MathTex tex="\omega = \frac{\Delta\theta}{\Delta t} = \frac{2\pi}{T} = 2\pi f" displayMode />
        </Callout>

        <CircularMotionLab />
      </section>

      {/* 2. Turning Vehicles & Angled Tension */}
      <section className="space-y-4">
        <CircularRoadLab />
        <ConicalPendulumLab />
        <VerticalLoopLab />
      </section>

      {/* 3. Nature of Science & Theory of Knowledge */}
      <section className="space-y-4">
        <Callout type="science_context" title="NATURE OF SCIENCE — SIMPLE DEDUCTIONS">
          Newton's second law implies that circular acceleration requires an inward net force. Observing the circular orbits of planets led Newton to infer the existence of universal gravitation—the same force that causes apples to fall to Earth also keeps planets in orbit around the Sun!
        </Callout>

        <Callout type="tok" title="THEORY OF KNOWLEDGE — FOUCAULT PENDULUM">
          Ancient astronomers believed stars rotated around a fixed Earth. Today we explain star trails by Earth's rotation about its axis. In 1851, Léon Foucault constructed a pendulum that precessed slowly, providing direct empirical evidence for Earth's rotation. How do we know which interpretation is correct when observation permits multiple models?
        </Callout>
      </section>
    </div>
  );
};
