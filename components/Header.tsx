
import React from 'react';
import { RingIcon } from './icons/RingIcon';

const Header: React.FC = () => {
  const navLinks = [
    { href: '#historia', label: 'Nossa História' },
    { href: '#evento', label: 'O Grande Dia' },
    { href: '#mensagens', label: 'Mensagens' },
    { href: '#presentes', label: 'Presentes' },
  ];

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>, href: string) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({
      behavior: 'smooth'
    });
  };
  
  return (
    <header className="bg-ivory/80 backdrop-blur-md sticky top-0 z-50 shadow-sm">
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#hero" onClick={(e) => handleScroll(e, '#hero')} className="flex items-center space-x-2 text-2xl font-serif text-charcoal hover:text-gold transition-colors">
          <span>M</span>
          <RingIcon className="w-6 h-6 text-gold" />
          <span>L</span>
        </a>
        <ul className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a 
                href={link.href} 
                onClick={(e) => handleScroll(e, link.href)} 
                className="text-charcoal hover:text-gold transition-colors duration-300 font-medium tracking-wide"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default Header;
