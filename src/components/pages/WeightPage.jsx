import { PlanetWeightLab } from '../labs/PlanetWeightLab';
import { Callout } from '../common/Callout';
import { MathTex } from '../common/MathTex';
import { PageNavigation } from '../common/PageNavigation';

export const WeightPage = ({ prevModule, nextModule, onNavigate }) => {
  return (
    <div className="space-y-8 py-4 max-w-5xl mx-auto">
      <div className="border-b border-slate-200 pb-4">
        <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-widest">
          TOPIC 02 • SECTION 2.1
        </span>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight mt-1">
          02 WEIGHT
        </h1>
        <p className="text-slate-600 text-sm mt-2 leading-relaxed">
          Weight is the gravitational force between a body and the planet it is on. Weight is always directed vertically downward.
        </p>
      </div>

      <Callout type="formula" title="WEIGHT FORMULA">
        <MathTex tex="W = mg" /> where <MathTex tex="m" /> is mass (kg) and <MathTex tex="g" /> is gravitational field strength (<MathTex tex="\text{N kg}^{-1}" /> or <MathTex tex="\text{m s}^{-2}" />). Mass remains constant everywhere, while weight changes with location.
      </Callout>

      <PlanetWeightLab />

      <PageNavigation prevModule={prevModule} nextModule={nextModule} onNavigate={onNavigate} />
    </div>
  );
};
