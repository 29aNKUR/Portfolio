"use client";
import { useEffect, useState } from "react";
import { data } from "@/lib/data";

const roles = [
  "Senior Full Stack Engineer",
  "AI-Native Builder",
  "React · Next.js · TypeScript",
  "Node.js · AWS · LLM",
];

const GH = () => (
  <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

const LI = () => (
  <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const ML = () => (
  <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
    <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
  </svg>
);

export default function Hero() {
  const [ri, setRi] = useState(0);
  const [text, setText] = useState("");
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const target = roles[ri];
    if (typing) {
      if (text.length < target.length) {
        const t = setTimeout(
          () => setText(target.slice(0, text.length + 1)),
          48,
        );
        return () => clearTimeout(t);
      } else {
        const t = setTimeout(() => setTyping(false), 2200);
        return () => clearTimeout(t);
      }
    } else {
      if (text.length > 0) {
        const t = setTimeout(() => setText(text.slice(0, -1)), 26);
        return () => clearTimeout(t);
      } else {
        setRi((i) => (i + 1) % roles.length);
        setTyping(true);
      }
    }
  }, [text, typing, ri]);

  const socials = [
    { icon: GH, href: data.github, label: "GitHub" },
    { icon: LI, href: data.linkedin, label: "LinkedIn" },
    { icon: ML, href: `mailto:${data.email}`, label: "Email" },
  ];

  return (
    <section
      id="home"
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "100px 2.5rem 80px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Grid bg */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          backgroundImage:
            "linear-gradient(rgba(94,234,212,0.025) 1px,transparent 1px),linear-gradient(90deg,rgba(94,234,212,0.025) 1px,transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />
      {/* Orb teal */}
      <div
        style={{
          position: "absolute",
          top: "-15%",
          left: "-8%",
          width: "560px",
          height: "560px",
          background:
            "radial-gradient(circle,rgba(94,234,212,0.07) 0%,transparent 65%)",
          pointerEvents: "none",
          borderRadius: "50%",
        }}
      />
      {/* Orb purple */}
      <div
        style={{
          position: "absolute",
          bottom: "-10%",
          right: "-5%",
          width: "480px",
          height: "480px",
          background:
            "radial-gradient(circle,rgba(167,139,250,0.07) 0%,transparent 65%)",
          pointerEvents: "none",
          borderRadius: "50%",
        }}
      />

      <div style={{ position: "relative", maxWidth: "900px" }}>
        {/* Eyebrow */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            marginBottom: "28px",
            animation: "fadeUp 0.5s ease both",
            animationDelay: "0.1s",
          }}
        >
          <span
            style={{
              width: "8px",
              height: "8px",
              borderRadius: "50%",
              background: "var(--accent)",
              boxShadow: "0 0 10px var(--accent)",
              display: "inline-block",
              flexShrink: 0,
            }}
          />
          <span
            style={{
              fontFamily: "DM Mono, monospace",
              fontSize: "12px",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "var(--accent)",
            }}
          >
            Pune, India · Open to Remote
          </span>
        </div>

        {/* Name */}
        <h1
          style={{
            fontFamily: "Syne, sans-serif",
            fontWeight: 800,
            letterSpacing: "-0.03em",
            fontSize: "clamp(3.8rem, 11vw, 8.5rem)",
            lineHeight: 0.95,
            marginBottom: "28px",
            animation: "fadeUp 0.5s ease both",
            animationDelay: "0.2s",
          }}
        >
          <span style={{ color: "var(--text)", display: "block" }}>ANKUR</span>
          <span
            style={{
              display: "block",
              background:
                "linear-gradient(120deg, var(--accent) 0%, var(--accent3) 55%, var(--accent2) 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            SEMLE
          </span>
        </h1>

        {/* Typewriter */}
        <div
          style={{
            marginBottom: "24px",
            animation: "fadeUp 0.5s ease both",
            animationDelay: "0.3s",
          }}
        >
          <span
            style={{
              fontFamily: "DM Mono, monospace",
              fontSize: "clamp(1rem, 2.2vw, 1.35rem)",
              color: "var(--muted)",
            }}
          >
            {"> "}
            {text}
            <span className="blink" style={{ color: "var(--accent)" }}>
              _
            </span>
          </span>
        </div>

        {/* Tagline */}
        <p
          style={{
            fontSize: "1.05rem",
            color: "var(--muted)",
            lineHeight: 1.75,
            maxWidth: "580px",
            marginBottom: "48px",
            animation: "fadeUp 0.5s ease both",
            animationDelay: "0.4s",
          }}
        >
          I ship products that make money — not just features.{" "}
          <span style={{ color: "var(--text)" }}>
            $1M+ revenue. 600K+ daily users.
          </span>{" "}
          React · Next.js · TypeScript · Node.js · AWS · AI/LLM in production.
        </p>

        {/* Stats row */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "12px",
            marginBottom: "48px",
            animation: "fadeUp 0.5s ease both",
            animationDelay: "0.5s",
          }}
        >
          {data.stats.map((s, i) => (
            <div
              key={s.value}
              style={{
                padding: "14px 20px",
                borderRadius: "12px",
                background:
                  i % 2 === 0
                    ? "rgba(94,234,212,0.07)"
                    : "rgba(167,139,250,0.07)",
                border: `1px solid ${i % 2 === 0 ? "rgba(94,234,212,0.18)" : "rgba(167,139,250,0.18)"}`,
                minWidth: "120px",
              }}
            >
              <div
                style={{
                  fontFamily: "Syne, sans-serif",
                  fontWeight: 800,
                  fontSize: "1.6rem",
                  color: i % 2 === 0 ? "var(--accent)" : "var(--accent3)",
                  lineHeight: 1,
                }}
              >
                {s.value}
              </div>
              <div
                style={{
                  fontSize: "12px",
                  color: "var(--muted)",
                  marginTop: "5px",
                  lineHeight: 1.3,
                }}
              >
                {s.label}
              </div>
            </div>
          ))}
        </div>

        {/* CTAs + Socials */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "16px",
            animation: "fadeUp 0.5s ease both",
            animationDelay: "0.6s",
          }}
        >
          <a
            href="#contact"
            style={{
              padding: "12px 28px",
              borderRadius: "99px",
              background: "var(--accent)",
              color: "#000",
              fontFamily: "DM Sans, sans-serif",
              fontSize: "15px",
              fontWeight: 600,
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
            Get in touch
          </a>

          <a
            href="#projects"
            style={{
              padding: "12px 28px",
              borderRadius: "99px",
              border: "1px solid rgba(241,245,249,0.15)",
              color: "var(--text)",
              fontFamily: "DM Sans, sans-serif",
              fontSize: "15px",
              textDecoration: "none",
              transition: "border-color 0.2s",
            }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLElement).style.borderColor =
                "rgba(241,245,249,0.35)")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLElement).style.borderColor =
                "rgba(241,245,249,0.15)")
            }
          >
            View projects
          </a>

          {/* Divider */}
          <div
            style={{
              width: "1px",
              height: "28px",
              background: "var(--border)",
            }}
          />

          {/* Social icons */}
          {socials.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              style={{
                width: "42px",
                height: "42px",
                borderRadius: "10px",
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
                  "rgba(94,234,212,0.4)";
                (e.currentTarget as HTMLElement).style.color = "var(--accent)";
                (e.currentTarget as HTMLElement).style.background =
                  "rgba(94,234,212,0.07)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor =
                  "var(--border)";
                (e.currentTarget as HTMLElement).style.color = "var(--muted)";
                (e.currentTarget as HTMLElement).style.background =
                  "transparent";
              }}
            >
              <Icon />
            </a>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        style={{
          position: "absolute",
          bottom: "32px",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "6px",
          color: "var(--subtle)",
          animation: "float 2.5s ease-in-out infinite",
        }}
      >
        <span
          style={{
            fontFamily: "DM Mono, monospace",
            fontSize: "10px",
            letterSpacing: "0.12em",
          }}
        >
          SCROLL
        </span>
        <svg
          width="14"
          height="14"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </div>
    </section>
  );
}
