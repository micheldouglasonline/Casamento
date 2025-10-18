
import React from 'react';
import { GiftIcon } from './icons/GiftIcon';

const GiftRegistry: React.FC = () => {
  return (
    <section id="presentes" className="py-20 bg-ivory">
      <div className="container mx-auto px-6 text-center">
        <h2 className="font-serif text-4xl md:text-5xl text-charcoal mb-4">Lista de Presentes</h2>
        <p className="mt-4 text-lg text-charcoal/80 max-w-3xl mx-auto mb-12">
          Sua presença é o nosso maior presente! Mas, se desejar nos presentear, ficaremos muito felizes. Aqui estão algumas sugestões.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div className="bg-white p-8 rounded-lg shadow-lg text-center flex flex-col items-center">
            <GiftIcon className="w-12 h-12 text-gold mb-4" />
            <h3 className="font-serif text-2xl text-charcoal mb-3">Lista de Casamento</h3>
            <p className="text-charcoal/70 mb-6 flex-grow">
              Preparamos uma lista de casamento com itens para o nosso novo lar.
            </p>
            <a 
              href="#" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="inline-block bg-taupe text-white px-8 py-3 rounded-full hover:bg-charcoal transition-colors duration-300"
            >
              Acessar Lista
            </a>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-lg text-center flex flex-col items-center">
             <div className="w-12 h-12 text-gold mb-4 flex items-center justify-center font-bold text-2xl border-2 border-gold rounded-full">
              PIX
             </div>
            <h3 className="font-serif text-2xl text-charcoal mb-3">Presente em Dinheiro</h3>
            <p className="text-charcoal/70 mb-6 flex-grow">
              Caso prefira nos presentear com um valor em dinheiro para nossa lua de mel.
            </p>
            <div className="bg-ivory p-3 rounded-md">
              <p className="text-charcoal font-semibold">Chave PIX (Celular):</p>
              <p className="text-gold tracking-wider">(11) 98765-4321</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GiftRegistry;
