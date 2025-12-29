// src/components/FloatingBubbles.jsx
import React from "react";

const labels = [
  "Py",
  "React",
  "Node.js",
  "DB",
  "SQL",
  "NoSQL",
  "CNN",
  "ViT",
  "AI/ML",
  "if (idea) { build(); }",
  "REST API",
  "GEE",
  "JS",
  "CLI"
];

export default function FloatingBubbles() {
  return (
    <div className="floating-bubbles-layer" aria-hidden="true">
      {labels.map((text, index) => (
        <div key={index} className={`floating-bubble bubble-${index + 1}`}>
          {text}
        </div>
      ))}
    </div>
  );
}
