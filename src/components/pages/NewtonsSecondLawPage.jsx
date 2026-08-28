import { FequalsMaStudio } from '../labs/FequalsMaStudio';
import { ElevatorLab } from '../labs/ElevatorLab';
import { PageNavigation } from '../common/PageNavigation';

export const NewtonsSecondLawPage = ({ prevModule, nextModule, onNavigate }) => {
  return (
    <div className="space-y-8 py-4 max-w-5xl mx-auto">
      <div className="border-b border-slate-200 pb-4">
        <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-widest">
          TOPIC 11 • SECTION 2.2
        </span>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight mt-1">
          11 NEWTON'S SECOND LAW
        </h1>
        <p className="text-slate-600 text-sm mt-2 leading-relaxed">
          The net force on a body of constant mass is proportional to that body's acceleration and is in the same direction as the acceleration.
        </p>
      </div>

      <FequalsMaStudio />
      <ElevatorLab />

      <PageNavigation prevModule={prevModule} nextModule={nextModule} onNavigate={onNavigate} />
    </div>
  );
};
