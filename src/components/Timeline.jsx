// src/components/Timeline.jsx
import React from "react";

const timelineItems = [
  {
    year: "2022",
    entries: [
      "Research assistant – Computer Science Dept, TSU (Nashville, TN)",
      "Tutoring / mentoring peers in programming and math"
    ]
  },
  {
    year: "2023",
    entries: [
      "Expanded senior research project on vegetation stress & remote sensing",
      "Started building full-stack side projects (D90 Calculator, PeerMeet)"
    ]
  },
  {
    year: "2024",
    entries: [
      "AI & web development projects (Legal Contract Summarizer, portfolio site)",
      "Prepared for software engineering internships and research roles"
    ]
  },
  {
    year: "2025",
    entries: [
      "Deepened ML & satellite imagery pipeline work",
      "Actively applying for SWE internships and research opportunities"
    ]
  }
];

// TODO: Update the timelineItems above with your exact roles, labs & companies.

function Timeline() {
  return (
    <section id="timeline" className="section timeline">
      <div className="section-header">
        <h2>Timeline</h2>
        <p>
          A quick look at where I’ve been recently — research, projects, and
          internships.
        </p>
      </div>

      <div className="timeline-inner">
        {/* Vertical line */}
        <div className="timeline-line" />

        <div className="timeline-items">
          {timelineItems.map((item) => (
            <div key={item.year} className="timeline-item">
              <div className="timeline-marker">
                <div className="timeline-dot" />
              </div>

              <div className="timeline-card">
                <div className="timeline-year">{item.year}</div>
                <ul>
                  {item.entries.map((entry, idx) => (
                    <li key={idx}>{entry}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Timeline;
