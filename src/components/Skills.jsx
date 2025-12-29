import React from "react";

export default function Skills() {
  return (
    <section id="skills" className="skills-section">
      <div className="code-card">
        <div className="code-header">
          <span className="red"></span>
          <span className="yellow"></span>
          <span className="green"></span>
        </div>

        <pre className="code-content">
{`// Skills.js
Languages: Python, Java, TypeScript, C++, JavaScript, HTML/CSS

Tools and Technologies: Docker, Git, Azure, Firebase, PostgreSQL, MongoDB

Frameworks: React, Node.js, Express, Flask, FastAPI, ASP.NET Core
`}
        </pre>
      </div>
    </section>
  );
}
