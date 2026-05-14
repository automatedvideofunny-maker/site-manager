"use client";

import { useState } from "react";
import { createSite } from "../actions";

export default function AddSiteModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [content, setContent] = useState("");

  async function handleSubmit(formData: FormData) {
    const result = await createSite(formData);
    if (result?.error) {
      setError(result.error);
    } else {
      setIsOpen(false);
      setError(null);
      setContent("");
    }
  }

  return (
    <>
      <button 
        className="btn" 
        style={{ 
          background: "var(--accent)", 
          fontSize: "1.2rem", 
          padding: "0.5rem 1.5rem",
          display: "flex",
          alignItems: "center",
          gap: "0.5rem"
        }}
        onClick={() => setIsOpen(true)}
      >
        <span style={{ fontSize: "1.5rem", lineHeight: 1 }}>+</span> Add New Site
      </button>

      {isOpen && (
        <div className="modal-overlay" onClick={() => setIsOpen(false)}>
          <div className="modal-content glass animate-scale-in" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
              <h2 style={{ margin: 0 }}>Add Site from Notepad</h2>
              <button 
                onClick={() => setIsOpen(false)}
                style={{ background: "none", border: "none", color: "var(--foreground)", cursor: "pointer", fontSize: "1.5rem" }}
              >
                &times;
              </button>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem", height: "100%" }}>
              <form action={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                  <label htmlFor="name" style={{ fontSize: "0.9rem", fontWeight: "bold" }}>Site Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    placeholder="e.g. My Awesome Project" 
                    required 
                    className="glass"
                    style={{ padding: "0.8rem", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", background: "rgba(0,0,0,0.2)", color: "inherit" }}
                  />
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", flex: 1 }}>
                  <label htmlFor="content" style={{ fontSize: "0.9rem", fontWeight: "bold" }}>Notepad (HTML/CSS/JS Output)</label>
                  <textarea 
                    id="content" 
                    name="content" 
                    placeholder="Paste your code here..." 
                    required 
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    className="glass"
                    style={{ 
                      padding: "0.8rem", 
                      border: "1px solid rgba(255,255,255,0.1)", 
                      borderRadius: "8px", 
                      background: "rgba(0,0,0,0.2)", 
                      color: "inherit",
                      fontFamily: "monospace",
                      resize: "none",
                      height: "400px"
                    }}
                  ></textarea>
                </div>

                {error && <p style={{ color: "var(--error)", fontSize: "0.9rem" }}>{error}</p>}

                <button type="submit" className="btn" style={{ background: "var(--accent)", padding: "1rem", marginTop: "0.5rem" }}>
                  Publish Site
                </button>
              </form>

              <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                <label style={{ fontSize: "0.9rem", fontWeight: "bold" }}>Live Preview</label>
                <div 
                  className="glass" 
                  style={{ 
                    flex: 1, 
                    background: "white", 
                    borderRadius: "8px", 
                    overflow: "hidden",
                    border: "1px solid rgba(255,255,255,0.1)",
                    minHeight: "400px"
                  }}
                >
                  <iframe 
                    title="Live Preview"
                    srcDoc={content}
                    style={{ width: "100%", height: "100%", border: "none" }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.7);
          backdrop-filter: blur(5px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          padding: 1rem;
        }
        .modal-content {
          width: 100%;
          max-width: 1000px;
          padding: 2rem;
          max-height: 90vh;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
        }
        @media (max-width: 768px) {
          .modal-content > div:nth-child(2) {
            grid-template-columns: 1fr !important;
          }
        }
        .animate-scale-in {
          animation: scaleIn 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }
        @keyframes scaleIn {
          from { transform: scale(0.95); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </>
  );
}
