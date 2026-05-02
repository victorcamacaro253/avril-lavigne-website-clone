// src/components/sections/Hero.tsx

interface HeroProps {
  desktopImage: string;
  mobileImage: string;
}

export const Hero = ({ desktopImage, mobileImage }: HeroProps) => {
  return (
    <section className="relative w-full">
      {/* Contenedor de las imágenes */}
      <div className="container mx-auto  py-8 md:py-12">
        {/* Imagen para desktop/tablet */}
        <img
          src={desktopImage}
          alt="Avril Lavigne 2025"
          className="hidden md:block w-full mx-auto"
        />
        
        {/* Imagen para móvil */}
        <img
          src={mobileImage}
          alt="Avril Lavigne 2025"
          className="block md:hidden w-full mx-auto"
        />
      </div>
    </section>
  );
};