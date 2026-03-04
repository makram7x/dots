"use client";

import { Eye, MousePointerClick, Users, Award } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const results = [
  {
    icon: Eye,
    targetNum: 3,
    suffix: "x",
    label: "Increased Online Visibility",
    desc: "Average visibility growth across client campaigns",
  },
  {
    icon: MousePointerClick,
    prefix: "↑",
    targetNum: 68,
    suffix: "%",
    label: "Higher Conversion Rates",
    desc: "Improvement in qualified conversion across channels",
  },
  {
    icon: Users,
    targetNum: 5,
    suffix: "x",
    label: "Qualified Lead Generation",
    desc: "More relevant leads at lower cost per acquisition",
  },
  {
    icon: Award,
    prefix: "↑",
    targetNum: 90,
    suffix: "%",
    label: "Improved Brand Authority",
    desc: "Growth in brand perception and digital presence",
  },
];

function AnimatedCounter({ targetNum, prefix = "", suffix = "" }) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;

    const duration = 1800;
    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * targetNum));
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  }, [started, targetNum]);

  return (
    <span ref={ref}>
      {prefix}{count}{suffix}
    </span>
  );
}

export default function Results() {
  return (
    <section
      id="results"
      style={{
        padding: "120px 24px",
        background: "#0a0a0a",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background pattern */}
      <div
        className="dot-grid"
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.4,
          zIndex: 0,
        }}
      />

      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "72px" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              marginBottom: "20px",
            }}
          >
            <div
              style={{
                width: "24px",
                height: "2px",
                background: "#3b82f6",
                borderRadius: "2px",
              }}
            />
            <span
              style={{
                fontSize: "12px",
                fontWeight: "600",
                color: "#3b82f6",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
              }}
            >
              Results That Matter
            </span>
            <div
              style={{
                width: "24px",
                height: "2px",
                background: "#3b82f6",
                borderRadius: "2px",
              }}
            />
          </div>

          <h2
            style={{
              fontSize: "clamp(28px, 4vw, 46px)",
              fontWeight: "800",
              letterSpacing: "-0.02em",
              color: "#fff",
              marginBottom: "16px",
            }}
          >
            Growth is{" "}
            <span style={{ color: "#3b82f6" }}>Measured.</span> Not Assumed.
          </h2>

          <p
            style={{
              fontSize: "16px",
              color: "#71717a",
              maxWidth: "480px",
              margin: "0 auto",
              lineHeight: "1.7",
            }}
          >
            We help brands achieve tangible, trackable outcomes across every
            dimension of digital performance.
          </p>
        </div>

        {/* Metrics grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "16px",
            marginBottom: "60px",
          }}
        >
          {results.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="card-glow"
                style={{
                  padding: "40px 32px",
                  borderRadius: "16px",
                  background: "#111111",
                  border: "1px solid rgba(255,255,255,0.06)",
                  textAlign: "center",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "16px",
                }}
              >
                <div
                  style={{
                    width: "52px",
                    height: "52px",
                    borderRadius: "14px",
                    background: "rgba(59,130,246,0.1)",
                    border: "1px solid rgba(59,130,246,0.15)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Icon size={22} color="#3b82f6" strokeWidth={1.75} />
                </div>

                <div
                  style={{
                    fontSize: "48px",
                    fontWeight: "800",
                    color: "#3b82f6",
                    letterSpacing: "-0.03em",
                    lineHeight: "1",
                  }}
                >
                  <AnimatedCounter
                    targetNum={item.targetNum}
                    prefix={item.prefix}
                    suffix={item.suffix}
                  />
                </div>

                <div>
                  <div
                    style={{
                      fontSize: "15px",
                      fontWeight: "700",
                      color: "#fff",
                      marginBottom: "6px",
                    }}
                  >
                    {item.label}
                  </div>
                  <div
                    style={{
                      fontSize: "13px",
                      color: "#71717a",
                      lineHeight: "1.6",
                    }}
                  >
                    {item.desc}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA banner */}
        <div
          style={{
            padding: "48px 48px",
            borderRadius: "20px",
            background: "linear-gradient(135deg, rgba(59,130,246,0.12), rgba(59,130,246,0.05))",
            border: "1px solid rgba(59,130,246,0.2)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "24px",
          }}
        >
          <div>
            <h3
              style={{
                fontSize: "24px",
                fontWeight: "700",
                color: "#fff",
                marginBottom: "8px",
                letterSpacing: "-0.01em",
              }}
            >
              Ready to see these results for your brand?
            </h3>
            <p style={{ fontSize: "15px", color: "#71717a" }}>
              Let&apos;s build your growth system together.
            </p>
          </div>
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
              whiteSpace: "nowrap",
              transition: "all 0.2s",
              boxShadow: "0 4px 20px rgba(59,130,246,0.25)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#2563eb";
              e.currentTarget.style.transform = "translateY(-1px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#3b82f6";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            Start Your Journey
          </a>
        </div>
      </div>
    </section>
  );
}
