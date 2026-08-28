import { NormalForceLab } from '../labs/NormalForceLab';
import { Callout } from '../common/Callout';
import { MathTex } from '../common/MathTex';
import { PageNavigation } from '../common/PageNavigation';

export const NormalForcePage = ({ prevModule, nextModule, onNavigate }) => {
  return (
    <div className="space-y-8 py-4 max-w-5xl mx-auto">
      <div className="border-b border-slate-200 pb-4">
        <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-widest">
          TOPIC 04 • SECTION 2.1
        </span>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight mt-1">
          04 NORMAL FORCE
        </h1>
        <p className="text-slate-600 text-sm mt-2 leading-relaxed">
          Normal contact force (<MathTex tex="R" />) is perpendicular to the contact surface. Its origin is electromagnetic repulsion between surface atoms.
        </p>
      </div>

      <Callout type="definition" title="NORMAL MEANS PERPENDICULAR">
        The word <strong>normal</strong> means perpendicular to the contact surface. In a simple model, surface atoms act like microscopic springs compressing under load.
      </Callout>

      <NormalForceLab />

      <PageNavigation prevModule={prevModule} nextModule={nextModule} onNavigate={onNavigate} />
    </div>
  );
};
