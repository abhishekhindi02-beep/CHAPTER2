import { TensionBuilder } from '../labs/TensionBuilder';
import { SpringLab } from '../labs/SpringLab';
import { Callout } from '../common/Callout';
import { MathTex } from '../common/MathTex';
import { PageNavigation } from '../common/PageNavigation';

export const TensionSpringsPage = ({ prevModule, nextModule, onNavigate }) => {
  return (
    <div className="space-y-8 py-4 max-w-5xl mx-auto">
      <div className="border-b border-slate-200 pb-4">
        <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-widest">
          TOPIC 03 • SECTION 2.1
        </span>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight mt-1">
          03 TENSION & SPRINGS
        </h1>
        <p className="text-slate-600 text-sm mt-2 leading-relaxed">
          Tension force arises when a body is stretched or compressed. Springs follow Hooke's law, where tension is proportional to extension.
        </p>
      </div>

      <Callout type="definition" title="TENSION & HOOKE'S LAW">
        <strong>Tension</strong> (<MathTex tex="T" />) acts along a taut string pulling away from connected bodies. A slack string has zero tension (<MathTex tex="T=0" />). For springs, Hooke's Law states <MathTex tex="T = kx" />.
      </Callout>

      <TensionBuilder />
      <SpringLab />

      <PageNavigation prevModule={prevModule} nextModule={nextModule} onNavigate={onNavigate} />
    </div>
  );
};
