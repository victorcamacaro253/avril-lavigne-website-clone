// src/components/merch/MerchHeader.tsx

import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';

interface DropdownMenu {
  id: string;
  label: string;
  items: { label: string; url: string }[];
}

export const MerchHeader = () => {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Cerrar dropdown al hacer click fuera
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const dropdowns: DropdownMenu[] = [
    {
      id: 'shop_merch',
      label: 'Shop Merch',
      items: [
        { label: 'New Arrivals', url: '/collections/new-arrivals-2025' },
        { label: 'Best Sellers', url: '/collections/best-sellers' },
        { label: 'Apparel', url: '/collections/apparel' },
        { label: 'Accessories', url: '/collections/accessories' },
      ],
    },
    {
      id: 'shop_collections',
      label: 'Shop Collections',
      items: [
        { label: 'Love Sux', url: '/collections/love-sux' },
        { label: 'Let Go', url: '/collections/let-go' },
        { label: 'Under My Skin', url: '/collections/under-my-skin' },
        { label: 'Throwback Shop', url: '/collections/throwback-shop' },
        { label: 'Greatest Hits Tour', url: '/collections/greatest-hits-tour' },
        { label: 'Skate Decks', url: '/collections/skate-decks' },
      ],
    },
  ];

  const navLinks = [
    { label: 'Shop Catalog', url: '/pages/catalog-2024' },
    { label: 'Shop Music', url: '/collections/music' },
    { label: 'avrillavigne.com', url: 'https://avrillavigne.com', external: true },
  ];

  return (
    <div 
      className="header__wrapper header__wrapper--md z-10 mx-auto h-auto w-full relative overflow-visible mb-0 border-none"
      style={{ position: 'sticky', top: 0, background: 'black', zIndex: 999997 }}
    >
      <div className="header__container header__container--md grid grid-cols-12 gap-x-4 py-4 px-6 max-w-full mx-auto text-center">
        
        {/* Columna 1 - Navegación (col-span-4) */}
        <div className="col-span-4 flex justify-start items-center">
          <nav className="nav-wrapper" aria-label="Header main menu">
            <ul className="flex flex-wrap justify-center items-center gap-6" role="menubar">
              
              {/* Dropdown: Shop Merch */}
              <li className="relative" role="none">
                <button
                  onClick={() => setOpenDropdown(openDropdown === 'shop_merch' ? null : 'shop_merch')}
                  className="header__navigation-link flex relative text-white hover:text-cyan-400 transition-colors no-underline hover:underline hover:decoration-2 hover:underline-offset-[4px] items-center gap-1 group"
                  role="menuitem"
                  aria-expanded={openDropdown === 'shop_merch'}
                >
                  Shop Merch
                  <div className={`flex justify-center items-center h-4 w-4 transition-transform duration-200 ${openDropdown === 'shop_merch' ? 'rotate-180' : ''}`}>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" className="w-full h-full fill-current">
                      <path d="M432.6 209.3l-191.1 183.1C235.1 397.8 229.1 400 224 400s-11.97-2.219-16.59-6.688L15.41 209.3C5.814 200.2 5.502 184.1 14.69 175.4c9.125-9.625 24.38-9.938 33.91-.7187L224 342.8l175.4-168c9.5-9.219 24.78-8.906 33.91 .7187C442.5 184.1 442.2 200.2 432.6 209.3z"/>
                    </svg>
                  </div>
                </button>
                
                {openDropdown === 'shop_merch' && (
                  <ul className="absolute z-50 mt-2 flex flex-col gap-2 py-4 px-2 bg-neutral-900 border border-white/10 rounded-lg shadow-xl min-w-[200px]">
                    {dropdowns[0].items.map((item) => (
                      <li key={item.label} className="text-white hover:text-cyan-400 transition-colors px-4 py-1 no-underline hover:underline hover:decoration-2 hover:underline-offset-[4px]">
                        <a href={item.url} role="menuitem">{item.label}</a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>

              {/* Dropdown: Shop Collections */}
              <li className="relative" role="none">
                <button
                  onClick={() => setOpenDropdown(openDropdown === 'shop_collections' ? null : 'shop_collections')}
                  className="header__navigation-link flex relative text-white hover:text-cyan-400 transition-colors no-underline hover:underline hover:decoration-2 hover:underline-offset-[4px] items-center gap-1 group"
                  role="menuitem"
                  aria-expanded={openDropdown === 'shop_collections'}
                >
                  Shop Collections
                  <div className={`flex justify-center items-center h-4 w-4 transition-transform duration-200 ${openDropdown === 'shop_collections' ? 'rotate-180' : ''}`}>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" className="w-full h-full fill-current">
                      <path d="M432.6 209.3l-191.1 183.1C235.1 397.8 229.1 400 224 400s-11.97-2.219-16.59-6.688L15.41 209.3C5.814 200.2 5.502 184.1 14.69 175.4c9.125-9.625 24.38-9.938 33.91-.7187L224 342.8l175.4-168c9.5-9.219 24.78-8.906 33.91 .7187C442.5 184.1 442.2 200.2 432.6 209.3z"/>
                    </svg>
                  </div>
                </button>
                
                {openDropdown === 'shop_collections' && (
                  <ul className="absolute z-50 mt-2 flex flex-col gap-2 py-4 px-2 bg-neutral-900 border border-white/10 rounded-lg shadow-xl min-w-[200px]">
                    {dropdowns[1].items.map((item) => (
                      <li key={item.label} className="text-white hover:text-cyan-400 transition-colors px-4 py-1 no-underline hover:underline hover:decoration-2 hover:underline-offset-[4px]">
                        <a href={item.url} role="menuitem">{item.label}</a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>

              {/* Links simples */}
              {navLinks.map((link) => (
                <li key={link.label} role="none">
                  {link.external ? (
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="header__navigation-link text-white hover:text-cyan-400 transition-colors no-underline hover:underline hover:decoration-2 hover:underline-offset-[4px]"
                      role="menuitem"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <a
                      href={link.url}
                      className="header__navigation-link text-white hover:text-cyan-400 transition-colors no-underline hover:underline hover:decoration-2 hover:underline-offset-[4px]"
                      role="menuitem"
                    >
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Columna 2 - Logo (col-span-4) */}
        <div className="col-span-4 flex justify-center items-center">
          <a href="/merch" className="logo-cntr block" style={{ width: '300px' }}>
            <picture className="image__adaptive">
              <source
                media="(min-width: 760px)"
                srcSet="/assets/images/merch/ALGH-HEADER-2025.avif"
              />
              <img
                src="/assets/images/merch/ALGH-HEADER-2025.avif"
                alt="Avril Lavigne Official Store"
                className="w-full object-cover"
                style={{ maxHeight: '80px' }}
              />
            </picture>
          </a>
        </div>

        {/* Columna 3 - Acciones (col-span-4) */}
        <div className="col-span-4 flex justify-end items-center">
          <div className="flex flex-row gap-4">
            {/* Account Link */}
            <button className="header__action text-white hover:text-cyan-400 transition-colors no-underline hover:underline hover:decoration-2 hover:underline-offset-[4px]" tabIndex={-1}>
              <a href="/account?view=orders" className="flex items-center justify-center gap-2">
                <div className="icon-wrapper">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="-64 0 576 512" className="w-6 h-6 fill-current">
                    <path d="M272 304h-96C78.8 304 0 382.8 0 480c0 17.67 14.33 32 32 32h384c17.67 0 32-14.33 32-32C448 382.8 369.2 304 272 304zM48.99 464C56.89 400.9 110.8 352 176 352h96c65.16 0 119.1 48.95 127 112H48.99zM224 256c70.69 0 128-57.31 128-128c0-70.69-57.31-128-128-128S96 57.31 96 128C96 198.7 153.3 256 224 256zM224 48c44.11 0 80 35.89 80 80c0 44.11-35.89 80-80 80S144 172.1 144 128C144 83.89 179.9 48 224 48z"/>
                  </svg>
                  <span className="sr-only">Account</span>
                </div>
              </a>
            </button>

            {/* Cart */}
            <div className="header__action cart-toggle cursor-pointer text-center relative">
              <a href="/cart" className="flex items-center justify-center gap-2">
                <div className="cart-toggle__innerwrapper--icon">
                  <img
                    src="/assets/images/merch/cart-icon.avif"
                    alt="cart icon"
                    className="w-6 h-6 object-contain"
                  />
                </div>
                <span className="sr-only">Cart</span>
                <div className="cart-count absolute -top-2 -right-3 bg-cyan-500 text-black text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  0
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};