
import React from 'react';
import { RingIcon } from './icons/RingIcon';

const OurStory: React.FC = () => {
  return (
    <section id="historia" className="py-20 bg-champagne/50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="font-serif text-4xl md:text-5xl text-charcoal">Nossa História</h2>
          <div className="flex justify-center mt-4">
            <RingIcon className="w-10 h-10 text-gold" />
          </div>
        </div>
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <img 
              src="https://picsum.photos/800/600" 
              alt="Momentos do casal" 
              className="rounded-lg shadow-xl w-full h-auto object-cover"
            />
          </div>
          <div className="md:w-1/2 text-lg text-charcoal/80 leading-relaxed">
            <p className="mb-4">
              Nossa jornada começou de forma inesperada, um encontro que o destino preparou e que mudaria nossas vidas para sempre. Entre conversas, sorrisos e sonhos compartilhados, descobrimos um no outro o amor, o companheirismo e o porto seguro que sempre buscamos.
            </p>
            <p className="mb-4">
              Cada momento juntos, desde as pequenas alegrias do dia a dia até as grandes conquistas, fortaleceu nosso laço e nos mostrou que fomos feitos um para o outro.
            </p>
            <p>
              Agora, estamos prontos para dar o próximo passo e celebrar o início de um novo capítulo, selando nossa união com a bênção de Deus e a presença das pessoas que mais amamos.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurStory;
