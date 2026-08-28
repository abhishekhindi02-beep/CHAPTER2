import { useState } from 'react';
import { CheckSquare } from 'lucide-react';

/**
 * SelfAssessment & Reflection component
 */
export const SelfAssessment = () => {
  const initialChecklist = [
    { id: 1, text: "Construct free-body diagrams showing correct direction of forces & find net force", section: "2.1", status: "ready" },
    { id: 2, text: "Apply the condition for equilibrium, ΣF = 0", section: "2.1", status: "ready" },
    { id: 3, text: "Understand and apply Newton's three laws of motion", section: "2.2", status: "ready" },
    { id: 4, text: "Solve problems when static and dynamic friction are present", section: "2.2", status: "ready" },
    { id: 5, text: "Identify centripetal forces without adding fake forces to FBDs", section: "2.3", status: "ready" },
    { id: 6, text: "Understand that a body in circular motion is NOT in equilibrium", section: "2.3", status: "ready" },
    { id: 7, text: "Solve quantitative problems involving uniform circular motion", section: "2.3", status: "ready" }
  ];

  const [checklist, setChecklist] = useState(initialChecklist);

  const handleStatusChange = (id, newStatus) => {
    setChecklist(checklist.map((item) => (item.id === id ? { ...item, status: newStatus } : item)));
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs my-6 max-w-5xl mx-auto space-y-8">
      {/* Self Assessment Checklist */}
      <div>
        <div className="flex items-center gap-2 mb-2">
          <CheckSquare className="w-5 h-5 text-blue-600" />
          <h2 className="text-xl font-bold text-slate-900">SELF-ASSESSMENT CHECKLIST</h2>
        </div>
        <p className="text-xs text-slate-600 mb-4">
          Rate your confidence for each IB Diploma Chapter 2 learning objective.
        </p>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-700 font-bold uppercase tracking-wider">
                <th className="p-3">I am able to ...</th>
                <th className="p-3 text-center">Section</th>
                <th className="p-3 text-center">Not Yet</th>
                <th className="p-3 text-center">Nearly There</th>
                <th className="p-3 text-center">Ready to Move On</th>
              </tr>
            </thead>
            <tbody>
              {checklist.map((item) => (
                <tr key={item.id} className="border-b border-slate-100 hover:bg-slate-50/50">
                  <td className="p-3 font-medium text-slate-800">{item.text}</td>
                  <td className="p-3 text-center font-mono text-slate-500">{item.section}</td>
                  <td className="p-3 text-center">
                    <input
                      type="radio"
                      name={`item-${item.id}`}
                      checked={item.status === 'not_yet'}
                      onChange={() => handleStatusChange(item.id, 'not_yet')}
                      className="cursor-pointer accent-rose-600"
                    />
                  </td>
                  <td className="p-3 text-center">
                    <input
                      type="radio"
                      name={`item-${item.id}`}
                      checked={item.status === 'nearly'}
                      onChange={() => handleStatusChange(item.id, 'nearly')}
                      className="cursor-pointer accent-amber-600"
                    />
                  </td>
                  <td className="p-3 text-center">
                    <input
                      type="radio"
                      name={`item-${item.id}`}
                      checked={item.status === 'ready'}
                      onChange={() => handleStatusChange(item.id, 'ready')}
                      className="cursor-pointer accent-emerald-600"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Reflection Panel */}
      <div className="p-5 bg-emerald-50/60 border border-emerald-200 rounded-xl space-y-3">
        <h3 className="font-bold text-emerald-950 text-sm">CHAPTER REFLECTION</h3>
        <p className="text-xs text-emerald-900 leading-relaxed font-sans">
          Do you know how to find the <em>net force</em> on a body? Can you draw free-body diagrams accurately? Can you resolve components along inclined axes? Do you understand why in circular motion a force directed toward the center is necessary?
        </p>
      </div>
    </div>
  );
};
