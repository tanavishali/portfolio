import React from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";

import Header from "./Components/Home.jsx";   // (better name would be Header.jsx)
import Footer from "./Components/Footer.jsx";

// Pages
import Home from "./Components/Hero.jsx";
import About from "./pages/About.jsx";
import Projects from "./pages/Projects.jsx";
import Skills from "./pages/Skills.jsx";
import Contact from "./pages/Contact.jsx";
import Education from "./pages/Education.jsx";
import Experience from "./pages/Experience.jsx";

// Simple placeholders for sections you’ll build later
const Placeholder = ({ title }) => (
  <section className="min-h-[60vh] flex items-center justify-center text-center">
    <h1 className="text-3xl font-bold text-emerald-800">{title}</h1>
  </section>
);

// Scroll to top on every route change
function ScrollToTop() {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Header />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />

          {/* ✅ Projects */}
          <Route path="/projects" element={<Projects />} />
          {/* Redirect singular -> plural */}
          <Route path="/project" element={<Navigate to="/projects" replace />} />

          {/* ✅ Skills (use only this route for /skills) */}
          <Route path="/skills" element={<Skills />} />
          <Route path="/education" element={<Education />} />
<Route path="/experience" element={<Experience />} />

<Route path="/contact" element={<Contact />} />

          {/* Build these later */}
          <Route path="/experience" element={<Placeholder title="Experience (coming soon)" />} />
          <Route path="/education" element={<Placeholder title="Education (coming soon)" />} />
          <Route path="/contact" element={<Placeholder title="Contact (coming soon)" />} />

          {/* 404 */}
          <Route path="*" element={<Placeholder title="Page Not Found" />} />
        </Routes>
      </main>

      <Footer />
    </>
  );
}
