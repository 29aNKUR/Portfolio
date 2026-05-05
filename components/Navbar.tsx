"use client";
import { useState, useEffect } from "react";
import { data } from "@/lib/data";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Stack" },
  { href: "#experience", label: "Work" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        padding: "0 2.5rem",
        height: "64px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        transition: "all 0.3s ease",
        background: scrolled ? "rgba(9,9,15,0.9)" : "transparent",
        backdropFilter: scrolled ? "blur(24px)" : "none",
        borderBottom: scrolled
          ? "1px solid rgba(31,31,53,0.8)"
          : "1px solid transparent",
      }}
    >
      <a
        href="#"
        style={{
          fontFamily: "DM Mono, monospace",
          fontSize: "14px",
          fontWeight: 500,
          color: "var(--accent)",
          textDecoration: "none",
        }}
      >
        AS<span className="blink">_</span>
      </a>

      <div style={{ display: "flex", alignItems: "center", gap: "2rem" }}>
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            style={{
              fontFamily: "DM Sans, sans-serif",
              fontSize: "14px",
              color: "var(--muted)",
              textDecoration: "none",
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted)")}
          >
            {l.label}
          </a>
        ))}
        <a
          href={`mailto:${data.email}`}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            padding: "7px 16px",
            borderRadius: "99px",
            background: "rgba(94,234,212,0.1)",
            border: "1px solid rgba(94,234,212,0.25)",
            color: "var(--accent)",
            fontSize: "13px",
            fontFamily: "DM Mono, monospace",
            textDecoration: "none",
            transition: "all 0.2s",
          }}
          onMouseEnter={(e) =>
            ((e.currentTarget as HTMLElement).style.background =
              "rgba(94,234,212,0.18)")
          }
          onMouseLeave={(e) =>
            ((e.currentTarget as HTMLElement).style.background =
              "rgba(94,234,212,0.1)")
          }
        >
          <span
            style={{
              width: "7px",
              height: "7px",
              borderRadius: "50%",
              background: "var(--accent)",
              boxShadow: "0 0 6px var(--accent)",
              display: "inline-block",
            }}
          />
          Available
        </a>
      </div>
    </nav>
  );
}
