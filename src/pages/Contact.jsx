import React, { useState } from "react";
import { FaGithub, FaLinkedin, FaEnvelope, FaWhatsapp } from "react-icons/fa";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const onSubmit = (e) => {
    e.preventDefault();
    const to = "fm5650104@gmail.com";
    const subject = `New message from ${name || "Portfolio visitor"}`;
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    window.location.href = `mailto:${to}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section className="bg-gradient-to-b from-emerald-50 via-teal-50 to-cyan-50 py-20 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-emerald-900">
            Contact Me
          </h2>
          <p className="text-emerald-800 mt-3">
            Quick chat? Ping me on WhatsApp — or send a message with the form.
          </p>
        </div>

        {/* WhatsApp CTA */}
        <a
          href="https://wa.me/+923056324138"
          target="_blank"
          rel="noopener noreferrer"
          className="group block w-full max-w-xl mx-auto mb-8 rounded-xl 
                     bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-500 
                     text-white font-semibold text-center py-3 shadow-md
                     hover:shadow-lg hover:opacity-95 transition"
          aria-label="Chat on WhatsApp"
        >
          <span className="inline-flex items-center justify-center gap-2">
            <FaWhatsapp className="text-xl" />
            Chat on WhatsApp
          </span>
        </a>

        {/* Card */}
        <div className="bg-white border border-emerald-100 shadow-xl rounded-2xl p-6 sm:p-8">
          <div className="grid lg:grid-cols-5 gap-8">
            {/* Form */}
            <form
              onSubmit={onSubmit}
              className="lg:col-span-3 space-y-5"
              aria-label="Contact form"
            >
              <div>
                <label className="block text-emerald-800 font-medium mb-2">
                  Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full px-4 py-3 border border-emerald-200 rounded-lg 
                             focus:ring-2 focus:ring-teal-400 outline-none"
                />
              </div>

              <div>
                <label className="block text-emerald-800 font-medium mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 border border-emerald-200 rounded-lg 
                             focus:ring-2 focus:ring-teal-400 outline-none"
                />
              </div>

              <div>
                <label className="block text-emerald-800 font-medium mb-2">
                  Message
                </label>
                <textarea
                  rows="6"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message..."
                  className="w-full px-4 py-3 border border-emerald-200 rounded-lg 
                             focus:ring-2 focus:ring-teal-400 outline-none resize-y"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-emerald-600 hover:bg-emerald-500 
                           text-white font-semibold py-3 transition"
              >
                Send Message
              </button>
            </form>

            {/* Quick contacts */}
            <div className="lg:col-span-2">
              <div className="space-y-4">
                <a
                  href="mailto:fm5650104@gmail.com"
                  className="flex items-center gap-3 rounded-lg border border-emerald-200 
                             px-4 py-3 text-emerald-800 hover:bg-emerald-50 transition"
                >
                  <FaEnvelope className="text-emerald-700" />
                  fm5650104@gmail.com
                </a>

                <a
                  href="https://github.com/Fahad-alrai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-lg border border-emerald-200 
                             px-4 py-3 text-emerald-800 hover:bg-emerald-50 transition"
                >
                  <FaGithub className="text-emerald-700" />
                  GitHub
                </a>

                <a
                  href="https://www.linkedin.com/in/muhammad-fahad-a06300235?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-lg border border-emerald-200 
                             px-4 py-3 text-emerald-800 hover:bg-emerald-50 transition"
                >
                  <FaLinkedin className="text-emerald-700" />
                  LinkedIn
                </a>

                <a
                  href="https://wa.me/+923056324138"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-lg border border-emerald-200 
                             px-4 py-3 text-emerald-800 hover:bg-emerald-50 transition"
                >
                  <FaWhatsapp className="text-emerald-700" />
                  WhatsApp
                </a>
              </div>

              <p className="mt-6 text-sm text-emerald-700">
                I usually reply within a few hours.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
