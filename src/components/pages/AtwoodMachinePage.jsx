import { AtwoodMachineLab } from '../labs/AtwoodMachineLab';
import { PageNavigation } from '../common/PageNavigation';

export const AtwoodMachinePage = ({ prevModule, nextModule, onNavigate }) => {
  return (
    <div className="space-y-8 py-4 max-w-5xl mx-auto">
      <div className="border-b border-slate-200 pb-4">
        <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-widest">
          TOPIC 14 • SECTION 2.2
        </span>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight mt-1">
          14 ATWOOD MACHINE
        </h1>
        <p className="text-slate-600 text-sm mt-2 leading-relaxed">
          An Atwood machine consists of two masses connected over an ideal pulley, effectively "slowing down" free-fall acceleration $g$.
        </p>
      </div>

      <AtwoodMachineLab />

      <PageNavigation prevModule={prevModule} nextModule={nextModule} onNavigate={onNavigate} />
    </div>
  );
};
