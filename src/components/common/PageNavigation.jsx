import { ArrowLeft, ArrowRight } from 'lucide-react';

/**
 * PageNavigation component for linear module navigation (Previous / Next)
 */
export const PageNavigation = ({
  prevModule,
  nextModule,
  onNavigate
}) => {
  return (
    <div className="mt-12 pt-6 border-t border-slate-200 flex items-center justify-between gap-4">
      {prevModule ? (
        <button
          onClick={() => onNavigate(prevModule.id)}
          className="p-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 transition-colors flex items-center gap-2 font-medium text-xs cursor-pointer shadow-2xs group"
        >
          <ArrowLeft className="w-4 h-4 text-slate-400 group-hover:-translate-x-1 transition-transform" />
          <div className="text-left">
            <div className="text-[10px] text-slate-400 font-mono uppercase">Previous</div>
            <div className="font-bold text-slate-900">{prevModule.label}</div>
          </div>
        </button>
      ) : (
        <div />
      )}

      {nextModule ? (
        <button
          onClick={() => onNavigate(nextModule.id)}
          className="p-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white transition-colors flex items-center gap-2 font-medium text-xs cursor-pointer shadow-2xs group"
        >
          <div className="text-right">
            <div className="text-[10px] text-blue-200 font-mono uppercase">Next</div>
            <div className="font-bold text-white">{nextModule.label}</div>
          </div>
          <ArrowRight className="w-4 h-4 text-blue-200 group-hover:translate-x-1 transition-transform" />
        </button>
      ) : (
        <div />
      )}
    </div>
  );
};
