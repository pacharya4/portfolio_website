// src/App.jsx
import React from "react";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Projects from "./components/Projects.jsx";
import Timeline from "./components/Timeline.jsx";
import Contact from "./components/Contact.jsx";
import FloatingBubbles from "./components/FloatingBubbles.jsx";

export default function App() {
  return (
    <>
      {/* Decorative floating bubbles */}
      <FloatingBubbles />

      <Navbar />

      <main className="app">
        <Hero />
        <Projects />
        <Timeline />
        <Contact />
      </main>
    </>
  );
}
