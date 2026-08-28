import { PracticeBank } from '../practice/PracticeBank';
import { PageNavigation } from '../common/PageNavigation';

export const PracticePage = ({ prevModule, nextModule, onNavigate }) => {
  return (
    <div className="space-y-8 py-4 max-w-5xl mx-auto">
      <PracticeBank />
      <PageNavigation prevModule={prevModule} nextModule={nextModule} onNavigate={onNavigate} />
    </div>
  );
};
