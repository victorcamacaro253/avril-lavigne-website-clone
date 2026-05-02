// src/pages/MerchPage.tsx

import { MerchHeader } from '../components/merch/MerchHeader';
import { MerchHero } from '../components/merch/MerchHero';
import { CategoryGrid } from '../components/merch/CategoryGrid';
import { MerchFooter } from '../components/merch/MerchFooter';
import { NewArrivals } from '../components/merch/NewArrivals';
import { BestSellers } from '../components/merch/bestsellers';
import { VideoBanner } from '../components/merch/VideoBanner';


// Mock data de productos
const newArrivals = [
  {
    id: '1',
    title: 'Pink + Black Cropped Zip Hoodie',
    price: 100,
    imageFront: '/assets/images/merch/products/Avril_Visuals_2025-Jan_049_1.webp',
    imageBack: '/assets/images/merch/products/Avril_Visuals_2025-Jan_049_1.webp',
    url: '/products/pink-black-cropped-zip-hoodie',
  },
  {
    id: '2',
    title: 'Coaster Set',
    price: 40,
    imageFront: '/assets/images/merch/products/PRODUCT-AVRL-25-ECOMM-MISC-3-COASTER-SET.webp',
    imageBack: '/assets/images/merch/products/2.png',
    url: '/products/pink-black-split-joggers',
  },
   {
    id: '3',
    title: 'Young & Dumb Tattoo Hoodie',
    price: 100,
    imageFront: '/assets/images/merch/products/C8EF2D06-BE5B-4A73-A137-676816E1F758_1269e22f-e2c7-4c8b-ba78-963193287c43.webp',
    imageBack: '/assets/images/merch/products/C8EF2D06-BE5B-4A73-A137-676816E1F758_1269e22f-e2c7-4c8b-ba78-963193287c43.webp',
    url: '/products/pink-black-cropped-zip-hoodie',
  },
   {
    id: '4',
    title: 'Icons Water Bottle',
    price: 40,
    imageFront: '/assets/images/merch/products/PRODUCT-AVRL-25-ECOMM-MISC-LOGO-METAL-BOTTLE.webp',
    imageBack: '/assets/images/merch/products/PRODUCT-AVRL-25-ECOMM-MISC-LOGO-METAL-BOTTLE.webp',
    url: '/products/pink-black-cropped-zip-hoodie',
  },
   {
    id: '5',
    title: 'Pink + Black Cropped Zip Hoodie',
    price: 100,
    imageFront: '/assets/images/merch/products/Avril_Visuals_2025-Jan_049_1.webp',
    imageBack: '/assets/images/merch/products/Avril_Visuals_2025-Jan_049_1.webp',
    url: '/products/pink-black-cropped-zip-hoodie',
  },
  // ... más productos
];

const bestSellersProducts = [
  {
    id: 'bs1',
    title: 'Photo Devil Horn Hoodie',
    price: 80,
    imageFront: '/assets/images/merch/products/Holiday_0008_PRODUCT_AVRL_24_ECOMM_EVERGREEN_DEVILHORNHOODIE_FRONT.webp',
    imageBack: '/assets/images/merch/products/Holiday_0007_PRODUCT_AVRL_24_ECOMM_EVERGREEN_DEVILHORNHOODIE.webp',
    url: '/products/photo-devil-horn-hoodie',
  },
  {
    id: 'bs2',
    title: 'GREATEST HITS TOUR FOOTBALL JERSEY',
    price: 95,
    imageFront: '/assets/images/merch/products/Football_Jersey_FRONT_2.webp',
    imageBack: '/assets/images/merch/products/FootballJerseyBACK.webp',
    url: '/products/greatest-hits-tour-football-jersey',
    isPreOrder: true,
  },
  {
    id: 'bs3',
    title: 'Greatest Hits Tour Zip Up',
    price: 80,
    imageFront: '/assets/images/merch/products/Greatest-Hits-Tour-Zip-Up-Front.webp',
    imageBack: '/assets/images/merch/products/Greatest-Hits-Tour-Zip-Up-Back.webp',
    url: '/products/greatest-hits-tour-zip-up',
  },
  {
    id: 'bs4',  
    title: 'Avril Stencil Hoodie',
    price: 60,
    imageFront: '/assets/images/merch/products/AVLTOURZINETEEFR.webp',
    imageBack: '/assets/images/merch/products/HOODIE_FRONT_DETAIL.png',
    url: '/products/avril-stencil-hoodie',
  },
  {
    id: 'bs5',
    title: 'Sk8er Boi Green Tee',
    price: 40,
    imageFront: '/assets/images/merch/products/SK8-BOI-TEE.webp',
    url: '/products/sk8er-boi-green-tee',
  },
 
];

const bestSellers = [
  {
    id: 'bs1',
    title: 'Photo Devil Horn Hoodie',
    price: 80,
    imageFront: '/assets/images/merch/products/Holiday_0008_PRODUCT_AVRL_24_ECOMM_EVERGREEN_DEVILHORNHOODIE_FRONT.png',
    imageBack: '/assets/images/merch/products/Holiday_0007_PRODUCT_AVRL_24_ECOMM_EVERGREEN_DEVILHORNHOODIE.png',
    url: '/products/photo-devil-horn-hoodie',
  },
  {
    id: 'bs2',
    title: 'GREATEST HITS TOUR FOOTBALL JERSEY',
    price: 95,
    imageFront: '/assets/images/merch/products/Football_Jersey_FRONT_2.png',
    imageBack: '/assets/images/merch/products/FootballJerseyBACK.png',
    url: '/products/greatest-hits-tour-football-jersey',
    isPreOrder: true,
  },
  // ... más productos
];

export const MerchPage = () => {
  return (
    <div className="min-h-screen bg-black text-white">
      <MerchHeader />
      <MerchHero />
      <NewArrivals 
        title="NEW ARRIVALS"
        products={newArrivals}
        viewAllLink="/collections/new-arrivals-2025"
      />

      <VideoBanner 
        videoUrl="https://cdn.shopify.com/videos/c/o/v/7b2aa2c586b644aa947578211c4ec07f.mp4"
        posterImage="/assets/images/merch/video-poster.jpg" // Opcional: imagen antes de cargar
      />
      
      <BestSellers
        title="BEST SELLERS"
        products={bestSellersProducts}
        viewAllLink="/collections/best-sellers"
      />
     
      <CategoryGrid />
      <MerchFooter />
    </div>
  );
};