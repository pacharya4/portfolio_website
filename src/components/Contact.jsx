import React, { useState } from "react";
import { supabase } from "../lib/supabaseClient";

export default function Contact() {
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("");
    setLoading(true);

    const form = e.currentTarget;
    const formData = new FormData(form);

    const name = (formData.get("name") || "").toString().trim();
    const email = (formData.get("email") || "").toString().trim();
    const message = (formData.get("message") || "").toString().trim();
    const file = formData.get("resume");

    try {
      if (!name || !email || !message) {
        throw new Error("Please fill out name, email, and message.");
      }

      let resumePath = null;

      // 1) Upload resume (optional)
      if (file && file instanceof File && file.size > 0) {
        const isPdf =
          file.type === "application/pdf" ||
          file.name.toLowerCase().endsWith(".pdf");

        if (!isPdf) throw new Error("Resume must be a PDF file.");

        // (Optional) small size guard (5MB)
        const maxBytes = 5 * 1024 * 1024;
        if (file.size > maxBytes) throw new Error("Resume must be under 5MB.");

        const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
        const uniquePath = `uploads/${Date.now()}_${crypto.randomUUID()}_${safeName}`;

        const { error: uploadError } = await supabase.storage
          .from("resumes")
          .upload(uniquePath, file, {
            contentType: "application/pdf",
            upsert: false,
          });

        if (uploadError) throw uploadError;

        resumePath = uniquePath;
      }

      // 2) Insert submission in DB
      const { error: insertError } = await supabase.from("submissions").insert([
        {
          name,
          email,
          message,
          resume_path: resumePath,
        },
      ]);

      if (insertError) throw insertError;

      setStatus("✅ Sent! Thanks — I’ll get back to you soon.");
      form.reset();
    } catch (err) {
      setStatus(`❌ ${err?.message || "Something went wrong."}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="section section-contact">
      <div className="section-header">
        <h2>Contact</h2>
        <p>Send me a message and optionally attach a PDF resume.</p>
      </div>

      <div className="contact-grid">
        <div className="contact-card">
          <h3>Socials</h3>
          <p>Find me here:</p>

          <div className="social-links">
            <a className="btn social-btn" href="https://linkedin.com" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a className="btn social-btn" href="https://github.com" target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a className="btn social-btn" href="https://x.com" target="_blank" rel="noreferrer">
              X
            </a>
          </div>
        </div>

        <div className="contact-card">
          <h3>Message me</h3>

          <form className="contact-form" onSubmit={handleSubmit}>
            <label>
              Name
              <input name="name" required />
            </label>

            <label>
              Email
              <input name="email" type="email" required />
            </label>

            <label>
              Message
              <textarea name="message" rows="5" required />
            </label>

            <label className="file-label">
              Resume (PDF, optional)
              <input name="resume" type="file" accept="application/pdf" />
            </label>

            <button className="btn btn-primary" type="submit" disabled={loading}>
              {loading ? "Sending..." : "Send"}
            </button>

            {status && <div className="status-text">{status}</div>}
          </form>
        </div>
      </div>
    </section>
  );
}
