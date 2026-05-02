// src/components/merch/MerchHero.tsx

export const MerchHero = () => {
  return (
    <section className="relative w-full">
      {/* Desktop image */}
      <picture>
        <source
          media="(min-width: 768px)"
          srcSet="/assets/images/merch/AVRIL-0040-Greatest-Hits-RethemeDesktop-alt-copy-2_a2b479d9-8c71-4368-927d-0bdfed0b8226.webp"
        />
        <img
          src="/assets/images/merch/AVRIL-0040-Greatest-Hits-RethemeDesktop-alt-copy-2_a2b479d9-8c71-4368-927d-0bdfed0b8226.webp"
          alt="Avril Lavigne Greatest Hits"
          className="w-full"
        />
      </picture>
    </section>
  );
};