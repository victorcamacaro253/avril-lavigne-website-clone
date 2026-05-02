import { useEffect, useRef } from 'react';

interface TourSectionProps {
  titleImage: string;
  bandsintownArtistId?: string;
}

export const TourSection = ({ titleImage, bandsintownArtistId = '93' }: TourSectionProps) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Cargar script de Bandsintown
    const script = document.createElement('script');
    script.src = 'https://widgetv3.bandsintown.com/main.min.js';
    script.charset = 'utf-8';
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <section id="tour" className="py-20 br-20 p-20 ">
      <div className="container mx-auto px-4 ">
        {/* Título animado */}
        <div className="flex justify-center mb-12 animate-fadeIn">
          <img src={titleImage} alt="Tour" className="w-80  md:w-auto" />
        </div>

        {/* Widget de Bandsintown */}
        <div ref={containerRef} className="bit-widget-container ">
          <div 
            className="bit-widget"
            data-artist-id={bandsintownArtistId}
            data-affil-code="js_avrillavigne.com"
          />
        </div>

        {/* Botón request show */}
        <div className="text-center mt-4 p-20 rounded-xl bg-[#01374C]  ">
          <a
            href={`https://www.bandsintown.com/artist-subscribe/${bandsintownArtistId}-avril-lavigne`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-cyan-500 hover:bg-cyan-600 text-black font-bold py-3 px-6 rounded-lg transition-colors"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.783 0H24v12h-5.217V0zm-6.261 5h5.217v7h-5.217V5zM6.26 5h5.217v7H6.261V5zM24 24H0V0h5.217v19h13.566v-1H6.26v-5H24v11z" />
            </svg>
            REQUEST A SHOW
          </a>
        </div>
      </div>
    </section>
  );
};