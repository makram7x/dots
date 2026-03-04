"use client";

import { ArrowRight, Calendar } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

const typewriterWords = [
  "Marketing Strategy",
  "Brand Identity",
  "Performance Ads",
  "Social Media",
  "Web Development",
  "Media Production",
];

export default function Hero() {
  const [wordIndex, setWordIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const word = typewriterWords[wordIndex];
    let timeout;

    if (!isDeleting && displayed.length < word.length) {
      timeout = setTimeout(() => setDisplayed(word.slice(0, displayed.length + 1)), 80);
    } else if (!isDeleting && displayed.length === word.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 45);
    } else if (isDeleting && displayed.length === 0) {
      setIsDeleting(false);
      setWordIndex((i) => (i + 1) % typewriterWords.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, wordIndex]);

  return (
    <section
      id="home"
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      {/* Dot grid background */}
      <div
        className="dot-grid"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
        }}
      />

      {/* Blue radial glow */}
      <div
        className="hero-glow"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          pointerEvents: "none",
        }}
      />

      {/* Large icon mark watermark — right side */}
      <div
        style={{
          position: "absolute",
          right: "-80px",
          top: "50%",
          transform: "translateY(-50%)",
          zIndex: 1,
          pointerEvents: "none",
          opacity: 0.04,
        }}
      >
        <Image
          src="/logos-05.png"
          alt=""
          width={600}
          height={600}
          style={{ width: "600px", height: "auto", filter: "brightness(10)" }}
          aria-hidden="true"
        />
      </div>

      {/* Subtle top accent line */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "600px",
          height: "1px",
          background:
            "linear-gradient(90deg, transparent, rgba(59,130,246,0.5), transparent)",
          zIndex: 2,
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 3,
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "120px 24px 80px",
          width: "100%",
          textAlign: "center",
        }}
      >
        {/* Eyebrow badge with typewriter */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            padding: "6px 16px",
            borderRadius: "100px",
            border: "1px solid rgba(59,130,246,0.25)",
            background: "rgba(59,130,246,0.06)",
            marginBottom: "36px",
          }}
        >
          <span
            style={{
              width: "6px",
              height: "6px",
              borderRadius: "50%",
              background: "#3b82f6",
              display: "block",
              boxShadow: "0 0 6px rgba(59,130,246,0.8)",
            }}
          />
          <span
            style={{
              fontSize: "13px",
              fontWeight: "500",
              color: "#60a5fa",
              letterSpacing: "0.05em",
            }}
          >
            UAE & GCC Agency for{" "}
            <span style={{ color: "#fff", minWidth: "160px", display: "inline-block", textAlign: "left" }}>
              {displayed}
              <span
                style={{
                  display: "inline-block",
                  width: "1px",
                  height: "12px",
                  background: "#3b82f6",
                  marginLeft: "2px",
                  verticalAlign: "middle",
                  animation: "blink 1s step-end infinite",
                }}
              />
            </span>
          </span>
        </div>

        {/* Main headline */}
        <h1
          style={{
            fontSize: "clamp(36px, 6vw, 72px)",
            fontWeight: "800",
            lineHeight: "1.1",
            letterSpacing: "-0.02em",
            marginBottom: "28px",
            maxWidth: "900px",
            margin: "0 auto 28px",
          }}
        >
          The Marketing Agency That{" "}
          <span className="gradient-text">Connects Every Dot</span>{" "}
          to Drive Measurable Growth
        </h1>

        {/* Subheadline */}
        <p
          style={{
            fontSize: "clamp(16px, 2vw, 20px)",
            fontWeight: "500",
            color: "#60a5fa",
            marginBottom: "20px",
            letterSpacing: "0.01em",
          }}
        >
          Full-Service Digital Marketing, Branding & Web Development Agency in UAE & GCC.
        </p>

        {/* Description */}
        <p
          style={{
            fontSize: "clamp(15px, 1.5vw, 17px)",
            color: "#71717a",
            maxWidth: "620px",
            margin: "0 auto 48px",
            lineHeight: "1.75",
          }}
        >
          At Dots Marketing Solutions, we transform brands into powerful market
          leaders through data-driven marketing strategy, high-converting
          campaigns, premium branding, and performance-focused digital
          solutions.
        </p>

        {/* CTA Buttons */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "14px",
          }}
        >
          <a
            href="#contact"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "14px 32px",
              borderRadius: "10px",
              background: "#3b82f6",
              color: "#fff",
              fontSize: "15px",
              fontWeight: "600",
              textDecoration: "none",
              transition: "all 0.2s",
              letterSpacing: "0.01em",
              boxShadow: "0 4px 24px rgba(59,130,246,0.3)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#2563eb";
              e.currentTarget.style.transform = "translateY(-1px)";
              e.currentTarget.style.boxShadow = "0 8px 32px rgba(59,130,246,0.4)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#3b82f6";
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 4px 24px rgba(59,130,246,0.3)";
            }}
          >
            <ArrowRight size={16} />
            Start Your Growth Journey
          </a>

          <a
            href="#contact"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "14px 32px",
              borderRadius: "10px",
              background: "transparent",
              color: "#fff",
              fontSize: "15px",
              fontWeight: "600",
              textDecoration: "none",
              transition: "all 0.2s",
              letterSpacing: "0.01em",
              border: "1px solid rgba(255,255,255,0.12)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(255,255,255,0.05)";
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)";
            }}
          >
            <Calendar size={16} />
            Request a Consultation
          </a>
        </div>

        {/* Stat strip */}
        <div
          style={{
            marginTop: "48px",
            display: "inline-flex",
            alignItems: "center",
            gap: "24px",
            padding: "12px 28px",
            borderRadius: "100px",
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.07)",
          }}
        >
          {[
            { value: "50+", label: "Brands" },
            { value: "200+", label: "Campaigns" },
            { value: "UAE & GCC", label: "Coverage" },
          ].map((stat, i, arr) => (
            <span key={stat.label} style={{ display: "inline-flex", alignItems: "center", gap: "24px" }}>
              <span style={{ textAlign: "center" }}>
                <span style={{ fontSize: "14px", fontWeight: "700", color: "#fff", display: "block" }}>
                  {stat.value}
                </span>
                <span style={{ fontSize: "11px", color: "#52525b", letterSpacing: "0.06em", textTransform: "uppercase" }}>
                  {stat.label}
                </span>
              </span>
              {i < arr.length - 1 && (
                <span style={{ width: "1px", height: "28px", background: "rgba(255,255,255,0.08)", display: "inline-block" }} />
              )}
            </span>
          ))}
        </div>

        {/* Scroll hint */}
        <div
          style={{
            marginTop: "60px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "8px",
            opacity: 0.35,
          }}
        >
          <span style={{ fontSize: "12px", color: "#fff", letterSpacing: "0.1em" }}>
            SCROLL
          </span>
          <div
            style={{
              width: "1px",
              height: "40px",
              background: "linear-gradient(180deg, rgba(255,255,255,0.5), transparent)",
            }}
          />
        </div>
      </div>

      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>
    </section>
  );
}
