// 


// 

import React, { useRef } from "react";
import emailjs from "@emailjs/browser";

const ContactForm = ({ setNotification }) => {
  const formData = useRef();

  const sendEmail = (e) => {
    e.preventDefault();
    emailjs
      .sendForm(
        "service_00tkec5",
        "template_7tuozbr",
        formData.current,
        "UMWPfiBAl7OZ6-Cza"
      )
      .then(
        () => {
          setNotification("Message sent successfully!");
          formData.current.reset();
        },
        (error) => {
          setNotification("Failed! to send message");
          console.error(error.text);
        }
      );
  };

  return (
    <main className="bg-white p-7 w-[600px] border border-zinc-300 rounded-lg shadow-lg">
      <div className="text-center mb-8">
        <h1 className="text-3xl text-zinc-800 mb-2">Get in Touch</h1>
        <p className="text-md text-zinc-500">
          We're here to help. Send us a message and we'll get back to you soon.
        </p>
      </div>

      <form autoComplete="off" ref={formData} onSubmit={sendEmail}>
        <input
          type="text"
          name="user_name"
          placeholder="Name"
          required
          className="border border-zinc-300 w-full bg-zinc-100 h-11 pl-3 mt-2 text-sm rounded-lg"
        />
        <input
          type="email"
          name="user_email"
          placeholder="Email"
          required
          className="border border-zinc-300 w-full bg-zinc-100 h-11 pl-3 mt-4 text-sm rounded-lg"
        />
        <input
          type="text"
          name="user_subject"
          placeholder="Subject"
          required
          className="border border-zinc-300 w-full bg-zinc-100 h-11 pl-3 mt-4 text-sm rounded-lg"
        />
        <textarea
          name="message"
          rows={5}
          placeholder="Type your message..."
          required
          className="border border-zinc-300 w-full bg-zinc-100 p-3 mt-4 text-sm rounded-lg resize-none"
        ></textarea>
        <button
          type="submit"
          className="w-full py-3 mt-6 bg-blue-600 text-white rounded-lg active:bg-blue-700"
        >
          Send Message
        </button>
      </form>
    </main>
  );
};

export default ContactForm;
