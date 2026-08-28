import { useState, useEffect } from 'react';
import { Header } from './components/layout/Header';
import { Sidebar } from './components/layout/Sidebar';
import { ChapterLanding } from './components/sections/ChapterLanding';
import { ForceStudio } from './components/labs/ForceStudio';

// Dedicated Individual Topic Pages
import { ForcesDirectionPage } from './components/pages/ForcesDirectionPage';
import { WeightPage } from './components/pages/WeightPage';
import { TensionSpringsPage } from './components/pages/TensionSpringsPage';
import { NormalForcePage } from './components/pages/NormalForcePage';
import { DragBuoyancyPage } from './components/pages/DragBuoyancyPage';
import { FrictionPage } from './components/pages/FrictionPage';
import { FreeBodyDiagramsPage } from './components/pages/FreeBodyDiagramsPage';
import { EquilibriumPage } from './components/pages/EquilibriumPage';

import { NewtonsFirstLawPage } from './components/pages/NewtonsFirstLawPage';
import { NewtonsThirdLawPage } from './components/pages/NewtonsThirdLawPage';
import { NewtonsSecondLawPage } from './components/pages/NewtonsSecondLawPage';
import { InclinedPlanesPage } from './components/pages/InclinedPlanesPage';
import { MultipleBodiesPage } from './components/pages/MultipleBodiesPage';
import { AtwoodMachinePage } from './components/pages/AtwoodMachinePage';
import { FrictionSystemsPage } from './components/pages/FrictionSystemsPage';

import { CircularMotionBasicsPage } from './components/pages/CircularMotionBasicsPage';
import { AngularSpeedPage } from './components/pages/AngularSpeedPage';
import { CentripetalAccelerationPage } from './components/pages/CentripetalAccelerationPage';
import { CentripetalForcePage } from './components/pages/CentripetalForcePage';
import { CircularMotionLabPage } from './components/pages/CircularMotionLabPage';

import { PracticePage } from './components/pages/PracticePage';
import { FinalMissionPage } from './components/pages/FinalMissionPage';
import { ReflectionPage } from './components/pages/ReflectionPage';
import { SelfAssessmentPage } from './components/pages/SelfAssessmentPage';

export function App() {
  const [activeModule, setActiveModule] = useState('landing');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [completedModules, setCompletedModules] = useState(() => {
    try {
      const saved = localStorage.getItem('forcelab_completed');
      return saved ? JSON.parse(saved) : { landing: true };
    } catch {
      return { landing: true };
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('forcelab_completed', JSON.stringify(completedModules));
    } catch (e) {
      console.error('LocalStorage write error:', e);
    }
  }, [completedModules]);

  const toggleModuleComplete = (id) => {
    setCompletedModules((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  // Linear Order of all 26 Modules for Next / Previous Navigation
  const moduleList = [
    { id: 'landing', label: 'Chapter Introduction' },
    { id: 'studio', label: 'Force Studio (Signature)' },
    { id: '01', label: '01 Forces & Direction' },
    { id: '02', label: '02 Weight' },
    { id: '03', label: '03 Tension & Springs' },
    { id: '04', label: '04 Normal Force' },
    { id: '05', label: '05 Drag & Buoyancy' },
    { id: '06', label: '06 Friction' },
    { id: '07', label: '07 Free-Body Diagrams' },
    { id: '08', label: '08 Equilibrium' },
    { id: '09', label: '09 Newton\'s First Law' },
    { id: '10', label: '10 Newton\'s Third Law' },
    { id: '11', label: '11 Newton\'s Second Law' },
    { id: '12', label: '12 Inclined Planes' },
    { id: '13', label: '13 Multiple Bodies' },
    { id: '14', label: '14 Atwood Machine' },
    { id: '15', label: '15 Friction Systems' },
    { id: '16', label: '16 Circular Motion Basics' },
    { id: '17', label: '17 Angular Speed & Frequency' },
    { id: '18', label: '18 Centripetal Acceleration' },
    { id: '19', label: '19 Centripetal Force' },
    { id: '20', label: '20 Circular Motion Lab' },
    { id: '21', label: 'Practice Lab' },
    { id: '22', label: 'Final Newton Mission' },
    { id: '23', label: 'Reflection' },
    { id: '24', label: 'Self Assessment' }
  ];

  const currentIndex = moduleList.findIndex((m) => m.id === activeModule);
  const prevModule = currentIndex > 0 ? moduleList[currentIndex - 1] : null;
  const nextModule = currentIndex >= 0 && currentIndex < moduleList.length - 1 ? moduleList[currentIndex + 1] : null;

  const handleNavigate = (id) => {
    setActiveModule(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderContent = () => {
    const props = { prevModule, nextModule, onNavigate: handleNavigate };

    switch (activeModule) {
      case 'landing':
        return <ChapterLanding onNavigate={handleNavigate} />;
      case 'studio':
        return (
          <div className="max-w-5xl mx-auto py-6">
            <ForceStudio />
          </div>
        );

      // Section 2.1 Topic Pages
      case '01': return <ForcesDirectionPage {...props} />;
      case '02': return <WeightPage {...props} />;
      case '03': return <TensionSpringsPage {...props} />;
      case '04': return <NormalForcePage {...props} />;
      case '05': return <DragBuoyancyPage {...props} />;
      case '06': return <FrictionPage {...props} />;
      case '07': return <FreeBodyDiagramsPage {...props} />;
      case '08': return <EquilibriumPage {...props} />;

      // Section 2.2 Topic Pages
      case '09': return <NewtonsFirstLawPage {...props} />;
      case '10': return <NewtonsThirdLawPage {...props} />;
      case '11': return <NewtonsSecondLawPage {...props} />;
      case '12': return <InclinedPlanesPage {...props} />;
      case '13': return <MultipleBodiesPage {...props} />;
      case '14': return <AtwoodMachinePage {...props} />;
      case '15': return <FrictionSystemsPage {...props} />;

      // Section 2.3 Topic Pages
      case '16': return <CircularMotionBasicsPage {...props} />;
      case '17': return <AngularSpeedPage {...props} />;
      case '18': return <CentripetalAccelerationPage {...props} />;
      case '19': return <CentripetalForcePage {...props} />;
      case '20': return <CircularMotionLabPage {...props} />;

      // Practice & Assessment Pages
      case '21': return <PracticePage {...props} />;
      case '22': return <FinalMissionPage {...props} />;
      case '23': return <ReflectionPage {...props} />;
      case '24': return <SelfAssessmentPage {...props} />;

      default:
        return <ChapterLanding onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col font-sans">
      <Sidebar
        activeModule={activeModule}
        setActiveModule={handleNavigate}
        completedModules={completedModules}
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
      />

      <div className="lg:pl-72 flex-1 flex flex-col min-w-0">
        <Header
          activeModule={activeModule}
          onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
          isModuleCompleted={!!completedModules[activeModule]}
          onToggleComplete={toggleModuleComplete}
        />

        <main className="flex-1 px-4 md:px-8 pb-16">
          {renderContent()}
        </main>

        <footer className="border-t border-slate-200 py-6 px-8 text-center text-xs text-slate-500 font-mono">
          FORCE LAB — Chapter 2: Forces & Newton's Laws • Physics for the IB Diploma (Tsokos 7th Ed)
        </footer>
      </div>
    </div>
  );
}

export default App;
