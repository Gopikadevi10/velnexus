import { useEffect, useRef, useState } from "react";
import { Award, Users, Zap } from "lucide-react";

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

export default function About() {
  const { ref, visible } = useInView();

  return (
    <section id="about" style={{ padding: "8rem 1.5rem", position: "relative", overflow: "hidden" }}>
      <div style={{
        position: "absolute", top: "50%", left: "-200px",
        width: "500px", height: "500px",
        background: "radial-gradient(circle, rgba(232,82,10,0.05) 0%, transparent 70%)",
        borderRadius: "50%", transform: "translateY(-50%)", pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute", top: "50%", right: "-200px",
        width: "400px", height: "400px",
        background: "radial-gradient(circle, rgba(0,194,199,0.04) 0%, transparent 70%)",
        borderRadius: "50%", transform: "translateY(-50%)", pointerEvents: "none",
      }} />

      <div style={{ maxWidth: "1280px", margin: "0 auto" }} ref={ref}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "4rem", alignItems: "center" }}
          className="lg:grid-cols-2">

          {/* Left text */}
          <div style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateX(0)" : "translateX(-50px)",
            transition: "opacity 0.9s ease, transform 0.9s ease",
          }}>
            <div style={{ marginBottom: "1.2rem", display: "flex", alignItems: "center", gap: "0.75rem" }}>
              <div style={{ width: "32px", height: "2px", background: "linear-gradient(90deg, #E8520A, #F0A500)" }} />
              <span style={{ color: "#F0A500", fontSize: "0.72rem", letterSpacing: "0.28em", textTransform: "uppercase", fontWeight: 600 }}>
                About Us
              </span>
            </div>

            <h2 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(1.9rem, 4vw, 3rem)", fontWeight: 800,
              lineHeight: 1.2, marginBottom: "1.8rem", color: "#ffffff",
            }}>
              Where Creativity Meets{" "}
              <span style={{
                background: "linear-gradient(135deg, #E8520A, #F0A500)",
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
              }}>Engineering Precision</span>
            </h2>

            <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "1.05rem", lineHeight: 1.9, fontWeight: 300, marginBottom: "1.5rem" }}>
              <strong style={{ color: "#F0A500" }}>VelNexus Design Solutions</strong> is a dual-discipline creative and engineering
              studio. The <strong style={{ color: "#00C2C7" }}>N in VelNexus stands for Nexus</strong> — the connecting point between digital
              innovation and mechanical precision. We deliver world-class design experiences across branding, web, and industrial product design.
            </p>

            <p style={{ color: "rgba(255,255,255,0.42)", fontSize: "0.95rem", lineHeight: 1.85, fontWeight: 300, marginBottom: "2.5rem" }}>
              Every project we undertake is a testament to our commitment to excellence. From pixel-perfect digital interfaces
              to precision engineering drawings, we bring an uncompromising eye for detail to everything we create.
            </p>

            <div style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap" }}>
              {[{ Icon: Award, label: "Premium Quality" }, { Icon: Zap, label: "Fast Delivery" }, { Icon: Users, label: "Client-First" }].map(({ Icon, label }) => (
                <div key={label} style={{
                  display: "flex", alignItems: "center", gap: "0.5rem",
                  color: "rgba(255,255,255,0.5)", fontSize: "0.8rem",
                  letterSpacing: "0.08em", textTransform: "uppercase", fontWeight: 500,
                }}>
                  <Icon size={14} color="#F0A500" strokeWidth={2} />
                  {label}
                </div>
              ))}
            </div>
          </div>

          {/* Right: image + stats */}
          <div style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateX(0)" : "translateX(50px)",
            transition: "opacity 0.9s ease 0.2s, transform 0.9s ease 0.2s",
            position: "relative",
          }}>
            <div style={{
              position: "relative", borderRadius: "8px", overflow: "hidden",
              border: "1px solid rgba(240,165,0,0.18)",
              boxShadow: "0 40px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(232,82,10,0.08)",
            }}>
              <img src="https://images.unsplash.com/photo-1719400471588-575b23e27bd7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=900&q=80"
                alt="Developer working at multiple screens in dark studio"
                data-unsplash-id="fdGTi4IcaJc" data-unsplash-author="Abu Saeid"
                data-unsplash-query="creative digital design agency dark professional workspace"
                style={{ width: "100%", height: "420px", objectFit: "cover", display: "block", filter: "brightness(0.65) contrast(1.1)" }} />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, transparent 40%, rgba(8,12,20,0.85) 100%)" }} />
              {/* badge */}
              <div style={{
                position: "absolute", bottom: "1.5rem", left: "1.5rem",
                display: "flex", alignItems: "center", gap: "0.6rem",
                background: "rgba(8,12,20,0.8)", backdropFilter: "blur(12px)",
                border: "1px solid rgba(240,165,0,0.25)", borderRadius: "4px", padding: "0.6rem 1rem",
              }}>
                <div style={{
                  width: "8px", height: "8px", borderRadius: "50%",
                  background: "#25D366", boxShadow: "0 0 8px #25D366",
                  animation: "pdot 2s ease-in-out infinite",
                }} />
                <style>{`@keyframes pdot{0%,100%{opacity:1}50%{opacity:0.4}}`}</style>
                <span style={{ color: "rgba(255,255,255,0.85)", fontSize: "0.75rem", fontWeight: 500 }}>
                  Available for new projects
                </span>
              </div>
            </div>

            {/* Stats grid */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "1rem", marginTop: "1.25rem" }}>
              {[
                { value: "100+", label: "Projects Delivered" },
                { value: "2", label: "Core Disciplines" },
                { value: "100%", label: "Client Satisfaction" },
                { value: "∞", label: "Creative Possibilities" },
              ].map(({ value, label }) => <StatCard key={label} value={value} label={label} />)}
            </div>

            <div style={{
              position: "absolute", top: "-16px", right: "-16px",
              width: "70px", height: "70px",
              border: "1px solid rgba(232,82,10,0.2)", borderRadius: "4px",
              pointerEvents: "none",
            }} />
          </div>
        </div>
      </div>
    </section>
  );
}

function StatCard({ value, label }: { value: string; label: string }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? "rgba(240,165,0,0.08)" : "rgba(255,255,255,0.03)",
        border: hovered ? "1px solid rgba(240,165,0,0.4)" : "1px solid rgba(255,255,255,0.07)",
        backdropFilter: "blur(20px)", borderRadius: "4px", padding: "1.5rem 1.25rem",
        textAlign: "center", transition: "all 0.3s ease", cursor: "default",
        transform: hovered ? "translateY(-3px)" : "translateY(0)",
        boxShadow: hovered ? "0 16px 40px rgba(232,82,10,0.12)" : "0 4px 20px rgba(0,0,0,0.3)",
      }}>
      <div style={{
        fontFamily: "'Playfair Display', serif", fontSize: "2.2rem", fontWeight: 900,
        background: "linear-gradient(135deg, #E8520A, #F0A500, #FFCC44)",
        WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
        lineHeight: 1, marginBottom: "0.5rem",
      }}>{value}</div>
      <div style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.72rem", letterSpacing: "0.12em", textTransform: "uppercase", fontWeight: 500 }}>
        {label}
      </div>
    </div>
  );
}
