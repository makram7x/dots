"use client";

import Image from "next/image";

const footerLinks = {
  Services: [
    "Marketing Strategy",
    "Branding & Identity",
    "Social Media",
    "Performance Marketing",
    "Web Development",
    "Media Production",
  ],
  Company: ["About Us", "Our Work", "Careers", "Blog"],
  Contact: ["hello@dotsmarketing.ae", "UAE & GCC", "Request a Consultation"],
};

export default function Footer() {
  return (
    <footer
      id="contact"
      style={{
        background: "#080808",
        borderTop: "1px solid rgba(255,255,255,0.06)",
        padding: "80px 24px 40px",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Top row */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.5fr 1fr 1fr 1fr",
            gap: "48px",
            marginBottom: "64px",
          }}
        >
          {/* Brand */}
          <div>
            <div style={{ marginBottom: "20px" }}>
              <Image
                src="/logos-01.png"
                alt="Dots Marketing Solutions"
                width={180}
                height={50}
                style={{
                  height: "44px",
                  width: "auto",
                  objectFit: "contain",
                  filter: "brightness(1.6)",
                }}
              />
            </div>
            <p
              style={{
                fontSize: "14px",
                color: "#71717a",
                lineHeight: "1.75",
                maxWidth: "260px",
                marginBottom: "28px",
              }}
            >
              Full-service digital marketing agency in UAE & GCC. We connect
              every dot to drive measurable growth.
            </p>
            {/* Social placeholders */}
            <div style={{ display: "flex", gap: "12px" }}>
              {["in", "ig", "fb", "tw"].map((s) => (
                <div
                  key={s}
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "8px",
                    background: "#111",
                    border: "1px solid rgba(255,255,255,0.07)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    transition: "border-color 0.2s",
                    fontSize: "11px",
                    fontWeight: "700",
                    color: "#71717a",
                    letterSpacing: "0.05em",
                  }}
                >
                  {s}
                </div>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4
                style={{
                  fontSize: "13px",
                  fontWeight: "600",
                  color: "#fff",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  marginBottom: "20px",
                }}
              >
                {category}
              </h4>
              <ul
                style={{
                  listStyle: "none",
                  margin: 0,
                  padding: 0,
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      style={{
                        fontSize: "14px",
                        color: "#71717a",
                        textDecoration: "none",
                        transition: "color 0.2s",
                      }}
                      onMouseEnter={(e) => (e.target.style.color = "#fff")}
                      onMouseLeave={(e) => (e.target.style.color = "#71717a")}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,0.05)",
            paddingTop: "28px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "12px",
          }}
        >
          <p style={{ fontSize: "13px", color: "#52525b" }}>
            © {new Date().getFullYear()} Dots Marketing Solutions. All rights reserved.
          </p>
          <div style={{ display: "flex", gap: "24px" }}>
            {["Privacy Policy", "Terms of Service"].map((item) => (
              <a
                key={item}
                href="#"
                style={{
                  fontSize: "13px",
                  color: "#52525b",
                  textDecoration: "none",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => (e.target.style.color = "#a1a1aa")}
                onMouseLeave={(e) => (e.target.style.color = "#52525b")}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
