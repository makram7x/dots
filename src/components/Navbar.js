"use client";

import { useState, useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";
import Image from "next/image";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Why Dots", href: "#why-dots" },
  { label: "Results", href: "#results" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isCompact, setIsCompact] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Measure the natural (uncompressed) width of all nav children once on mount,
  // then use ResizeObserver to switch to compact mode only when they genuinely don't fit.
  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    const children = Array.from(nav.children);

    // Save original inline styles
    const saved = children.map((c) => ({
      flexShrink: c.style.flexShrink,
      flexGrow: c.style.flexGrow,
      minWidth: c.style.minWidth,
    }));

    // Force each child to its intrinsic (max-content) size
    children.forEach((c) => {
      c.style.flexShrink = "0";
      c.style.flexGrow = "0";
      c.style.minWidth = "max-content";
    });

    // Trigger reflow so getBoundingClientRect is accurate
    nav.getBoundingClientRect();

    // Sum up the natural widths + left/right padding (24px × 2)
    const naturalWidth =
      children.reduce((sum, c) => sum + c.getBoundingClientRect().width, 0) + 48;

    // Restore
    children.forEach((c, i) => {
      c.style.flexShrink = saved[i].flexShrink;
      c.style.flexGrow = saved[i].flexGrow;
      c.style.minWidth = saved[i].minWidth;
    });

    const check = () => setIsCompact(nav.offsetWidth < naturalWidth);

    const ro = new ResizeObserver(check);
    ro.observe(nav);
    check();

    return () => ro.disconnect();
  }, []);

  // Close mobile menu when switching back to desktop layout
  useEffect(() => {
    if (!isCompact) setMenuOpen(false);
  }, [isCompact]);

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        transition: "all 0.3s ease",
        background: scrolled ? "rgba(8, 8, 8, 0.9)" : "transparent",
        borderBottom: scrolled
          ? "1px solid rgba(255,255,255,0.06)"
          : "1px solid transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
      }}
    >
      <nav
        ref={navRef}
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 24px",
          height: "72px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <a href="#home" style={{ display: "flex", alignItems: "center", textDecoration: "none" }}>
          <Image
            src="/logos-01.png"
            alt="Dots Marketing Solutions"
            width={160}
            height={44}
            priority
            style={{
              height: "38px",
              width: "auto",
              objectFit: "contain",
              filter: "brightness(1.6)",
            }}
          />
        </a>

        {/* Desktop links — hidden only when they genuinely don't fit */}
        <ul
          style={{
            display: isCompact ? "none" : "flex",
            alignItems: "center",
            gap: "36px",
            listStyle: "none",
            margin: 0,
            padding: 0,
          }}
        >
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                style={{
                  color: "#a1a1aa",
                  textDecoration: "none",
                  fontSize: "14px",
                  fontWeight: "500",
                  transition: "color 0.2s",
                  letterSpacing: "0.02em",
                  whiteSpace: "nowrap",
                }}
                onMouseEnter={(e) => (e.target.style.color = "#fff")}
                onMouseLeave={(e) => (e.target.style.color = "#a1a1aa")}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right side: CTA button (desktop) or hamburger (compact) */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          {!isCompact && (
            <a
              href="#contact"
              style={{
                padding: "10px 22px",
                borderRadius: "8px",
                background: "#3b82f6",
                color: "#fff",
                fontSize: "14px",
                fontWeight: "600",
                textDecoration: "none",
                transition: "background 0.2s",
                letterSpacing: "0.02em",
                whiteSpace: "nowrap",
              }}
              onMouseEnter={(e) => (e.target.style.background = "#2563eb")}
              onMouseLeave={(e) => (e.target.style.background = "#3b82f6")}
            >
              Get Started
            </a>
          )}

          {isCompact && (
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              style={{
                background: "none",
                border: "none",
                color: "#fff",
                cursor: "pointer",
                padding: "4px",
                display: "flex",
                alignItems: "center",
              }}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          )}
        </div>
      </nav>

      {/* Mobile menu dropdown */}
      {isCompact && menuOpen && (
        <div
          style={{
            background: "rgba(8,8,8,0.97)",
            borderTop: "1px solid rgba(255,255,255,0.06)",
            padding: "20px 24px 28px",
          }}
        >
          <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {navLinks.map((link) => (
              <li
                key={link.label}
                style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}
              >
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  style={{
                    display: "block",
                    padding: "14px 0",
                    color: "#a1a1aa",
                    textDecoration: "none",
                    fontSize: "15px",
                    fontWeight: "500",
                  }}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li style={{ marginTop: "20px" }}>
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                style={{
                  display: "block",
                  padding: "12px",
                  borderRadius: "8px",
                  background: "#3b82f6",
                  color: "#fff",
                  fontSize: "15px",
                  fontWeight: "600",
                  textDecoration: "none",
                  textAlign: "center",
                }}
              >
                Get Started
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
