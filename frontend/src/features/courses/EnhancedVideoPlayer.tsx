import { useRef, useEffect, useState } from 'react'
import { Loader2, ExternalLink } from 'lucide-react'

interface EnhancedVideoPlayerProps {
  url: string;
  onProgressUpdate: (playedSeconds: number) => void;
  // onEnded removed for iframe simplicity
}

export function EnhancedVideoPlayer({ url, onProgressUpdate }: EnhancedVideoPlayerProps) {
  const [loading, setLoading] = useState(true);
  const secondsWatchedRef = useRef<number>(0);

  // Helper to get YouTube ID and format as embed URL
  const getEmbedUrl = (url: string) => {
    if (!url) return '';
    let videoId = '';
    if (url.includes('v=')) {
      videoId = url.split('v=')[1].split('&')[0];
    } else if (url.includes('youtu.be/')) {
      videoId = url.split('youtu.be/')[1].split('?')[0];
    } else if (url.includes('embed/')) {
      return url;
    }
    return videoId ? `https://www.youtube.com/embed/${videoId}?autoplay=1&enablejsapi=1` : url;
  };

  const embedUrl = getEmbedUrl(url);

  useEffect(() => {
    console.log('[EnhancedVideoPlayer] Initializing with:', url, 'Embed:', embedUrl);
    
    // Progress tracking interval (Simulation for the demo since iframe events are restricted)
    const interval = setInterval(() => {
        secondsWatchedRef.current += 5;
        onProgressUpdate(secondsWatchedRef.current);
    }, 10000);

    return () => clearInterval(interval);
  }, [url, embedUrl]);

  return (
    <div className="w-full h-0 relative pb-[56.25%] bg-black overflow-hidden rounded-xl shadow-2xl border border-white/5" style={{ minHeight: '300px' }}>
      <div className="absolute top-0 left-0 w-full h-full">
        {loading && (
          <div className="absolute inset-0 z-10 bg-slate-900 flex flex-col items-center justify-center text-white space-y-4">
            <Loader2 className="h-8 w-8 text-tableau-blue animate-spin" />
            <p className="text-sm font-medium">Initializing Stream...</p>
          </div>
        )}
        
        {url ? (
          <iframe
            src={embedUrl}
            className="w-full h-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            onLoad={() => setLoading(false)}
            title="Course Video"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-white/40">
            No video URL provided
          </div>
        )}
      </div>
      
      {/* Fallback / External Link for Demo Safety */}
      <div className="absolute bottom-4 right-4 flex gap-2 z-20">
         <a 
           href={url} 
           target="_blank" 
           rel="noopener noreferrer"
           className="bg-tableau-blue text-white text-xs px-4 py-2 rounded-lg font-bold flex items-center gap-2 shadow-lg hover:scale-105 transition-all"
         >
           <ExternalLink className="h-4 w-4" /> WATCH ON YOUTUBE
         </a>
      </div>
    </div>
  );
}
