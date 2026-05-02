// src/components/merch/ProductCard.tsx (actualizado)

import { useState } from "react";

interface ProductCardProps {
  product: Product;
  variant?: 'grid' | 'carousel';
}

export const ProductCard = ({ product, variant = 'grid' }: ProductCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <div
      className="group cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <a href={product.url} className="block">
        {/* Imagen del producto - con efecto hover como el original */}
        <div className="relative aspect-square overflow-hidden rounded-none mb-4">
          {!imageLoaded && (
            <div className="absolute inset-0 bg-neutral-700 animate-pulse" />
          )}
          
          {/* Imagen frontal */}
          <img
            src={product.imageFront}
            alt={product.title}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
              isHovered && product.imageBack ? 'opacity-0' : 'opacity-100'
            } ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
            onLoad={() => setImageLoaded(true)}
            loading="lazy"
          />
          
          {/* Imagen trasera (hover) - como el original */}
          {product.imageBack && (
            <img
              src={product.imageBack}
              alt={`${product.title} - Back`}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
                isHovered ? 'opacity-100' : 'opacity-0'
              }`}
              loading="lazy"
            />
          )}

          {/* Overlay al hover - como el original
          <div className={`absolute inset-0 bg-black/50 transition-opacity duration-300 flex items-center justify-center ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}>
            <span className="bg-white text-black px-6 py-2 rounded-full font-bold text-sm">
              QUICK VIEW
            </span>
          </div>
          */}
          

          {/* Pre-order tag */}
          {product.isPreOrder && (
            <span className="absolute top-2 left-2 bg-cyan-500 text-black text-xs font-bold px-2 py-1 rounded">
              PRE-ORDER
            </span>
          )}
        </div>

        {/* Título del producto - centrado como el original */}
        <h3 className="font-normal text-white text-center text-sm md:text-base mb-1">
          {product.title}
        </h3>
        
        {/* Precio - como el original */}
        <p className="text-white text-center text-sm">
          ${product.price}.00
        </p>
      </a>
    </div>
  );
};