import { Callout } from '../common/Callout';
import { MathTex } from '../common/MathTex';
import { WorkedExample } from '../common/WorkedExample';
import { PageNavigation } from '../common/PageNavigation';

export const CentripetalAccelerationPage = ({ prevModule, nextModule, onNavigate }) => {
  return (
    <div className="space-y-8 py-4 max-w-5xl mx-auto">
      <div className="border-b border-slate-200 pb-4">
        <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-widest">
          TOPIC 18 • SECTION 2.3
        </span>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight mt-1">
          18 CENTRIPETAL ACCELERATION
        </h1>
        <p className="text-slate-600 text-sm mt-2 leading-relaxed">
          Acceleration occurs whenever velocity changes in magnitude, direction, or both. In uniform circular motion, direction changes continuously.
        </p>
      </div>

      <Callout type="formula" title="CENTRIPETAL ACCELERATION FORMULAE">
        <MathTex tex="a_c = \frac{v^2}{r} = \omega^2 r = \frac{4\pi^2 r}{T^2} = 4\pi^2 r f^2" displayMode />
      </Callout>

      <WorkedExample
        number="2.15"
        title="Centripetal Acceleration at Earth's Equator"
        problemText="Earth radius R = 6.4 × 10⁶ m. Determine the centripetal acceleration due to spinning Earth experienced by someone on the equator."
        steps={[
          {
            title: "Step 1: Calculate Linear Speed at Equator",
            content: "Distance = 2*pi*R in T = 1 day (86400 s) => v = 2*pi*6.4*10^6 / 86400 = 4.65 * 10^2 m/s."
          },
          {
            title: "Step 2: Calculate Centripetal Acceleration",
            content: "a_c = v^2 / R = (465)^2 / (6.4 * 10^6) = 0.034 m/s²."
          }
        ]}
        finalAnswer="a_c = 0.034 m/s² (quite small compared to g = 9.81 m/s²)."
      />

      <PageNavigation prevModule={prevModule} nextModule={nextModule} onNavigate={onNavigate} />
    </div>
  );
};
