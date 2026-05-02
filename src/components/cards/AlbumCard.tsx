// src/components/cards/AlbumCardEnhanced.tsx

import { useState, useRef, useEffect } from 'react';

interface Album {
  id: string;
  title: string;
  year: string;
  coverImage: string;
  spotifyEmbedUrl: string;
  storeUrl: string;
  description: string;
  tracklist?: string[];
  label?: string;
}

interface AlbumCardEnhancedProps {
  album: Album;
  variant?: 'default' | 'compact' | 'horizontal';
  showSpotify?: boolean;
  showTracklist?: boolean;
}

export const AlbumCardEnhanced = ({ 
  album, 
  variant = 'default', 
  showSpotify = true,
  showTracklist = false 
}: AlbumCardEnhancedProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const isHorizontal = variant === 'horizontal';
  const isCompact = variant === 'compact';

  // Cerrar detalles al hacer click fuera
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (cardRef.current && !cardRef.current.contains(event.target as Node)) {
        setShowDetails(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Variante horizontal (para discografía destacada)
  if (isHorizontal) {
    return (
      <div className="flex flex-col md:flex-row bg-neutral-800/50 rounded-xl overflow-hidden hover:bg-neutral-800 transition-all duration-300 group">
        <a
          href={album.storeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="md:w-48 flex-shrink-0 overflow-hidden"
        >
          <img
            src={album.coverImage}
            alt={album.title}
            className="w-full h-48 md:h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </a>
        <div className="flex-1 p-6">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="font-bold text-xl text-white mb-1">{album.title}</h3>
              <p className="text-cyan-400 text-sm mb-2">{album.year}</p>
            </div>
            <a
              href={album.storeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-cyan-500 hover:bg-cyan-600 text-black font-bold py-2 px-4 rounded-lg transition-colors text-sm"
            >
              BUY →
            </a>
          </div>
          <p className="text-gray-300 text-sm mb-4 line-clamp-2">{album.description}</p>
          {showSpotify && (
            <iframe
              src={`${album.spotifyEmbedUrl}?utm_source=generator`}
              width="100%"
              height="152"
              frameBorder="0"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              className="rounded-lg"
              title={`Listen to ${album.title} on Spotify`}
            />
          )}
        </div>
      </div>
    );
  }

  // Variante compact (para grid de 3 columnas)
  if (isCompact) {
    return (
      <div
        ref={cardRef}
        className="group bg-neutral-800/50 rounded-xl overflow-hidden hover:bg-neutral-800 transition-all duration-300 hover:transform hover:scale-[1.02]"
      >
        <a
          href={album.storeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="block relative overflow-hidden"
        >
          {!imageLoaded && (
            <div className="absolute inset-0 bg-neutral-700 animate-pulse" />
          )}
          <img
            src={album.coverImage}
            alt={album.title}
            className={`w-full aspect-square object-cover transition-transform duration-500 group-hover:scale-105 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            onLoad={() => setImageLoaded(true)}
            loading="lazy"
          />
          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <span className="bg-white text-black px-3 py-1.5 rounded-full text-xs font-bold">
              BUY
            </span>
          </div>
        </a>
        <div className="p-3 text-center">
          <h3 className="font-bold text-sm text-white mb-0.5 line-clamp-1">{album.title}</h3>
          <p className="text-cyan-400 text-xs">{album.year}</p>
          {showSpotify && (
            <div className="mt-2">
              <iframe
                src={`${album.spotifyEmbedUrl}?utm_source=generator`}
                width="100%"
                height="80"
                frameBorder="0"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
                className="rounded-lg"
                title={`Listen to ${album.title} on Spotify`}
              />
            </div>
          )}
        </div>
      </div>
    );
  }

  // Variante default (grande, para álbumes destacados)
  return (
    <div
      ref={cardRef}
      className="group bg-neutral-800/50 rounded-xl overflow-hidden hover:bg-neutral-800 transition-all duration-300 hover:transform hover:scale-[1.02]"
    >
      <a
        href={album.storeUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="block relative overflow-hidden"
      >
        {!imageLoaded && (
          <div className="absolute inset-0 bg-neutral-700 animate-pulse" />
        )}
        <img
          src={album.coverImage}
          alt={album.title}
          className={`w-full aspect-square object-cover transition-transform duration-500 group-hover:scale-105 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          onLoad={() => setImageLoaded(true)}
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
          <button
            onClick={(e) => {
              e.preventDefault();
              setShowDetails(!showDetails);
            }}
            className="bg-white/20 backdrop-blur-sm text-white text-sm py-2 px-3 rounded-lg mb-2 hover:bg-white/30 transition-colors"
          >
            {showDetails ? 'Hide Details' : 'Quick View'}
          </button>
          <a
            href={album.storeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-cyan-500 hover:bg-cyan-600 text-black font-bold py-2 px-3 rounded-lg transition-colors text-center text-sm"
          >
            BUY NOW →
          </a>
        </div>
      </a>

      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="font-bold text-lg text-white">{album.title}</h3>
            <p className="text-cyan-400 text-sm">{album.year}</p>
          </div>
          {album.label && (
            <span className="text-gray-500 text-xs">{album.label}</span>
          )}
        </div>

        <p className="text-gray-300 text-sm mb-4">{album.description}</p>

        {/* Tracklist (opcional) */}
        {showTracklist && album.tracklist && (
          <div className="mb-4">
            <button
              onClick={() => setShowDetails(!showDetails)}
              className="text-cyan-400 text-sm hover:text-cyan-300 transition-colors"
            >
              {showDetails ? 'Hide tracklist ▲' : 'Show tracklist ▼'}
            </button>
            {showDetails && (
              <ul className="mt-2 space-y-1 text-sm text-gray-400">
                {album.tracklist.map((track, index) => (
                  <li key={index} className="flex gap-2">
                    <span className="text-cyan-400">{index + 1}.</span>
                    <span>{track}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {/* Spotify embed */}
        {showSpotify && (
          <iframe
            src={`${album.spotifyEmbedUrl}?utm_source=generator`}
            width="100%"
            height="152"
            frameBorder="0"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            className="rounded-lg"
            title={`Listen to ${album.title} on Spotify`}
          />
        )}
      </div>
    </div>
  );
};