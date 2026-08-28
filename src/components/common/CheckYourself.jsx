import { useState } from 'react';
import { HelpCircle, CheckCircle, XCircle, RefreshCw } from 'lucide-react';

/**
 * CheckYourself interactive concept check component
 */
export const CheckYourself = ({
  id,
  number,
  question,
  options = [], // Array of string options or objects { label, isCorrect, explanation }
  explanation,
  onComplete
}) => {
  const [selectedIdx, setSelectedIdx] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSelect = (idx) => {
    if (submitted) return;
    setSelectedIdx(idx);
    setSubmitted(true);

    const isCorrect = typeof options[idx] === 'object' ? options[idx].isCorrect : idx === 0;
    if (onComplete) onComplete(id, isCorrect);
  };

  const handleReset = () => {
    setSelectedIdx(null);
    setSubmitted(false);
  };

  const isCurrentCorrect = selectedIdx !== null && (
    typeof options[selectedIdx] === 'object' 
      ? options[selectedIdx].isCorrect 
      : selectedIdx === 0
  );

  return (
    <div className="my-6 rounded-2xl border border-sky-200 bg-sky-50/40 p-5 shadow-xs">
      <div className="flex items-center gap-2 mb-3">
        <span className="inline-flex items-center gap-1 bg-sky-600 text-white px-2.5 py-0.5 rounded-md text-xs font-bold uppercase tracking-wider">
          <HelpCircle className="w-3.5 h-3.5" />
          CHECK YOURSELF {number}
        </span>
      </div>

      <div className="text-slate-900 font-medium text-sm leading-relaxed mb-4">
        {question}
      </div>

      {/* Options List */}
      <div className="space-y-2 mb-4">
        {options.map((opt, idx) => {
          const label = typeof opt === 'object' ? opt.label : opt;
          const isCorrect = typeof opt === 'object' ? opt.isCorrect : idx === 0;
          const isSelected = selectedIdx === idx;

          let btnStyle = "bg-white border-slate-200 text-slate-800 hover:bg-slate-50";

          if (submitted) {
            if (isSelected) {
              btnStyle = isCorrect
                ? "bg-emerald-100 border-emerald-500 text-emerald-900 font-semibold"
                : "bg-rose-100 border-rose-500 text-rose-900 font-semibold";
            } else if (isCorrect) {
              btnStyle = "bg-emerald-50 border-emerald-300 text-emerald-800";
            }
          }

          return (
            <button
              key={idx}
              onClick={() => handleSelect(idx)}
              disabled={submitted}
              className={`w-full text-left p-3 rounded-xl border text-sm flex items-center justify-between transition-all cursor-pointer ${btnStyle}`}
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-slate-100 text-slate-700 text-xs font-bold border border-slate-200">
                  {String.fromCharCode(65 + idx)}
                </span>
                <span>{label}</span>
              </div>
              {submitted && isSelected && (
                isCorrect 
                  ? <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                  : <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
              )}
            </button>
          );
        })}
      </div>

      {/* Immediate Feedback & Detailed Explanation */}
      {submitted && (
        <div className={`p-4 rounded-xl text-sm leading-relaxed ${
          isCurrentCorrect 
            ? 'bg-emerald-50 border border-emerald-200 text-emerald-900' 
            : 'bg-rose-50 border border-rose-200 text-rose-900'
        }`}>
          <div className="flex items-center justify-between mb-1 font-bold">
            <div className="flex items-center gap-1.5">
              {isCurrentCorrect ? (
                <>
                  <CheckCircle className="w-4 h-4 text-emerald-600" />
                  <span>Correct!</span>
                </>
              ) : (
                <>
                  <XCircle className="w-4 h-4 text-rose-600" />
                  <span>Incorrect</span>
                </>
              )}
            </div>
            <button
              onClick={handleReset}
              className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 transition-colors"
            >
              <RefreshCw className="w-3 h-3" />
              Try Again
            </button>
          </div>
          <div>
            {typeof options[selectedIdx] === 'object' && options[selectedIdx].explanation ? (
              <div>{options[selectedIdx].explanation}</div>
            ) : (
              <div>{explanation}</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
