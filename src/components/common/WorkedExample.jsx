import { useState } from 'react';
import { ChevronRight, CheckCircle2, RotateCcw, Eye } from 'lucide-react';

/**
 * Interactive Worked Example component supporting 9-step progressive reveal
 */
export const WorkedExample = ({
  number,
  title,
  problemText,
  steps = [], // Array of step objects: { title, content }
  finalAnswer
}) => {
  const [currentStep, setCurrentStep] = useState(0); // 0 means problem shown, steps hidden

  const revealAll = () => setCurrentStep(steps.length);
  const resetSteps = () => setCurrentStep(0);
  const nextStep = () => setCurrentStep((prev) => Math.min(steps.length, prev + 1));

  return (
    <div className="my-6 rounded-2xl border border-blue-200 bg-white shadow-sm overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-700 to-indigo-700 px-5 py-3.5 text-white flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="bg-white/20 text-white px-2.5 py-0.5 rounded-md font-mono text-xs font-bold uppercase tracking-wider">
            WORKED EXAMPLE {number}
          </span>
          <h4 className="font-semibold text-base text-white">{title}</h4>
        </div>
        <div className="flex items-center gap-2">
          {currentStep > 0 && (
            <button
              onClick={resetSteps}
              className="inline-flex items-center gap-1 text-xs bg-white/10 hover:bg-white/20 px-2.5 py-1 rounded-md transition-colors"
              title="Reset steps"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          )}
          {currentStep < steps.length && (
            <button
              onClick={revealAll}
              className="inline-flex items-center gap-1 text-xs bg-white text-blue-800 font-medium hover:bg-blue-50 px-2.5 py-1 rounded-md transition-colors shadow-xs"
            >
              <Eye className="w-3.5 h-3.5" />
              Reveal All
            </button>
          )}
        </div>
      </div>

      {/* Problem Prompt */}
      <div className="p-5 bg-blue-50/40 border-b border-blue-100 text-slate-800 text-sm leading-relaxed">
        <div className="font-semibold text-blue-900 mb-1">Problem Statement:</div>
        <div>{problemText}</div>
      </div>

      {/* Step-by-Step Progressive Reveal Area */}
      <div className="p-5 space-y-4">
        {steps.map((step, idx) => {
          const stepNum = idx + 1;
          const isRevealed = idx < currentStep;

          if (!isRevealed) return null;

          return (
            <div
              key={idx}
              className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 transition-all duration-200 animate-fadeIn"
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-blue-600 text-white font-mono text-xs font-bold">
                  {stepNum}
                </span>
                <span className="font-semibold text-slate-900 text-sm">{step.title}</span>
              </div>
              <div className="text-sm text-slate-700 leading-relaxed pl-8">
                {step.content}
              </div>
            </div>
          );
        })}

        {/* Action Controls */}
        {currentStep < steps.length ? (
          <button
            onClick={nextStep}
            className="w-full py-3 px-4 rounded-xl bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-800 font-medium text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <span>Step {currentStep + 1}: {steps[currentStep]?.title}</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        ) : (
          finalAnswer && (
            <div className="p-4 rounded-xl border border-emerald-300 bg-emerald-50 text-emerald-900 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <div className="font-bold text-emerald-950 text-sm mb-0.5">Final Solution:</div>
                <div className="text-sm leading-relaxed">{finalAnswer}</div>
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
};
