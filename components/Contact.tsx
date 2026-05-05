"use client";
import { data } from "@/lib/data";

const GH = () => (
  <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

const LI = () => (
  <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const ML = () => (
  <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
    <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
  </svg>
);

const PIN = () => (
  <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
  </svg>
);

export default function Contact() {
  const cards = [
    {
      icon: ML,
      label: "Email",
      value: data.email,
      href: `mailto:${data.email}`,
      rgb: "94,234,212",
    },
    {
      icon: LI,
      label: "LinkedIn",
      value: "ankursemle",
      href: data.linkedin,
      rgb: "167,139,250",
    },
    {
      icon: GH,
      label: "GitHub",
      value: "29aNKUR",
      href: data.github,
      rgb: "244,114,182",
    },
    {
      icon: PIN,
      label: "Location",
      value: "Pune, India",
      href: "#",
      rgb: "94,234,212",
    },
  ];

  return (
    <>
      <section
        id="contact"
        style={{ padding: "120px 2.5rem", position: "relative" }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse 55% 50% at 50% 60%,rgba(94,234,212,0.05) 0%,transparent 70%)",
            pointerEvents: "none",
          }}
        />

        <div
          style={{
            maxWidth: "800px",
            margin: "0 auto",
            textAlign: "center",
            position: "relative",
          }}
        >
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
            // Contact
          </p>
          <h2
            style={{
              fontFamily: "Syne, sans-serif",
              fontWeight: 800,
              fontSize: "clamp(2.5rem, 7vw, 5.5rem)",
              letterSpacing: "-0.03em",
              lineHeight: 1.0,
              marginBottom: "20px",
            }}
          >
            Let&apos;s build
            <br />
            <span style={{ color: "var(--accent)" }}>something real.</span>
          </h2>
          <p
            style={{
              fontSize: "15px",
              color: "var(--muted)",
              lineHeight: 1.8,
              maxWidth: "480px",
              margin: "0 auto 56px",
            }}
          >
            Open to senior/staff full-stack and AI engineering roles.
            Remote-first. Available immediately.
          </p>

          {/* Contact cards */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fill, minmax(min(100%, 180px), 1fr))",
              gap: "12px",
              marginBottom: "48px",
            }}
          >
            {cards.map(({ icon: Icon, label, value, href, rgb }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "16px 18px",
                  borderRadius: "14px",
                  textDecoration: "none",
                  background: `rgba(${rgb},0.06)`,
                  border: `1px solid rgba(${rgb},0.2)`,
                  transition: "transform 0.2s, box-shadow 0.2s",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.transform =
                    "translateY(-3px)";
                  (e.currentTarget as HTMLElement).style.boxShadow =
                    `0 12px 32px rgba(${rgb},0.12)`;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.transform =
                    "translateY(0)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "none";
                }}
              >
                <span style={{ color: `rgba(${rgb},0.9)`, flexShrink: 0 }}>
                  <Icon />
                </span>
                <div style={{ textAlign: "left", minWidth: 0 }}>
                  <p
                    style={{
                      fontFamily: "DM Mono, monospace",
                      fontSize: "10px",
                      color: "var(--subtle)",
                      marginBottom: "2px",
                    }}
                  >
                    {label}
                  </p>
                  <p
                    style={{
                      fontSize: "13px",
                      color: "var(--text)",
                      fontWeight: 500,
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {value}
                  </p>
                </div>
              </a>
            ))}
          </div>

          {/* Big CTA */}
          <a
            href={`mailto:${data.email}?subject=Opportunity — Senior Full Stack Engineer`}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              padding: "16px 36px",
              borderRadius: "99px",
              background: "var(--accent)",
              color: "#000",
              fontFamily: "Syne, sans-serif",
              fontSize: "16px",
              fontWeight: 700,
              textDecoration: "none",
              transition: "opacity 0.2s, transform 0.2s",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.opacity = "0.88";
              (e.currentTarget as HTMLElement).style.transform = "scale(1.03)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.opacity = "1";
              (e.currentTarget as HTMLElement).style.transform = "scale(1)";
            }}
          >
            <ML />
            Get in touch
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer
        style={{
          padding: "28px 2.5rem",
          borderTop: "1px solid var(--border)",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "12px",
        }}
      >
        <span
          style={{
            fontFamily: "DM Mono, monospace",
            fontSize: "11px",
            color: "var(--subtle)",
            letterSpacing: "0.06em",
          }}
        >
          ANKUR SEMLE · PUNE, INDIA
        </span>
        <span
          style={{
            fontFamily: "DM Mono, monospace",
            fontSize: "11px",
            color: "var(--subtle)",
            letterSpacing: "0.06em",
          }}
        >
          BUILT WITH NEXT.JS · TYPESCRIPT · TAILWIND · VERCEL
        </span>
        <span
          style={{
            fontFamily: "DM Mono, monospace",
            fontSize: "11px",
            color: "var(--subtle)",
          }}
        >
          © {new Date().getFullYear()}
        </span>
      </footer>
    </>
  );
}
