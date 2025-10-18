
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative h-screen flex items-center justify-center text-center text-white">
      <div className="absolute inset-0 bg-black opacity-40"></div>
      <img src="https://picsum.photos/1920/1080?grayscale&blur=2" alt="Michel e Leila" className="absolute inset-0 w-full h-full object-cover"/>
      <div className="relative z-10 p-4">
        <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl drop-shadow-lg animate-fade-in-down">
          Michel & Leila
        </h1>
        <p className="mt-4 text-xl md:text-2xl font-light tracking-widest uppercase drop-shadow-md animate-fade-in-up">
          Vamos nos casar
        </p>
        <div className="mt-8 border-t border-b border-white/50 py-2 inline-block animate-fade-in">
           <p className="text-lg md:text-xl font-sans">28 de Setembro de 2024</p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
