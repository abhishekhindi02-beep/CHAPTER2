import { NewtonMission } from '../practice/NewtonMission';
import { PageNavigation } from '../common/PageNavigation';

export const FinalMissionPage = ({ prevModule, nextModule, onNavigate }) => {
  return (
    <div className="space-y-8 py-4 max-w-5xl mx-auto">
      <NewtonMission />
      <PageNavigation prevModule={prevModule} nextModule={nextModule} onNavigate={onNavigate} />
    </div>
  );
};
