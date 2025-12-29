// src/components/Hero.jsx
import React from "react";
import profileImg from "/profile.jpg";

export default function Hero() {
  const icons = [
    { id: 1, label: "</>", className: "icon-pos-1" },
    { id: 2, label: "Py", className: "icon-pos-2" },
    { id: 3, label: "AI", className: "icon-pos-3" },
    { id: 4, label: "DB", className: "icon-pos-4" }
  ];

  const scrollToProjects = () => {
    const section = document.getElementById("projects");
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section id="hero" className="hero">
      <div className="hero-inner hero-centered">

        {/* Background gradient + floating icons */}
        <div className="hero-bg-layer">
          <div className="hero-bg-gradient" />

          {icons.map((icon) => (
            <div
              key={icon.id}
              className={`hero-floating-icon ${icon.className}`}
            >
              {icon.label}
            </div>
          ))}
        </div>

        {/* Profile Picture */}
        <div className="hero-photo-wrapper">
          <div className="hero-photo-bg" />
          <img
            src={profileImg}
            alt="Prasiddha Acharya"
            className="hero-photo"
          />
        </div>

        {/* Text */}
        <div className="hero-text-centered">
          <p className="hero-eyebrow">
            WELCOME TO MY PORTFOLIO <span>👋</span>
          </p>

          <h1>Hi, I’m Prasiddha Acharya</h1>

          <p className="hero-subtitle">
            Computer Science @ TSU · I build useful AI and web applications,
            from satellite-imagery tools to full-stack products.
          </p>

          <p className="hero-skills">
            Skills: React · Node.js · Python · AI/ML · Google Earth Engine · REST
            APIs · SQL/NoSQL
          </p>

          <div className="hero-actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={scrollToProjects}
            >
              View Projects
            </button>

            <a
              href="/resume_prasiddha.pdf"
              className="btn btn-outline"
              download
            >
              Download Resume
            </a>
          </div>
        </div>

        {/* Scroll button */}
        <button
          type="button"
          className="scroll-indicator"
          onClick={scrollToProjects}
        >
          <span>↓ Explore My Work</span>
        </button>
      </div>
    </section>
  );
}
