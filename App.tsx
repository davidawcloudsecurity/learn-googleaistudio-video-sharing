import React, { useState, useEffect, useCallback } from 'react';
import { HashRouter, Routes, Route, useLocation, useNavigate, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import VideoGrid from './components/VideoGrid';
import VideoCard from './components/VideoCard';
import { MOCK_VIDEOS, CATEGORIES, TAGS } from './constants';
import { searchVideosWithAI } from './services/geminiService';
import { Video } from './types';
import { ThumbsUp, ThumbsDown, Share2, Download, AlertTriangle, Flag, MessageCircle } from 'lucide-react';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const Footer = () => (
  <footer className="bg-[#111] border-t border-gray-800 text-gray-500 py-8 mt-12">
    <div className="container mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-sm">
      <div>
        <h3 className="text-white font-bold mb-4">INFORMATION</h3>
        <ul className="space-y-2">
          <li><a href="#" className="hover:text-primary">Terms of Service</a></li>
          <li><a href="#" className="hover:text-primary">Privacy Policy</a></li>
          <li><a href="#" className="hover:text-primary">DMCA</a></li>
          <li><a href="#" className="hover:text-primary">2257 Exemption</a></li>
        </ul>
      </div>
      <div>
        <h3 className="text-white font-bold mb-4">WORK WITH US</h3>
        <ul className="space-y-2">
          <li><a href="#" className="hover:text-primary">Content Partners</a></li>
          <li><a href="#" className="hover:text-primary">Advertise</a></li>
          <li><a href="#" className="hover:text-primary">Webmasters</a></li>
        </ul>
      </div>
      <div>
        <h3 className="text-white font-bold mb-4">SUPPORT</h3>
        <ul className="space-y-2">
          <li><a href="#" className="hover:text-primary">Contact Support</a></li>
          <li><a href="#" className="hover:text-primary">Feedback</a></li>
          <li><a href="#" className="hover:text-primary">FAQ</a></li>
        </ul>
      </div>
      <div>
        <div className="mb-4">
          <div className="bg-primary px-2 py-1 rounded text-white font-bold text-lg inline-block">
            JAV<span className="text-gray-200 font-light">MOST</span>
          </div>
        </div>
        <p className="text-xs">
          Copyright © 2024 JAVMOST. All rights reserved. 
          All models appearing on this website are 18 years or older.
        </p>
      </div>
    </div>
  </footer>
);

const HomePage: React.FC<{ 
  videos: Video[], 
  isLoading: boolean, 
  searchQuery: string 
}> = ({ videos, isLoading, searchQuery }) => {
  
  // Group videos for homepage sections if not searching
  const featuredVideos = videos.slice(0, 4);
  const newVideos = videos.slice(4, 8);
  const trendingVideos = videos.slice(8, 12);
  const displayVideos = searchQuery ? videos : videos; // If searching, show all matches

  return (
    <div className="container mx-auto px-4 py-6 min-h-screen">
      
      {/* Search Result View */}
      {searchQuery && (
        <VideoGrid videos={displayVideos} title={`Results for "${searchQuery}"`} />
      )}

      {/* Standard Homepage View */}
      {!searchQuery && !isLoading && (
        <>
          <VideoGrid videos={featuredVideos} title="Featured Videos" />
          
          <div className="my-8 bg-[#1a1a1a] p-4 rounded border border-gray-800">
             <div className="text-sm font-bold text-gray-400 mb-2">POPULAR TAGS</div>
             <div className="flex flex-wrap gap-2">
               {TAGS.map(tag => (
                 <span key={tag} className="px-3 py-1 bg-gray-800 hover:bg-primary hover:text-white text-gray-300 text-xs rounded cursor-pointer transition-colors">
                   {tag}
                 </span>
               ))}
             </div>
          </div>

          <VideoGrid videos={newVideos} title="New Releases" />
          <VideoGrid videos={trendingVideos} title="Trending Now" />
        </>
      )}

      {isLoading && (
         <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
         </div>
      )}
    </div>
  );
};

const WatchPage: React.FC = () => {
  const location = useLocation();
  const videoId = location.pathname.split('/').pop();
  const video = MOCK_VIDEOS.find(v => v.id === videoId);
  const relatedVideos = MOCK_VIDEOS.filter(v => v.id !== videoId);

  if (!video) return <div className="text-white p-10 text-center">Video not found</div>;

  return (
    <div className="container mx-auto px-4 py-6">
      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Left Column: Player & Info */}
        <div className="lg:w-3/4">
          <div className="bg-black rounded border border-gray-800 overflow-hidden shadow-lg">
             <div className="relative aspect-video">
                <img src={video.thumbnail} className="w-full h-full object-cover opacity-80" alt="Video cover" />
                <div className="absolute inset-0 flex items-center justify-center">
                   <button className="w-20 h-20 bg-primary/90 rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-[0_0_20px_rgba(239,68,68,0.5)]">
                     <svg className="w-10 h-10 text-white fill-current ml-1" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                   </button>
                </div>
                {/* Fake progress bar */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-800">
                  <div className="w-1/3 h-full bg-primary"></div>
                </div>
             </div>
          </div>

          <div className="mt-4">
            <h1 className="text-xl md:text-2xl font-bold text-white mb-2">{video.title}</h1>
            
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-800 pb-4 mb-4">
               <div className="flex items-center gap-4 text-sm text-gray-400">
                  <span>{video.views} views</span>
                  <span>•</span>
                  <span>{video.date}</span>
               </div>
               
               <div className="flex items-center gap-2">
                  <button className="flex items-center gap-1.5 bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded text-sm font-medium transition-colors">
                     <ThumbsUp size={16} /> <span>Like</span>
                  </button>
                  <button className="flex items-center gap-1.5 bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded text-sm font-medium transition-colors">
                     <Download size={16} /> <span>Download</span>
                  </button>
                  <button className="p-2 text-gray-400 hover:text-white">
                     <Share2 size={18} />
                  </button>
                  <button className="p-2 text-gray-400 hover:text-white">
                     <Flag size={18} />
                  </button>
               </div>
            </div>

            <div className="bg-[#1a1a1a] p-4 rounded mb-6">
               <div className="flex items-start gap-4">
                  <img src={video.uploaderAvatar} className="w-12 h-12 rounded bg-gray-700" alt="uploader" />
                  <div>
                     <div className="font-bold text-white mb-1">{video.uploader}</div>
                     <p className="text-sm text-gray-400 leading-relaxed">{video.description}</p>
                  </div>
               </div>
               
               <div className="mt-4 flex flex-wrap gap-2">
                 <span className="text-xs font-bold text-gray-500 uppercase py-1">Tags:</span>
                 {video.tags?.map(tag => (
                   <span key={tag} className="px-2 py-1 bg-gray-800 text-gray-300 text-xs rounded hover:text-primary cursor-pointer">
                     {tag}
                   </span>
                 ))}
               </div>
            </div>
            
            <div className="mb-8">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <MessageCircle size={20} />
                Comments
              </h3>
              <div className="bg-[#1a1a1a] p-4 rounded min-h-[100px] flex items-center justify-center text-gray-500 text-sm">
                Comments are disabled for this video.
              </div>
            </div>

          </div>
        </div>

        {/* Right Column: Recommendations */}
        <div className="lg:w-1/4">
           <h3 className="text-md font-bold text-white mb-4 uppercase">Related Videos</h3>
           <div className="flex flex-col gap-1">
             {relatedVideos.map(v => (
               <VideoCard key={v.id} video={v} compact={true} />
             ))}
           </div>
        </div>

      </div>
    </div>
  );
}

const MainLayout: React.FC = () => {
  const [videos, setVideos] = useState<Video[]>(MOCK_VIDEOS);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // Reset state on home navigation
  useEffect(() => {
    if (location.pathname === '/' && !searchQuery) {
       setVideos(MOCK_VIDEOS);
    }
  }, [location, searchQuery]);

  const handleSearch = useCallback(async (query: string, isAI: boolean) => {
    setSearchQuery(query);
    setIsLoading(true);
    navigate('/');

    if (!query.trim()) {
      setVideos(MOCK_VIDEOS);
      setIsLoading(false);
      return;
    }

    if (isAI) {
      const matchedIds = await searchVideosWithAI(query, MOCK_VIDEOS);
      const filtered = MOCK_VIDEOS.filter(v => matchedIds.includes(v.id))
        .sort((a, b) => matchedIds.indexOf(a.id) - matchedIds.indexOf(b.id));
      setVideos(filtered);
    } else {
      const lowerQuery = query.toLowerCase();
      const filtered = MOCK_VIDEOS.filter(v => 
        v.title.toLowerCase().includes(lowerQuery) || 
        v.tags?.some(tag => tag.toLowerCase().includes(lowerQuery)) ||
        v.category.toLowerCase().includes(lowerQuery)
      );
      setVideos(filtered);
    }
    setIsLoading(false);
  }, [navigate]);

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-gray-300 font-sans flex flex-col">
      <Navbar onSearch={handleSearch} />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={
            <HomePage videos={videos} isLoading={isLoading} searchQuery={searchQuery} />
          } />
          <Route path="/watch/:id" element={<WatchPage />} />
          <Route path="*" element={<div className="p-20 text-center text-xl">Category Page Placeholder</div>} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <ScrollToTop />
      <MainLayout />
    </HashRouter>
  );
};

export default App;