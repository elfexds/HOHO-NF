import { Play } from 'lucide-react';

interface GameCardProps {
  game: {
    id: number;
    title: string;
    color: string;
    emoji: string;
  };
  index: number;
}

export default function GameCard({ game, index }: GameCardProps) {
  return (
    <div
      className="group relative bg-white/10 backdrop-blur-lg rounded-3xl overflow-hidden border-2 border-white/20 hover:border-white/60 transition-all duration-500 hover:scale-105 hover:-rotate-1 cursor-pointer animate-fadeInUp"
      style={{ animationDelay: `${index * 50}ms` }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/0 to-white/10 group-hover:from-white/10 group-hover:to-white/20 transition-all duration-500"></div>

      <div className={`absolute inset-0 bg-gradient-to-br ${game.color} opacity-60 group-hover:opacity-80 transition-opacity duration-500`}></div>

      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all duration-500"></div>

      <div className="relative p-8 flex flex-col items-center justify-center min-h-[250px]">
        <div className="text-7xl mb-4 transform group-hover:scale-125 group-hover:rotate-12 transition-all duration-500">
          {game.emoji}
        </div>

        <h3 className="text-2xl font-bold text-white text-center mb-4 group-hover:scale-110 transition-transform duration-300">
          {game.title}
        </h3>

        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 bg-black/40 backdrop-blur-sm">
          <button className="bg-white text-gray-900 px-8 py-4 rounded-full font-bold text-lg flex items-center gap-2 transform scale-0 group-hover:scale-100 transition-all duration-500 hover:scale-110 shadow-2xl">
            <Play className="w-5 h-5" fill="currentColor" />
            Play Now
          </button>
        </div>
      </div>

      <div className="absolute -bottom-2 -right-2 w-24 h-24 bg-gradient-to-br from-yellow-300/20 to-transparent rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500"></div>
    </div>
  );
}
