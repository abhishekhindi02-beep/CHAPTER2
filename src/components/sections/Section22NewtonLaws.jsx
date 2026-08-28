import { InertiaSimulator } from '../labs/InertiaSimulator';
import { ActionReactionBuilder } from '../labs/ActionReactionBuilder';
import { ForceTriangleLab } from '../labs/ForceTriangleLab';
import { FequalsMaStudio } from '../labs/FequalsMaStudio';
import { ElevatorLab } from '../labs/ElevatorLab';
import { InclineLab } from '../labs/InclineLab';
import { ConnectedBlocksLab } from '../labs/ConnectedBlocksLab';
import { AtwoodMachineLab } from '../labs/AtwoodMachineLab';
import { StackedBlocksFrictionLab } from '../labs/StackedBlocksFrictionLab';
import { Callout } from '../common/Callout';
import { MathTex } from '../common/MathTex';

/**
 * Section 2.2 — Newton's Laws of Motion
 */
export const Section22NewtonLaws = () => {
  return (
    <div className="space-y-10 py-4 max-w-5xl mx-auto">
      {/* Section Header */}
      <div className="border-b border-slate-200 pb-5">
        <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-widest">
          SECTION 2.2
        </span>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight mt-1">
          NEWTON'S LAWS OF MOTION
        </h1>
        <p className="text-slate-600 text-sm mt-2 leading-relaxed">
          Newton's three laws form the cornerstone of classical dynamics, defining what a force is, how net force produces acceleration, and how forces interact between bodies.
        </p>
      </div>

      {/* 1. Newton's First Law */}
      <section className="space-y-4">
        <InertiaSimulator />
      </section>

      {/* 2. Newton's Third Law */}
      <section className="space-y-4">
        <ActionReactionBuilder />

        <Callout type="science_context" title="SCIENCE IN CONTEXT — AVIATION & ROCKETRY">
          Helicopters, airplanes, jet engines, and rockets function exclusively by applying Newton's third law: pushing air or high-speed exhaust mass backward creates an equal and opposite forward/upward thrust reaction force on the vehicle.
        </Callout>
      </section>

      {/* 3. Angled Equilibrium & Force Triangle */}
      <section className="space-y-4">
        <ForceTriangleLab />
      </section>

      {/* 4. Newton's Second Law & F = ma */}
      <section className="space-y-4">
        <FequalsMaStudio />
        <ElevatorLab />
        <InclineLab />
      </section>

      {/* 5. Multiple Bodies, Atwood Machine & Stacked Blocks */}
      <section className="space-y-4">
        <ConnectedBlocksLab />
        <AtwoodMachineLab />
        <StackedBlocksFrictionLab />
      </section>

      {/* 6. Link to Differential Equations */}
      <section className="space-y-4">
        <Callout type="deep_dive" title="GO DEEPER — LINK TO DIFFERENTIAL EQUATIONS">
          <p className="mb-2">
            In calculus, acceleration is expressed as the second time derivative of position: <MathTex tex="a = \frac{dv}{dt} = \frac{d^2 x}{dt^2}" />.
          </p>
          <p className="mb-2">
            Newton's second law becomes a second-order differential equation:
            <MathTex tex="\frac{d^2 x}{dt^2} - \frac{F(x, t)}{m} = 0" displayMode />
          </p>
          <p>
            When force depends on position as <MathTex tex="F \propto \frac{1}{x^2}" />, the trajectory is a conic section (orbits of planets). When <MathTex tex="F \propto -x" /> (springs), the solution produces Simple Harmonic Oscillations!
          </p>
        </Callout>
      </section>
    </div>
  );
};
