import { useRef, useEffect, useState } from "react";
import { Sparkles, Zap, Lock, Cpu, Users } from "lucide-react";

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

const features = [
  { Icon: Sparkles, title: "Premium Designs", color: "#F0A500",
    description: "Every deliverable is crafted with a designer's eye and an engineer's precision — aesthetically superior and functionally flawless." },
  { Icon: Zap, title: "Fast Delivery", color: "#E8520A",
    description: "We respect your timelines. Our streamlined workflows ensure you receive high-quality outputs on schedule, every time." },
  { Icon: Lock, title: "Confidentiality Guaranteed", color: "#00C2C7",
    description: "Your intellectual property is sacrosanct. We operate under strict NDAs and professional discretion on every engagement." },
  { Icon: Cpu, title: "Modern Solutions", color: "#F0A500",
    description: "We stay ahead of industry curves — leveraging the latest tools, technologies, and design methodologies for future-proof outputs." },
  { Icon: Users, title: "Client-Focused Approach", color: "#E8520A",
    description: "Your vision drives our process. We listen deeply, collaborate transparently, and iterate until we exceed your expectations." },
];

export default function WhyChooseUs() {
  const { ref, visible } = useInView();

  return (
    <section id="why-us" style={{ padding: "8rem 1.5rem", position: "relative", overflow: "hidden" }}>
      <div style={{
        position: "absolute", top: "50%", left: "50%",
        transform: "translate(-50%,-50%)",
        width: "700px", height: "700px",
        background: "radial-gradient(circle, rgba(232,82,10,0.04) 0%, transparent 65%)",
        borderRadius: "50%", pointerEvents: "none",
      }} />

      <div style={{ maxWidth: "1280px", margin: "0 auto" }} ref={ref}>
        <div style={{
          textAlign: "center", marginBottom: "5rem",
          opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(40px)",
          transition: "all 0.8s ease",
        }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.75rem", marginBottom: "0.75rem" }}>
            <div style={{ width: "32px", height: "1px", background: "rgba(232,82,10,0.5)" }} />
            <span style={{ color: "#F0A500", fontSize: "0.72rem", letterSpacing: "0.28em", textTransform: "uppercase", fontWeight: 600 }}>
              Our Edge
            </span>
            <div style={{ width: "32px", height: "1px", background: "rgba(232,82,10,0.5)" }} />
          </div>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(2rem, 4vw, 3.2rem)", fontWeight: 800, color: "#ffffff", marginBottom: "1rem",
          }}>
            Why Choose{" "}
            <span style={{
              background: "linear-gradient(135deg, #E8520A, #F0A500, #FFCC44)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
            }}>VelNexus</span>
          </h2>
          <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "1rem", maxWidth: "480px", margin: "0 auto", fontWeight: 300 }}>
            Five pillars that define our standard of work and client experience.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1.5rem" }}>
          {features.map((f, i) => <FeatureCard key={f.title} {...f} index={i} visible={visible} />)}
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ Icon, title, description, color, index, visible }: {
  Icon: React.ElementType; title: string; description: string; color: string; index: number; visible: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <div onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} style={{
      background: hovered ? "rgba(240,165,0,0.05)" : "rgba(255,255,255,0.02)",
      border: hovered ? `1px solid ${color}55` : "1px solid rgba(255,255,255,0.06)",
      backdropFilter: "blur(20px)", borderRadius: "6px", padding: "2.5rem 2rem",
      transition: "all 0.35s ease",
      transform: visible ? (hovered ? "translateY(-5px)" : "translateY(0)") : "translateY(50px)",
      opacity: visible ? 1 : 0, transitionDelay: `${index * 0.1}s`,
      boxShadow: hovered ? `0 20px 60px rgba(232,82,10,0.12)` : "none",
      cursor: "default", position: "relative", overflow: "hidden",
    }}>
      {/* top gradient line */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: "2px",
        background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
        opacity: hovered ? 1 : 0, transition: "opacity 0.35s ease",
      }} />

      <div style={{
        width: "52px", height: "52px",
        background: hovered ? `${color}18` : `${color}0a`,
        border: `1px solid ${color}33`, borderRadius: "4px",
        display: "flex", alignItems: "center", justifyContent: "center",
        marginBottom: "1.5rem", transition: "all 0.3s ease",
        transform: hovered ? "rotate(5deg) scale(1.05)" : "rotate(0)",
      }}>
        <Icon size={22} color={color} strokeWidth={1.5} />
      </div>

      <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.15rem", fontWeight: 700, color: "#ffffff", marginBottom: "0.8rem" }}>
        {title}
      </h3>
      <p style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.87rem", lineHeight: 1.75, fontWeight: 300 }}>
        {description}
      </p>
    </div>
  );
}
