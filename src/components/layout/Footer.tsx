// src/components/layout/Footer.tsx

import { useState } from 'react';
import { SocialLink } from '../../types';

interface FooterProps {
  socialLinks: SocialLink[];
  copyright: string;
  logo?: string;
}

export const Footer = ({ socialLinks, copyright, logo }: FooterProps) => {
  const [hoveredSocial, setHoveredSocial] = useState<string | null>(null);
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full py-12">
      <div className="container mx-auto px-4">
        
        {/* Logo - igual que el original */}
        {logo && (
          <div className="flex justify-center mb-6">
            <img 
              src={logo} 
              alt="Avril Lavigne" 
              className="w-auto h-30 md:h-30 object-contain"
            />
          </div>
        )}

        {/* Copyright - igual que el original */}
        <div className="text-center mb-8">
          <p className="text-white text-sm">
            {copyright.replace('2026', currentYear.toString())}
          </p>
        </div>

        {/* Redes Sociales - igual que el original */}
        <div className="flex flex-wrap justify-center items-center gap-4 md:gap-6">
          {socialLinks.map((social) => (
            <a
              key={social.id}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-all duration-300 hover:scale-110"
              onMouseEnter={() => setHoveredSocial(social.id)}
              onMouseLeave={() => setHoveredSocial(null)}
              aria-label={social.name}
            >
              <img
               // src={hoveredSocial === social.id ? social.iconHover : social.iconDefault} por si hay hover, pero lo dejo fijo para evitar problemas de carga
               src={social.iconDefault}
                alt={social.name}
                className="w-10 h-10 md:w-20 md:h-20 object-contain"
              />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};