import React from "react";
import { FaGraduationCap, FaMapMarkerAlt, FaCalendarAlt } from "react-icons/fa";

const EDUCATION = [
  {
    school: "University Sahiwal ",
    degree: "BS – Software Engineering",
    period: "2021 – 2025",
    location: "Sahiwal, Pakistan",
    grade: "CGPA: 3.2 / 4.0",
    highlights: [
      "Data Structures, Algorithms, DBMS, OOP, OS",
      "Final year project: Flutter + Firebase app"
    ],
  },
  {
    school: "Aspire College / Intermediate",
    degree: "Intermediate – Pre-Engineering",
    period: "2019 – 2021",
    location: "Okara, Pakistan",
    grade: "70%",
    highlights: ["Maths, Physics, Chemistry"],
  },
  {
    school: "Dps",
    degree: "Matriculation – Science",
    period: "2017 – 2019",
    location: "Okara, Pakistan",
    grade: "75%",
    highlights: ["Top 5% of class"],
  },
];

export default function Education() {
  return (
    <section className="bg-gradient-to-b from-emerald-50 via-teal-50 to-cyan-50 py-16 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-emerald-900">
            Education
          </h2>
          <p className="mt-3 text-emerald-800">
            A quick look at my academic journey.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* vertical line */}
          <div className="absolute left-4 sm:left-1/2 sm:-translate-x-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-emerald-500 via-teal-500 to-cyan-500 rounded-full" />

          <div className="space-y-10">
            {EDUCATION.map((e, idx) => (
              <div
                key={e.school + idx}
                className={`
                  relative sm:grid sm:grid-cols-2 gap-8 items-stretch
                  ${idx % 2 === 0 ? "sm:pr-10" : "sm:pl-10"}
                `}
              >
                {/* dot on the line */}
                <span
                  className="absolute left-4 sm:left-1/2 sm:-translate-x-1/2 -translate-y-1/2 top-6 h-5 w-5 rounded-full
                             bg-white border-4 border-emerald-500 shadow"
                />

                {/* card */}
                <div
                  className={`
                    bg-white border border-emerald-100 rounded-2xl shadow-md p-6
                    hover:shadow-xl transition
                    ${idx % 2 === 0 ? "sm:col-start-1" : "sm:col-start-2"}
                  `}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-500 text-white">
                        <FaGraduationCap />
                      </div>
                      <div>
                        <h3 className="text-lg sm:text-xl font-bold text-emerald-900">
                          {e.degree}
                        </h3>
                        <p className="text-emerald-800">{e.school}</p>
                      </div>
                    </div>
                    {e.grade && (
                      <span className="shrink-0 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 px-3 py-1 text-sm">
                        {e.grade}
                      </span>
                    )}
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-4 text-emerald-700 text-sm">
                    <span className="inline-flex items-center gap-2">
                      <FaCalendarAlt /> {e.period}
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <FaMapMarkerAlt /> {e.location}
                    </span>
                  </div>

                  {e.highlights?.length > 0 && (
                    <ul className="mt-4 list-disc list-inside space-y-1 text-emerald-800">
                      {e.highlights.map((h, i) => (
                        <li key={i}>{h}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications (optional) */}
        {/* 
        <div className="mt-14">
          <h3 className="text-xl font-semibold text-emerald-900 mb-4">Certifications</h3>
          <div className="flex flex-wrap gap-3">
            <span className="px-3 py-1 rounded-full bg-white border border-emerald-200 text-emerald-800 text-sm">Flutter & Dart — Udemy</span>
            <span className="px-3 py-1 rounded-full bg-white border border-emerald-200 text-emerald-800 text-sm">Git & GitHub — Coursera</span>
          </div>
        </div>
        */}
      </div>
    </section>
  );
}
