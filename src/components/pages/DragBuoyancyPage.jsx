import { DragLab } from '../labs/DragLab';
import { BuoyancyLab } from '../labs/BuoyancyLab';
import { WorkedExample } from '../common/WorkedExample';
import { Callout } from '../common/Callout';
import { MathTex } from '../common/MathTex';
import { PageNavigation } from '../common/PageNavigation';

export const DragBuoyancyPage = ({ prevModule, nextModule, onNavigate }) => {
  return (
    <div className="space-y-8 py-4 max-w-5xl mx-auto">
      <div className="border-b border-slate-200 pb-4">
        <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-widest">
          TOPIC 05 • SECTION 2.1
        </span>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight mt-1">
          05 DRAG & BUOYANCY
        </h1>
        <p className="text-slate-600 text-sm mt-2 leading-relaxed">
          Fluid resistive forces (drag) oppose motion. Buoyant upthrust forces arise from pressure differences in submerged fluids.
        </p>
      </div>

      <Callout type="formula" title="STOKES' LAW & BUOYANCY FORMULAE">
        <MathTex tex="F_D = 6\pi \eta r v" displayMode />
        <MathTex tex="F_B = \rho_{\text{fluid}} g V_{\text{imm}}" displayMode />
      </Callout>

      <DragLab />
      <BuoyancyLab />

      <WorkedExample
        number="2.4"
        title="Floating Iceberg Volume Fraction"
        problemText="An iceberg floats in seawater. The density of ice is 920 kg/m³ and that of seawater is 1020 kg/m³. Estimate the fraction of the volume of the iceberg under water."
        steps={[
          {
            title: "Step 1: Floating Equilibrium Condition",
            content: "At floating equilibrium, weight W equals buoyant force F_B."
          },
          {
            title: "Step 2: Express Weight and Buoyant Force",
            content: "rho_ice * g * V = rho_water * g * V_imm."
          },
          {
            title: "Step 3: Solve Submerged Fraction",
            content: "V_imm / V = rho_ice / rho_water = 920 / 1020 = 0.90."
          }
        ]}
        finalAnswer="V_imm / V = 0.90 (90% of the iceberg volume is underwater)."
      />

      <PageNavigation prevModule={prevModule} nextModule={nextModule} onNavigate={onNavigate} />
    </div>
  );
};
