import { ForceVectorInspector } from '../labs/ForceVectorInspector';
import { Callout } from '../common/Callout';
import { MathTex } from '../common/MathTex';
import { PageNavigation } from '../common/PageNavigation';

export const ForcesDirectionPage = ({ prevModule, nextModule, onNavigate }) => {
  return (
    <div className="space-y-8 py-4 max-w-5xl mx-auto">
      <div className="border-b border-slate-200 pb-4">
        <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-widest">
          TOPIC 01 • SECTION 2.1
        </span>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight mt-1">
          01 FORCES & DIRECTION
        </h1>
        <p className="text-slate-600 text-sm mt-2 leading-relaxed">
          A force is a vector push or pull that changes velocity. Learning to represent force vectors with proportional arrow length and proper direction is essential.
        </p>
      </div>

      <Callout type="definition" title="DEFINITION — FORCE AS A VECTOR">
        A <strong>force</strong> is a vector quantity having both magnitude (N) and direction. We represent forces with arrows whose length is proportional to magnitude: <MathTex tex="\vec{F} = m\vec{a}" />.
      </Callout>

      <ForceVectorInspector />

      <PageNavigation prevModule={prevModule} nextModule={nextModule} onNavigate={onNavigate} />
    </div>
  );
};
