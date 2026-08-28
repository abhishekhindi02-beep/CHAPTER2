import { CircularRoadLab } from '../labs/CircularRoadLab';
import { ConicalPendulumLab } from '../labs/ConicalPendulumLab';
import { VerticalLoopLab } from '../labs/VerticalLoopLab';
import { Callout } from '../common/Callout';
import { MathTex } from '../common/MathTex';
import { PageNavigation } from '../common/PageNavigation';

export const CentripetalForcePage = ({ prevModule, nextModule, onNavigate }) => {
  return (
    <div className="space-y-8 py-4 max-w-5xl mx-auto">
      <div className="border-b border-slate-200 pb-4">
        <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-widest">
          TOPIC 19 • SECTION 2.3
        </span>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight mt-1">
          19 CENTRIPETAL FORCE
        </h1>
        <p className="text-slate-600 text-sm mt-2 leading-relaxed">
          A circularly moving body requires a net force toward the center: <MathTex tex="F_c = \frac{m v^2}{r}" />.
        </p>
      </div>

      <Callout type="misconception" title="CENTRIPETAL FORCE IS NOT A NEW FORCE">
        Centripetal force is simply an adjective describing real forces already acting (friction, tension, gravity, normal force). <strong>Never add "centripetal force" as an extra force to an FBD!</strong>
      </Callout>

      <CircularRoadLab />
      <ConicalPendulumLab />
      <VerticalLoopLab />

      <PageNavigation prevModule={prevModule} nextModule={nextModule} onNavigate={onNavigate} />
    </div>
  );
};
