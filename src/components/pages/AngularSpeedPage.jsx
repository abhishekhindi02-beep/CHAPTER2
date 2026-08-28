import { Callout } from '../common/Callout';
import { MathTex } from '../common/MathTex';
import { PageNavigation } from '../common/PageNavigation';

export const AngularSpeedPage = ({ prevModule, nextModule, onNavigate }) => {
  return (
    <div className="space-y-8 py-4 max-w-5xl mx-auto">
      <div className="border-b border-slate-200 pb-4">
        <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-widest">
          TOPIC 17 • SECTION 2.3
        </span>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight mt-1">
          17 ANGULAR SPEED & FREQUENCY
        </h1>
        <p className="text-slate-600 text-sm mt-2 leading-relaxed">
          Angular speed (<MathTex tex="\omega" />) measures the angle swept per unit time in radians per second.
        </p>
      </div>

      <Callout type="formula" title="ANGULAR SPEED FORMULAE">
        <MathTex tex="\omega = \frac{\Delta\theta}{\Delta t} = \frac{2\pi}{T} = 2\pi f" displayMode />
        <MathTex tex="v = r\omega" displayMode />
      </Callout>

      <div className="p-5 bg-slate-50 border border-slate-200 rounded-2xl space-y-3 text-xs leading-relaxed text-slate-700">
        <div className="font-bold text-slate-900 text-sm">Key Units & Definitions:</div>
        <div>• <strong>Period (<MathTex tex="T" />)</strong>: Time taken for one complete revolution (seconds).</div>
        <div>• <strong>Frequency (<MathTex tex="f" />)</strong>: Number of full revolutions per second (<MathTex tex="\text{Hz}" /> or <MathTex tex="\text{s}^{-1}" />), where <MathTex tex="f = 1/T" />.</div>
        <div>• <strong>Angular Speed (<MathTex tex="\omega" />)</strong>: Angle swept in radians per second (<MathTex tex="\text{rad s}^{-1}" />).</div>
      </div>

      <PageNavigation prevModule={prevModule} nextModule={nextModule} onNavigate={onNavigate} />
    </div>
  );
};
