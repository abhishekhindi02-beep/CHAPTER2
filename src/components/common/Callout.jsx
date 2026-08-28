import { useState } from 'react';
import { 
  BookOpen, 
  Calculator, 
  GraduationCap, 
  AlertTriangle, 
  Globe, 
  Brain, 
  ChevronDown, 
  ChevronUp 
} from 'lucide-react';

/**
 * Callout box for distinction highlights (Definitions, Formulas, IB Exam Tips, Misconceptions, TOK, etc.)
 */
export const Callout = ({ 
  type = 'definition', // 'definition' | 'formula' | 'exam_tip' | 'misconception' | 'science_context' | 'tok' | 'deep_dive'
  title, 
  children,
  defaultExpanded = false
}) => {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);

  const configs = {
    definition: {
      border: 'border-blue-300',
      bg: 'bg-blue-50/60',
      text: 'text-blue-900',
      badgeBg: 'bg-blue-600',
      icon: BookOpen,
      defaultTitle: 'DEFINITION'
    },
    formula: {
      border: 'border-cyan-300',
      bg: 'bg-cyan-50/60',
      text: 'text-cyan-900',
      badgeBg: 'bg-cyan-600',
      icon: Calculator,
      defaultTitle: 'KEY FORMULA'
    },
    exam_tip: {
      border: 'border-amber-300',
      bg: 'bg-amber-50/70',
      text: 'text-amber-900',
      badgeBg: 'bg-amber-600',
      icon: GraduationCap,
      defaultTitle: 'IB EXAM TIP'
    },
    misconception: {
      border: 'border-rose-300',
      bg: 'bg-rose-50/70',
      text: 'text-rose-900',
      badgeBg: 'bg-rose-600',
      icon: AlertTriangle,
      defaultTitle: 'COMMON MISCONCEPTION'
    },
    science_context: {
      border: 'border-purple-300',
      bg: 'bg-purple-50/60',
      text: 'text-purple-900',
      badgeBg: 'bg-purple-600',
      icon: Globe,
      defaultTitle: 'SCIENCE IN CONTEXT'
    },
    tok: {
      border: 'border-emerald-300',
      bg: 'bg-emerald-50/60',
      text: 'text-emerald-900',
      badgeBg: 'bg-emerald-600',
      icon: Brain,
      defaultTitle: 'THEORY OF KNOWLEDGE — THINK ABOUT IT'
    },
    deep_dive: {
      border: 'border-slate-300',
      bg: 'bg-slate-50',
      text: 'text-slate-900',
      badgeBg: 'bg-slate-700',
      icon: ChevronDown,
      defaultTitle: 'GO DEEPER'
    }
  };

  const config = configs[type] || configs.definition;
  const Icon = config.icon;
  const headerTitle = title || config.defaultTitle;

  if (type === 'deep_dive') {
    return (
      <div className={`my-4 rounded-xl border ${config.border} ${config.bg} shadow-xs overflow-hidden transition-all`}>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full flex items-center justify-between p-4 text-left font-medium text-slate-800 hover:bg-slate-100/50 transition-colors"
        >
          <div className="flex items-center gap-2.5">
            <span className={`inline-flex items-center justify-center p-1.5 rounded-lg text-white ${config.badgeBg}`}>
              <Brain className="w-4 h-4" />
            </span>
            <span className="font-semibold text-slate-900">{headerTitle}</span>
          </div>
          {isExpanded ? <ChevronUp className="w-5 h-5 text-slate-500" /> : <ChevronDown className="w-5 h-5 text-slate-500" />}
        </button>
        {isExpanded && (
          <div className="px-4 pb-4 pt-1 border-t border-slate-200/60 text-slate-700 text-sm leading-relaxed">
            {children}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={`my-4 p-4 rounded-xl border ${config.border} ${config.bg} shadow-xs`}>
      <div className="flex items-center gap-2 mb-2">
        <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-bold uppercase tracking-wider text-white ${config.badgeBg}`}>
          <Icon className="w-3.5 h-3.5" />
          {headerTitle}
        </span>
      </div>
      <div className={`text-sm leading-relaxed ${config.text}`}>
        {children}
      </div>
    </div>
  );
};
