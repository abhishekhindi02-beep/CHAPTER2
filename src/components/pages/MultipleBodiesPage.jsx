import { ConnectedBlocksLab } from '../labs/ConnectedBlocksLab';
import { PageNavigation } from '../common/PageNavigation';

export const MultipleBodiesPage = ({ prevModule, nextModule, onNavigate }) => {
  return (
    <div className="space-y-8 py-4 max-w-5xl mx-auto">
      <div className="border-b border-slate-200 pb-4">
        <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-widest">
          TOPIC 13 • SECTION 2.2
        </span>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight mt-1">
          13 MULTIPLE BODIES
        </h1>
        <p className="text-slate-600 text-sm mt-2 leading-relaxed">
          Connected bodies move with the same acceleration. Internal tension forces cancel out when treating the entire system as one combined body.
        </p>
      </div>

      <ConnectedBlocksLab />

      <PageNavigation prevModule={prevModule} nextModule={nextModule} onNavigate={onNavigate} />
    </div>
  );
};
