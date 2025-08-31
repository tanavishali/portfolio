import React, { useState, useEffect } from "react";

const SKILLS = [
  { name: "Flutter", level: 90 },
  { name: "Dart", level: 88 },
  { name: "State management", level: 85 },
  { name: "Firebase authentication", level: 82 },
  { name: "OOP", level: 90 },
  { name: "Java", level: 80 },
  { name: "C++", level: 75 },
  { name: "Git", level: 85 },
  { name: "GitHub", level: 85 },
  { name: "C", level: 70 },
];

function SkillCard({ name, level }) {
  // Start steady at the final value
  const [progress, setProgress] = useState(level);
  const [active, setActive] = useState(false);

  const radius = 50;
  const circumference = 2 * Math.PI * radius;

  // Animate only when "active" (i.e., hovered)
  useEffect(() => {
    if (!active) return;

    let raf;
    const step = () => {
      setProgress((p) => {
        if (p >= level) return level;
        return p + 1;
      });
      raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [active, level]);

  const handleEnter = () => {
    setProgress(0);     // restart from 0
    setActive(true);    // begin animating
  };
  const handleLeave = () => {
    setActive(false);   // stop animation
    setProgress(level); // snap back to final value
  };

  // Unique gradient ID so multiple SVGs don't conflict
  const gradId = `grad-${name.replace(/\s+/g, "-")}`;

  return (
    <div
      className="bg-white rounded-2xl shadow-md border border-emerald-100 p-6 flex flex-col items-center hover:shadow-xl transition"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      {/* circular progress */}
      <div className="relative w-28 h-28 mb-4">
        <svg className="w-full h-full transform -rotate-90">
          {/* background circle */}
          <circle
            cx="56"
            cy="56"
            r={radius}
            stroke="currentColor"
            className="text-emerald-100"
            strokeWidth="10"
            fill="none"
          />
          {/* progress circle */}
          <circle
            cx="56"
            cy="56"
            r={radius}
            stroke={`url(#${gradId})`}
            strokeWidth="10"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={circumference - (progress / 100) * circumference}
            style={{ transition: active ? "none" : "stroke-dashoffset 0.2s linear" }}
          />
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#059669" />   {/* emerald-600 */}
              <stop offset="50%" stopColor="#14b8a6" /> {/* teal-500 */}
              <stop offset="100%" stopColor="#06b6d4" />{/* cyan-500 */}
            </linearGradient>
          </defs>
        </svg>
        <span className="absolute inset-0 flex items-center justify-center font-bold text-emerald-800">
          {progress}%
        </span>
      </div>

      {/* skill name */}
      <h3 className="text-lg font-semibold text-emerald-800">{name}</h3>
    </div>
  );
}

export default function Skills() {
  return (
    <section className="bg-gradient-to-b from-emerald-50 via-teal-50 to-cyan-50 py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-emerald-900 text-center mb-12">
          Skills
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {SKILLS.map((s) => (
            <SkillCard key={s.name} name={s.name} level={s.level} />
          ))}
        </div>
      </div>
    </section>
  );
}
