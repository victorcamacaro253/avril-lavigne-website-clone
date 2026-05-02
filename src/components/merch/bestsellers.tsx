// src/components/merch/BestSellers.tsx

import { NewArrivals } from './NewArrivals';
import { Product } from './ProductCard';

interface BestSellersProps {
  title: string;
  products: Product[];
  viewAllLink?: string;
}

// Re-exportamos el mismo componente con otro nombre
// Pero también podemos personalizar cosas si es necesario
export const BestSellers = ({ title, products, viewAllLink }: BestSellersProps) => {
  return (
    <NewArrivals 
      title={title}
      products={products}
      viewAllLink={viewAllLink}
    />
  );
};