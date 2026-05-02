// src/components/merch/CategoryGrid.tsx

import { useState } from "react";

interface Category {
  id: string;
  title: string;
  titleImage: string; 
  image: string;
  link: string;
  hoverColor?: string;
}

const categories: Category[] = [
  {
    id: 'music',
    title: 'SHOP MUSIC',
    titleImage: '/assets/images/merch/shop-music-removebg-preview.png', 
    image: '/assets/images/merch/AVRIL-0040-Greatest-Hits-RethemeMusic-Collection-copy.webp',
    link: '/collections/music',
    hoverColor: '#fa07ce',
  },
  {
    id: 'merch',
    title: 'SHOP MERCH',
    titleImage: '/assets/images/merch/shop-merch-removebg-preview.png',
    image: '/assets/images/merch/AVRIL-0040-Greatest-Hits-RethemeMerch-Collection-copy.webp',
    link: '/collections/apparel',
    hoverColor: '#fa07ce',
  },
  {
    id: 'catalog',
    title: 'SHOP CATALOG',
    titleImage: '/assets/images/merch/shop-catalog-removebg-preview.png',
    image: '/assets/images/merch/AVRIL-0040-Greatest-Hits-RethemeBest-Sellers-Collection-copy.webp',
    link: '/pages/catalog-2024',
    hoverColor: '#fa07ce',
  },
];

export const CategoryGrid = () => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.map((category) => (
            <a
              key={category.id}
              href={category.link}
              className="relative group rounded-2xl overflow-hidden"
              onMouseEnter={() => setHoveredId(category.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <img
                src={category.image}
                alt={category.title}
                className="w-full transition-transform duration-500 group-hover:scale-105"
              />
              <div
                className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ${
                  hoveredId === category.id
                    ? 'bg-[#fa07ce] shadow-[0_0_30px_#fa07ce]'
                    : 'bg-black/50'
                }`}
              >
                 <picture>
                  <source
          media="(min-width: 768px)"
          srcSet={category.titleImage}
        />
                  <img
                  src={category.titleImage}
                  alt={category.id.toUpperCase()}
                  className="w-2/3 md:w-3/4 max-w-[220px] h-auto object-contain transition-transform duration-300 group-hover:scale-105"
                />
                </picture>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};