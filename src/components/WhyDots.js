import { Check } from "lucide-react";

const differentiators = [
  "Data-Driven Decisions",
  "ROI-Focused Campaigns",
  "In-House Creative & Strategy Team",
  "Automation & AI Integration",
  "Transparent Reporting & KPIs",
  "Scalable Growth Models",
];

const pillars = [
  { label: "Strategy", desc: "Data-backed planning aligned to your goals" },
  { label: "Content", desc: "Creative assets that capture attention" },
  { label: "Ads", desc: "Performance campaigns that convert" },
  { label: "Automation", desc: "AI-powered systems that scale" },
  { label: "Analytics", desc: "Clear reporting on every KPI" },
];

export default function WhyDots() {
  return (
    <section
      id="why-dots"
      style={{
        padding: "120px 24px",
        background: "#080808",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Right-side glow */}
      <div
        style={{
          position: "absolute",
          right: "-200px",
          top: "50%",
          transform: "translateY(-50%)",
          width: "500px",
          height: "500px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(59,130,246,0.07), transparent 70%)",
          pointerEvents: "none",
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
        <div style={{ textAlign: "center", marginBottom: "80px" }}>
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
              Why Dots?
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
            We Don&apos;t Sell Services.{" "}
            <span style={{ color: "#3b82f6" }}>We Build Systems.</span>
          </h2>

          <p
            style={{
              fontSize: "16px",
              color: "#71717a",
              maxWidth: "580px",
              margin: "0 auto",
              lineHeight: "1.75",
            }}
          >
            Most agencies deliver disconnected marketing activities. We connect
            every dot — strategy, content, ads, automation, and analytics —
            into one performance-driven structure.
          </p>
        </div>

        {/* Two-column layout */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "60px",
            alignItems: "start",
          }}
        >
          {/* Left — checklist */}
          <div
            style={{
              padding: "48px",
              borderRadius: "20px",
              background: "#111111",
              border: "1px solid rgba(255,255,255,0.06)",
            }}
          >
            <h3
              style={{
                fontSize: "20px",
                fontWeight: "700",
                color: "#fff",
                marginBottom: "32px",
                letterSpacing: "-0.01em",
              }}
            >
              The Dots Difference
            </h3>

            <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: "20px" }}>
              {differentiators.map((item) => (
                <li
                  key={item}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "14px",
                  }}
                >
                  <div
                    style={{
                      width: "28px",
                      height: "28px",
                      borderRadius: "8px",
                      background: "rgba(59,130,246,0.12)",
                      border: "1px solid rgba(59,130,246,0.2)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <Check size={14} color="#3b82f6" strokeWidth={2.5} />
                  </div>
                  <span
                    style={{
                      fontSize: "15px",
                      fontWeight: "500",
                      color: "#e4e4e7",
                    }}
                  >
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right — ecosystem visual */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <p
              style={{
                fontSize: "15px",
                color: "#71717a",
                lineHeight: "1.8",
                marginBottom: "8px",
              }}
            >
              We combine creativity with performance marketing expertise to
              deliver measurable results for SMEs, corporates, and growing
              brands across the UAE and GCC.
            </p>

            {/* Pillars */}
            {pillars.map((pillar, i) => (
              <div
                key={pillar.label}
                className="card-glow"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "16px",
                  padding: "18px 24px",
                  borderRadius: "12px",
                  background: "#111111",
                  border: "1px solid rgba(255,255,255,0.06)",
                }}
              >
                <div
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "8px",
                    background: "rgba(59,130,246,0.08)",
                    border: "1px solid rgba(59,130,246,0.15)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <span
                    style={{
                      fontSize: "12px",
                      fontWeight: "700",
                      color: "#3b82f6",
                      fontFamily: "var(--font-geist-mono)",
                    }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div>
                  <div
                    style={{
                      fontSize: "14px",
                      fontWeight: "700",
                      color: "#fff",
                      marginBottom: "2px",
                    }}
                  >
                    {pillar.label}
                  </div>
                  <div style={{ fontSize: "13px", color: "#71717a" }}>
                    {pillar.desc}
                  </div>
                </div>
                {/* Connector dots */}
                {i < pillars.length - 1 && (
                  <div
                    style={{
                      marginLeft: "auto",
                      display: "flex",
                      gap: "4px",
                      alignItems: "center",
                    }}
                  >
                    {[...Array(3)].map((_, d) => (
                      <div
                        key={d}
                        style={{
                          width: "4px",
                          height: "4px",
                          borderRadius: "50%",
                          background: d === 1 ? "#3b82f6" : "rgba(59,130,246,0.3)",
                        }}
                      />
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
