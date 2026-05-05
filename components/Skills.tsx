"use client";
import { data } from "@/lib/data";

const colors: Record<string, { text: string; bg: string; border: string }> = {
  teal: {
    text: "var(--accent)",
    bg: "rgba(94,234,212,0.07)",
    border: "rgba(94,234,212,0.18)",
  },
  purple: {
    text: "var(--accent3)",
    bg: "rgba(167,139,250,0.07)",
    border: "rgba(167,139,250,0.18)",
  },
  pink: {
    text: "var(--accent2)",
    bg: "rgba(244,114,182,0.07)",
    border: "rgba(244,114,182,0.18)",
  },
};

export default function Skills() {
  return (
    <section
      id="skills"
      style={{ padding: "120px 2.5rem", position: "relative" }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "700px",
          height: "300px",
          background:
            "radial-gradient(ellipse,rgba(94,234,212,0.04) 0%,transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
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
          // Stack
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
          Deep, not{" "}
          <span style={{ color: "var(--accent)" }}>checkbox-deep.</span>
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
            gap: "16px",
          }}
        >
          {data.skills.map((group) => {
            const c = colors[group.color] || colors.teal;
            return (
              <div
                key={group.category}
                style={{
                  padding: "24px",
                  borderRadius: "16px",
                  background: "var(--card)",
                  border: "1px solid var(--border)",
                  transition: "border-color 0.25s",
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLElement).style.borderColor =
                    c.border)
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLElement).style.borderColor =
                    "var(--border)")
                }
              >
                <p
                  style={{
                    fontFamily: "DM Mono, monospace",
                    fontSize: "11px",
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    color: c.text,
                    marginBottom: "16px",
                  }}
                >
                  {group.category}
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                  {group.items.map((item) => (
                    <span
                      key={item}
                      style={{
                        padding: "5px 11px",
                        borderRadius: "99px",
                        background: c.bg,
                        border: `1px solid ${c.border}`,
                        fontFamily: "DM Mono, monospace",
                        fontSize: "11px",
                        color: c.text,
                      }}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
