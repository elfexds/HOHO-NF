import { useState } from 'react';
import { ArrowLeft, Search } from 'lucide-react';
import GameCard from './GameCard';

interface GamesSectionProps {
  onBack: () => void;
}

export default function GamesSection({ onBack }: GamesSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const games = [
    { id: 1, title: 'Subway Surfers', color: 'from-green-400 to-cyan-500', emoji: '🏃' },
    { id: 2, title: 'Run 3', color: 'from-blue-500 to-purple-600', emoji: '🌌' },
    { id: 3, title: 'Slope', color: 'from-orange-400 to-red-500', emoji: '⛷️' },
    { id: 4, title: '1v1.LOL', color: 'from-yellow-400 to-orange-500', emoji: '🎯' },
    { id: 5, title: 'Tetris', color: 'from-pink-500 to-rose-600', emoji: '🧱' },
    { id: 6, title: 'Cookie Clicker', color: 'from-amber-400 to-yellow-600', emoji: '🍪' },
    { id: 7, title: 'Geometry Dash', color: 'from-cyan-400 to-blue-600', emoji: '🔷' },
    { id: 8, title: 'Friday Night Funkin', color: 'from-purple-500 to-pink-600', emoji: '🎵' },
    { id: 9, title: 'Among Us', color: 'from-red-500 to-orange-600', emoji: '🚀' },
    { id: 10, title: 'Minecraft Classic', color: 'from-green-600 to-lime-500', emoji: '⛏️' },
    { id: 11, title: 'Happy Wheels', color: 'from-red-400 to-pink-500', emoji: '🦽' },
    { id: 12, title: 'Basketball Stars', color: 'from-orange-500 to-yellow-500', emoji: '🏀' },
  ];

  const filteredGames = games.filter(game =>
    game.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen flex flex-col px-4 py-12">
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-white font-semibold text-lg hover:text-yellow-300 transition-colors mb-8 animate-slideLeft"
      >
        <ArrowLeft className="w-6 h-6" />
        Back
      </button>

      <div className="max-w-7xl mx-auto w-full">
        <h2 className="text-6xl md:text-8xl font-black text-white mb-12 text-center animate-slideDown">
          Games Library
        </h2>

        <div className="mb-12 flex justify-center animate-fadeIn">
          <div className={`relative w-full max-w-2xl transition-all duration-500 ${isFocused ? 'scale-105' : 'scale-100'}`}>
            <div className={`absolute inset-0 bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500 rounded-2xl blur-xl transition-opacity duration-500 ${isFocused ? 'opacity-75 animate-pulse' : 'opacity-0'}`}></div>
            <div className="relative flex items-center bg-white/10 backdrop-blur-lg rounded-2xl border-2 border-white/30 overflow-hidden">
              <Search className={`ml-6 w-6 h-6 text-white transition-all duration-300 ${isFocused ? 'scale-125 text-yellow-300' : ''}`} />
              <input
                type="text"
                placeholder="Search for games..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                className="flex-1 px-6 py-5 bg-transparent text-white text-xl placeholder-gray-300 outline-none"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredGames.map((game, index) => (
            <GameCard key={game.id} game={game} index={index} />
          ))}
        </div>

        {filteredGames.length === 0 && (
          <div className="text-center py-20 animate-fadeIn">
            <p className="text-3xl text-white font-semibold">No games found</p>
            <p className="text-gray-300 mt-2">Try a different search term</p>
          </div>
        )}
      </div>
    </div>
  );
}
