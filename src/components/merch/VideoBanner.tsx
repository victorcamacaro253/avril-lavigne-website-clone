// src/components/merch/VideoBanner.tsx

interface VideoBannerProps {
  videoUrl: string;
  mobileVideoUrl?: string;
  posterImage?: string;
}

export const VideoBanner = ({ 
  videoUrl, 
  mobileVideoUrl, 
  posterImage 
}: VideoBannerProps) => {
  return (
    <section className="relative w-full p-20 overflow-hidden">
      {/* Contenedor del video */}
      <div className="relative w-full aspect-video md:aspect-auto md:h-[70vh]">
        <video
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay
          loop
          muted
          playsInline
          poster={posterImage}
        >
          {/* Video para desktop */}
          <source 
            media="(min-width: 768px)" 
            src={videoUrl} 
            type="video/mp4"
          />
          {/* Video para mobile */}
          {mobileVideoUrl && (
            <source 
              media="(max-width: 767px)" 
              src={mobileVideoUrl} 
              type="video/mp4"
            />
          )}
          Tu navegador no soporta videos HTML5.
        </video>
        
        {/* Overlay opcional para oscurecer el video si es necesario */}
        <div className="absolute inset-0 bg-black/30 pointer-events-none"></div>
      </div>
    </section>
  );
};