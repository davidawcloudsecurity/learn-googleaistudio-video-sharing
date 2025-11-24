import React from 'react';
import { Home, Compass, PlaySquare, Clock, ThumbsUp, Film, Gamepad2, Music2, Flame } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

interface SidebarProps {
  isOpen: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen }) => {
  const location = useLocation();
  
  const mainItems = [
    { icon: <Home size={20} />, label: "Home", path: "/" },
    { icon: <Compass size={20} />, label: "Explore", path: "/explore" },
    { icon: <PlaySquare size={20} />, label: "Subscriptions", path: "/subscriptions" },
  ];

  const secondaryItems = [
    { icon: <Clock size={20} />, label: "History", path: "/history" },
    { icon: <ThumbsUp size={20} />, label: "Liked Videos", path: "/liked" },
    { icon: <Clock size={20} />, label: "Watch Later", path: "/watch-later" },
  ];
  
  const exploreItems = [
    { icon: <Flame size={20} />, label: "Trending", path: "/trending" },
    { icon: <Music2 size={20} />, label: "Music", path: "/music" },
    { icon: <Gamepad2 size={20} />, label: "Gaming", path: "/gaming" },
    { icon: <Film size={20} />, label: "Movies", path: "/movies" },
  ];

  const sidebarClass = isOpen 
    ? "w-60 translate-x-0" 
    : "w-0 -translate-x-full md:w-20 md:translate-x-0";

  return (
    <aside className={`fixed top-14 left-0 bottom-0 bg-secondary/30 backdrop-blur-md overflow-y-auto z-40 transition-all duration-300 ease-in-out border-r border-gray-800 ${sidebarClass}`}>
      <div className="p-2 space-y-1">
        {mainItems.map((item) => (
          <Link
            key={item.label}
            to={item.path}
            className={`flex items-center gap-4 px-3 py-3 rounded-lg transition-colors ${
              location.pathname === item.path ? 'bg-gray-800 text-white font-medium' : 'text-gray-300 hover:bg-gray-800/50'
            }`}
          >
            <div className="min-w-[24px]">{item.icon}</div>
            <span className={`${!isOpen && "md:hidden"} whitespace-nowrap overflow-hidden text-sm`}>{item.label}</span>
          </Link>
        ))}
        
        <div className="h-px bg-gray-700 my-2 mx-3"></div>
        
        {isOpen && <h3 className="px-3 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">You</h3>}
        {secondaryItems.map((item) => (
          <Link
            key={item.label}
            to={item.path}
            className="flex items-center gap-4 px-3 py-3 rounded-lg text-gray-300 hover:bg-gray-800/50 transition-colors"
          >
             <div className="min-w-[24px]">{item.icon}</div>
             <span className={`${!isOpen && "md:hidden"} whitespace-nowrap overflow-hidden text-sm`}>{item.label}</span>
          </Link>
        ))}

        <div className="h-px bg-gray-700 my-2 mx-3"></div>

        {isOpen && <h3 className="px-3 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">Explore</h3>}
        {exploreItems.map((item) => (
           <Link
             key={item.label}
             to={item.path}
             className="flex items-center gap-4 px-3 py-3 rounded-lg text-gray-300 hover:bg-gray-800/50 transition-colors"
           >
              <div className="min-w-[24px]">{item.icon}</div>
              <span className={`${!isOpen && "md:hidden"} whitespace-nowrap overflow-hidden text-sm`}>{item.label}</span>
           </Link>
        ))}
      </div>
    </aside>
  );
};

export default Sidebar;