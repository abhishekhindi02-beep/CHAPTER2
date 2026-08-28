import { FBDBuilder } from '../labs/FBDBuilder';
import { Callout } from '../common/Callout';
import { WorkedExample } from '../common/WorkedExample';
import { PageNavigation } from '../common/PageNavigation';

export const FreeBodyDiagramsPage = ({ prevModule, nextModule, onNavigate }) => {
  return (
    <div className="space-y-8 py-4 max-w-5xl mx-auto">
      <div className="border-b border-slate-200 pb-4">
        <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-widest">
          TOPIC 07 • SECTION 2.1
        </span>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight mt-1">
          07 FREE-BODY DIAGRAMS
        </h1>
        <p className="text-slate-600 text-sm mt-2 leading-relaxed">
          A free-body diagram shows the magnitude and direction of all external forces acting on a chosen isolated body.
        </p>
      </div>

      <Callout type="definition" title="FREE-BODY DIAGRAM RULES">
        1. Isolate the body as a point particle.
        <br />
        2. Draw external forces acting ON the body (never forces exerted BY the body).
        <br />
        3. Make arrow lengths proportional to force magnitude.
      </Callout>

      <FBDBuilder />

      <WorkedExample
        number="2.1"
        title="FBD for Pendulum Bob & Ball in Vertical Circle"
        problemText="Draw free-body diagrams for (a) a pendulum bob at extreme left position, (b) a ball inside a vertical circle."
        steps={[
          {
            title: "a: Pendulum Bob at Left Extreme",
            content: "Only two forces act: Weight W (vertically down) and Tension T (along string toward support)."
          },
          {
            title: "b: Ball inside Vertical Circle",
            content: "At any position: Weight W (vertically down) and Normal contact force R (perpendicular to circular surface pointing to center)."
          }
        ]}
        finalAnswer="Correctly isolated forces drawn as proportional vectors."
      />

      <PageNavigation prevModule={prevModule} nextModule={nextModule} onNavigate={onNavigate} />
    </div>
  );
};
