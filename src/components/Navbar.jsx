// src/components/Navbar.jsx
import React from "react";

export default function Navbar() {
  const scrollToSection = (event, targetId) => {
    event.preventDefault();

    const section = document.getElementById(targetId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <nav className="navbar">
      <div className="nav-inner">

        <a
          href="#hero"
          className="nav-logo"
          onClick={(e) => scrollToSection(e, "hero")}
        >
          <div className="logo-mark">
            <span>PA</span>
          </div>
          <span className="logo-text">Portfolio</span>
        </a>

        <div className="nav-links">
          <a
            href="#projects"
            onClick={(e) => scrollToSection(e, "projects")}
          >
            Projects
          </a>

          <a
            href="#timeline"
            onClick={(e) => scrollToSection(e, "timeline")}
          >
            Timeline
          </a>

          <a
            href="#contact"
            onClick={(e) => scrollToSection(e, "contact")}
          >
            Contact
          </a>
        </div>

      </div>
    </nav>
  );
}
