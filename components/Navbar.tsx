import React, { useState } from 'react';
import { Search, Mic, Upload, User, LogIn } from 'lucide-react';
import { Link } from 'react-router-dom';

interface NavbarProps {
  onSearch: (query: string, isAI: boolean) => void;
}

const Navbar: React.FC<NavbarProps> = ({ onSearch }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isAI, setIsAI] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchQuery, isAI);
  };

  const navLinks = [
    { label: "HOME", path: "/" },
    { label: "NEW VIDEOS", path: "/new" },
    { label: "TOP RATED", path: "/top" },
    { label: "MOST VIEWED", path: "/popular" },
  ];

  return (
    <div className="flex flex-col w-full">
      {/* Top Bar */}
      <nav className="h-16 bg-card border-b border-gray-800 flex items-center justify-between px-4 lg:px-8 z-50">
        <div className="flex items-center gap-6">
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-primary px-2 py-1 rounded text-white font-bold text-xl tracking-tighter">
              JAV<span className="text-gray-200 font-light">MOST</span>
            </div>
          </Link>
          
          <div className="hidden lg:flex gap-1">
             {navLinks.map(link => (
               <Link 
                 key={link.label} 
                 to={link.path}
                 className="px-3 py-2 text-sm font-bold text-gray-300 hover:text-white hover:bg-gray-800 rounded transition-colors"
               >
                 {link.label}
               </Link>
             ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="hidden md:flex flex-1 max-w-xl mx-4 relative">
            <input
              type="text"
              placeholder={isAI ? "Describe what you want to watch..." : "Search videos..."}
              className={`w-full bg-black/50 border border-gray-700 text-white px-4 py-2 rounded-l focus:outline-none focus:border-primary transition-all ${isAI ? 'border-primary/50' : ''}`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button 
              type="submit"
              className="px-5 bg-gray-800 border border-l-0 border-gray-700 rounded-r hover:bg-gray-700 transition-colors text-white"
            >
              <Search size={18} />
            </button>
            <button 
              type="button" 
              onClick={() => setIsAI(!isAI)}
              className={`absolute right-14 top-1/2 -translate-y-1/2 p-1.5 rounded-full ${isAI ? 'text-primary' : 'text-gray-400 hover:text-white'}`}
              title="Toggle AI Search"
            >
              <Mic size={16} />
            </button>
        </form>

        <div className="flex items-center gap-3">
          <button className="hidden sm:flex items-center gap-2 text-gray-300 hover:text-white px-3 py-2 text-sm font-medium">
            <Upload size={18} />
            <span>Upload</span>
          </button>
          <div className="h-6 w-px bg-gray-700 hidden sm:block"></div>
          <button className="flex items-center gap-2 bg-primary hover:bg-red-600 text-white px-4 py-2 rounded text-sm font-bold transition-colors">
            <LogIn size={16} />
            <span>Login</span>
          </button>
        </div>
      </nav>
      
      {/* Secondary Nav / Categories (Mobile visible) */}
      <div className="bg-secondary/50 border-b border-gray-800 overflow-x-auto">
        <div className="container mx-auto px-4 py-2 flex gap-4 text-xs font-medium text-gray-400 whitespace-nowrap">
           <Link to="/cat/uncensored" className="hover:text-primary transition-colors">UNCENSORED</Link>
           <Link to="/cat/amateur" className="hover:text-primary transition-colors">AMATEUR</Link>
           <Link to="/cat/asian" className="hover:text-primary transition-colors">ASIAN</Link>
           <Link to="/cat/western" className="hover:text-primary transition-colors">WESTERN</Link>
           <Link to="/cat/anime" className="hover:text-primary transition-colors">ANIME</Link>
           <Link to="/cat/vr" className="hover:text-primary transition-colors">VR</Link>
           <Link to="/cat/cosplay" className="hover:text-primary transition-colors">COSPLAY</Link>
        </div>
      </div>
    </div>
  );
};

export default Navbar;