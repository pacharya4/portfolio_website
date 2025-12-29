// src/components/ProjectModal.jsx
import React, { useEffect } from "react";
import { createPortal } from "react-dom";

function ProjectModal({ project, onClose }) {
  const {
    title,
    tagline,
    role,
    techStack,
    problem,
    solution,
    features,
    githubUrl,
    liveUrl
  } = project;

  // lock background scroll while modal is open
  useEffect(() => {
    document.body.classList.add("modal-open");
    return () => document.body.classList.remove("modal-open");
  }, []);

  return createPortal(
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close modal">
          ×
        </button>

        <h3 className="modal-title">{title}</h3>
        <p className="modal-tagline">{tagline}</p>

        <div className="modal-meta">
          {role && <span className="meta-pill">{role}</span>}
          {techStack?.map((tech) => (
            <span key={tech} className="chip">{tech}</span>
          ))}
        </div>

        {problem && (
          <div className="modal-section">
            <h4>Problem</h4>
            <p>{problem}</p>
          </div>
        )}

        {solution && (
          <div className="modal-section">
            <h4>Solution</h4>
            <p>{solution}</p>
          </div>
        )}

        {features?.length > 0 && (
          <div className="modal-section">
            <h4>Key Features</h4>
            <ul>
              {features.map((f, i) => <li key={i}>{f}</li>)}
            </ul>
          </div>
        )}

        <div className="modal-actions">
          {githubUrl && (
            <a href={githubUrl} className="btn btn-primary" target="_blank" rel="noreferrer">
              View on GitHub
            </a>
          )}
          {liveUrl && (
            <a href={liveUrl} className="btn btn-outline" target="_blank" rel="noreferrer">
              Live Demo
            </a>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}

export default ProjectModal;
