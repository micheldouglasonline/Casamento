
import React from 'react';
import { RingIcon } from './icons/RingIcon';

const Footer: React.FC = () => {
  return (
    <footer className="bg-charcoal text-ivory py-12">
      <div className="container mx-auto px-6 text-center">
        <p className="font-serif text-2xl md:text-3xl mb-4">Com carinho,</p>
        <div className="flex items-center justify-center space-x-4 text-3xl md:text-4xl font-serif text-gold mb-6">
          <span>Michel</span>
          <RingIcon className="w-8 h-8 text-gold" />
          <span>Leila</span>
        </div>
        <p className="text-taupe text-sm">© 2024. Criado com amor para celebrar o nosso amor.</p>
      </div>
    </footer>
  );
};

export default Footer;
