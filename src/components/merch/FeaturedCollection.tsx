// src/components/merch/FeaturedCollection.tsx

import { ProductCard } from './ProductCard';

interface Product {
  id: string;
  title: string;
  price: number;
  imageFront: string;
  imageBack?: string;
  url: string;
  isPreOrder?: boolean;
}

interface FeaturedCollectionProps {
  title: string;
  products: Product[];
  viewAllLink?: string;
}

export const FeaturedCollection = ({ title, products, viewAllLink }: FeaturedCollectionProps) => {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        {/* Título */}
        <h2 className="text-4xl md:text-5xl font-bold text-center text-white mb-12">
          {title}
        </h2>

        {/* Grid de productos */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Ver todos */}
        {viewAllLink && (
          <div className="text-center mt-12">
            <a
              href={viewAllLink}
              className="inline-block border-2 border-white text-white px-8 py-3 rounded-full hover:bg-white hover:text-black transition-all"
            >
              VIEW ALL →
            </a>
          </div>
        )}
      </div>
    </section>
  );
};