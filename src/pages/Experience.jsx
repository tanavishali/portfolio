import React from "react";
import { FaBriefcase } from "react-icons/fa";

const EXPERIENCE = [
  {
    role: "Flutter Developer (Internship)",
    company: "Tech Company Name",
    period: "June 2024 – Aug 2024",
    location: "Remote",
    highlights: [
      "Developed cross-platform apps using Flutter & Firebase.",
      "Implemented authentication and responsive UI.",
      "Collaborated with senior developers in Agile sprints.",
    ],
  },
  {
    role: "Frontend Developer (Freelance)",
    company: "Upwork / Fiverr",
    period: "2022 – 2024",
    location: "Remote",
    highlights: [
      "Built responsive websites with React & TailwindCSS.",
      "Worked closely with international clients.",
      "Integrated APIs and optimized site performance.",
    ],
  },
  {
    role: "Campus Ambassador",
    company: "Coding Community",
    period: "2021 – 2022",
    location: "University Campus",
    highlights: [
      "Organized workshops & hackathons.",
      "Guided students in Flutter & Git.",
      "Created a community of 200+ learners.",
    ],
  },
];

export default function Experience() {
  return (
    <section className="bg-gradient-to-b from-emerald-50 via-teal-50 to-cyan-50 py-20 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-emerald-900">
            Experience
          </h2>
          <p className="mt-3 text-emerald-800">
            A snapshot of my professional roles and contributions.
          </p>
        </div>

        {/* Grid of cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {EXPERIENCE.map((exp, idx) => (
            <div
              key={idx}
              className="bg-white border border-emerald-100 rounded-2xl shadow-md hover:shadow-xl transition p-6"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 rounded-lg bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-500 text-white">
                  <FaBriefcase size={22} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-emerald-900">{exp.role}</h3>
                  <p className="text-emerald-700">{exp.company}</p>
                </div>
              </div>

              <p className="text-sm text-emerald-600 mb-2">
                {exp.period} • {exp.location}
              </p>

              <ul className="list-disc list-inside space-y-1 text-emerald-800 text-sm">
                {exp.highlights.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
