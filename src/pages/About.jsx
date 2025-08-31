import React from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function About() {
  return (
    <section className="bg-gradient-to-b from-emerald-50 via-teal-50 to-cyan-50 text-center py-20 px-6 border-y-4 border-emerald-700">
      {/* Profile Image */}
      <div className="flex justify-center mb-8">
        <img
          src="/img.jpeg"   // ✅ put img.jpeg inside public folder
          alt="Muhammad Umair Shad"
          className="w-40 h-40 object-cover rounded-full border-4 border-emerald-700 shadow-lg"
        />
      </div>

      {/* Heading */}
      <h2 className="text-3xl sm:text-4xl font-extrabold text-emerald-900">
        Muhammad Umair Shad
      </h2>

      {/* Description */}
      <p className="mt-6 max-w-4xl mx-auto text-lg sm:text-xl leading-relaxed text-emerald-900 bg-gradient-to-r from-emerald-50 via-teal-50 to-cyan-50 p-6 rounded-xl shadow-md border-l-4 border-emerald-600">
        <span className="font-semibold text-emerald-800">
          I’m a passionate <span className="text-cyan-700">Flutter Developer</span>
        </span>{" "}
        with a strong focus on building{" "}
        <span className="font-medium text-emerald-700">
          clean, responsive, and high-performance
        </span>{" "}
        mobile applications. With expertise in{" "}
        <span className="text-cyan-600 font-semibold">Dart</span>,{" "}
        <span className="text-cyan-600 font-semibold">Flutter</span>, and{" "}
        <span className="text-cyan-600 font-semibold">Firebase</span>, I enjoy
        turning ideas into seamless user experiences that work beautifully across
        platforms.
        <br />
        <br />
        I have a solid understanding of{" "}
        <span className="font-semibold text-emerald-700">OOP</span>,{" "}
        <span className="font-semibold text-emerald-700">state management</span>{" "}
        and <span className="font-semibold text-emerald-700">UI/UX principles</span>,
        which allows me to deliver applications that are not only functional but
        also visually appealing.
        <br />
        <br />
        My approach to development emphasizes{" "}
        <span className="text-emerald-800 font-bold">scalability</span>,{" "}
        <span className="text-emerald-800 font-bold">maintainability</span>, and{" "}
        <span className="text-emerald-800 font-bold">performance optimization</span>.
      </p>

      {/* Social Links */}
      <div className="mt-6 flex justify-center gap-6 text-3xl text-emerald-700">
        <a
          href="https://github.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-cyan-600"
        >
          <FaGithub />
        </a>
        <a
          href="https://linkedin.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-cyan-600"
        >
          <FaLinkedin />
        </a>
      </div>
    </section>
  );
}
