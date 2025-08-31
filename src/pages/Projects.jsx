import React from "react";

export default function Projects() {
  const projects = [
    {
      title: "Project 1",
      link: "https://drive.google.com/file/d/1cIY882Ryms6n0CXhd6qL0HMvPlRJ7Fnc/view?usp=drivesdk",
    },
    {
      title: "Project 2",
      link: "https://drive.google.com/file/d/1POTSQebLM4X8fZDg9xxq0JAxYJuD3Gdd/view?usp=drivesdk",
    },
    {
      title: "Project 3",
      link: "https://drive.google.com/file/d/1sWJKBWbRFoVhxcxLtM_hKa2jP2s8yzt7/view?usp=drivesdk",
    },
  ];

  return (
    <section className="bg-gradient-to-b from-emerald-50 via-teal-50 to-cyan-50 py-20 px-6">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-emerald-900 mb-12">
          My Projects
        </h2>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, idx) => (
            <a
              key={idx}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-white rounded-xl shadow-lg hover:shadow-2xl transition-transform hover:-translate-y-1 p-6 border border-emerald-100"
            >
              <h3 className="text-xl font-semibold text-emerald-800 mb-3">
                {project.title}
              </h3>
              <p className="text-sm text-emerald-600">
                Click to view project details
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
