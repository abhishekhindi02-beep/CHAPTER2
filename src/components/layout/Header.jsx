import { Menu, CheckCircle2 } from 'lucide-react';

/**
 * Header component
 */
export const Header = ({
  activeModule,
  onToggleSidebar,
  isModuleCompleted,
  onToggleComplete
}) => {
  return (
    <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-200 px-4 py-3 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleSidebar}
          className="lg:hidden p-2 rounded-xl text-slate-700 hover:bg-slate-100 transition-colors"
          title="Open Menu"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-base font-bold text-slate-900 tracking-tight leading-none">
            FORCE LAB
          </h1>
          <p className="text-[11px] text-slate-500 font-mono hidden sm:block mt-0.5">
            SEE THE FORCE. BUILD THE MODEL. PREDICT THE MOTION.
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {activeModule !== 'landing' && activeModule !== 'studio' && (
          <button
            onClick={() => onToggleComplete(activeModule)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 border transition-all cursor-pointer ${
              isModuleCompleted
                ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            <CheckCircle2 className={`w-4 h-4 ${isModuleCompleted ? 'text-emerald-600' : 'text-slate-400'}`} />
            <span>{isModuleCompleted ? 'Completed' : 'Mark Completed'}</span>
          </button>
        )}
      </div>
    </header>
  );
};
