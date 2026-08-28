import { FrictionLab } from '../labs/FrictionLab';
import { PageNavigation } from '../common/PageNavigation';

export const FrictionPage = ({ prevModule, nextModule, onNavigate }) => {
  return (
    <div className="space-y-8 py-4 max-w-5xl mx-auto">
      <div className="border-b border-slate-200 pb-4">
        <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-widest">
          TOPIC 06 • SECTION 2.1
        </span>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight mt-1">
          06 FRICTION
        </h1>
        <p className="text-slate-600 text-sm mt-2 leading-relaxed">
          Frictional forces oppose sliding or the tendency for sliding between surfaces in contact.
        </p>
      </div>

      <FrictionLab />

      <PageNavigation prevModule={prevModule} nextModule={nextModule} onNavigate={onNavigate} />
    </div>
  );
};
