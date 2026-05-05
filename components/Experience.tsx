"use client";
import { data } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" style={{ padding: "120px 2.5rem" }}>
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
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
          // Experience
        </p>
        <h2
          style={{
            fontFamily: "Syne, sans-serif",
            fontWeight: 700,
            fontSize: "clamp(2rem, 4vw, 3rem)",
            letterSpacing: "-0.025em",
            lineHeight: 1.1,
            marginBottom: "60px",
          }}
        >
          Where I&apos;ve{" "}
          <span style={{ color: "var(--accent)" }}>shipped.</span>
        </h2>

        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          {data.experience.map((exp, i) => (
            <div
              key={i}
              style={{
                padding: "32px 36px",
                borderRadius: "20px",
                background: "var(--card)",
                border: `1px solid ${exp.current ? "rgba(94,234,212,0.3)" : "var(--border)"}`,
              }}
            >
              {/* Header */}
              <div
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: "12px",
                  marginBottom: "6px",
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      flexWrap: "wrap",
                    }}
                  >
                    <h3
                      style={{
                        fontFamily: "Syne, sans-serif",
                        fontWeight: 700,
                        fontSize: "1.2rem",
                        color: "var(--text)",
                      }}
                    >
                      {exp.role}
                    </h3>
                    {exp.current && (
                      <span
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "6px",
                          padding: "3px 10px",
                          borderRadius: "99px",
                          fontFamily: "DM Mono, monospace",
                          fontSize: "11px",
                          background: "rgba(94,234,212,0.1)",
                          border: "1px solid rgba(94,234,212,0.3)",
                          color: "var(--accent)",
                        }}
                      >
                        <span
                          style={{
                            width: "6px",
                            height: "6px",
                            borderRadius: "50%",
                            background: "var(--accent)",
                            display: "inline-block",
                          }}
                        />
                        Current
                      </span>
                    )}
                  </div>
                  <p style={{ fontSize: "14px", marginTop: "4px" }}>
                    <span style={{ color: "var(--accent)", fontWeight: 600 }}>
                      {exp.company}
                    </span>
                    <span style={{ color: "var(--muted)" }}>
                      {" "}
                      · {exp.client}
                    </span>
                  </p>
                </div>
                <div style={{ textAlign: "right", flexShrink: 0 }}>
                  <p
                    style={{
                      fontFamily: "DM Mono, monospace",
                      fontSize: "12px",
                      color: "var(--muted)",
                    }}
                  >
                    {exp.period}
                  </p>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "var(--subtle)",
                      marginTop: "2px",
                    }}
                  >
                    {exp.location}
                  </p>
                </div>
              </div>

              {/* Stack */}
              <p
                style={{
                  fontFamily: "DM Mono, monospace",
                  fontSize: "11px",
                  color: "var(--subtle)",
                  marginBottom: "24px",
                  paddingBottom: "20px",
                  borderBottom: "1px solid var(--border)",
                }}
              >
                {exp.stack}
              </p>

              {/* Impact highlights */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                  marginBottom: exp.bullets.length ? "12px" : 0,
                }}
              >
                {exp.highlights.map((h, hi) => (
                  <div key={hi} style={{ display: "flex", gap: "12px" }}>
                    <span
                      style={{
                        color: "var(--accent)",
                        marginTop: "1px",
                        flexShrink: 0,
                        fontSize: "14px",
                      }}
                    >
                      ▸
                    </span>
                    <p
                      style={{
                        fontSize: "14px",
                        lineHeight: 1.7,
                        color: "var(--muted)",
                      }}
                    >
                      <strong style={{ color: "#4ade80", fontWeight: 600 }}>
                        {h.metric}
                      </strong>
                      {h.detail}
                    </p>
                  </div>
                ))}
              </div>

              {/* Regular bullets */}
              {exp.bullets.map((b, bi) => (
                <div
                  key={bi}
                  style={{ display: "flex", gap: "12px", marginTop: "8px" }}
                >
                  <span
                    style={{
                      color: "var(--border)",
                      flexShrink: 0,
                      fontSize: "14px",
                      marginTop: "1px",
                    }}
                  >
                    ▸
                  </span>
                  <p
                    style={{
                      fontSize: "14px",
                      lineHeight: 1.7,
                      color: "var(--subtle)",
                    }}
                  >
                    {b}
                  </p>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
