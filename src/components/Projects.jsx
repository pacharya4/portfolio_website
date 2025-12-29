// src/components/Projects.jsx
import React, { useState } from "react";
import { projects } from "../data/projects";
import ProjectModal from "./ProjectModal";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  const openModal = (project) => {
    setSelectedProject(project);
  };

  const closeModal = () => {
    setSelectedProject(null);
  };

  // helper to turn ["Python","GEE"] into: Python, GEE, CNN
  const renderSkillsArray = (stack) => stack.join(", ");

  return (
    <section id="projects" className="section">
      <div className="section-header">
        <h2>Featured Projects</h2>
        <p>Some of the things I’ve been working on recently.</p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <div
            key={project.id}
            className="project-card"
            onClick={() => openModal(project)}
          >
            <div>
              <div className="project-top-row">
                <h3>{project.title}</h3>
                <span className="project-year">{project.year}</span>
              </div>

              <p className="project-tagline">{project.tagline}</p>

              {/* New: code-style skills line */}
              <div className="project-code-line">
                <span className="code-keyword">const</span>
                <span className="code-variable"> skills</span>
                <span className="code-operator"> = </span>
                <span className="code-array">
                  [{renderSkillsArray(project.techStack)}];
                </span>
              </div>
            </div>

            <button className="project-more" onClick={() => setSelected(project)}>
  View details →
</button>
          </div>
        ))}
      </div>

      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={closeModal} />
      )}
    </section>
  );
}
