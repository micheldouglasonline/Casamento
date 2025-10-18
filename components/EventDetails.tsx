
import React from 'react';

const EventDetails: React.FC = () => {
  return (
    <section id="evento" className="py-20 bg-ivory">
      <div className="container mx-auto px-6 text-center">
        <h2 className="font-serif text-4xl md:text-5xl text-charcoal mb-12">O Grande Dia</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="text-left bg-white p-8 rounded-lg shadow-lg">
            <h3 className="font-serif text-3xl text-gold mb-4">Cerimônia e Recepção</h3>
            <p className="text-lg text-charcoal/80 mb-2"><strong>Data:</strong> 28 de Setembro de 2024</p>
            <p className="text-lg text-charcoal/80 mb-2"><strong>Horário:</strong> 16:00</p>
            <p className="text-lg text-charcoal/80 mb-4"><strong>Local:</strong> Vinícola dos Sonhos</p>
            <p className="text-md text-charcoal/70 mb-6">
              Av. das Videiras, 123 - Vale dos Vinhedos, SP
            </p>
            <a 
              href="https://maps.google.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="inline-block bg-gold text-white px-6 py-3 rounded-full hover:bg-amber-800 transition-colors duration-300 shadow-md"
            >
              Ver no Mapa
            </a>
          </div>
          <div className="aspect-w-16 aspect-h-9 rounded-lg overflow-hidden shadow-xl">
            <iframe 
              src="https://www.youtube.com/embed/Nn_1_J-v_eA?si=4tH0y2H5q_VbN_K8" 
              title="YouTube video player" 
              frameBorder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
              referrerPolicy="strict-origin-when-cross-origin" 
              allowFullScreen
              className="w-full h-full"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EventDetails;
