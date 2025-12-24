import { ArrowLeft, Shield, Zap, Star, Gamepad2 } from 'lucide-react';

interface FeaturesSectionProps {
  onBack: () => void;
}

export default function FeaturesSection({ onBack }: FeaturesSectionProps) {
  const features = [
    {
      icon: Shield,
      title: 'Unblocked for School',
      description: 'Access all games anywhere, anytime'
    },
    {
      icon: Zap,
      title: 'Lightning Fast',
      description: 'Instant loading, zero lag'
    },
    {
      icon: Star,
      title: 'Premium Quality',
      description: 'Only the best games collection'
    },
    {
      icon: Gamepad2,
      title: 'Huge Library',
      description: 'Hundreds of games to choose from'
    }
  ];

  return (
    <div className="min-h-screen flex flex-col px-4 py-12">
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-white font-semibold text-lg hover:text-yellow-300 transition-colors mb-12 animate-slideLeft"
      >
        <ArrowLeft className="w-6 h-6" />
        Back
      </button>

      <div className="flex-1 flex flex-col items-center justify-center max-w-6xl mx-auto w-full">
        <h2 className="text-6xl md:text-8xl font-black text-white mb-8 text-center animate-slideDown">
          Features
        </h2>

        <div className="text-center mb-16 animate-fadeIn">
          <p className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-orange-400">
            Games Unblocked for School Now
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-white/10 backdrop-blur-lg rounded-3xl p-8 border-2 border-white/20 hover:border-yellow-300 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-yellow-300/20 animate-fadeInUp"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <feature.icon className="w-16 h-16 text-yellow-300 mb-4 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300" />
              <h3 className="text-2xl font-bold text-white mb-2">{feature.title}</h3>
              <p className="text-gray-200 text-lg">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
