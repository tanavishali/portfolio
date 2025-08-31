import React from "react";
import { FaGithub, FaLinkedin, FaRegFileAlt } from "react-icons/fa";

export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-emerald-50 via-teal-50 to-cyan-50 text-center py-24 border-y-4 border-emerald-700">
      {/* Name */}
      <h1 className="text-5xl sm:text-6xl font-extrabold text-emerald-800">
        Muhammad <span className="text-cyan-600">Fahad</span>
      </h1>

      {/* Subtitle */}
      <p className="mt-4 text-2xl text-teal-700">Flutter Developer</p>

      {/* Social Icons */}
      <div className="mt-8 flex justify-center gap-6 text-4xl text-emerald-700">
        {/* GitHub */}
        <a
          href="https://github.com/Fahad-alrai"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-cyan-600 transition-colors"
        >
          <FaGithub />
        </a>

        {/* LinkedIn */}
        <a
          href="https://www.linkedin.com/in/muhammad-fahad-a06300235"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-cyan-600 transition-colors"
        >
          <FaLinkedin />
        </a>

        {/* Resume (document icon) */}
        <a
          href="/public/M Fahad.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-cyan-600 transition-colors"
        >
          <FaRegFileAlt />
        </a>
      </div>
    </section>
  );
}
