import { useState } from 'react';
import { Trophy, ArrowRight, RotateCcw } from 'lucide-react';

/**
 * NewtonMission component — 12-Stage Integrated Final Challenge
 */
export const NewtonMission = () => {
  const [currentStage, setCurrentStage] = useState(1);
  const [answers, setAnswers] = useState({});
  const [isCompleted, setIsCompleted] = useState(false);

  const stages = [
    {
      stage: 1,
      title: "Stage 1: Identify Forces",
      question: "A 5.0 kg block rests on a rough horizontal surface. What external contact and field forces act on the isolated block?",
      options: [
        "Downward weight (W = mg) and upward normal force (R = N)",
        "Downward weight (W), upward normal force (R), and forward velocity force",
        "Only downward gravitational weight force"
      ],
      correctIdx: 0,
      explanation: "Only Weight W and Normal R act on the resting block. Velocity is NOT a force!"
    },
    {
      stage: 2,
      title: "Stage 2: Build Free-Body Diagram",
      question: "A horizontal pulling force F = 25 N is applied to the right. Static friction coefficent is 0.40, dynamic is 0.30. What is the maximum static friction limit?",
      options: [
        "fs,max = 19.6 N (from mu_s * m * g)",
        "fs,max = 25.0 N (equal to applied force)",
        "fs,max = 14.7 N (from mu_d * m * g)"
      ],
      correctIdx: 0,
      explanation: "fs,max = mu_s * R = 0.40 * (5.0 * 9.81) = 19.6 N."
    },
    {
      stage: 3,
      title: "Stage 3: Determine Friction State",
      question: "Since applied force F = 25 N is GREATER than fs,max = 19.6 N, what friction force acts on the moving block?",
      options: [
        "Dynamic friction fd = mu_d * R = 0.30 * 49.05 = 14.7 N",
        "Static friction fs = 25.0 N",
        "Zero friction"
      ],
      correctIdx: 0,
      explanation: "Once F exceeds fs,max, motion occurs and dynamic friction fd = 14.7 N opposes sliding."
    },
    {
      stage: 4,
      title: "Stage 4: Calculate Net Force & Acceleration",
      question: "Find horizontal net force and acceleration of the 5.0 kg block.",
      options: [
        "F_net = 25 - 14.7 = 10.3 N => a = 2.06 m/s²",
        "F_net = 25 N => a = 5.0 m/s²",
        "F_net = 0 N => a = 0 m/s²"
      ],
      correctIdx: 0,
      explanation: "F_net = F - fd = 25 - 14.7 = 10.3 N. Acceleration a = 10.3 / 5.0 = 2.06 m/s²."
    },
    {
      stage: 5,
      title: "Stage 5: Connect to Second Mass",
      question: "The 5.0 kg block is now connected by a string to a 3.0 kg block. What is the total combined mass?",
      options: [
        "Total Mass = 8.0 kg",
        "Total Mass = 5.0 kg",
        "Total Mass = 2.0 kg"
      ],
      correctIdx: 0,
      explanation: "Total combined mass = 5.0 kg + 3.0 kg = 8.0 kg."
    },
    {
      stage: 6,
      title: "Stage 6: Solve System Tension",
      question: "If total pulling force on the combined system is 40 N (frictionless), what is string tension T pulling the 3.0 kg mass?",
      options: [
        "T = 3.0 * (40 / 8.0) = 15.0 N",
        "T = 40.0 N",
        "T = 25.0 N"
      ],
      correctIdx: 0,
      explanation: "System acceleration a = 40 / 8.0 = 5.0 m/s². Tension T = m1 * a = 3.0 * 5.0 = 15.0 N."
    },
    {
      stage: 7,
      title: "Stage 7: Transfer to Inclined Plane",
      question: "The 5.0 kg block is placed on a smooth 30° inclined plane. What component of weight pulls it down the slope?",
      options: [
        "W_parallel = m * g * sin(30°) = 5.0 * 9.81 * 0.5 = 24.5 N",
        "W_parallel = m * g * cos(30°) = 42.5 N",
        "W_parallel = 49.05 N"
      ],
      correctIdx: 0,
      explanation: "Weight component along inclined plane is W_parallel = mg*sin(theta) = 24.5 N."
    },
    {
      stage: 8,
      title: "Stage 8: Determine Incline Slip",
      question: "If static friction mu_s = 0.40 on the 30° incline, will the block remain at rest?",
      options: [
        "No, it slides down because W_parallel (24.5 N) > fs,max (17.0 N)",
        "Yes, static friction holds it at rest"
      ],
      correctIdx: 0,
      explanation: "fs,max = mu_s * mg*cos(30°) = 0.40 * 42.5 = 17.0 N. Since 24.5 N > 17.0 N, it slides down!"
    },
    {
      stage: 9,
      title: "Stage 9: Enter Circular Motion",
      question: "The block is now tied to a string and whirled in a horizontal circle of radius 2.0 m at constant speed 4.0 m/s. What is its centripetal acceleration?",
      options: [
        "a_c = v²/r = 4.0² / 2.0 = 8.0 m/s²",
        "a_c = 0 m/s² (because speed is constant)",
        "a_c = 16.0 m/s²"
      ],
      correctIdx: 0,
      explanation: "Centripetal acceleration a_c = v^2 / r = 16 / 2.0 = 8.0 m/s² pointing inward to center."
    },
    {
      stage: 10,
      title: "Stage 10: Identify Centripetal Force",
      question: "What physical force acts as the centripetal force for the whirled mass?",
      options: [
        "String Tension T",
        "A new extra force called 'Centripetal Force'",
        "Centrifugal force pushing outward"
      ],
      correctIdx: 0,
      explanation: "String tension T provides the required inward centripetal net force."
    },
    {
      stage: 11,
      title: "Stage 11: Calculate Required Inward Force",
      question: "What is the tension force T required for the 5.0 kg mass in circular motion?",
      options: [
        "Fc = m * a_c = 5.0 * 8.0 = 40.0 N",
        "Fc = 49.05 N",
        "Fc = 10.0 N"
      ],
      correctIdx: 0,
      explanation: "Fc = m * a_c = 5.0 * 8.0 = 40.0 N."
    },
    {
      stage: 12,
      title: "Stage 12: Circular Road Max Speed",
      question: "A car turns on a 95 m circular road with mu_s = 0.70. What is the maximum safe speed before skidding?",
      options: [
        "v_max = sqrt(mu_s * g * r) = sqrt(0.70 * 9.81 * 95) = 25.5 m/s (26 m/s)",
        "v_max = 50 m/s",
        "v_max = 10 m/s"
      ],
      correctIdx: 0,
      explanation: "v_max = sqrt(mu_s * g * r) = 25.5 m/s ≈ 26 m/s."
    }
  ];

  const currentStgObj = stages[currentStage - 1];

  const handleSelectOption = (idx) => {
    const isCorrect = idx === currentStgObj.correctIdx;
    setAnswers((prev) => ({ ...prev, [currentStage]: { idx, isCorrect } }));
  };

  const handleNextStage = () => {
    if (currentStage < stages.length) {
      setCurrentStage(currentStage + 1);
    } else {
      setIsCompleted(true);
    }
  };

  const handleResetMission = () => {
    setCurrentStage(1);
    setAnswers({});
    setIsCompleted(false);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs my-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-200 mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-amber-500 text-white rounded-xl">
            <Trophy className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">THE NEWTON MISSION</h2>
            <p className="text-xs text-slate-600">Integrated 12-Stage Mastery Challenge</p>
          </div>
        </div>
        <div className="font-mono text-xs font-bold text-slate-700 bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200">
          Stage {currentStage} of 12
        </div>
      </div>

      {!isCompleted ? (
        <div className="space-y-6">
          {/* Progress Bar */}
          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
            <div
              className="bg-amber-500 h-full transition-all duration-300"
              style={{ width: `${(currentStage / 12) * 100}%` }}
            />
          </div>

          {/* Current Stage Card */}
          <div className="p-5 bg-slate-50 border border-slate-200 rounded-xl space-y-4">
            <div className="font-bold text-slate-900 text-base">{currentStgObj.title}</div>
            <div className="text-sm text-slate-800 leading-relaxed font-medium">
              {currentStgObj.question}
            </div>

            {/* Option Buttons */}
            <div className="space-y-2 pt-2">
              {currentStgObj.options.map((opt, idx) => {
                const ansState = answers[currentStage];
                const isSelected = ansState?.idx === idx;
                let btnStyle = "bg-white border-slate-200 text-slate-800 hover:bg-slate-50";

                if (ansState) {
                  if (isSelected) {
                    btnStyle = ansState.isCorrect ? "bg-emerald-100 border-emerald-500 text-emerald-900 font-bold" : "bg-rose-100 border-rose-500 text-rose-900 font-bold";
                  } else if (idx === currentStgObj.correctIdx) {
                    btnStyle = "bg-emerald-50 border-emerald-300 text-emerald-800";
                  }
                }

                return (
                  <button
                    key={idx}
                    onClick={() => handleSelectOption(idx)}
                    disabled={!!ansState}
                    className={`w-full text-left p-3 rounded-xl border text-xs leading-relaxed transition-all cursor-pointer ${btnStyle}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {/* Explanation & Next Step */}
            {answers[currentStage] && (
              <div className="pt-3 border-t border-slate-200 flex flex-col md:flex-row items-center justify-between gap-3">
                <div className="text-xs text-slate-700 font-medium">
                  <strong>Explanation:</strong> {currentStgObj.explanation}
                </div>
                {answers[currentStage].isCorrect && (
                  <button
                    onClick={handleNextStage}
                    className="px-4 py-2 bg-amber-600 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 hover:bg-amber-700 transition-colors shrink-0 cursor-pointer"
                  >
                    <span>{currentStage === 12 ? 'Finish Mission' : 'Next Stage'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Mission Mastered Completion Summary */
        <div className="text-center py-8 space-y-6 animate-fadeIn">
          <div className="w-16 h-16 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center mx-auto">
            <Trophy className="w-8 h-8" />
          </div>
          <h3 className="text-3xl font-extrabold text-slate-900 tracking-tight">FORCE LAB MASTERED!</h3>
          <p className="text-slate-600 text-sm max-w-lg mx-auto">
            Congratulations! You have successfully solved all 12 integrated stages of Newtonian Mechanics and Circular Motion.
          </p>

          <div className="max-w-md mx-auto bg-slate-50 border border-slate-200 rounded-xl p-4 text-left font-mono text-xs space-y-1.5">
            <div>✓ Free-Body Diagrams Mastered</div>
            <div>✓ Equilibrium Condition ($\Sigma F = 0$) Mastered</div>
            <div>✓ Newton's Laws I, II, III Mastered</div>
            <div>✓ Friction & Thresholds Mastered</div>
            <div>✓ Inclines & Atwood Machines Mastered</div>
            <div>✓ Circular Motion & Centripetal Forces Mastered</div>
          </div>

          <button
            onClick={handleResetMission}
            className="px-6 py-2.5 bg-blue-600 text-white font-bold rounded-xl text-xs uppercase tracking-wider hover:bg-blue-700 transition-colors inline-flex items-center gap-2 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Replay Mission
          </button>
        </div>
      )}
    </div>
  );
};
