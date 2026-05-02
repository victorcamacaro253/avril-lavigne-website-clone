// src/components/sections/MusicSection.tsx

import { Album } from '../../types';

interface MusicSectionProps {
  titleImage: string;
  albums: Album[];
}

export const MusicSection = ({ titleImage, albums }: MusicSectionProps) => {
  // Los primeros 4 álbumes van en filas de 2
  const firstRowAlbums = albums.slice(0, 2);   // Greatest Hits + Let Go 20
  const secondRowAlbums = albums.slice(2, 4);  // Love Sux Deluxe + Love Sux
  const remainingAlbums = albums.slice(4);      // Resto en grid de 3

  return (
    <section id="music" className="py-20 bg-neutral-900">
      <div className="container mx-auto px-4">
        
        {/* Título animado */}
        <div className="flex justify-center mb-12 animate-fadeIn">
          <img src={titleImage} alt="Music" className="w-80 md:w-auto" />
        </div>

        {/* Primera fila - 2 columnas (Greatest Hits y Let Go 20) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12 ">
          {firstRowAlbums.map((album) => (
            <div 
              key={album.id}
              className="rounded-xl overflow-hidden transition-all duration-300 hover:transform hover:scale-[1.02]"
              style={{ 
                backgroundColor: album.bgColor || '#1a1a2e',
                boxShadow: `0 10px 30px -10px ${album.bgColor}80`
              }}
            >
              {/* Imagen clickeable que lleva a la tienda */}
               <div className="p-6">
              <a 
                href={album.storeUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="block mb-4 transition-transform hover:scale-105 duration-300"
              >
                <img
                  src={album.coverImage}
                  alt={album.title}
                  className="w-full rounded-lg shadow-xl"
                  loading="lazy"
                />
              </a>
              
              {/* Iframe de Spotify */}
              <iframe
                src={album.spotifyEmbedUrl}
                width="100%"
                height="352"
                frameBorder="0"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
                className="rounded-xl"
                title={`Listen to ${album.title} on Spotify`}
              />
            </div>
            </div>
          ))}
        </div>

        {/* Segunda fila - 2 columnas (Love Sux Deluxe y Love Sux) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {secondRowAlbums.map((album) => (
            <div 
              key={album.id}
             className="rounded-xl overflow-hidden transition-all duration-300 hover:transform hover:scale-[1.02]"
              style={{ 
                backgroundColor: album.bgColor || '#1a1a2e',
                boxShadow: `0 10px 30px -10px ${album.bgColor}80`
              }}
            >
              <div className="p-6">

             
              <a 
                href={album.storeUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="block mb-4 transition-transform hover:scale-105 duration-300"
              >
                <img
                  src={album.coverImage}
                  alt={album.title}
                  className="w-full rounded-lg shadow-xl"
                  loading="lazy"
                />
              </a>
              
              <iframe
                src={album.spotifyEmbedUrl}
                width="100%"
                height="352"
                frameBorder="0"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
                className="rounded-xl"
                title={`Listen to ${album.title} on Spotify`}
              />
              </div>
            </div>
          ))}
        </div>

        {/* Grid de 3 columnas para el resto de álbumes */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {remainingAlbums.map((album) => (
            <div 
              key={album.id}
               className="rounded-xl overflow-hidden transition-all duration-300 hover:transform hover:scale-[1.02]"
              style={{ 
                backgroundColor: album.bgColor || '#1a1a2e',
                boxShadow: `0 5px 20px -5px ${album.bgColor}80`
              }}
            >
               <div className="p-4">
              <a 
                href={album.storeUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="block mb-3 transition-transform hover:scale-105 duration-300"
              >
                <img
                  src={album.coverImage}
                  alt={album.title}
                  className="w-full rounded-lg shadow-xl"
                  loading="lazy"
                />
              </a>
              
              {/* Para grid de 3, el iframe es más pequeño (height="152" como en el original cuando es compacto) */}
              <iframe
                src={album.spotifyEmbedUrl}
                width="100%"
                height="352"
                frameBorder="0"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
                className="rounded-xl"
                title={`Listen to ${album.title} on Spotify`}
              />
            </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};