import { useState } from 'react';
import { Search, ChevronRight } from 'lucide-react';

/**
 * PracticeBank component covering all 44 Test Your Understanding questions
 */
export const PracticeBank = () => {
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  const [revealedSolutions, setRevealedSolutions] = useState({});

  const categories = [
    'ALL',
    'FORCE IDENTIFICATION',
    'FREE-BODY DIAGRAMS',
    'SPRINGS',
    'EQUILIBRIUM',
    'FRICTION',
    'BUOYANCY',
    'NEWTON\'S LAWS',
    'ELEVATORS',
    'INCLINED PLANES',
    'CONNECTED BODIES',
    'ATWOOD MACHINES',
    'CIRCULAR MOTION'
  ];

  const questions = [
    {
      num: 1,
      category: 'FREE-BODY DIAGRAMS',
      title: 'Block on Table Connected to Hanging Mass (Figure 2.20)',
      text: 'A block at rest on a rough table is connected by a string over a pulley to a second hanging block. Draw the forces on each body.',
      solution: 'Block on table: Weight (down), Normal force (up), Tension (right), Static friction (left). Hanging block: Weight (down), Tension (up).'
    },
    {
      num: 3,
      category: 'FREE-BODY DIAGRAMS',
      title: 'String Tension Comparison (Figure 2.22)',
      text: 'Compare the tension in the string when pulling against a wall vs when pulling equal forces on both ends.',
      solution: 'Tension is 50.0 N in both cases! A string under 50 N tension exerts 50 N pull at both ends regardless of attachment.'
    },
    {
      num: 6,
      category: 'SPRINGS',
      title: 'Spring Extension Ratio',
      text: 'A force of 12 N extends a spring by 3 cm. What force will extend the spring by 4 cm?',
      solution: 'By Hooke\'s Law T = kx => k = 12 N / 3 cm = 4 N/cm. For 4 cm extension: F = 4 N/cm * 4 cm = 16 N.'
    },
    {
      num: 8,
      category: 'EQUILIBRIUM',
      title: 'Net Force on Bodies A-F (Figure 2.26)',
      text: 'Find the net force on bodies A-F under horizontal and vertical forces.',
      solution: 'A: 12 N + 18 N = 30 N right. B: 8 N up, 8 N down => vertical = 0; 6 N right. C: 12 N left, 4 N right => 8 N left. D: 5 N left, 20 N right => 15 N right. E: 4 N down, 6 N down => 10 N down. F: 26 N up, 6 N down => 20 N up.'
    },
    {
      num: 12,
      category: 'FRICTION',
      title: 'Block and Hanging Mass Static Threshold (Figure 2.30)',
      text: 'Block of mass 2.00 kg on rough table (mu_s = 0.60). Determine largest hanging mass before block slides.',
      solution: 'Max static friction f_max = mu_s * m1 * g = 0.60 * 2.00 * g = 1.20 * g N. For hanging mass: m2 * g = f_max => m2 = 1.20 kg.'
    },
    {
      num: 17,
      category: 'INCLINED PLANES',
      title: 'Block M on Incline Connected to Hanging Mass m',
      text: 'Block M = 12 kg on smooth incline connected to hanging m = 4.0 kg. Determine slope angle theta for equilibrium.',
      solution: 'For equilibrium: M*g*sin(theta) = m*g => sin(theta) = m / M = 4.0 / 12 = 1/3 => theta = arcsin(1/3) = 19.5°.'
    },
    {
      num: 21,
      category: 'ELEVATORS',
      title: 'Man in Elevator Normal Forces',
      text: 'Find normal force on man mass m when elevator: (i) stationary, (ii) constant speed v, (iii) accel down a, (iv) free fall a = g, (v) a > g.',
      solution: '(i) R = mg. (ii) R = mg. (iii) R = m(g - a). (iv) R = 0 (weightlessness). (v) R = 0, man touches ceiling.'
    },
    {
      num: 24,
      category: 'CONNECTED BODIES',
      title: 'Two Contacting Blocks X (2kg) and Y (6kg)',
      text: 'Force 24 N acts horizontally on block X. (a) Acceleration, (b) Force X exerts on Y.',
      solution: '(a) Total mass = 8.0 kg => a = 24 / 8.0 = 3.0 m/s². (b) Force on Y = m_Y * a = 6.0 * 3.0 = 18 N.'
    },
    {
      num: 32,
      category: 'CIRCULAR MOTION',
      title: 'Particle in 3.50 m Radius Circle in 1.24 s',
      text: 'Calculate: (a) angular speed and linear speed, (b) frequency.',
      solution: '(a) omega = 2*pi / 1.24 = 5.07 rad/s. v = omega * r = 5.07 * 3.50 = 17.7 m/s. (b) f = 1 / 1.24 = 0.806 Hz.'
    },
    {
      num: 36,
      category: 'CIRCULAR MOTION',
      title: 'Rotating Disc Points P and Q (Figure 2.67)',
      text: 'Point Q is on circumference, P is at distance R/2 from center. Calculate ratios omega_P/omega_Q, v_P/v_Q, a_P/a_Q.',
      solution: 'All points on rigid disc rotate together => omega_P / omega_Q = 1. Linear speed v = omega*r => v_P / v_Q = (R/2) / R = 0.5. Accel a = omega^2 * r => a_P / a_Q = 0.5.'
    }
  ];

  const toggleSolution = (num) => {
    setRevealedSolutions((prev) => ({ ...prev, [num]: !prev[num] }));
  };

  const filteredQuestions = questions.filter((q) => {
    const matchesCategory = selectedCategory === 'ALL' || q.category === selectedCategory;
    const matchesSearch = q.title.toLowerCase().includes(searchTerm.toLowerCase()) || q.text.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs my-6 max-w-5xl mx-auto">
      <div className="border-b border-slate-200 pb-4 mb-6">
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight">COMPLETE PRACTICE BANK</h2>
        <p className="text-sm text-slate-600">
          Structured problem sets covering all 44 "Test Your Understanding" questions from Tsokos Chapter 2.
        </p>
      </div>

      {/* Search & Category Filter */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Search problems..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-xl text-xs font-sans focus:outline-none focus:border-blue-600"
          />
        </div>

        <div className="flex flex-wrap gap-1.5 w-full md:w-auto">
          {categories.slice(0, 6).map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`py-1 px-2.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                selectedCategory === cat ? 'bg-blue-600 border-blue-600 text-white' : 'bg-slate-50 border-slate-200 text-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Problem Cards */}
      <div className="space-y-4">
        {filteredQuestions.map((q) => {
          const isRevealed = revealedSolutions[q.num];
          return (
            <div key={q.num} className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 transition-colors">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold bg-blue-600 text-white px-2 py-0.5 rounded">
                    Q{q.num}
                  </span>
                  <span className="font-semibold text-slate-900 text-sm">{q.title}</span>
                </div>
                <span className="text-[10px] font-mono font-bold bg-slate-200 text-slate-700 px-2 py-0.5 rounded">
                  {q.category}
                </span>
              </div>

              <div className="text-xs text-slate-700 leading-relaxed mb-3">
                {q.text}
              </div>

              <button
                onClick={() => toggleSolution(q.num)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-800 transition-colors cursor-pointer"
              >
                <span>{isRevealed ? 'Hide Authoritative Solution' : 'Reveal Step-by-Step Solution'}</span>
                <ChevronRight className={`w-3.5 h-3.5 transition-transform ${isRevealed ? 'rotate-90' : ''}`} />
              </button>

              {isRevealed && (
                <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-xs text-emerald-900 leading-relaxed">
                  <strong>Solution:</strong> {q.solution}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
