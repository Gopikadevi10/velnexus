import { useState, useEffect } from "react";
import { Menu, X, Phone, MessageCircle } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Why Us", href: "#why-us" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
      const sections = navLinks.map((l) => l.href.replace("#", ""));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && window.scrollY + 120 >= el.offsetTop) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const scrollTo = (href: string) => {
    document.getElementById(href.replace("#", ""))?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <>
      <style>{`
        .vn-nav-link {
          background: none; border: none; cursor: pointer;
          color: rgba(255,255,255,0.6);
          font-size: 0.78rem; font-weight: 500;
          letter-spacing: 0.12em; text-transform: uppercase;
          font-family: 'Inter', sans-serif;
          position: relative; padding: 4px 0;
          transition: color 0.25s ease; white-space: nowrap;
        }
        .vn-nav-link:hover { color: #F0A500; }
        .vn-nav-link.active { color: #F0A500; }
        .vn-nav-link .ubar {
          position: absolute; bottom: 0; left: 0; right: 0;
          height: 1.5px;
          background: linear-gradient(90deg, #E8520A, #F0A500, #FFCC44);
          border-radius: 2px;
          transform-origin: left;
          animation: ubarIn 0.3s ease forwards;
        }
        @keyframes ubarIn { from{transform:scaleX(0)} to{transform:scaleX(1)} }
        .vn-cta-call {
          display: inline-flex; align-items: center; gap: 0.4rem;
          padding: 0.45rem 1rem;
          border: 1px solid rgba(240,165,0,0.3); border-radius: 3px;
          color: rgba(255,255,255,0.8); font-size: 0.75rem; font-weight: 600;
          letter-spacing: 0.08em; text-transform: uppercase;
          font-family: 'Inter', sans-serif; text-decoration: none;
          transition: all 0.25s ease; white-space: nowrap;
          background: rgba(240,165,0,0.05);
        }
        .vn-cta-call:hover { border-color: #F0A500; color: #F0A500; background: rgba(240,165,0,0.1); }
        .vn-cta-wa {
          display: inline-flex; align-items: center; gap: 0.4rem;
          padding: 0.45rem 1rem; border-radius: 3px;
          background: linear-gradient(135deg, #25D366, #1aab55);
          color: #fff; font-size: 0.75rem; font-weight: 700;
          letter-spacing: 0.08em; text-transform: uppercase;
          font-family: 'Inter', sans-serif; text-decoration: none;
          transition: all 0.25s ease; white-space: nowrap;
          box-shadow: 0 4px 16px rgba(37,211,102,0.25);
        }
        .vn-cta-wa:hover { transform: translateY(-1px); box-shadow: 0 8px 24px rgba(37,211,102,0.4); }
        .vn-mobile-overlay {
          position: fixed; inset: 0; background: rgba(0,0,0,0.65);
          backdrop-filter: blur(4px); z-index: 998;
        }
        .vn-mobile-panel {
          position: fixed; top: 0; right: 0; bottom: 0;
          width: min(320px, 88vw);
          background: #0A0F1E;
          border-left: 1px solid rgba(240,165,0,0.18);
          z-index: 999; display: flex; flex-direction: column;
          transform: translateX(100%);
          transition: transform 0.35s cubic-bezier(0.4,0,0.2,1);
        }
        .vn-mobile-panel.open { transform: translateX(0); }
      `}</style>

      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
        transition: "all 0.4s ease",
        backgroundColor: scrolled ? "rgba(8,12,20,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(24px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(240,165,0,0.12)" : "1px solid transparent",
        padding: "0 clamp(1rem, 3vw, 2rem)",
      }}>
        <div style={{
          maxWidth: "1400px", margin: "0 auto",
          display: "flex", alignItems: "center", height: "70px",
          gap: "clamp(0.75rem, 2vw, 1.5rem)",
        }}>

          {/* Logo */}
          <button onClick={() => scrollTo("#home")}
            style={{ background: "none", border: "none", cursor: "pointer", flexShrink: 0, padding: 0, display: "flex", alignItems: "center", gap: "0.6rem" }}>
            <img src="/logo.png" alt="VelNexus Design Solutions Logo"
              style={{ height: "42px", width: "42px", objectFit: "contain", flexShrink: 0 }} />
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", lineHeight: 1.1 }}>
              <span style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(0.95rem, 2vw, 1.2rem)", fontWeight: 900,
                background: "linear-gradient(135deg, #E8520A, #F0A500, #FFCC44)",
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
                letterSpacing: "0.06em",
              }}>VelNexus</span>
              <span style={{
                color: "rgba(255,255,255,0.5)", fontSize: "0.6rem",
                letterSpacing: "0.16em", textTransform: "uppercase",
                fontFamily: "'Inter', sans-serif", fontWeight: 400,
              }}>Design Solutions</span>
            </div>
          </button>

          {/* Desktop nav links — centered */}
          <ul className="hidden lg:flex" style={{
            display: "flex", gap: "clamp(1rem, 2vw, 2rem)",
            listStyle: "none", margin: "0 auto", padding: 0, alignItems: "center",
          }}>
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace("#", "");
              return (
                <li key={link.label}>
                  <button onClick={() => scrollTo(link.href)}
                    className={`vn-nav-link${isActive ? " active" : ""}`}>
                    {link.label}
                    {isActive && <span className="ubar" />}
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Desktop right CTAs */}
          <div className="hidden lg:flex" style={{ display: "flex", alignItems: "center", gap: "0.6rem", flexShrink: 0, marginLeft: "auto" }}>
            <a href="tel:+918220830905" className="vn-cta-call">
              <Phone size={13} strokeWidth={2} /> Call Us
            </a>
            <a href="https://wa.me/918220830905" target="_blank" rel="noopener noreferrer" className="vn-cta-wa">
              <MessageCircle size={13} strokeWidth={2} /> WhatsApp
            </a>
          </div>

         

          {/* Mobile hamburger */}
          <button onClick={() => setMenuOpen(!menuOpen)} className="lg:hidden"
            aria-label="Toggle menu"
            style={{
              background: "rgba(240,165,0,0.08)", border: "1px solid rgba(240,165,0,0.2)",
              borderRadius: "3px", cursor: "pointer", color: "#F0A500",
              padding: "0.4rem", display: "flex", alignItems: "center", justifyContent: "center",
              marginLeft: "auto",
            }}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {menuOpen && <div className="vn-mobile-overlay" onClick={() => setMenuOpen(false)} />}
      <div className={`vn-mobile-panel${menuOpen ? " open" : ""}`}>
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "1.2rem 1.5rem", borderBottom: "1px solid rgba(240,165,0,0.12)",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
            <img src="/logo.png" alt="Logo" style={{ height: "34px", width: "34px", objectFit: "contain" }} />
            <span style={{
              fontFamily: "'Playfair Display', serif", fontWeight: 900, fontSize: "1rem",
              background: "linear-gradient(135deg, #E8520A, #F0A500, #FFCC44)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
            }}>VelNexus</span>
          </div>
          <button onClick={() => setMenuOpen(false)} style={{
            background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: "3px", cursor: "pointer", color: "rgba(255,255,255,0.7)",
            padding: "0.3rem", display: "flex",
          }}>
            <X size={18} />
          </button>
        </div>

        <ul style={{ listStyle: "none", padding: "1rem 0", margin: 0, flex: 1, overflowY: "auto" }}>
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.replace("#", "");
            return (
              <li key={link.label}>
                <button onClick={() => scrollTo(link.href)} style={{
                  background: isActive ? "rgba(240,165,0,0.08)" : "none",
                  border: "none", borderLeft: isActive ? "2px solid #F0A500" : "2px solid transparent",
                  cursor: "pointer",
                  color: isActive ? "#F0A500" : "rgba(255,255,255,0.75)",
                  fontSize: "0.9rem", fontWeight: 500,
                  letterSpacing: "0.1em", textTransform: "uppercase",
                  fontFamily: "'Inter', sans-serif",
                  padding: "0.85rem 1.5rem", width: "100%", textAlign: "left",
                  transition: "all 0.2s",
                }}>
                  {link.label}
                </button>
              </li>
            );
          })}
        </ul>

        <div style={{ padding: "1.5rem", borderTop: "1px solid rgba(240,165,0,0.12)", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          <a href="tel:+918220830905" style={{
            display: "flex", alignItems: "center", justifyContent: "center", gap: "0.6rem",
            padding: "0.85rem",
            border: "1px solid rgba(240,165,0,0.3)", borderRadius: "3px",
            color: "rgba(255,255,255,0.85)", fontSize: "0.82rem", fontWeight: 600,
            letterSpacing: "0.1em", textTransform: "uppercase",
            fontFamily: "'Inter', sans-serif", textDecoration: "none",
            background: "rgba(240,165,0,0.05)",
          }}>
            <Phone size={15} strokeWidth={2} />
            +1 (000) 000-0000
          </a>
          <a href="https://wa.me/918220830905" target="_blank" rel="noopener noreferrer" style={{
            display: "flex", alignItems: "center", justifyContent: "center", gap: "0.6rem",
            padding: "0.85rem",
            background: "linear-gradient(135deg, #25D366, #1aab55)",
            borderRadius: "3px", color: "#fff",
            fontSize: "0.82rem", fontWeight: 700,
            letterSpacing: "0.1em", textTransform: "uppercase",
            fontFamily: "'Inter', sans-serif", textDecoration: "none",
            boxShadow: "0 4px 20px rgba(37,211,102,0.3)",
          }}>
            <MessageCircle size={15} strokeWidth={2} />
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}
