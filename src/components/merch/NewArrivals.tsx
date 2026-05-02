// src/components/merch/NewArrivals.tsx

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import { ProductCard } from './ProductCard';

// Importar estilos de Swiper
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

interface Product {
  id: string;
  title: string;
  price: number;
  imageFront: string;
  imageBack?: string;
  url: string;
  isPreOrder?: boolean;
}

interface NewArrivalsProps {
  title: string;
  products: Product[];
  viewAllLink?: string;
}

export const NewArrivals = ({ title, products, viewAllLink }: NewArrivalsProps) => {
   const getTitleImage = (titleText: string): string => {
    switch (titleText) {
      case 'NEW ARRIVALS':
        return '/assets/images/merch/new-arrivals-title.png';
      case 'BEST SELLERS':
        return '/assets/images/merch/bestsellers-removebg-preview.png';
      default:
        return '/assets/images/merch/default-title.png';
    }
  };
  return (
    <div className="w-full py-8 bg-[#00b9ff] rounded-xl">
      <div className="container mx-auto px-4 bg-[#00b9f]">
        {/* Título de la sección - exactamente como el original */}
              <div className="flex flex-col items-center text-center mb-10">
                 <picture>
                  <source
          media="(min-width: 768px)"
          srcSet={getTitleImage(title)}
        />
                  <img
                      src={getTitleImage(title)}
                      alt="NEW ARRIVALS"
                      className="w-auto h-auto max-w-full"
                      style={{
                          maxWidth: '400px',
                          width: '100%',
                          height: 'auto'
                      }}
                  />
                    </picture>
              </div>

        {/* Swiper Carousel - como el original */}
        <div className="relative">
          <Swiper
            modules={[Navigation, Pagination]}
            spaceBetween={32}
            slidesPerView={1}
            navigation={{
              prevEl: '.swiper-button-prev-custom',
              nextEl: '.swiper-button-next-custom',
            }}
            pagination={{
              clickable: true,
              el: '.swiper-pagination-custom',
            }}
            breakpoints={{
              640: {
                slidesPerView: 2,
              },
              768: {
                slidesPerView: 3,
              },
              1024: {
                slidesPerView: 4,
              },
            }}
            className="new-arrivals-swiper"
          >
            {products.map((product) => (
              <SwiperSlide key={product.id}>
                <ProductCard product={product} variant="carousel" />
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Botón anterior - como el original */}
          <div className="swiper-button-prev-custom absolute left-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-xl flex items-center justify-center cursor-pointer bg-white/10 hover:bg-white/20 text-white transition-all duration-300">
            <svg className="w-5 h-5 rotate-90" fill="currentColor" viewBox="0 0 448 512">
              <path d="M432.6 209.3l-191.1 183.1C235.1 397.8 229.1 400 224 400s-11.97-2.219-16.59-6.688L15.41 209.3C5.814 200.2 5.502 184.1 14.69 175.4c9.125-9.625 24.38-9.938 33.91-.7187L224 342.8l175.4-168c9.5-9.219 24.78-8.906 33.91 .7187C442.5 184.1 442.2 200.2 432.6 209.3z"/>
            </svg>
          </div>

          {/* Botón siguiente - como el original */}
          <div className="swiper-button-next-custom absolute right-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-xl flex items-center justify-center cursor-pointer bg-white/10 hover:bg-white/20 text-white transition-all duration-300">
            <svg className="w-5 h-5 -rotate-90" fill="currentColor" viewBox="0 0 448 512">
              <path d="M432.6 209.3l-191.1 183.1C235.1 397.8 229.1 400 224 400s-11.97-2.219-16.59-6.688L15.41 209.3C5.814 200.2 5.502 184.1 14.69 175.4c9.125-9.625 24.38-9.938 33.91-.7187L224 342.8l175.4-168c9.5-9.219 24.78-8.906 33.91 .7187C442.5 184.1 442.2 200.2 432.6 209.3z"/>
            </svg>
          </div>

          {/* Paginación (bullets) - como el original */}
          <div className="swiper-pagination-custom flex justify-center gap-2 mt-8"></div>
        </div>

        {/* Botón "View All" - como el original */}
        {viewAllLink && (
          <div className="text-center mt-10">
            <a
              href={viewAllLink}
              className="inline-block border-2 border-white text-white px-6 py-2 rounded-full text-sm hover:bg-white hover:text-black transition-all duration-300"
            >
              VIEW ALL →
            </a>
          </div>
        )}
      </div>

      {/* Estilos para Swiper */}
      <style>{`
        .new-arrivals-swiper {
          overflow: visible !important;
        }
        .swiper-pagination-custom {
          position: relative !important;
          bottom: 0 !important;
          margin-top: 2rem;
        }
        .swiper-pagination-custom .swiper-pagination-bullet {
          width: 8px;
          height: 8px;
          background-color: rgba(255, 255, 255, 0.4);
          opacity: 1;
          transition: all 0.3s ease;
        }
        .swiper-pagination-custom .swiper-pagination-bullet-active {
          width: 24px;
          background-color: #fa07ce;
          border-radius: 4px;
        }
        .swiper-button-prev-custom,
        .swiper-button-next-custom {
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        .relative:hover .swiper-button-prev-custom,
        .relative:hover .swiper-button-next-custom {
          opacity: 1;
        }
        .swiper-button-prev-custom.swiper-button-disabled,
        .swiper-button-next-custom.swiper-button-disabled {
          opacity: 0;
          cursor: not-allowed;
        }
      `}</style>
    </div>
  );
};