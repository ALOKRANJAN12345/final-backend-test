import React from "react";

const Cards = () => {
  const services = [
    { title: "Mindfulness", desc: "Learn how to stay present and calm with guided practices." },
    { title: "Healing Sessions", desc: "Release stress and emotional blocks through breathwork." },
    { title: "Workshops", desc: "Join group sessions for deeper healing and connection." }
  ];

  return (
    <section id="about" className="py-16 bg-white">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-10">Our Services</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-gray-100 shadow-md p-6 rounded-lg hover:shadow-xl transition">
              <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
              <p className="text-gray-600">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Cards;
