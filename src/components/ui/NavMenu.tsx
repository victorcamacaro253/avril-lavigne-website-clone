import { useState } from 'react';

interface NavMenuProps {
  items: Array<{
    id: string;
    label: string;
    href: string;
    imgDefault: string;
    imgHover: string;
  }>;
}

// Versión flotante pero sin fondo pesado
export const NavMenu = ({ items }: NavMenuProps) => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string, isExternal?: boolean) => {
    if (isExternal) return;
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className=" top-1 left-0 right-0 z-50">
      <div className="container mx-auto px-4">
        {/* Menu centrado - SIN fondo, solo los items */}
        <div className="flex justify-center items-center gap-6 md:gap-8 lg:gap-10">
          {items.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={(e) => handleClick(e, item.href, item.isExternal)}
              target={item.isExternal ? '_blank' : undefined}
              rel={item.isExternal ? 'noopener noreferrer' : undefined}
              className="transition-all duration-300 hover:scale-110"
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <img
                src={hoveredId === item.id ? item.imgHover : item.imgDefault}
                alt={item.label}
                className="w-auto h-8 md:h-10 lg:h-12 object-contain"
              />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};