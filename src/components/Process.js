"use client";

import { Search, Map, Zap, Rocket, BarChart2 } from "lucide-react";
import useScrollReveal from "@/hooks/useScrollReveal";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Discovery & Audit",
    description:
      "We dive deep into your brand, audience, competitors, and current performance to identify opportunities and gaps.",
  },
  {
    number: "02",
    icon: Map,
    title: "Strategy & Planning",
    description:
      "We build a tailored roadmap with clear milestones, channel mix, messaging framework, and KPIs aligned to your goals.",
  },
  {
    number: "03",
    icon: Zap,
    title: "Creative Execution",
    description:
      "Our creative team brings the strategy to life — content, ads, visuals, copy — all crafted to capture attention and convert.",
  },
  {
    number: "04",
    icon: Rocket,
    title: "Launch & Optimize",
    description:
      "We go live, monitor performance in real time, and continuously test and optimize to maximize results.",
  },
  {
    number: "05",
    icon: BarChart2,
    title: "Report & Scale",
    description:
      "Transparent reporting on every metric that matters — then we scale what works to compound your growth.",
  },
];

function StepCard({ step, index }) {
  const ref = useScrollReveal({ delay: index * 100, threshold: 0.1 });
  const Icon = step.icon;

  return (
    <div
      ref={ref}
      style={{
        flex: "1",
        minWidth: "180px",
        maxWidth: "220px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        position: "relative",
        zIndex: 1,
      }}
    >
      {/* Icon circle */}
      <div
        style={{
          width: "64px",
          height: "64px",
          borderRadius: "50%",
          background: "#111111",
          border: "1px solid rgba(59,130,246,0.25)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: "20px",
          boxShadow: "0 0 20px rgba(59,130,246,0.08)",
          position: "relative",
        }}
      >
        <Icon size={22} color="#3b82f6" strokeWidth={1.75} />
        {/* Step number badge */}
        <div
          style={{
            position: "absolute",
            top: "-8px",
            right: "-8px",
            width: "20px",
            height: "20px",
            borderRadius: "50%",
            background: "#3b82f6",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "9px",
            fontWeight: "700",
            color: "#fff",
            letterSpacing: "0",
          }}
        >
          {index + 1}
        </div>
      </div>

      <h3
        style={{
          fontSize: "15px",
          fontWeight: "700",
          color: "#fff",
          marginBottom: "10px",
          letterSpacing: "-0.01em",
        }}
      >
        {step.title}
      </h3>

      <p
        style={{
          fontSize: "13px",
          color: "#52525b",
          lineHeight: "1.7",
        }}
      >
        {step.description}
      </p>
    </div>
  );
}

export default function Process() {
  const headerRef = useScrollReveal({ threshold: 0.2 });

  return (
    <section
      id="process"
      style={{
        padding: "120px 24px",
        background: "#080808",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Top divider */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "100%",
          maxWidth: "1200px",
          height: "1px",
          background: "rgba(255,255,255,0.05)",
        }}
      />

      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Header */}
        <div ref={headerRef} style={{ textAlign: "center", marginBottom: "80px" }}>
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
              How We Work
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
            From Strategy to{" "}
            <span style={{ color: "#3b82f6" }}>Measurable Results</span>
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
            Our proven 5-step process ensures every campaign is built on
            insight, executed with precision, and optimized for growth.
          </p>
        </div>

        {/* Steps */}
        <div
          style={{
            position: "relative",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "40px",
          }}
        >
          {/* Connecting line (desktop only) */}
          <div
            style={{
              position: "absolute",
              top: "32px",
              left: "calc(10% + 32px)",
              right: "calc(10% + 32px)",
              height: "1px",
              background:
                "linear-gradient(90deg, transparent, rgba(59,130,246,0.3) 20%, rgba(59,130,246,0.3) 80%, transparent)",
              pointerEvents: "none",
            }}
          />

          {steps.map((step, index) => (
            <StepCard key={step.number} step={step} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
