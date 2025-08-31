import React from "react";
import { FaGithub, FaLinkedin, FaYoutube, FaRegFileAlt } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-emerald-800 via-teal-800 to-cyan-800 text-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Copyright */}
        <p className="text-sm text-emerald-100">
          © {new Date().getFullYear()} Muhammad Fahad
        </p>

        {/* Social Icons */}
        <div className="flex gap-5 text-xl">
          <a
            className="hover:text-cyan-300 transition-colors"
            href="https://github.com/Fahad-alrai"
            aria-label="GitHub"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaGithub />
          </a>
          <a
            className="hover:text-cyan-300 transition-colors"
            href="https://www.linkedin.com/in/muhammad-fahad-a06300235?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app"
            aria-label="LinkedIn"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaLinkedin />
          </a>
       
          <a
            className="hover:text-cyan-300 transition-colors"
            href="/public/M Fahad.pdf"
            aria-label="Resume"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaRegFileAlt />
          </a>
        </div>
      </div>
    </footer>
  );
}
