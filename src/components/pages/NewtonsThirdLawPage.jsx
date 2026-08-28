import { ActionReactionBuilder } from '../labs/ActionReactionBuilder';
import { Callout } from '../common/Callout';
import { PageNavigation } from '../common/PageNavigation';

export const NewtonsThirdLawPage = ({ prevModule, nextModule, onNavigate }) => {
  return (
    <div className="space-y-8 py-4 max-w-5xl mx-auto">
      <div className="border-b border-slate-200 pb-4">
        <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-widest">
          TOPIC 10 • SECTION 2.2
        </span>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight mt-1">
          10 NEWTON'S THIRD LAW
        </h1>
        <p className="text-slate-600 text-sm mt-2 leading-relaxed">
          If body X exerts a force on body Y, then body Y exerts an equal and opposite force on body X. Third-law forces always act on different bodies.
        </p>
      </div>

      <ActionReactionBuilder />

      <Callout type="science_context" title="SCIENCE IN CONTEXT — AVIATION & ROCKETRY">
        Helicopters, airplanes, jet engines, and rockets function exclusively by applying Newton's third law: pushing air or high-speed exhaust mass backward creates an equal and opposite forward/upward thrust reaction force on the vehicle.
      </Callout>

      <PageNavigation prevModule={prevModule} nextModule={nextModule} onNavigate={onNavigate} />
    </div>
  );
};
