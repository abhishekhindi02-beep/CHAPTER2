import { StackedBlocksFrictionLab } from '../labs/StackedBlocksFrictionLab';
import { PageNavigation } from '../common/PageNavigation';

export const FrictionSystemsPage = ({ prevModule, nextModule, onNavigate }) => {
  return (
    <div className="space-y-8 py-4 max-w-5xl mx-auto">
      <div className="border-b border-slate-200 pb-4">
        <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-widest">
          TOPIC 15 • SECTION 2.2
        </span>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight mt-1">
          15 FRICTION SYSTEMS & STACKED BLOCKS
        </h1>
        <p className="text-slate-600 text-sm mt-2 leading-relaxed">
          Analysis of stacked multi-block systems where static friction accelerates upper blocks until the threshold force is exceeded.
        </p>
      </div>

      <StackedBlocksFrictionLab />

      <PageNavigation prevModule={prevModule} nextModule={nextModule} onNavigate={onNavigate} />
    </div>
  );
};
