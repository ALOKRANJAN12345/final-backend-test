import React from "react";

const Hero = () => {
  return (
    <section
      id="home"
      className="h-screen bg-cover bg-center flex items-center justify-center text-center px-4"
      style={{ backgroundImage: "url('https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1350&q=80')" }}
    >
      <div className="bg-black bg-opacity-50 p-8 rounded-lg text-white max-w-2xl">
        <h2 className="text-lg text-pink-200 mb-2">Breathwork Coach</h2>
        <h1 className="text-4xl font-bold mb-4">Guiding Women Home To Their True Self</h1>
        <p className="mb-6">
          Breathwork is an experience of self-discovery, an opportunity to go within, 
          to reclaim forgotten parts of yourself. It allows you to release blocks and shed 
          layers so you can live freely again.
        </p>
        <a href="#contact" className="bg-white text-black px-6 py-3 rounded-lg font-semibold hover:bg-pink-200">
          Work With Us
        </a>
      </div>
    </section>
  );
};

export default Hero;
