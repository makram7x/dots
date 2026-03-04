const row1Items = [
  "Marketing Strategy",
  "Brand Identity",
  "Social Media",
  "Performance Marketing",
  "SEO & Growth",
  "Content Creation",
  "Google Ads",
  "Meta Ads",
  "Web Development",
  "Video Production",
  "Lead Generation",
  "Campaign Analytics",
];

const row2Items = [
  "TikTok Ads",
  "E-commerce",
  "Brand Storytelling",
  "Paid Media",
  "Creative Direction",
  "Digital Strategy",
  "LinkedIn Marketing",
  "UI/UX Design",
  "Motion Graphics",
  "Market Research",
  "Conversion Rate",
  "B2B Marketing",
];

function MarqueeRow({ items, direction = "left" }) {
  const doubled = [...items, ...items];
  const animName = direction === "left" ? "marquee-left" : "marquee-right";

  return (
    <div
      style={{
        overflow: "hidden",
        width: "100%",
        maskImage:
          "linear-gradient(90deg, transparent 0%, black 8%, black 92%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(90deg, transparent 0%, black 8%, black 92%, transparent 100%)",
      }}
    >
      <div
        style={{
          display: "inline-flex",
          gap: "0",
          animation: `${animName} 35s linear infinite`,
          whiteSpace: "nowrap",
        }}
      >
        {doubled.map((item, i) => (
          <span
            key={i}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "12px",
              padding: "0 20px",
              fontSize: "13px",
              fontWeight: "500",
              color: "#52525b",
              letterSpacing: "0.04em",
              textTransform: "uppercase",
            }}
          >
            {item}
            <span style={{ color: "#3b82f6", fontSize: "8px", opacity: 0.6 }}>
              ◆
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Marquee() {
  return (
    <div
      style={{
        padding: "28px 0",
        background: "#0a0a0a",
        borderTop: "1px solid rgba(255,255,255,0.04)",
        borderBottom: "1px solid rgba(255,255,255,0.04)",
        display: "flex",
        flexDirection: "column",
        gap: "16px",
        overflow: "hidden",
      }}
    >
      <MarqueeRow items={row1Items} direction="left" />
      <MarqueeRow items={row2Items} direction="right" />
    </div>
  );
}
