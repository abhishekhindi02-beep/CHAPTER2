import { InclineLab } from '../labs/InclineLab';
import { PageNavigation } from '../common/PageNavigation';

export const InclinedPlanesPage = ({ prevModule, nextModule, onNavigate }) => {
  return (
    <div className="space-y-8 py-4 max-w-5xl mx-auto">
      <div className="border-b border-slate-200 pb-4">
        <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-widest">
          TOPIC 12 • SECTION 2.2
        </span>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight mt-1">
          12 INCLINED PLANES
        </h1>
        <p className="text-slate-600 text-sm mt-2 leading-relaxed">
          Decompose weight into axes along the plane ($mg\sin\theta$) and perpendicular ($mg\cos\theta$).
        </p>
      </div>

      <InclineLab />

      <PageNavigation prevModule={prevModule} nextModule={nextModule} onNavigate={onNavigate} />
    </div>
  );
};
