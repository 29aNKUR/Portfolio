"use client";
import { data } from "@/lib/data";

const EL = () => (
  <svg
    width="15"
    height="15"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    viewBox="0 0 24 24"
  >
    <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" />
  </svg>
);

const GH = () => (
  <svg width="15" height="15" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

const colorMap: Record<string, { c: string; bg: string; border: string }> = {
  teal: {
    c: "var(--accent)",
    bg: "rgba(94,234,212,0.06)",
    border: "rgba(94,234,212,0.2)",
  },
  purple: {
    c: "var(--accent3)",
    bg: "rgba(167,139,250,0.06)",
    border: "rgba(167,139,250,0.2)",
  },
};

export default function Projects() {
  return (
    <section
      id="projects"
      style={{ padding: "120px 2.5rem", position: "relative" }}
    >
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "600px",
          height: "280px",
          background:
            "radial-gradient(ellipse,rgba(167,139,250,0.04) 0%,transparent 70%)",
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
          // Projects
        </p>
        <h2
          style={{
            fontFamily: "Syne, sans-serif",
            fontWeight: 700,
            fontSize: "clamp(2rem, 4vw, 3rem)",
            letterSpacing: "-0.025em",
            lineHeight: 1.1,
            marginBottom: "12px",
          }}
        >
          Live in <span style={{ color: "var(--accent)" }}>production.</span>
        </h2>
        <p
          style={{
            fontSize: "15px",
            color: "var(--muted)",
            marginBottom: "56px",
          }}
        >
          Not demos. Not tutorials. Real apps, deployed, working right now.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fill, minmax(min(100%, 480px), 1fr))",
            gap: "20px",
          }}
        >
          {data.projects.map((p) => {
            const c = colorMap[p.color] || colorMap.teal;
            return (
              <div
                key={p.name}
                style={{
                  padding: "32px",
                  borderRadius: "20px",
                  background: c.bg,
                  border: `1px solid ${c.border}`,
                  display: "flex",
                  flexDirection: "column",
                  transition: "transform 0.25s, box-shadow 0.25s",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.transform =
                    "translateY(-4px)";
                  (e.currentTarget as HTMLElement).style.boxShadow =
                    `0 20px 60px ${c.bg.replace("0.06", "0.15")}`;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.transform =
                    "translateY(0)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "none";
                }}
              >
                {/* Top row */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "24px",
                  }}
                >
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      padding: "4px 12px",
                      borderRadius: "99px",
                      background: c.bg,
                      border: `1px solid ${c.border}`,
                      fontFamily: "DM Mono, monospace",
                      fontSize: "11px",
                      color: c.c,
                    }}
                  >
                    <span
                      style={{
                        width: "6px",
                        height: "6px",
                        borderRadius: "50%",
                        background: c.c,
                        display: "inline-block",
                      }}
                    />
                    {p.year} · Live
                  </span>

                  <div style={{ display: "flex", gap: "8px" }}>
                    {[
                      { icon: GH, href: p.github, label: "GitHub" },
                      { icon: EL, href: p.live, label: "Live" },
                    ].map(({ icon: Icon, href, label }) => (
                      <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={label}
                        style={{
                          width: "36px",
                          height: "36px",
                          borderRadius: "8px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          border: "1px solid var(--border)",
                          color: "var(--muted)",
                          textDecoration: "none",
                          transition: "all 0.2s",
                        }}
                        onMouseEnter={(e) => {
                          (e.currentTarget as HTMLElement).style.borderColor =
                            c.border;
                          (e.currentTarget as HTMLElement).style.color = c.c;
                          (e.currentTarget as HTMLElement).style.background =
                            c.bg;
                        }}
                        onMouseLeave={(e) => {
                          (e.currentTarget as HTMLElement).style.borderColor =
                            "var(--border)";
                          (e.currentTarget as HTMLElement).style.color =
                            "var(--muted)";
                          (e.currentTarget as HTMLElement).style.background =
                            "transparent";
                        }}
                      >
                        <Icon />
                      </a>
                    ))}
                  </div>
                </div>

                <h3
                  style={{
                    fontFamily: "Syne, sans-serif",
                    fontWeight: 700,
                    fontSize: "1.4rem",
                    color: "var(--text)",
                    letterSpacing: "-0.01em",
                    marginBottom: "6px",
                  }}
                >
                  {p.name}
                </h3>
                <p
                  style={{
                    fontSize: "13px",
                    color: c.c,
                    fontWeight: 500,
                    marginBottom: "14px",
                  }}
                >
                  {p.tagline}
                </p>
                <p
                  style={{
                    fontSize: "14px",
                    color: "var(--muted)",
                    lineHeight: 1.75,
                    flexGrow: 1,
                    marginBottom: "24px",
                  }}
                >
                  {p.description}
                </p>

                {/* Tags */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                  {p.stack.map((t) => (
                    <span
                      key={t}
                      style={{
                        padding: "4px 10px",
                        borderRadius: "6px",
                        background: "rgba(255,255,255,0.04)",
                        border: "1px solid var(--border)",
                        fontFamily: "DM Mono, monospace",
                        fontSize: "11px",
                        color: "var(--subtle)",
                      }}
                    >
                      {t}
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
