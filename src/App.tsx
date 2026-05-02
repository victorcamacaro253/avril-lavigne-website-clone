// src/App.tsx

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { NavMenu } from './components/ui/NavMenu';
import { Hero } from './components/sections/Hero';
import { TourSection } from './components/sections/TourSection';
import { VideosSection } from './components/sections/VideosSection';
import { MusicSection } from './components/sections/MusicSection';
import { PhotosSection } from './components/sections/PhotosSection';
import { Footer } from './components/layout/Footer';
import { MerchPage } from './pages/MerchPage';
import { 
  navItems, 
  sectionTitles, 
  heroImages, 
  videos, 
  albums, 
  socialLinks, 
  footerInfo,
  instagramPosts
} from './data/mockData';


function App() {
  return (
    <BrowserRouter>
      <div className="bg-black text-white min-h-screen">
        <Routes>
          {/* Ruta principal - Home */}
          <Route
            path="/"
            element={
              <>
                <NavMenu items={navItems} />
                <Hero 
                  desktopImage={heroImages.desktop}
                  mobileImage={heroImages.mobile}
                />
                <TourSection titleImage={sectionTitles.tour} />
                <VideosSection 
                  titleImage={sectionTitles.videos}
                  videos={videos}
                />
                <MusicSection 
                  titleImage={sectionTitles.music}
                  albums={albums}
                />
                <PhotosSection 
                  titleImage={sectionTitles.photos}
                  posts={instagramPosts}
                />
                <Footer 
                  socialLinks={socialLinks}
                  copyright={footerInfo.copyright}
                  logo={footerInfo.logo}
                />
              </>
            }
          />

          {/* Ruta de Merch - Tienda */}
          <Route path="/merch" element={<MerchPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;