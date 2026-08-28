import { SelfAssessment } from '../practice/SelfAssessment';
import { PageNavigation } from '../common/PageNavigation';

export const SelfAssessmentPage = ({ prevModule, nextModule, onNavigate }) => {
  return (
    <div className="space-y-8 py-4 max-w-5xl mx-auto">
      <SelfAssessment />
      <PageNavigation prevModule={prevModule} nextModule={nextModule} onNavigate={onNavigate} />
    </div>
  );
};
