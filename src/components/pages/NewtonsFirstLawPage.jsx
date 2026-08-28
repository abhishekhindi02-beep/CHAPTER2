import { InertiaSimulator } from '../labs/InertiaSimulator';
import { PageNavigation } from '../common/PageNavigation';

export const NewtonsFirstLawPage = ({ prevModule, nextModule, onNavigate }) => {
  return (
    <div className="space-y-8 py-4 max-w-5xl mx-auto">
      <div className="border-b border-slate-200 pb-4">
        <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-widest">
          TOPIC 09 • SECTION 2.2
        </span>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight mt-1">
          09 NEWTON'S FIRST LAW
        </h1>
        <p className="text-slate-600 text-sm mt-2 leading-relaxed">
          Newton's first law defines what a force is: a force is what changes a body's velocity. No force is required to keep an object moving at constant velocity.
        </p>
      </div>

      <InertiaSimulator />

      <PageNavigation prevModule={prevModule} nextModule={nextModule} onNavigate={onNavigate} />
    </div>
  );
};
