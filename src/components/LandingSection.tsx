import { Gamepad2, Sparkles } from 'lucide-react';

interface LandingSectionProps {
  onNavigate: (section: 'features' | 'games') => void;
}

export default function LandingSection({ onNavigate }: LandingSectionProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4">
      <div className="text-center space-y-12 animate-fadeIn">
        <div className="space-y-4">
          <h1 className="text-7xl md:text-9xl font-bold text-white tracking-tight animate-slideDown">
            Welcome to
          </h1>
          <div className="relative inline-block">
            <h2 className="text-8xl md:text-[10rem] font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-orange-400 to-pink-500 animate-slideUp animate-glow">
              HoHo Games
            </h2>
            <Sparkles className="absolute -top-4 -right-4 w-12 h-12 text-yellow-300 animate-spin-slow" />
            <Sparkles className="absolute -bottom-4 -left-4 w-8 h-8 text-pink-400 animate-bounce" />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mt-16">
          <button
            onClick={() => onNavigate('features')}
            className="group relative px-12 py-6 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl text-white font-bold text-2xl overflow-hidden transform transition-all duration-300 hover:scale-110 hover:shadow-2xl hover:shadow-pink-500/50 animate-slideLeft"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-pink-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <span className="relative flex items-center gap-3">
              <Sparkles className="w-6 h-6" />
              Features
            </span>
          </button>

          <button
            onClick={() => onNavigate('games')}
            className="group relative px-12 py-6 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl text-white font-bold text-2xl overflow-hidden transform transition-all duration-300 hover:scale-110 hover:shadow-2xl hover:shadow-blue-500/50 animate-slideRight"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <span className="relative flex items-center gap-3">
              <Gamepad2 className="w-6 h-6" />
              Games
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
