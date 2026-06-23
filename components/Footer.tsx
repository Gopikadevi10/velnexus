import { useState } from "react";
import {  Linkedin, Instagram, Dribbble, ArrowUp } from "lucide-react";

const socials = [

  { Icon: Linkedin, href: "#", label: "LinkedIn" },
  { Icon: Instagram, href: "#", label: "Instagram" },
  { Icon: Dribbble, href: "#", label: "Dribbble" },
];

const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Why Us", href: "#why-us" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const scrollTo = (href: string) => {
    document.getElementById(href.replace("#", ""))?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer style={{
      borderTop: "1px solid rgba(240,165,0,0.12)",
      padding: "4rem 1.5rem 2rem",
      backgroundColor: "#060912",
      position: "relative",
    }}>
      {/* Top glow */}
      <div style={{
        position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)",
        width: "600px", height: "1px",
        background: "linear-gradient(90deg, transparent, rgba(232,82,10,0.4), rgba(240,165,0,0.5), rgba(232,82,10,0.4), transparent)",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "3rem", marginBottom: "3rem" }}
          className="md:grid-cols-3">

          {/* Brand with logo */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1rem" }}>
              <img src="/logo.png" alt="VelNexus Logo"
                style={{ height: "48px", width: "48px", objectFit: "contain" }} />
              <div>
                <div style={{
                  fontFamily: "'Playfair Display', serif", fontSize: "1.4rem", fontWeight: 900,
                  background: "linear-gradient(135deg, #E8520A, #F0A500, #FFCC44)",
                  WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
                  letterSpacing: "0.04em",
                }}>VelNexus</div>
                <div style={{
                  color: "rgba(255,255,255,0.4)", fontSize: "0.65rem",
                  letterSpacing: "0.18em", textTransform: "uppercase",
                  fontFamily: "'Inter', sans-serif",
                }}>Design Solutions</div>
              </div>
            </div>
            <p style={{ color: "rgba(255,255,255,0.32)", fontSize: "0.85rem", lineHeight: 1.75, maxWidth: "270px", fontWeight: 300 }}>
              Where the <strong style={{ color: "rgba(0,194,199,0.7)", fontWeight: 500 }}>N</strong> stands for <strong style={{ color: "rgba(0,194,199,0.7)", fontWeight: 500 }}>Nexus</strong> — the connection between creative vision and engineering precision.
            </p>
            <div style={{ width: "40px", height: "2px", background: "linear-gradient(90deg, #E8520A, #F0A500, transparent)", marginTop: "1.5rem" }} />
          </div>

          {/* Links */}
          <div>
            <h4 style={{ color: "#ffffff", fontSize: "0.78rem", letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 600, marginBottom: "1.5rem" }}>
              Navigation
            </h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.6rem" }}>
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <FooterLink label={link.label} onClick={() => scrollTo(link.href)} />
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h4 style={{ color: "#ffffff", fontSize: "0.78rem", letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 600, marginBottom: "1.5rem" }}>
              Connect
            </h4>
            <div style={{ marginBottom: "1.5rem" }}>
              <a href="mailto:velnexus22@gmail.com" style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.85rem", textDecoration: "none", display: "block", marginBottom: "0.4rem", transition: "color 0.2s" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#F0A500")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.4)")}>
                velnexus22@gmail.com
              </a>
              <a href="tel:+918220830905" style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.85rem", textDecoration: "none", transition: "color 0.2s" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#F0A500")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.4)")}>
                +91 8220830905
              </a>
            </div>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
              {socials.map(({ Icon, href, label }) => <SocialIcon key={label} Icon={Icon} href={href} label={label} />)}
            </div>
          </div>
        </div>

        <div style={{ height: "1px", background: "linear-gradient(90deg, transparent, rgba(240,165,0,0.15), transparent)", marginBottom: "2rem" }} />

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "1rem" }}>
          <p style={{ color: "rgba(255,255,255,0.2)", fontSize: "0.78rem", letterSpacing: "0.08em" }}>
            © 2024 VelNexus Design Solutions. All rights reserved.
          </p>
          <p style={{ color: "rgba(255,255,255,0.2)", fontSize: "0.78rem", letterSpacing: "0.05em" }}>
            Crafted with precision &amp; passion
          </p>
          <ScrollToTop />
        </div>
      </div>
    </footer>
  );
}

function FooterLink({ label, onClick }: { label: string; onClick: () => void }) {
  const [hovered, setHovered] = useState(false);
  return (
    <button onClick={onClick} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      style={{
        background: "none", border: "none", cursor: "pointer",
        color: hovered ? "#F0A500" : "rgba(255,255,255,0.35)",
        fontSize: "0.82rem", fontFamily: "'Inter', sans-serif",
        letterSpacing: "0.05em", transition: "color 0.2s, transform 0.2s",
        padding: 0, textAlign: "left",
        transform: hovered ? "translateX(3px)" : "translateX(0)",
      }}>
      {label}
    </button>
  );
}

function SocialIcon({ Icon, href, label }: { Icon: React.ElementType; href: string; label: string }) {
  const [hovered, setHovered] = useState(false);
  return (
    <a href={href} aria-label={label} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      style={{
        width: "36px", height: "36px",
        background: hovered ? "rgba(240,165,0,0.1)" : "rgba(255,255,255,0.04)",
        border: hovered ? "1px solid rgba(240,165,0,0.4)" : "1px solid rgba(255,255,255,0.07)",
        borderRadius: "4px", display: "flex", alignItems: "center", justifyContent: "center",
        transition: "all 0.25s ease",
        transform: hovered ? "translateY(-2px)" : "translateY(0)",
      }}>
      <Icon size={15} color={hovered ? "#F0A500" : "rgba(255,255,255,0.4)"} />
    </a>
  );
}

function ScrollToTop() {
  const [hovered, setHovered] = useState(false);
  return (
    <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      aria-label="Scroll to top"
      style={{
        width: "38px", height: "38px",
        background: hovered ? "rgba(240,165,0,0.1)" : "rgba(255,255,255,0.04)",
        border: hovered ? "1px solid rgba(240,165,0,0.4)" : "1px solid rgba(255,255,255,0.08)",
        borderRadius: "4px", display: "flex", alignItems: "center", justifyContent: "center",
        cursor: "pointer", transition: "all 0.25s ease",
        transform: hovered ? "translateY(-3px)" : "translateY(0)",
      }}>
      <ArrowUp size={16} color={hovered ? "#F0A500" : "rgba(255,255,255,0.4)"} />
    </button>
  );
}
