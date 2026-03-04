"use client";

import {
  BarChart2,
  Layers,
  Share2,
  TrendingUp,
  Globe,
  Film,
} from "lucide-react";
import { useRef } from "react";

const services = [
  {
    number: "01",
    icon: BarChart2,
    title: "Marketing Strategy & Growth Planning",
    description:
      "We build data-backed marketing strategies aligned with your business objectives. Market research. Competitive analysis. Funnel planning. Performance forecasting.",
    tags: ["Strategy", "Research", "Forecasting"],
  },
  {
    number: "02",
    icon: Layers,
    title: "Branding & Identity Development",
    description:
      "Brand positioning, logo design, brand guidelines, storytelling, corporate identity — we build brands that stand out and stay remembered.",
    tags: ["Brand Identity", "Design", "Storytelling"],
  },
  {
    number: "03",
    icon: Share2,
    title: "Social Media Management & Content Marketing",
    description:
      "High-impact content strategy, creative design, video production, and platform management across Instagram, LinkedIn, TikTok, Facebook & more.",
    tags: ["Instagram", "LinkedIn", "TikTok", "Facebook"],
  },
  {
    number: "04",
    icon: TrendingUp,
    title: "Performance Marketing & Paid Advertising",
    description:
      "Google Ads. Meta Ads. LinkedIn Ads. TikTok Ads. We focus on ROI, lead generation, and measurable performance — not vanity metrics.",
    tags: ["Google Ads", "Meta Ads", "ROI"],
  },
  {
    number: "05",
    icon: Globe,
    title: "Website & App Development",
    description:
      "High-converting websites optimized for SEO, speed, UX, and lead capture. Corporate websites, landing pages, e-commerce platforms, and custom solutions.",
    tags: ["SEO", "UX", "E-commerce"],
  },
  {
    number: "06",
    icon: Film,
    title: "Media Production & Creative Content",
    description:
      "Professional video production, commercial shoots, product photography, brand storytelling films, and motion graphics.",
    tags: ["Video", "Photography", "Motion Graphics"],
  },
];

function ServiceCard({ service }) {
  const cardRef = useRef(null);
  const Icon = service.icon;

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);
    const rotX = -dy * 8;
    const rotY = dx * 8;
    card.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(4px)`;
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0)";
  };

  return (
    <div
      ref={cardRef}
      className="card-glow"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        padding: "36px 32px",
        borderRadius: "16px",
        background: "#111111",
        border: "1px solid rgba(255,255,255,0.06)",
        display: "flex",
        flexDirection: "column",
        gap: "20px",
        cursor: "default",
        transition: "transform 0.15s ease, box-shadow 0.3s ease, border-color 0.3s ease",
        willChange: "transform",
      }}
    >
      {/* Top row: number + icon */}
      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
        }}
      >
        <span
          style={{
            fontSize: "13px",
            fontWeight: "700",
            color: "#3b82f6",
            letterSpacing: "0.08em",
            fontFamily: "var(--font-geist-mono)",
          }}
        >
          {service.number}
        </span>
        <div
          style={{
            width: "44px",
            height: "44px",
            borderRadius: "10px",
            background: "rgba(59,130,246,0.1)",
            border: "1px solid rgba(59,130,246,0.15)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Icon size={20} color="#3b82f6" strokeWidth={1.75} />
        </div>
      </div>

      {/* Title */}
      <h3
        style={{
          fontSize: "18px",
          fontWeight: "700",
          color: "#fff",
          lineHeight: "1.35",
          letterSpacing: "-0.01em",
        }}
      >
        {service.title}
      </h3>

      {/* Description */}
      <p
        style={{
          fontSize: "14px",
          color: "#71717a",
          lineHeight: "1.75",
          flexGrow: 1,
        }}
      >
        {service.description}
      </p>

      {/* Tags */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
        {service.tags.map((tag) => (
          <span
            key={tag}
            style={{
              fontSize: "12px",
              fontWeight: "500",
              color: "#60a5fa",
              padding: "4px 10px",
              borderRadius: "100px",
              background: "rgba(59,130,246,0.08)",
              border: "1px solid rgba(59,130,246,0.15)",
              letterSpacing: "0.02em",
            }}
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Services() {
  return (
    <section
      id="services"
      style={{
        padding: "120px 24px",
        background: "#0a0a0a",
        position: "relative",
      }}
    >
      {/* Top divider line */}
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
              Our Services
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
              marginBottom: "16px",
              color: "#fff",
            }}
          >
            Full-Service Digital Marketing
            <br />
            <span style={{ color: "#3b82f6" }}>Agency in UAE</span>
          </h2>

          <p
            style={{
              fontSize: "16px",
              color: "#71717a",
              maxWidth: "520px",
              margin: "0 auto",
              lineHeight: "1.7",
            }}
          >
            Everything your brand needs — strategy, creative, performance, and
            technology — under one roof.
          </p>
        </div>

        {/* Services grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
            gap: "16px",
          }}
        >
          {services.map((service) => (
            <ServiceCard key={service.number} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
