import { Award } from 'lucide-react';
import { MathTex } from '../common/MathTex';
import { Callout } from '../common/Callout';

/**
 * FequalsMaStudio component (Section 2.2 - Newton's Second Law & 5-Step Method)
 */
export const FequalsMaStudio = () => {
  const steps5 = [
    { num: 1, text: "Make a diagram and choose the positive direction (+)." },
    { num: 2, text: "Make a clear free-body diagram (FBD) isolating the body." },
    { num: 3, text: "Find the net force (ΣF) by looking directly at the FBD." },
    { num: 4, text: "Set the net force equal to mass × acceleration (ΣF = ma)." },
    { num: 5, text: "Solve algebraically for the unknown quantity." }
  ];

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs my-6">
      <h3 className="text-lg font-bold text-slate-900 mb-1">NEWTON'S SECOND LAW & THE 5-STEP METHOD</h3>
      <p className="text-xs text-slate-600 mb-4">
        "Net force is proportional to acceleration in the same direction: <MathTex tex="\vec{F}_{\text{net}} = m\vec{a}" />."
      </p>

      <Callout type="formula" title="NEWTON'S SECOND LAW">
        <MathTex tex="\vec{F}_{\text{net}} = m\vec{a}" /> where <MathTex tex="\Sigma F" /> is the net resultant force (N), <MathTex tex="m" /> is constant mass (kg), and <MathTex tex="a" /> is acceleration (<MathTex tex="\text{m s}^{-2}" />).
      </Callout>

      {/* 5-Step Method Card */}
      <div className="my-6 p-5 bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl border border-amber-200 shadow-xs">
        <div className="flex items-center gap-2 font-bold text-amber-900 text-sm mb-4">
          <Award className="w-5 h-5 text-amber-600" />
          <span>THE AUTHORITATIVE 5-STEP F = MA EXAM METHOD</span>
        </div>

        <div className="space-y-3">
          {steps5.map((s) => (
            <div key={s.num} className="flex items-start gap-3 p-3 bg-white/90 rounded-xl border border-amber-100 shadow-2xs">
              <span className="w-6 h-6 rounded-full bg-amber-600 text-white font-mono font-bold text-xs flex items-center justify-center shrink-0">
                {s.num}
              </span>
              <span className="text-xs text-slate-800 font-medium leading-relaxed">{s.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Free Fall Connection Note */}
      <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl text-xs text-blue-900 leading-relaxed">
        <strong>Free-Fall Connection:</strong> In a vacuum, net force on a falling body is its weight <MathTex tex="W = mg" />. By Newton's second law: <MathTex tex="mg = ma \implies a = g" />. Thus, all bodies fall with the exact same acceleration independent of mass! (Demonstrated by Commander David Scott dropping a hammer and feather on the Moon during Apollo 15).
      </div>
    </div>
  );
};
