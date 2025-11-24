import React from 'react';
import { Video } from '../types';
import { Link } from 'react-router-dom';
import { Eye, Clock } from 'lucide-react';

interface VideoCardProps {
  video: Video;
  compact?: boolean;
}

const VideoCard: React.FC<VideoCardProps> = ({ video, compact = false }) => {
  // Compact list view for sidebars
  if (compact) {
    return (
       <div className="flex gap-3 group cursor-pointer mb-3">
        <Link to={`/watch/${video.id}`} className="relative flex-shrink-0 w-32 h-20 rounded overflow-hidden">
          <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover" />
          <div className="absolute bottom-0 right-0 bg-black/80 text-white text-[10px] px-1 font-mono">
            {video.duration}
          </div>
        </Link>
        <div className="flex flex-col min-w-0">
           <Link to={`/watch/${video.id}`}>
            <h3 className="text-xs font-medium text-gray-200 line-clamp-2 leading-tight mb-1 group-hover:text-primary transition-colors">
              {video.title}
            </h3>
           </Link>
           <div className="text-[10px] text-gray-500">{video.views} views</div>
        </div>
      </div>
    )
  }

  // Standard Grid View
  return (
    <div className="flex flex-col group h-full">
      <Link to={`/watch/${video.id}`} className="relative block w-full aspect-video bg-gray-900 overflow-hidden rounded border border-gray-800 group-hover:border-primary/50 transition-colors">
        <img 
          src={video.thumbnail} 
          alt={video.title} 
          className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity" 
          loading="lazy"
        />
        
        {/* Quality Badge */}
        {video.quality && (
          <span className="absolute top-1 right-1 bg-primary text-white text-[10px] font-bold px-1.5 rounded-sm shadow-sm">
            {video.quality}
          </span>
        )}

        {/* Duration Badge */}
        <span className="absolute bottom-1 right-1 bg-black/80 text-white text-xs px-1.5 py-0.5 rounded-sm font-medium">
          {video.duration}
        </span>
        
        {/* Play Overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-black/20 transition-opacity">
           <div className="w-10 h-10 rounded-full bg-primary/90 flex items-center justify-center">
             <svg className="w-5 h-5 text-white fill-current ml-0.5" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
           </div>
        </div>
      </Link>

      <div className="mt-2 flex-grow flex flex-col justify-between">
        <div>
          <Link to={`/watch/${video.id}`}>
            <h3 className="text-sm font-medium text-gray-200 line-clamp-2 leading-snug group-hover:text-primary transition-colors mb-1">
              {video.title}
            </h3>
          </Link>
          <div className="flex items-center justify-between text-xs text-gray-500 mt-1">
             <div className="flex items-center gap-1">
               <Clock size={12} />
               <span>{video.date}</span>
             </div>
             <div className="flex items-center gap-1">
               <Eye size={12} />
               <span>{video.views}</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;