import { useState } from 'react';
import LandingSection from './components/LandingSection';
import FeaturesSection from './components/FeaturesSection';
import GamesSection from './components/GamesSection';
import WaveBackground from './components/WaveBackground';

function App() {
  const [currentSection, setCurrentSection] = useState<'landing' | 'features' | 'games'>('landing');

  return (
    <div className="min-h-screen relative overflow-hidden">
      <WaveBackground />

      <div className="relative z-10">
        {currentSection === 'landing' && (
          <LandingSection onNavigate={setCurrentSection} />
        )}

        {currentSection === 'features' && (
          <FeaturesSection onBack={() => setCurrentSection('landing')} />
        )}

        {currentSection === 'games' && (
          <GamesSection onBack={() => setCurrentSection('landing')} />
        )}
      </div>
    </div>
  );
}

export default App;
