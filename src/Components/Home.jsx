import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

const LINKS = [
  { to: "/", label: "Home", end: true },
  { to: "/about", label: "About" },
  { to: "/projects", label: "Projects" },
  { to: "/skills", label: "Skills" },
  { to: "/experience", label: "Experience" },
  { to: "/education", label: "Education" },
  { to: "/contact", label: "Contact Me" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [elevated, setElevated] = useState(false);

  // Lock body scroll when drawer is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => (document.body.style.overflow = "");
  }, [open]);

  // Add slight elevation when page is scrolled
  useEffect(() => {
    const onScroll = () => setElevated(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={[
        "sticky top-0 z-50 text-white transition-shadow",
        elevated ? "shadow-lg" : "shadow-md",
      ].join(" ")}
    >
      {/* Gradient bar */}
      <div className="w-full bg-gradient-to-r from-emerald-900 via-teal-700 to-cyan-600">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 h-16 flex items-center justify-between">
          {/* Brand */}
          <NavLink to="/" className="flex items-center gap-3 shrink-0">
            {/* Replace with your logo file (public/logo.png) */}
            <img src="/logo.png" alt="Logo" className="h-9 w-9 object-contain" />
            <span className="text-lg sm:text-xl font-bold tracking-wide">
              Muhammad <span className="text-cyan-300">Fahad</span>
            </span>
          </NavLink>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {LINKS.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.end}
                className={({ isActive }) =>
                  [
                    "relative text-[15px] font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded-sm",
                    isActive ? "text-cyan-200" : "text-emerald-50 hover:text-cyan-200",
                  ].join(" ")
                }
              >
                {({ isActive }) => (
                  <span
                    className={[
                      "pb-1",
                      "after:absolute after:left-0 after:-bottom-0.5 after:h-[2px] after:w-full after:transition-opacity",
                      isActive
                        ? "after:opacity-100 after:bg-cyan-300"
                        : "after:opacity-0 group-hover:after:opacity-20 after:bg-white",
                    ].join(" ")}
                  >
                    {l.label}
                  </span>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Hamburger (mobile) */}
          <button
            onClick={() => setOpen(true)}
            className="lg:hidden p-2 rounded-md hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
            aria-label="Open menu"
          >
            <svg width="24" height="24" fill="none" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={[
          "lg:hidden fixed inset-0 z-50 transition-opacity",
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none",
        ].join(" ")}
      >
        {/* Backdrop */}
        <button
          className="absolute inset-0 bg-black/50"
          onClick={() => setOpen(false)}
          aria-label="Close overlay"
        />

        {/* Panel */}
        <div
          className={[
            "absolute right-0 top-0 h-full w-80 max-w-[90%] bg-emerald-950 text-white p-6 shadow-2xl",
            "transition-transform duration-300 ease-out",
            open ? "translate-x-0" : "translate-x-full",
          ].join(" ")}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile menu"
        >
          <div className="flex items-center justify-between">
            <span className="font-semibold">Menu</span>
            <button
              onClick={() => setOpen(false)}
              className="p-2 rounded hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              aria-label="Close menu"
            >
              <svg width="24" height="24" fill="none" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <div className="mt-6 flex flex-col gap-2">
            {LINKS.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.end}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  [
                    "block px-3 py-2 rounded text-base focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60",
                    isActive ? "bg-white/10 text-cyan-200" : "text-emerald-50 hover:bg-white/10",
                  ].join(" ")
                }
              >
                {l.label}
              </NavLink>
            ))}

            <a
              href="/resume.pdf"
              className="mt-4 inline-block text-center rounded-md bg-cyan-500 hover:bg-cyan-400 text-white px-4 py-2 font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
            >
              Download Resume
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
