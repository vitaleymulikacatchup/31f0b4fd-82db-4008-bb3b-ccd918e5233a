import React from 'react';

function Hero() {
  return (
    <section className="relative h-96 bg-cover bg-center" style={{
      backgroundImage: 'url(/images/hero-bg.jpg)'
    }}>
      <div className="absolute inset-0 hero-gradient"></div>
      <div className="relative z-10 flex items-center justify-center h-full">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-yellow-400 hero-text-shadow tracking-wider">
            ЕНЕРГІЯ - ЦЕ ЖИТТЯ
          </h1>
        </div>
      </div>
    </section>
  );
}

export default Hero;