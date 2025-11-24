import React from 'react';
import { Play, Info } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero: React.FC = () => {
  return (
    <div className="relative w-full h-[400px] md:h-[500px] rounded-2xl overflow-hidden mb-8 group">
      <img 
        src="https://picsum.photos/id/1033/1200/600" 
        alt="Hero Banner" 
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
      <div className="absolute bottom-0 left-0 p-6 md:p-12 w-full md:w-2/3">
        <span className="bg-primary text-white text-xs font-bold px-2 py-1 rounded mb-4 inline-block tracking-wider">FEATURED PREMIERE</span>
        <h1 className="text-3xl md:text-5xl font-bold text-white mb-4 drop-shadow-lg">Urban Symphony</h1>
        <p className="text-gray-200 mb-6 text-sm md:text-lg line-clamp-2 drop-shadow-md">
          Experience the rhythm of the city like never before. A cinematic journey through the lights, sounds, and stories of the metropolis at night.
        </p>
        <div className="flex gap-4">
          <Link to="/watch/1" className="bg-white text-black px-6 py-3 rounded-lg font-bold flex items-center gap-2 hover:bg-gray-200 transition-colors">
            <Play size={20} fill="black" /> Play Now
          </Link>
          <button className="bg-gray-500/30 backdrop-blur-sm text-white px-6 py-3 rounded-lg font-bold flex items-center gap-2 hover:bg-gray-500/50 transition-colors border border-white/20">
            <Info size={20} /> More Info
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;