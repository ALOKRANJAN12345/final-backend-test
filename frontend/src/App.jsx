// 




// 


import React, { useState } from "react";
import Header from "./Components/Header";
import Hero from "./Components/Hero";
import Cards from "./Components/Cards";
import ContactForm from "./Components/ContactForm";
import Footer from "./Components/Footer";

const App = () => {
  const [notification, setNotification] = useState("");

  return (
    <div className="bg-gray-100 min-h-screen flex flex-col">
      {/* Header */}
      <Header />

      {/* Notification */}
      {notification && (
        <div className="absolute top-5 left-1/2 -translate-x-1/2 bg-green-600 text-white rounded-full px-5 py-3 shadow-md">
          {notification}
        </div>
      )}

      {/* Hero Section */}
      <Hero />

      {/* Cards Section */}
      <Cards />

      {/* Contact Section */}
      <section id="contact" className="flex justify-center py-16">
        <ContactForm setNotification={setNotification} />
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default App;
