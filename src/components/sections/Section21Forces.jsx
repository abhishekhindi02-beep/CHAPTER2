import { ForceVectorInspector } from '../labs/ForceVectorInspector';
import { PlanetWeightLab } from '../labs/PlanetWeightLab';
import { TensionBuilder } from '../labs/TensionBuilder';
import { SpringLab } from '../labs/SpringLab';
import { NormalForceLab } from '../labs/NormalForceLab';
import { DragLab } from '../labs/DragLab';
import { BuoyancyLab } from '../labs/BuoyancyLab';
import { FrictionLab } from '../labs/FrictionLab';
import { FBDBuilder } from '../labs/FBDBuilder';
import { NetForceCalculator } from '../labs/NetForceCalculator';
import { Callout } from '../common/Callout';
import { WorkedExample } from '../common/WorkedExample';
import { MathTex } from '../common/MathTex';

/**
 * Section 2.1 — Forces and Their Direction
 */
export const Section21Forces = () => {
  return (
    <div className="space-y-10 py-4 max-w-5xl mx-auto">
      {/* Section Header */}
      <div className="border-b border-slate-200 pb-5">
        <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-widest">
          SECTION 2.1
        </span>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight mt-1">
          FORCES AND THEIR DIRECTION
        </h1>
        <p className="text-slate-600 text-sm mt-2 leading-relaxed">
          A force is a vector push or pull that changes velocity. Learning to correctly identify, represent, and balance force vectors is the foundation of classical Newtonian mechanics.
        </p>
      </div>

      {/* 1. What Is a Force & Force as Vector */}
      <section className="space-y-4">
        <Callout type="definition" title="DEFINITION — FORCE">
          A <strong>force</strong> is a vector quantity (magnitude and direction) that causes a mass to accelerate (<MathTex tex="\vec{F} = m\vec{a}" />). Represented by vector arrows whose length is proportional to force magnitude.
        </Callout>

        <ForceVectorInspector />
      </section>

      {/* 2. Weight */}
      <section className="space-y-4">
        <Callout type="formula" title="WEIGHT FORMULA">
          <MathTex tex="W = mg" /> where <MathTex tex="m" /> is mass (kg), <MathTex tex="g" /> is gravitational field strength (<MathTex tex="\text{N kg}^{-1}" /> or <MathTex tex="\text{m s}^{-2}" />). Always directed vertically downward.
        </Callout>

        <PlanetWeightLab />
      </section>

      {/* 3. Tension & Springs */}
      <section className="space-y-4">
        <Callout type="definition" title="TENSION & HOOKE'S LAW">
          <strong>Tension</strong> (<MathTex tex="T" />) develops in stretched taut bodies along the string. For springs, Hooke's Law states <MathTex tex="T = kx" /> where <MathTex tex="k" /> is the spring constant (<MathTex tex="\text{N m}^{-1}" />).
        </Callout>

        <TensionBuilder />
        <SpringLab />
      </section>

      {/* 4. Normal Force, Drag, Buoyancy */}
      <section className="space-y-4">
        <NormalForceLab />
        <DragLab />
        <BuoyancyLab />

        {/* Worked Example 2.4 */}
        <WorkedExample
          number="2.4"
          title="Floating Iceberg Volume Fraction"
          problemText="An iceberg floats in seawater. The density of ice is 920 kg/m³ and that of seawater is 1020 kg/m³. Estimate the fraction of the volume of the iceberg under water."
          steps={[
            {
              title: "Step 1: Identify Floating Equilibrium",
              content: "At floating equilibrium, the weight of the iceberg is balanced by the upward buoyant force: W = F_B."
            },
            {
              title: "Step 2: Express Weight and Buoyant Force",
              content: "Weight W = rho_ice * g * V. Buoyant force F_B = rho_water * g * V_imm."
            },
            {
              title: "Step 3: Equate and Solve Ratio",
              content: "rho_ice * g * V = rho_water * g * V_imm => V_imm / V = rho_ice / rho_water = 920 / 1020 = 0.90."
            }
          ]}
          finalAnswer="V_imm / V = 0.90 (90% of the iceberg volume is underwater)."
        />
      </section>

      {/* 5. Friction & FBD Builder */}
      <section className="space-y-4">
        <FrictionLab />
        <FBDBuilder />
        <NetForceCalculator />
      </section>
    </div>
  );
};
