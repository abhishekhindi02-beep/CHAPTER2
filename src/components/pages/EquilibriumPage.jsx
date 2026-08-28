import { NetForceCalculator } from '../labs/NetForceCalculator';
import { Callout } from '../common/Callout';
import { MathTex } from '../common/MathTex';
import { PageNavigation } from '../common/PageNavigation';

export const EquilibriumPage = ({ prevModule, nextModule, onNavigate }) => {
  return (
    <div className="space-y-8 py-4 max-w-5xl mx-auto">
      <div className="border-b border-slate-200 pb-4">
        <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-widest">
          TOPIC 08 • SECTION 2.1
        </span>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight mt-1">
          08 EQUILIBRIUM
        </h1>
        <p className="text-slate-600 text-sm mt-2 leading-relaxed">
          Equilibrium of a point particle means that the resultant or net force on the particle is zero (<MathTex tex="\Sigma F = 0" />).
        </p>
      </div>

      <Callout type="formula" title="EQUILIBRIUM CONDITION">
        <MathTex tex="\Sigma F = 0" displayMode />
        When net force is zero, velocity remains constant (<MathTex tex="a = 0" />). The body is either at rest or moving with constant speed in a straight line.
      </Callout>

      <NetForceCalculator />

      <PageNavigation prevModule={prevModule} nextModule={nextModule} onNavigate={onNavigate} />
    </div>
  );
};
