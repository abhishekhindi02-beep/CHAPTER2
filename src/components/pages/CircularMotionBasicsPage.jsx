import { Callout } from '../common/Callout';
import { WorkedExample } from '../common/WorkedExample';
import { MathTex } from '../common/MathTex';
import { PageNavigation } from '../common/PageNavigation';

export const CircularMotionBasicsPage = ({ prevModule, nextModule, onNavigate }) => {
  return (
    <div className="space-y-8 py-4 max-w-5xl mx-auto">
      <div className="border-b border-slate-200 pb-4">
        <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-widest">
          TOPIC 16 • SECTION 2.3
        </span>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight mt-1">
          16 CIRCULAR MOTION BASICS
        </h1>
        <p className="text-slate-600 text-sm mt-2 leading-relaxed">
          Circular motion is a common type of motion. The velocity vector is always tangent to the circle.
        </p>
      </div>

      <Callout type="formula" title="PERIOD AND LINEAR SPEED">
        <MathTex tex="v = \frac{2\pi r}{T}" displayMode />
        where <MathTex tex="T" /> is the period (time for one revolution) and <MathTex tex="r" /> is radius.
      </Callout>

      <WorkedExample
        number="2.14"
        title="Earth Orbit around Sun (r = 1.5 × 10¹¹ m)"
        problemText="Calculate: (a) angular speed of Earth around Sun, (b) angle swept in 30 days, (c) linear orbital speed."
        steps={[
          {
            title: "a: Angular Speed (Period T = 365 days)",
            content: "omega = 2*pi / (365 * 24 * 3600) = 1.99 * 10^-7 rad/s ≈ 2.0 * 10^-7 rad/s."
          },
          {
            title: "b: Angle Swept in 30 days",
            content: "theta = (30 / 365) * 2*pi = 0.52 radians ≈ 30°."
          },
          {
            title: "c: Linear Speed v = omega * r",
            content: "v = 1.99*10^-7 * 1.5*10^11 = 29580 m/s ≈ 3.0 * 10^4 m/s (30 km/s!)."
          }
        ]}
        finalAnswer="omega = 2.0 × 10⁻⁷ rad/s, theta = 0.52 rad, v = 3.0 × 10⁴ m/s."
      />

      <PageNavigation prevModule={prevModule} nextModule={nextModule} onNavigate={onNavigate} />
    </div>
  );
};
