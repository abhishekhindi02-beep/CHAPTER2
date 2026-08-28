import { CheckCircle2, X } from 'lucide-react';

/**
 * Sidebar component supporting 26 distinct topic learning pages grouped by section
 */
export const Sidebar = ({
  activeModule,
  setActiveModule,
  completedModules = {},
  isOpen,
  setIsOpen
}) => {
  const sections = [
    {
      heading: 'INTRODUCTION',
      items: [
        { id: 'landing', label: 'Chapter Introduction' }
      ]
    },
    {
      heading: 'SIGNATURE',
      items: [
        { id: 'studio', label: 'Force Studio' }
      ]
    },
    {
      heading: 'SECTION 2.1 — FORCES AND THEIR DIRECTION',
      items: [
        { id: '01', label: '01 Forces & Direction' },
        { id: '02', label: '02 Weight' },
        { id: '03', label: '03 Tension & Springs' },
        { id: '04', label: '04 Normal Force' },
        { id: '05', label: '05 Drag & Buoyancy' },
        { id: '06', label: '06 Friction' },
        { id: '07', label: '07 Free-Body Diagrams' },
        { id: '08', label: '08 Equilibrium' }
      ]
    },
    {
      heading: 'SECTION 2.2 — NEWTON\'S LAWS',
      items: [
        { id: '09', label: '09 Newton\'s First Law' },
        { id: '10', label: '10 Newton\'s Third Law' },
        { id: '11', label: '11 Newton\'s Second Law' },
        { id: '12', label: '12 Inclined Planes' },
        { id: '13', label: '13 Multiple Bodies' },
        { id: '14', label: '14 Atwood Machine' },
        { id: '15', label: '15 Friction Systems' }
      ]
    },
    {
      heading: 'SECTION 2.3 — CIRCULAR MOTION',
      items: [
        { id: '16', label: '16 Circular Motion Basics' },
        { id: '17', label: '17 Angular Speed & Frequency' },
        { id: '18', label: '18 Centripetal Acceleration' },
        { id: '19', label: '19 Centripetal Force' },
        { id: '20', label: '20 Circular Motion Lab' }
      ]
    },
    {
      heading: 'CHAPTER PRACTICE',
      items: [
        { id: '21', label: 'Practice Lab' },
        { id: '22', label: 'Final Newton Mission' },
        { id: '23', label: 'Reflection' },
        { id: '24', label: 'Self Assessment' }
      ]
    }
  ];

  const totalItems = 26;
  const completedCount = Object.keys(completedModules).length;
  const percentComplete = Math.min(100, Math.round((completedCount / totalItems) * 100));

  const handleSelect = (id) => {
    setActiveModule(id);
    setIsOpen(false);
  };

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {isOpen && (
        <div 
          onClick={() => setIsOpen(false)} 
          className="fixed inset-0 bg-slate-900/40 z-40 lg:hidden backdrop-blur-xs transition-opacity"
        />
      )}

      {/* Main Drawer / Sidebar Panel */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 w-72 bg-white border-r border-slate-200 flex flex-col justify-between transition-transform duration-300 transform ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Top Header */}
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-blue-600 text-white font-extrabold flex items-center justify-center text-sm shadow-xs">
              FL
            </div>
            <div>
              <div className="font-extrabold text-slate-900 text-sm tracking-tight">FORCE LAB</div>
              <div className="text-[10px] font-mono text-slate-500">IB Physics Chapter 2</div>
            </div>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="lg:hidden p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Navigation List */}
        <div className="flex-1 overflow-y-auto p-3 space-y-4">
          {sections.map((sec) => (
            <div key={sec.heading} className="space-y-1">
              <div className="px-3 text-[10px] font-mono font-bold text-slate-400 tracking-widest uppercase">
                {sec.heading}
              </div>
              {sec.items.map((item) => {
                const isActive = activeModule === item.id;
                const isDone = completedModules[item.id];

                return (
                  <button
                    key={item.id}
                    onClick={() => handleSelect(item.id)}
                    className={`w-full text-left px-3 py-1.5 rounded-xl text-xs font-medium flex items-center justify-between transition-all cursor-pointer ${
                      isActive
                        ? 'bg-blue-50 text-blue-700 font-bold border border-blue-200 shadow-2xs'
                        : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    <div className="flex items-center gap-2 overflow-hidden">
                      <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                        isActive ? 'bg-blue-600' : isDone ? 'bg-emerald-500' : 'bg-slate-300'
                      }`} />
                      <span className="truncate">{item.label}</span>
                    </div>
                    {isDone && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />}
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        {/* Footer Progress Tracker */}
        <div className="p-4 border-t border-slate-100 bg-slate-50/80">
          <div className="flex justify-between items-center text-xs text-slate-600 font-mono mb-1.5">
            <span>Overall Progress</span>
            <span className="font-bold text-blue-700">
              {percentComplete}%
            </span>
          </div>
          <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
            <div
              className="bg-blue-600 h-full transition-all duration-300"
              style={{ width: `${percentComplete}%` }}
            />
          </div>
        </div>
      </aside>
    </>
  );
};
