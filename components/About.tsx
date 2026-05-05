"use client";
import { data } from "@/lib/data";

export default function About() {
  return (
    <section
      id="about"
      style={{ padding: "120px 2.5rem", position: "relative" }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(100%, 440px), 1fr))",
            gap: "80px",
            alignItems: "start",
          }}
        >
          {/* Left */}
          <div>
            <p
              style={{
                fontFamily: "DM Mono, monospace",
                fontSize: "11px",
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                color: "var(--accent)",
                marginBottom: "20px",
              }}
            >
              // About
            </p>
            <h2
              style={{
                fontFamily: "Syne, sans-serif",
                fontWeight: 700,
                fontSize: "clamp(2rem, 4vw, 3rem)",
                letterSpacing: "-0.025em",
                lineHeight: 1.1,
                marginBottom: "32px",
              }}
            >
              Engineer who ships,
              <br />
              <span style={{ color: "var(--accent)" }}>not just codes.</span>
            </h2>
            {data.about.split("\n\n").map((p, i) => (
              <p
                key={i}
                style={{
                  color: "var(--muted)",
                  lineHeight: 1.85,
                  fontSize: "15px",
                  marginBottom: "18px",
                }}
              >
                {p}
              </p>
            ))}
          </div>

          {/* Right — stats */}
          <div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "16px",
                marginBottom: "16px",
              }}
            >
              {data.stats.map((s, i) => (
                <div
                  key={s.value}
                  style={{
                    padding: "24px 22px",
                    borderRadius: "16px",
                    background:
                      i % 2 === 0
                        ? "rgba(94,234,212,0.05)"
                        : "rgba(167,139,250,0.05)",
                    border: `1px solid ${i % 2 === 0 ? "rgba(94,234,212,0.14)" : "rgba(167,139,250,0.14)"}`,
                  }}
                >
                  <div
                    style={{
                      fontFamily: "Syne, sans-serif",
                      fontWeight: 800,
                      fontSize: "2.2rem",
                      color: i % 2 === 0 ? "var(--accent)" : "var(--accent3)",
                      lineHeight: 1,
                      marginBottom: "8px",
                    }}
                  >
                    {s.value}
                  </div>
                  <div
                    style={{
                      fontSize: "13px",
                      fontWeight: 500,
                      color: "var(--text)",
                      marginBottom: "4px",
                    }}
                  >
                    {s.label}
                  </div>
                  <div style={{ fontSize: "11px", color: "var(--muted)" }}>
                    {s.sub}
                  </div>
                </div>
              ))}
            </div>

            {/* AI-native banner */}
            <div
              style={{
                padding: "18px 20px",
                borderRadius: "16px",
                background: "rgba(244,114,182,0.05)",
                border: "1px solid rgba(244,114,182,0.15)",
                display: "flex",
                alignItems: "center",
                gap: "14px",
              }}
            >
              <div style={{ fontSize: "24px", flexShrink: 0 }}>🤖</div>
              <div>
                <div
                  style={{
                    fontSize: "14px",
                    fontWeight: 500,
                    color: "var(--text)",
                    marginBottom: "3px",
                  }}
                >
                  AI-Native Engineer
                </div>
                <div style={{ fontSize: "12px", color: "var(--muted)" }}>
                  Claude Code · Cursor · Copilot — structured spec → generate →
                  verify → review
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
