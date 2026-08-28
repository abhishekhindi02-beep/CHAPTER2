import { CircularMotionLab } from '../labs/CircularMotionLab';
import { Callout } from '../common/Callout';
import { PageNavigation } from '../common/PageNavigation';

export const CircularMotionLabPage = ({ prevModule, nextModule, onNavigate }) => {
  return (
    <div className="space-y-8 py-4 max-w-5xl mx-auto">
      <div className="border-b border-slate-200 pb-4">
        <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-widest">
          TOPIC 20 • SECTION 2.3
        </span>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight mt-1">
          20 CIRCULAR MOTION LAB
        </h1>
        <p className="text-slate-600 text-sm mt-2 leading-relaxed">
          Master interactive laboratory environment connecting radius, mass, speed, period, frequency, angular speed, centripetal acceleration, and centripetal force.
        </p>
      </div>

      <CircularMotionLab />

      <Callout type="science_context" title="NATURE OF SCIENCE — SIMPLE DEDUCTIONS">
        Newton's second law implies that circular acceleration requires an inward net force. Observing the circular orbits of planets led Newton to infer universal gravitation!
      </Callout>

      <Callout type="tok" title="THEORY OF KNOWLEDGE — FOUCAULT PENDULUM">
        Léon Foucault constructed a pendulum that precessed slowly, providing direct empirical evidence for Earth's rotation. How do we know which scientific model is correct when observation permits multiple interpretations?
      </Callout>

      <PageNavigation prevModule={prevModule} nextModule={nextModule} onNavigate={onNavigate} />
    </div>
  );
};
