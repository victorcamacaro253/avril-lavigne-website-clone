// src/components/sections/VideosSection.tsx

import { useState } from 'react';

interface Video {
  id: string;
  title: string;
  youtubeId: string;
  thumbnail: string;
  description?: string;
}

interface VideosSectionProps {
  titleImage: string;
  videos: Video[];
}

export const VideosSection = ({ titleImage, videos }: VideosSectionProps) => {
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null);
  const [visibleCount, setVisibleCount] = useState(9);
  const [hoveredVideoId, setHoveredVideoId] = useState<string | null>(null);

  const handlePlayVideo = (videoId: string) => {
    // Si es el mismo video que ya está reproduciendo, lo pausamos/ocultamos
    if (playingVideoId === videoId) {
      setPlayingVideoId(null);
    } else {
      setPlayingVideoId(videoId);
    }
  };

  const loadMore = () => {
    setVisibleCount(prev => Math.min(prev + 6, videos.length));
  };

  const visibleVideos = videos.slice(0, visibleCount);
  const hasMore = visibleCount < videos.length;
  // El primer video es el destacado (como en la página original)
  const featuredVideo = videos[0];
  const restVideos = visibleVideos.slice(1);

  return (
    <section id="videos" className="py-20 bg-neutral-900">
      <div className="container mx-auto px-4">
        {/* Título animado */}
        <div className="flex justify-center mb-12 animate-fadeIn">
          <img src={titleImage} alt="Videos" className="w-80 md:w-auto" />
        </div>
      <div className='bg-[#333333] p-10 rounded-lg'>

      
        {/* Video destacado (grande) */}
        {featuredVideo && (
          <div className="mb-12 max-w-4xl mx-auto">
            <VideoPlayer
              video={featuredVideo}
              isPlaying={playingVideoId === featuredVideo.id}
              onPlay={() => handlePlayVideo(featuredVideo.id)}
              size="large"
            />
          </div>
        )}

        {/* Grid de videos (como Flockler) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {restVideos.map((video) => (
            <VideoCard
              key={video.id}
              video={video}
              isPlaying={playingVideoId === video.id}
              isHovered={hoveredVideoId === video.id}
              onPlay={() => handlePlayVideo(video.id)}
              onMouseEnter={() => setHoveredVideoId(video.id)}
              onMouseLeave={() => setHoveredVideoId(null)}
            />
          ))}
        </div>

        {/* Botón Load More */}
        {hasMore && (
          <div className="text-center mt-12">
            <button
              onClick={loadMore}
              className="bg-[#9b1e4d] text-white font-bold py-3 px-8 rounded-full transition-colors"
            >
              LOAD MORE VIDEOS
            </button>
          </div>
        )}

        {/* Link al canal de YouTube */}
        <div className="text-center mt-8">
          <a
            href="https://www.youtube.com/@AvrilLavigne"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-cyan-400 font-bold transition-colors"
          >
            SHOW ME MORE AT AVRIL'S YOUTUBE CHANNEL →
          </a>
        </div>
        </div>
      </div>
    </section>
  );
};

// Componente VideoPlayer (para el video destacado)
interface VideoPlayerProps {
  video: Video;
  isPlaying: boolean;
  onPlay: () => void;
  size?: 'large' | 'small';
}

const VideoPlayer = ({ video, isPlaying, onPlay, size = 'large' }: VideoPlayerProps) => {
  if (isPlaying) {
    return (
      <div className="relative aspect-video rounded-xl overflow-hidden bg-black">
        <iframe
          className="w-full h-full"
          src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
          title={video.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <div 
      className="relative aspect-video rounded-xl overflow-hidden cursor-pointer group"
      onClick={onPlay}
    >
      <img
        src={video.thumbnail}
        alt={video.title}
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all flex items-center justify-center">
        <button className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:bg-white/30 transition-all">
          <svg className="w-10 h-10 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z" />
          </svg>
        </button>
      </div>
      {size === 'large' && (
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
          <h3 className="text-white font-bold text-lg">{video.title}</h3>
        </div>
      )}
    </div>
  );
};

// Componente VideoCard (para el grid)
interface VideoCardProps {
  video: Video;
  isPlaying: boolean;
  isHovered: boolean;
  onPlay: () => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}

const VideoCard = ({ video, isPlaying, isHovered, onPlay, onMouseEnter, onMouseLeave }: VideoCardProps) => {
  if (isPlaying) {
    return (
      <div className="rounded-xl overflow-hidden bg-black aspect-video">
        <iframe
          className="w-full h-full"
          src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
          title={video.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <div 
      className="group cursor-pointer rounded-xl overflow-hidden bg-neutral-800/50 hover:bg-neutral-800 transition-all duration-300"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onClick={onPlay}
    >
      <div className="relative aspect-video">
        <img
          src={video.thumbnail}
          alt={video.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {/* Overlay con botón de play al hover */}
        <div className={`absolute inset-0 bg-black/50 transition-all duration-300 flex items-center justify-center ${
          isHovered ? 'opacity-100' : 'opacity-0'
        }`}>
          <button className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
            <svg className="w-7 h-7 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          </button>
        </div>
      </div>
      <div className="p-3">
        <h3 className="text-white text-sm font-medium line-clamp-2">{video.title}</h3>
      </div>
    </div>
  );
};