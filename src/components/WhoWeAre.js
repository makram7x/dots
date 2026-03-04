export default function WhoWeAre() {
  const highlights = [
    "Marketing Strategy",
    "Branding",
    "Social Media",
    "Paid Advertising",
    "Web Development",
    "Content Production",
  ];

  return (
    <section
      id="about"
      style={{
        padding: "120px 24px",
        background: "#080808",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Subtle side glow */}
      <div
        style={{
          position: "absolute",
          left: "-200px",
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
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "80px",
          alignItems: "center",
          position: "relative",
          zIndex: 1,
        }}
        className="grid-cols-1 lg:grid-cols-2"
      >
        {/* Left — text */}
        <div>
          {/* Section label */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              marginBottom: "24px",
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
              Who We Are
            </span>
          </div>

          <h2
            style={{
              fontSize: "clamp(28px, 4vw, 46px)",
              fontWeight: "800",
              lineHeight: "1.15",
              letterSpacing: "-0.02em",
              marginBottom: "24px",
              color: "#fff",
            }}
          >
            Strategic Thinkers.{" "}
            <br />
            <span style={{ color: "#3b82f6" }}>Creative Builders.</span>
            <br />
            Growth Partners.
          </h2>

          <p
            style={{
              fontSize: "16px",
              color: "#71717a",
              lineHeight: "1.8",
              marginBottom: "20px",
            }}
          >
            Dots is a results-driven marketing agency based in the UAE,
            delivering end-to-end marketing solutions for ambitious brands
            across industries.
          </p>

          <p
            style={{
              fontSize: "17px",
              color: "#a1a1aa",
              lineHeight: "1.8",
              marginBottom: "20px",
              fontWeight: "500",
            }}
          >
            We don&apos;t just create campaigns.
            <br />
            <span style={{ color: "#fff", fontWeight: "600" }}>
              We engineer growth systems.
            </span>
          </p>

          <p
            style={{
              fontSize: "15px",
              color: "#71717a",
              lineHeight: "1.8",
            }}
          >
            From marketing strategy and branding to social media management,
            paid advertising, web development, and content production — we
            connect every element into one powerful ecosystem designed to
            increase visibility, generate qualified leads, and maximize ROI.
          </p>
        </div>

        {/* Right — visual grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "12px",
          }}
        >
          {highlights.map((item, i) => (
            <div
              key={item}
              className="card-glow"
              style={{
                padding: "24px 20px",
                borderRadius: "12px",
                background: "#111111",
                border: "1px solid rgba(255,255,255,0.06)",
                display: "flex",
                alignItems: "center",
                gap: "12px",
              }}
            >
              <div
                style={{
                  width: "7px",
                  height: "7px",
                  borderRadius: "50%",
                  background: "#3b82f6",
                  flexShrink: 0,
                  boxShadow: "0 0 6px rgba(59,130,246,0.6)",
                }}
              />
              <span
                style={{
                  fontSize: "14px",
                  fontWeight: "600",
                  color: "#e4e4e7",
                  letterSpacing: "0.01em",
                }}
              >
                {item}
              </span>
            </div>
          ))}

          {/* Bottom accent card spanning full width */}
          <div
            style={{
              gridColumn: "1 / -1",
              padding: "20px 24px",
              borderRadius: "12px",
              background: "rgba(59,130,246,0.06)",
              border: "1px solid rgba(59,130,246,0.15)",
              display: "flex",
              alignItems: "center",
              gap: "12px",
            }}
          >
            <div
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: "#3b82f6",
                boxShadow: "0 0 10px rgba(59,130,246,0.8)",
                flexShrink: 0,
              }}
            />
            <span
              style={{
                fontSize: "14px",
                fontWeight: "600",
                color: "#60a5fa",
              }}
            >
              One agency. One ecosystem. Measurable results.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
